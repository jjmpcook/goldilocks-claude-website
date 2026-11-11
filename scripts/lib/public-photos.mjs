// Shared logic for the public, cacheable copy of published listing photos.
//
// Originals stay in the private "listing-media" bucket. Everything attached to
// a published record is resized, re-encoded and copied to the public
// "hotel-photos" bucket at the same path, with a one-year cache header. The
// website only ever links to the public copy.
//
// Used by scripts/sync-hotel-photos.mjs (everything) and
// scripts/import-hotel.mjs (just the hotel being imported).

import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, extname, isAbsolute, join, resolve } from "node:path";

import sharp from "sharp";

export const PRIVATE_BUCKET = "listing-media";
export const PUBLIC_BUCKET = "hotel-photos";
export const CACHE_CONTROL = "31536000"; // one year, in seconds
export const DIMENSIONS_FILE = "src/data/media-dimensions.json";

const PHOTO_MAX_PX = 1600;
const FLOOR_PLAN_MAX_PX = 2000; // floor plans keep more pixels so small text stays readable
const THUMB_PX = 320;
const JPEG_QUALITY = 80;
const PAGE_SIZE = 1000;

const CONTENT_TYPES = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

/** Keep in step with thumbPath() in src/data/listings.ts. */
export function thumbPath(path) {
  return `${path.replace(/\.[^./]+$/, "")}.thumb.jpg`;
}

function isThumbPath(path) {
  return path.endsWith(".thumb.jpg");
}

function hasThumb(kind) {
  return kind === "hotel_photo" || kind === "room_photo";
}

export function formatBytes(bytes) {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

async function selectAll(supabase, table, columns, statusFilter = true) {
  const rows = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    let query = supabase.from(table).select(columns);
    if (statusFilter) query = query.eq("status", "published");
    // A stable order keeps pages from overlapping or skipping rows.
    const { data, error } = await query
      .order(columns.split(",")[0].trim(), { ascending: true })
      .range(from, from + PAGE_SIZE - 1);
    if (error) throw error;
    rows.push(...data);
    if (data.length < PAGE_SIZE) return rows;
  }
}

/**
 * Every storage path the public site is allowed to show: artwork for published
 * destinations, plus media that is published on a published hotel in a
 * published destination (and, if tied to a room, a published room). This is the
 * same rule as the "Published listing media is publicly readable" policy on the
 * private bucket.
 */
export async function loadPublishedMedia(supabase) {
  const [destinations, hotels, rooms, media] = await Promise.all([
    selectAll(
      supabase,
      "destinations",
      "destination_id, artwork_path, home_artwork_path, icon_artwork_path, poster_artwork_path",
    ),
    selectAll(supabase, "hotels", "id, destination_id"),
    selectAll(supabase, "room_options", "id, hotel_id"),
    selectAll(supabase, "hotel_media", "id, hotel_id, room_option_id, media_kind, storage_path"),
  ]);

  const destinationIds = new Set(destinations.map((row) => row.destination_id));
  const hotelIds = new Set(
    hotels.filter((row) => destinationIds.has(row.destination_id)).map((row) => row.id),
  );
  const roomIds = new Set(rooms.filter((row) => hotelIds.has(row.hotel_id)).map((row) => row.id));

  const wanted = new Map();
  for (const row of destinations) {
    for (const path of [
      row.artwork_path,
      row.home_artwork_path,
      row.icon_artwork_path,
      row.poster_artwork_path,
    ]) {
      if (path) wanted.set(path, { path, kind: "destination_artwork" });
    }
  }
  for (const row of media) {
    if (!hotelIds.has(row.hotel_id)) continue;
    if (row.room_option_id && !roomIds.has(row.room_option_id)) continue;
    wanted.set(row.storage_path, { path: row.storage_path, kind: row.media_kind });
  }
  return [...wanted.values()].sort((a, b) => a.path.localeCompare(b.path));
}

/**
 * Map of storage path -> original file on this computer, read from the hotel
 * import files under `directory` (each media entry has a `file` and a
 * `storagePath`). Using these instead of downloading from Supabase keeps the
 * sync from spending Storage egress.
 */
