import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import type {
  Destination,
  Hotel,
  HotelMedia,
  ListingsPayload,
  RoomOption,
  SleepingSpace,
} from "@/data/listing-types";
import { corridorRoom, corridorCopy, corridorPhoto, hasListingAccess } from "@/data/corridor-rooms";
import mediaDimensions from "@/data/media-dimensions.json";
import { supabase } from "@/integrations/supabase/client";
import type { Json, Tables } from "@/integrations/supabase/types";

type DestinationRow = Tables<"destinations">;
type HotelRow = Tables<"hotels">;
type RoomOptionRow = Tables<"room_options">;
type HotelMediaRow = Tables<"hotel_media">;

// Published photos are served from the public "hotel-photos" bucket so their
// URLs never change and browsers and the CDN can cache them for a year. The
// originals (and drafts) stay in the private "listing-media" bucket;
// scripts/sync-hotel-photos.mjs makes the resized public copies at the same paths.
const PUBLIC_MEDIA_BUCKET = "hotel-photos";

// Pixel sizes of the public copies, written by the sync script, so <img> tags
// can reserve their space. A photo that is not listed yet just has no size.
const dimensionsByPath = mediaDimensions as Record<string, number[] | undefined>;

function publicMediaUrl(path: string) {
  return supabase.storage.from(PUBLIC_MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
}

function optionalPublicMediaUrl(path: string | null) {
  return path ? publicMediaUrl(path) : null;
}

/** Keep in step with thumbPath() in scripts/lib/public-photos.mjs. */
function thumbPath(path: string) {
  return `${path.replace(/\.[^./]+$/, "")}.thumb.jpg`;
}

// Destination posters live in public/images/destinations/<slug>.jpg (1024x1536) so
// they are always uploaded with the site. Don't import them from src/assets here:
// this module only runs on the server, so Vite would not ship imported images to
// browsers. Keys must match `destinations.slug` in Supabase. A slug listed here wins
// over `poster_artwork_path`; one that isn't falls back to Storage.
const POSTER_SLUGS = [
  "paris",
  "new-york",
  "london",
  "san-francisco",
  "tokyo",
  "kyoto-beyond-tokyo",
  "italian-countryside",
  "english-scottish-countryside",
  "spain",
  "california",
  "caribbean",
  "mountain-west-ranches",
  "hawaii",
  "mexico",
];

const posterArtworkBySlug: Record<string, string> = Object.fromEntries(
  POSTER_SLUGS.map((slug) => [slug, `/images/destinations/${slug}.jpg`]),
);

function publicCopy(value: string) {
  return value.replaceAll(" — ", ": ").replaceAll("—", "-");
}

function fifthBedCopy(value: string) {
  return publicCopy(value).replace(
    /floor plan verified for a family of 5\+/i,
    "Connecting floor plan for a family of five or more",
  );
}

function hotelSummary(value: string | null) {
  if (!value) return null;
  if (/reference layout shown on the Goldilocks List homepage/i.test(value)) return null;
  return publicCopy(value);
}

function textList(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string" && item.trim() !== "")
    : [];
}

function optionalText(value: unknown): string | null {
  return typeof value === "string" && value.trim() !== "" ? publicCopy(value) : null;
}

/** The jsonb column is hand-imported, so read it defensively and drop anything malformed. */
function mapSleepingSpaces(value: Json | null | undefined): SleepingSpace[] | null {
  if (!Array.isArray(value)) return null;
  const spaces = value.flatMap((item): SleepingSpace[] => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return [];
    const raw: Record<string, unknown> = item;
    const name = optionalText(raw["name"]);
    if (!name) return [];
    return [
      {
        name,
        note: optionalText(raw["note"]),
        beds: textList(raw["beds"]).map(publicCopy),
        bedsAlt: textList(raw["bedsAlt"]).map(publicCopy),
        extraBeds: textList(raw["extraBeds"]).map(publicCopy),
        bathroom: optionalText(raw["bathroom"]),
        detail: optionalText(raw["detail"]),
        connectsToNext: raw["connectsToNext"] === true,
      },
    ];
  });
  return spaces.length > 0 ? spaces : null;
}

function mapRoomOption(row: RoomOptionRow): RoomOption {
  return {
    id: row.id,
    slug: row.slug,
    roomType: row.room_type,
    maxOccupancy: row.max_occupancy,
    beds: row.beds,
    bathrooms: row.bathrooms,
    bathroomSummary: optionalText(row.bathroom_summary),
    sleepingSpaces: mapSleepingSpaces(row.sleeping_spaces),
    sizeSqFt: row.size_sq_ft ?? null,
    connectingStatus: row.connecting_status,
    enclosedBedrooms: row.enclosed_bedrooms ?? null,
    additionalSleepingSpaces: row.additional_sleeping_spaces ?? null,
    connectionGuarantee:
      row.connection_guarantee === "guaranteed" || row.connection_guarantee === "request_only"
        ? row.connection_guarantee
        : "unknown",
    sleepingArrangement: row.sleeping_arrangement ?? null,
    fifthBedDetails: fifthBedCopy(row.fifth_bed_details),
    description: row.description ? publicCopy(row.description) : null,
    lastVerifiedAt: row.last_verified_at,
  };
}

