import { access, readFile } from "node:fs/promises";
import { extname, isAbsolute, resolve } from "node:path";
import process from "node:process";

import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

import { roomLayoutColumns, roomLayoutSchema } from "./lib/room-layout.mjs";

const MEDIA_BUCKET = "listing-media";
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}(?:T.*)?$/;

const nullableText = z.string().trim().min(1).nullable().optional();
const verifiedDate = z
  .string()
  .regex(DATE_PATTERN, "Use YYYY-MM-DD or an ISO timestamp")
  .nullable()
  .optional();

// Only send size_sq_ft when the listing gives a size, so imports keep working
// on a database that has not had the room-size migration yet.
function roomSizeColumn(room) {
  const sqFt = room.sizeSqFt ?? (room.sizeSqM ? Math.round(room.sizeSqM * 10.7639) : null);
  return sqFt ? { size_sq_ft: sqFt } : {};
}

const importSchema = z.object({
  hotel: z.object({
    destinationSlug: z.string().regex(SLUG_PATTERN),
    slug: z.string().regex(SLUG_PATTERN),
    name: z.string().trim().min(1),
    neighborhood: z.string().trim().min(1),
    description: nullableText,
    bookingUrl: z.string().url().nullable().optional(),
    featured: z.boolean().default(false),
    sortOrder: z.number().int().nonnegative().default(100),
    lastVerifiedAt: verifiedDate,
    // Optional Google details. placeId lets the importer find and update a hotel
    // that is already in Supabase (e.g. from the old spreadsheet) instead of
    // creating a duplicate.
    placeId: z.string().trim().min(1).nullable().optional(),
    address: nullableText,
    lat: z.number().min(-90).max(90).nullable().optional(),
    lng: z.number().min(-180).max(180).nullable().optional(),
    phoneNumber: nullableText,
    // 1–5, shown on the site as $–$$$$$ (family setup per night, refundable, before tax, USD:
    // 1 under 1,000, 2 1,000–2,000, 3 2,000–3,500, 4 3,500–6,000, 5 6,000+).
    priceLevel: z.number().int().min(1).max(5).nullable().optional(),
    // Short family-friendly highlights shown in their own section on the hotel page.
    familyHighlights: z.array(z.string().trim().min(1)).optional(),
  }),
  roomOptions: z
    .array(
      z.object({
        slug: z.string().regex(SLUG_PATTERN),
        roomType: z.string().trim().min(1),
        maxOccupancy: z.number().int().positive(),
        beds: z.string().trim().min(1),
        bathrooms: z.number().positive().nullable().optional(),
        // Room size. Give sizeSqFt, or sizeSqM and it is converted to square feet.
        // For connecting rooms or apartments, use the total for the whole setup.
        sizeSqFt: z.number().int().positive().nullable().optional(),
        sizeSqM: z.number().positive().nullable().optional(),
        connectingStatus: z.enum([
          "not_connecting",
          "connecting",
          "adjoining",
          "single_unit",
          "unknown",
        ]),
        ...roomLayoutSchema.shape,
        fifthBedDetails: z.string().trim().min(1),
        description: nullableText,
        sortOrder: z.number().int().nonnegative().default(10),
        lastVerifiedAt: verifiedDate,
      }),
    )
    .min(1, "Add at least one room option"),
  media: z
    .array(
      z.object({
        kind: z.enum(["hotel_photo", "room_photo", "floor_plan"]),
        file: z.string().trim().min(1).nullable().optional(),
        storagePath: z.string().trim().min(1),
        altText: z.string().trim().min(1),
        caption: nullableText,
        credit: nullableText,
        roomOptionSlug: z.string().regex(SLUG_PATTERN).nullable().optional(),
        sortOrder: z.number().int().nonnegative().default(10),
        lastVerifiedAt: verifiedDate,
      }),
    )
    .default([]),
});

const contentTypes = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
};

function usage() {
  return [
    "Usage:",
    "  npm run supabase:check-hotel -- --file imports/hotels/my-hotel.json",
    "  npm run supabase:import-hotel -- --file imports/hotels/my-hotel.json",
    "  npm run supabase:import-hotel -- --file imports/hotels/my-hotel.json --publish",
    "",
    "Imports preserve the status of existing records. New records are drafts unless --publish is supplied.",
    "Photos are optional for drafts and required for --publish.",
  ].join("\n");
}