export async function findLocalOriginals(directory) {
  const originals = new Map();
  let names;
  try {
    names = await readdir(resolve(directory), { recursive: true });
  } catch {
    return originals;
  }
  for (const name of names) {
    if (!name.endsWith(".json") || name.split(/[\\/]/).pop().startsWith("_")) continue;
    const jsonPath = join(resolve(directory), name);
    let parsed;
    try {
      parsed = JSON.parse(await readFile(jsonPath, "utf8"));
    } catch {
      continue;
    }
    for (const media of Array.isArray(parsed?.media) ? parsed.media : []) {
      if (!media?.file || !media?.storagePath) continue;
      const file = isAbsolute(media.file) ? media.file : resolve(dirname(jsonPath), media.file);
      try {
        if ((await stat(file)).isFile()) originals.set(media.storagePath, file);
      } catch {
        // The photo is not on this computer; it will be downloaded instead.
      }
    }
  }
  return originals;
}

/** Every object path in a bucket (Storage lists one folder at a time). */
export async function listAllObjects(supabase, bucket, prefix = "") {
  const paths = [];
  for (let offset = 0; ; offset += PAGE_SIZE) {
    const { data, error } = await supabase.storage.from(bucket).list(prefix, {
      limit: PAGE_SIZE,
      offset,
      sortBy: { column: "name", order: "asc" },
    });
    if (error) throw error;
    for (const entry of data) {
      const path = prefix ? `${prefix}/${entry.name}` : entry.name;
      // Folders come back without an id.
      if (entry.id === null) paths.push(...(await listAllObjects(supabase, bucket, path)));
      else paths.push(path);
    }
    if (data.length < PAGE_SIZE) return paths;
  }
}

/**
 * Resize and re-encode one image. Returns the bytes to upload and their pixel
 * size. If the result would be no smaller and the image already fits, the
 * original bytes are kept.
 */
export async function optimizeImage(original, { path, kind }) {
  const extension = extname(path).toLowerCase();
  const contentType = CONTENT_TYPES[extension];
  if (!contentType) return null; // PDFs and anything else are not shown as images

  const maxPx = kind === "floor_plan" ? FLOOR_PLAN_MAX_PX : PHOTO_MAX_PX;
  const metadata = await sharp(original, { failOn: "none" }).metadata();
  // EXIF orientations 5-8 mean the photo is stored on its side.
  const sideways = (metadata.orientation ?? 1) >= 5;
  const sourceWidth = (sideways ? metadata.height : metadata.width) ?? 0;
  const sourceHeight = (sideways ? metadata.width : metadata.height) ?? 0;

  let pipeline = sharp(original, { failOn: "none" })
    .rotate() // apply EXIF orientation, then drop the metadata
    .resize({ width: maxPx, height: maxPx, fit: "inside", withoutEnlargement: true });
  if (extension === ".png") pipeline = pipeline.png({ compressionLevel: 9 });
  else if (extension === ".webp") pipeline = pipeline.webp({ quality: JPEG_QUALITY });
  else pipeline = pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true });

  const { data, info } = await pipeline.toBuffer({ resolveWithObject: true });
  const alreadyFits = sourceWidth <= maxPx && sourceHeight <= maxPx;
  if (alreadyFits && data.length >= original.length) {
    return { contents: original, contentType, width: sourceWidth, height: sourceHeight };
  }
  return { contents: data, contentType, width: info.width, height: info.height };
}

async function makeThumbnail(original) {
  return sharp(original, { failOn: "none" })
    .rotate()
    .resize({ width: THUMB_PX, height: THUMB_PX, fit: "cover" })
    .jpeg({ quality: 75, mozjpeg: true })
    .toBuffer();
}

async function readDimensions() {
  try {
    return JSON.parse(await readFile(resolve(DIMENSIONS_FILE), "utf8"));
  } catch {
    return {};
  }
}

async function writeDimensions(dimensions) {
  const lines = Object.keys(dimensions)
    .sort()
    .map((path) => `  ${JSON.stringify(path)}: [${dimensions[path][0]}, ${dimensions[path][1]}]`);
  const body = lines.length ? `{\n${lines.join(",\n")}\n}\n` : "{}\n";
  await writeFile(resolve(DIMENSIONS_FILE), body);
}

async function upload(supabase, path, contents, contentType) {
  const { error } = await supabase.storage.from(PUBLIC_BUCKET).upload(path, contents, {
    contentType,
    cacheControl: CACHE_CONTROL,
    upsert: true,
  });
  if (error) throw new Error(`Could not upload ${path} to ${PUBLIC_BUCKET}: ${error.message}`);
}