function mapMedia(row: HotelMediaRow): HotelMedia | null {
  // Only images are copied to the public bucket; a PDF has nothing to show here.
  if (
    !/\.(jpe?g|png|webp)$/i.test(row.storage_path) ||
    !["hotel_photo", "room_photo", "floor_plan"].includes(row.media_kind)
  ) {
    return null;
  }

  const size = dimensionsByPath[row.storage_path];

  return {
    id: row.id,
    roomOptionId: row.room_option_id,
    kind: row.media_kind as HotelMedia["kind"],
    url: publicMediaUrl(row.storage_path),
    thumbUrl: row.media_kind === "floor_plan" ? null : publicMediaUrl(thumbPath(row.storage_path)),
    width: size?.[0] ?? null,
    height: size?.[1] ?? null,
    altText: publicCopy(row.alt_text),
    caption: row.caption ? publicCopy(row.caption) : null,
    credit: row.credit ? publicCopy(row.credit) : null,
  };
}

function fitNote(room: RoomOption | undefined) {
  if (!room) return "Family-room details coming soon";
  return `Sleeps ${room.maxOccupancy} · ${room.fifthBedDetails}`;
}

function groupByHotel<T extends { hotel_id: string }>(rows: T[]) {
  const grouped = new Map<string, T[]>();
  for (const row of rows) {
    grouped.set(row.hotel_id, [...(grouped.get(row.hotel_id) ?? []), row]);
  }
  return grouped;
}

function mapHotel(
  row: HotelRow,
  destination: DestinationRow,
  roomRows: RoomOptionRow[],
  mediaRows: HotelMediaRow[],
): Hotel {
  const roomOptions = roomRows.map((raw) => {
    const room = mapRoomOption(raw);
    return corridorRoom(destination.slug, row.slug, room.slug) &&
      ["connecting", "unknown"].includes(room.connectingStatus)
      ? corridorCopy(room)
      : room;
  });
  const corridorIds = new Set(
    roomOptions.filter((room) => room.connectingStatus === "corridor").map((room) => room.id),
  );
  const media = mediaRows
    .map((item) => mapMedia(item))
    .filter((item): item is HotelMedia => item !== null)
    .map((item) =>
      item.roomOptionId && corridorIds.has(item.roomOptionId) ? corridorPhoto(item) : item,
    );
  const primaryRoom = roomOptions[0];
  const primaryImage =
    media.find((item) => item.kind === "hotel_photo") ??
    media.find((item) => item.kind === "room_photo");
  const reviewedAt =
    row.last_verified_at ?? roomOptions.find((room) => room.lastVerifiedAt)?.lastVerifiedAt ?? null;

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    city: destination.slug,
    destinationName: destination.name,
    neighborhood: publicCopy(row.neighborhood),
    summary: hotelSummary(row.description),
    bookingUrl: row.booking_url,
    featured: row.featured,
    roomType: primaryRoom?.roomType ?? "Family-room details coming soon",
    fitNote: fitNote(primaryRoom),
    imageUrl: primaryImage?.url ?? null,
    thumbUrl: primaryImage?.thumbUrl ?? null,
    priceLevel:
      row.price_level && row.price_level >= 1 && row.price_level <= 5 ? row.price_level : null,
    familyHighlights: (row.family_highlights ?? [])
      .map((item) =>
        row.slug === "pavillon-faubourg-saint-germain" &&
        corridorIds.size &&
        /two connecting rooms|Suite \+ Deluxe configuration/.test(item)
          ? "The Family Junior Suite and Family Suite each include a Deluxe Room across a small hallway."
          : publicCopy(item.trim()),
      )
      .filter(Boolean),
    roomOptions,
    media,
    lastVerifiedAt: reviewedAt,
    researchBasis:
      row.slug === "1-hotel-san-francisco" || reviewedAt ? "researched" : "research_in_progress",
  };
}

export function isPublishableHotel(hotel: Hotel) {
  const room = hotel.roomOptions[0];
  if (!hotel.imageUrl || !room) return false;
  if (!room.roomType.trim() || !room.beds.trim() || room.maxOccupancy < 1) return false;
  return hasListingAccess(room.connectingStatus, corridorRoom(hotel.city, hotel.slug, room.slug));
}