function parseArguments(argv) {
  const options = { commit: false, publish: false, draft: false, file: null };

  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (argument === "--commit") options.commit = true;
    else if (argument === "--publish") options.publish = true;
    else if (argument === "--draft") options.draft = true;
    else if (argument === "--file") options.file = argv[++index] ?? null;
    else if (argument === "--help" || argument === "-h") {
      process.stdout.write(`${usage()}\n`);
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${argument}\n\n${usage()}`);
    }
  }

  if (!options.file) throw new Error(`--file is required.\n\n${usage()}`);
  if (options.publish && options.draft)
    throw new Error("Use either --publish or --draft, not both.");
  return options;
}

function resolveMediaFile(configPath, file) {
  if (!file) return null;
  return isAbsolute(file) ? file : resolve(configPath, "..", file);
}

async function readImport(fileArgument) {
  const absolutePath = resolve(fileArgument);
  const raw = await readFile(absolutePath, "utf8");
  const parsed = importSchema.parse(JSON.parse(raw));
  const roomSlugs = new Set();

  for (const room of parsed.roomOptions) {
    if (roomSlugs.has(room.slug)) throw new Error(`Duplicate room option slug: ${room.slug}`);
    roomSlugs.add(room.slug);
  }

  const storagePaths = new Set();
  for (const media of parsed.media) {
    if (storagePaths.has(media.storagePath)) {
      throw new Error(`Duplicate media storagePath: ${media.storagePath}`);
    }
    storagePaths.add(media.storagePath);
    if (!media.storagePath.startsWith(`hotels/${parsed.hotel.slug}/`)) {
      throw new Error(
        `Media storagePath must begin with hotels/${parsed.hotel.slug}/: ${media.storagePath}`,
      );
    }
    if (media.storagePath.includes("..")) throw new Error("Media storagePath cannot contain '..'.");
    if (media.roomOptionSlug && !roomSlugs.has(media.roomOptionSlug)) {
      throw new Error(
        `Media references missing room option '${media.roomOptionSlug}': ${media.storagePath}`,
      );
    }

    const localPath = resolveMediaFile(absolutePath, media.file);
    if (localPath) {
      await access(localPath);
      if (!contentTypes[extname(localPath).toLowerCase()]) {
        throw new Error(`Unsupported media type: ${localPath}`);
      }
    }
  }

  if (!hasPhoto(parsed)) {
    process.stderr.write(
      "Warning: no hotel_photo or room_photo yet; this hotel can be imported as a draft but not published.\n",
    );
  }

  if (parsed.roomOptions.some((room) => room.connectingStatus === "unknown")) {
    process.stderr.write(
      "Warning: a room option has connectingStatus 'unknown'; keep the import in draft until verified.\n",
    );
  }

  return { absolutePath, data: parsed };
}

function hasPhoto(data) {
  return data.media.some((item) => item.kind === "hotel_photo" || item.kind === "room_photo");
}

function desiredStatus(existingStatus, options) {
  if (options.publish) return "published";
  if (options.draft) return "draft";
  return existingStatus ?? "draft";
}

function printSummary(data, options) {
  const action = options.commit ? "Import" : "Dry run";
  const requestedStatus = options.publish
    ? "publish"
    : options.draft
      ? "draft"
      : "preserve existing status; new records draft";

  process.stdout.write(
    [
      `${action}: ${data.hotel.name}`,
      `Destination: ${data.hotel.destinationSlug}`,
      `Hotel slug: ${data.hotel.slug}`,
      `Room options: ${data.roomOptions.length}`,
      `Media records: ${data.media.length}`,
      `Status: ${requestedStatus}`,
    ].join("\n") + "\n",
  );
}

async function uploadMedia(supabase, configPath, media) {
  if (!media.file) return;
  const localPath = resolveMediaFile(configPath, media.file);
  const contents = await readFile(localPath);
  const contentType = contentTypes[extname(localPath).toLowerCase()];
  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(media.storagePath, contents, {
    contentType,
    cacheControl: "3600",
    upsert: true,
  });

  if (error) throw new Error(`Could not upload ${media.file}: ${error.message}`);
  process.stdout.write(`Uploaded ${media.storagePath}\n`);
}

async function importHotel(configPath, data, options) {
  const supabaseUrl = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "A commit requires SUPABASE_URL (or VITE_SUPABASE_URL) and SUPABASE_SERVICE_ROLE_KEY.",
    );
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: destination, error: destinationError } = await supabase
    .from("destinations")
    .select("destination_id, name, country, slug, status")
    .eq("slug", data.hotel.destinationSlug)
    .maybeSingle();
  if (destinationError) throw destinationError;
  if (!destination) {
    throw new Error(`Destination '${data.hotel.destinationSlug}' does not exist in Supabase.`);
  }
  if (options.publish && destination.status !== "published") {
    throw new Error(
      `Destination '${destination.slug}' must be published before publishing a hotel.`,
    );
  }

  const { data: existingHotel, error: existingHotelError } = await supabase
    .from("hotels")
    .select("id, status")
    .eq("destination_id", destination.destination_id)
    .eq("slug", data.hotel.slug)
    .maybeSingle();
  if (existingHotelError) throw existingHotelError;

  // No match on destination + slug: look for a row with the same Google place_id
  // (usually a hidden row from the old spreadsheet) and update that one instead.
  let placeMatch = null;
  if (!existingHotel && data.hotel.placeId) {
    const { data: placeRows, error: placeError } = await supabase
      .from("hotels")
      .select("id, status, slug")
      .eq("place_id", data.hotel.placeId)
      .order("created_at", { ascending: true });
    if (placeError) throw placeError;
    if (placeRows.length > 1) {
      process.stderr.write(
        `Warning: ${placeRows.length} hotels share place_id ${data.hotel.placeId}; updating the oldest (${placeRows[0].id}).\n`,
      );
    }
    placeMatch = placeRows[0] ?? null;
    if (placeMatch) {
      process.stdout.write(`Matched existing hotel ${placeMatch.id} by place_id; updating it.\n`);
    }
  }
  const existingRow = existingHotel ?? placeMatch;

  const hotelRow = {
    destination_id: destination.destination_id,
    destination_slug: destination.slug,
    city: destination.name,
    country: destination.country,
    slug: data.hotel.slug,
    name: data.hotel.name,
    property_name: data.hotel.name,
    neighborhood: data.hotel.neighborhood,
    description: data.hotel.description ?? null,
    room_notes: data.hotel.description ?? null,
    booking_url: data.hotel.bookingUrl ?? null,
    website: data.hotel.bookingUrl ?? null,
    featured: data.hotel.featured,
    sort_order: data.hotel.sortOrder,
    last_verified_at: data.hotel.lastVerifiedAt ?? null,
    status: desiredStatus(existingRow?.status, options),
  };
  // Google details are only written when the import file has them, so an
  // existing value is never blanked out.
  if (data.hotel.placeId) hotelRow.place_id = data.hotel.placeId;
  if (data.hotel.address) hotelRow.address = data.hotel.address;
  if (data.hotel.lat != null) hotelRow.lat = data.hotel.lat;
  if (data.hotel.lng != null) hotelRow.lng = data.hotel.lng;
  if (data.hotel.phoneNumber) hotelRow.phone_number = data.hotel.phoneNumber;
  if (data.hotel.priceLevel != null) hotelRow.price_level = data.hotel.priceLevel;
  if (data.hotel.familyHighlights) hotelRow.family_highlights = data.hotel.familyHighlights;

  const hotelQuery = placeMatch
    ? supabase.from("hotels").update(hotelRow).eq("id", placeMatch.id)
    : supabase.from("hotels").upsert(hotelRow, { onConflict: "destination_id,slug" });
  const { data: savedHotel, error: hotelError } = await hotelQuery.select("id, status").single();
  if (hotelError) throw hotelError;

  const { data: existingRooms, error: existingRoomsError } = await supabase
    .from("room_options")
    .select("id, slug, status")
    .eq("hotel_id", savedHotel.id);
  if (existingRoomsError) throw existingRoomsError;
  const existingRoomBySlug = new Map(existingRooms.map((room) => [room.slug, room]));
  const roomRows = data.roomOptions.map((room) => ({
    hotel_id: savedHotel.id,
    slug: room.slug,
    room_type: room.roomType,
    max_occupancy: room.maxOccupancy,
    beds: room.beds,
    bathrooms: room.bathrooms ?? null,
    ...roomSizeColumn(room),
    connecting_status: room.connectingStatus,
    ...roomLayoutColumns(room),
    fifth_bed_details: room.fifthBedDetails,
    description: room.description ?? null,
    sort_order: room.sortOrder,
    last_verified_at: room.lastVerifiedAt ?? null,
    status: desiredStatus(existingRoomBySlug.get(room.slug)?.status, options),
  }));
  // PostgREST fills missing keys with null in heterogeneous bulk inserts.
  // Group matching columns so omitted layout fields retain database defaults
  // for new rooms and existing values when updating a room.
  const roomGroups = new Map();
  for (const row of roomRows) {
    const columns = Object.keys(row).sort().join(",");
    if (!roomGroups.has(columns)) roomGroups.set(columns, []);
    roomGroups.get(columns).push(row);
  }
  const savedRooms = [];
  for (const group of roomGroups.values()) {
    const { data: saved, error: roomError } = await supabase
      .from("room_options")
      .upsert(group, { onConflict: "hotel_id,slug" })
      .select("id, slug, status");
    if (roomError) throw roomError;
    savedRooms.push(...saved);
  }
  const roomIdBySlug = new Map(savedRooms.map((room) => [room.slug, room.id]));

  const storagePaths = data.media.map((item) => item.storagePath);
  if (!storagePaths.length) {
    process.stdout.write(
      `Imported ${data.hotel.name}: ${savedRooms.length} room option(s), no media yet, hotel status ${savedHotel.status}.\n`,
    );
    return;
  }
  const { data: existingMedia, error: existingMediaError } = await supabase
    .from("hotel_media")
    .select("storage_path, status")
    .in("storage_path", storagePaths);
  if (existingMediaError) throw existingMediaError;
  const existingMediaByPath = new Map(existingMedia.map((item) => [item.storage_path, item]));

  for (const media of data.media) await uploadMedia(supabase, configPath, media);

  const mediaRows = data.media.map((media) => ({
    hotel_id: savedHotel.id,
    room_option_id: media.roomOptionSlug ? roomIdBySlug.get(media.roomOptionSlug) : null,
    media_kind: media.kind,
    storage_path: media.storagePath,
    alt_text: media.altText,
    caption: media.caption ?? null,
    credit: media.credit ?? null,
    sort_order: media.sortOrder,
    last_verified_at: media.lastVerifiedAt ?? null,
    status: desiredStatus(existingMediaByPath.get(media.storagePath)?.status, options),
  }));
  const { error: mediaError } = await supabase
    .from("hotel_media")
    .upsert(mediaRows, { onConflict: "storage_path" });
  if (mediaError) throw mediaError;

  process.stdout.write(
    `Imported ${data.hotel.name}: ${savedRooms.length} room option(s), ${mediaRows.length} media record(s), hotel status ${savedHotel.status}.\n`,
  );

  // The website shows photos from the public bucket. Copy this hotel's
  // published photos there now (resized, one-year cache header). Drafts are not
  // copied; they stay private until the hotel is published.
  const PUBLIC_BUCKET = "hotel-photos";
  try {
    // Loaded here so a dry run does not need the image library (sharp).
    const { syncPublicPhotos } = await import("./lib/public-photos.mjs");
    const localOriginals = new Map(
      data.media
        .filter((media) => media.file)
        .map((media) => [media.storagePath, resolveMediaFile(configPath, media.file)]),
    );
    const result = await syncPublicPhotos(supabase, {
      commit: true,
      onlyPaths: storagePaths,
      localOriginals,
    });
    if (result.failed) throw new Error(`${result.failed} photo(s) could not be copied`);
    process.stdout.write(
      result.copied
        ? `Copied ${result.copied} published photo(s) to ${PUBLIC_BUCKET}.\n`
        : `No published photos to copy to ${PUBLIC_BUCKET} (drafts stay private).\n`,
    );
  } catch (error) {
    process.stderr.write(
      `The import was saved, but copying photos to ${PUBLIC_BUCKET} failed: ${describeError(error)}\n` +
        "Run `npm run photos:sync -- --commit` to finish.\n",
    );
    process.exitCode = 1;
  }
}

// Supabase returns plain error objects (not Error instances); print their fields
// so a failure says what went wrong instead of "[object Object]".
function describeError(error) {
  if (error instanceof Error && !error.code) return error.message;
  if (error && typeof error === "object") {
    const parts = [
      error.message,
      error.details,
      error.hint && `Hint: ${error.hint}`,
      error.code && `(code ${error.code})`,
    ];
    const text = parts.filter(Boolean).join(" ");
    return `Supabase error: ${text || JSON.stringify(error)}`;
  }
  return String(error);
}

try {
  const options = parseArguments(process.argv.slice(2));
  const { absolutePath, data } = await readImport(options.file);
  printSummary(data, options);
  if (options.publish && !hasPhoto(data)) {
    throw new Error("Add at least one hotel_photo or room_photo before publishing.");
  }
  if (!options.commit) {
    process.stdout.write("Validation passed. Nothing was written to Supabase.\n");
  } else {
    await importHotel(absolutePath, data, options);
  }
} catch (error) {
  if (error instanceof z.ZodError) {
    process.stderr.write(
      `Hotel import validation failed:\n${error.issues
        .map((issue) => `- ${issue.path.join(".")}: ${issue.message}`)
        .join("\n")}\n`,
    );
  } else {
    process.stderr.write(`${describeError(error)}\n`);
  }
  process.exitCode = 1;
}