/**
 * Copy published media into the public bucket.
 *
 * options.commit    false (default) only reports; true uploads.
 * options.force     redo files that are already in the public bucket.
 * options.prune     also remove public files that are no longer published.
 * options.onlyPaths limit the run to these storage paths (used by the importer).
 * options.localOriginals Map of storage path -> local file to read instead of downloading.
 * options.log       function that receives each progress line.
 */
export async function syncPublicPhotos(supabase, options = {}) {
  const { commit = false, force = false, prune = false, onlyPaths = null } = options;
  const localOriginals = options.localOriginals ?? new Map();
  const log = options.log ?? ((line) => process.stdout.write(`${line}\n`));

  const published = await loadPublishedMedia(supabase);
  const only = onlyPaths ? new Set(onlyPaths) : null;
  const wanted = only ? published.filter((item) => only.has(item.path)) : published;
  // The importer passes a short list, so there is no need to walk the whole bucket for it.
  const existing = new Set(only && !prune ? [] : await listAllObjects(supabase, PUBLIC_BUCKET));
  const dimensions = await readDimensions();

  const totals = {
    copied: 0,
    skipped: 0,
    unsupported: 0,
    failed: 0,
    downloaded: 0,
    before: 0,
    after: 0,
  };

  for (const item of wanted) {
    const needsThumb = hasThumb(item.kind);
    const upToDate =
      !force &&
      !only &&
      existing.has(item.path) &&
      (!needsThumb || existing.has(thumbPath(item.path))) &&
      Boolean(dimensions[item.path]);
    if (upToDate) {
      totals.skipped += 1;
      continue;
    }

    if (!CONTENT_TYPES[extname(item.path).toLowerCase()]) {
      totals.unsupported += 1;
      log(`  skip   ${item.path} (not an image; left in the private bucket only)`);
      continue;
    }

    try {
      let original;
      const localFile = localOriginals.get(item.path);
      if (localFile) {
        original = await readFile(localFile);
      } else {
        const { data: blob, error } = await supabase.storage
          .from(PRIVATE_BUCKET)
          .download(item.path);
        if (error) throw new Error(error.message || "download failed");
        original = Buffer.from(await blob.arrayBuffer());
        totals.downloaded += 1;
      }
      const optimized = await optimizeImage(original, item);
      if (!optimized) throw new Error("unsupported image type");

      const thumbnail = needsThumb ? await makeThumbnail(original) : null;
      if (commit) {
        await upload(supabase, item.path, optimized.contents, optimized.contentType);
        if (thumbnail) await upload(supabase, thumbPath(item.path), thumbnail, "image/jpeg");
        dimensions[item.path] = [optimized.width, optimized.height];
      }

      totals.copied += 1;
      totals.before += original.length;
      totals.after += optimized.contents.length;
      log(
        `  ${commit ? "copied" : "would copy"} ${item.path}  ${formatBytes(original.length)} -> ` +
          `${formatBytes(optimized.contents.length)}  (${optimized.width}x${optimized.height})` +
          (thumbnail ? `  + thumbnail ${formatBytes(thumbnail.length)}` : ""),
      );
    } catch (error) {
      totals.failed += 1;
      log(`  FAILED ${item.path}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  let stale = [];
  if (prune && !only) {
    const keep = new Set(published.map((item) => item.path));
    for (const item of published) if (hasThumb(item.kind)) keep.add(thumbPath(item.path));
    stale = [...existing].filter((path) => !keep.has(path)).sort();
    for (const path of stale) {
      log(`  ${commit ? "removed" : "would remove"} ${path} (no longer published)`);
      if (!isThumbPath(path)) delete dimensions[path];
    }
    if (commit && stale.length) {
      for (let index = 0; index < stale.length; index += 100) {
        const { error } = await supabase.storage
          .from(PUBLIC_BUCKET)
          .remove(stale.slice(index, index + 100));
        if (error) throw new Error(`Could not remove stale public photos: ${error.message}`);
      }
    }
  }

  if (commit) await writeDimensions(dimensions);
  return { ...totals, published: published.length, considered: wanted.length, stale: stale.length };
}