async function loadPublishedListings(includeUnready = false): Promise<ListingsPayload> {
  const [destinationResult, hotelResult, roomResult, mediaResult] = await Promise.all([
    supabase
      .from("destinations")
      .select("*")
      .eq("status", "published")
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true }),
    supabase
      .from("hotels")
      .select("*")
      .eq("status", "published")
      .order("sort_order", { ascending: true })
      .order("name", { ascending: true }),
    supabase
      .from("room_options")
      .select("*")
      .eq("status", "published")
      .order("sort_order", { ascending: true }),
    supabase
      .from("hotel_media")
      .select("*")
      .eq("status", "published")
      .order("sort_order", { ascending: true }),
  ]);

  if (destinationResult.error) throw destinationResult.error;
  if (hotelResult.error) throw hotelResult.error;
  if (roomResult.error) throw roomResult.error;
  if (mediaResult.error) throw mediaResult.error;

  const publishedDestinationIds = new Set(destinationResult.data.map((row) => row.destination_id));
  const publishedHotels = hotelResult.data.filter(
    (row): row is HotelRow & { destination_id: string } =>
      Boolean(row.destination_id && publishedDestinationIds.has(row.destination_id)),
  );
  const publishedHotelIds = new Set(publishedHotels.map((row) => row.id));
  const roomRows = roomResult.data.filter((row) => publishedHotelIds.has(row.hotel_id));
  const roomIds = new Set(roomRows.map((row) => row.id));
  const mediaRows = mediaResult.data.filter(
    (row) =>
      publishedHotelIds.has(row.hotel_id) &&
      (!row.room_option_id || roomIds.has(row.room_option_id)),
  );
  const destinationById = new Map(destinationResult.data.map((row) => [row.destination_id, row]));
  const roomsByHotel = groupByHotel(roomRows);
  const mediaByHotel = groupByHotel(mediaRows);
  const candidateHotels = publishedHotels.flatMap((row) => {
    const destination = destinationById.get(row.destination_id);
    if (!destination) return [];
    return [
      mapHotel(row, destination, roomsByHotel.get(row.id) ?? [], mediaByHotel.get(row.id) ?? []),
    ];
  });
  const hotels = includeUnready ? candidateHotels : candidateHotels.filter(isPublishableHotel);
  const hotelCountByDestination = new Map<string, number>();
  for (const hotel of hotels) {
    const destination = destinationResult.data.find((entry) => entry.slug === hotel.city);
    if (!destination) continue;
    hotelCountByDestination.set(
      destination.destination_id,
      (hotelCountByDestination.get(destination.destination_id) ?? 0) + 1,
    );
  }

  const destinations: Destination[] = destinationResult.data.map((row) => ({
    id: row.destination_id,
    slug: row.slug,
    name: row.name,
    country: row.country ?? "",
    note: row.description ? publicCopy(row.description) : `The family-room edit for ${row.name}.`,
    windowNote: publicCopy(row.window_note),
    image: optionalPublicMediaUrl(row.artwork_path),
    homeImage: optionalPublicMediaUrl(row.home_artwork_path),
    icon: optionalPublicMediaUrl(row.icon_artwork_path),
    posterImage: posterArtworkBySlug[row.slug] ?? optionalPublicMediaUrl(row.poster_artwork_path),
    block: row.theme_class,
    homeBlock: row.home_theme_class,
    hotels: hotelCountByDestination.get(row.destination_id) ?? 0,
    lastVerifiedAt: row.last_verified_at,
  }));

  return { destinations, hotels };
}

export const getPublishedListings = createServerFn({ method: "GET" }).handler(() =>
  loadPublishedListings(),
);

export const getPublishedSitemapEntries = createServerFn({
  method: "GET",
}).handler(async () => {
  const listings = await loadPublishedListings();

  return {
    destinations: listings.destinations.map((destination) => destination.slug),
    hotels: listings.hotels.map((hotel) => ({
      destinationSlug: hotel.city,
      hotelSlug: hotel.slug,
    })),
  };
});

export const getPublishedDestinations = createServerFn({
  method: "GET",
}).handler(async () => {
  const listings = await loadPublishedListings();
  return listings.destinations;
});

export const getPublishedDestination = createServerFn({ method: "GET" })
  .validator(
    z.object({
      slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    }),
  )
  .handler(async ({ data }) => {
    const listings = await loadPublishedListings();
    const destination = listings.destinations.find((entry) => entry.slug === data.slug);

    if (!destination) return null;

    return {
      destination,
      navigationDestinations: listings.destinations,
      hotels: listings.hotels.filter((hotel) => hotel.city === destination.slug),
    };
  });

export const getPublishedHotel = createServerFn({ method: "GET" })
  .validator(
    z.object({
      citySlug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
      hotelSlug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    }),
  )
  .handler(async ({ data }) => {
    const listings = await loadPublishedListings(process.env["NODE_ENV"] !== "production");
    const destination = listings.destinations.find((entry) => entry.slug === data.citySlug);
    const hotel = listings.hotels.find(
      (entry) => entry.city === data.citySlug && entry.slug === data.hotelSlug,
    );

    if (!destination || !hotel) return null;

    return {
      destination,
      hotel,
      navigationDestinations: listings.destinations,
    };
  });
