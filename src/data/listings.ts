import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import californiaPoster from "@/assets/california-poster-brand.jpg";
import caribbeanPoster from "@/assets/caribbean-poster-brand.jpg";
import englishScottishCountrysidePoster from "@/assets/english-scottish-countryside-poster-brand.jpg";
import hawaiiPoster from "@/assets/hawaii-poster-brand.jpg";
import italianCountrysidePoster from "@/assets/italian-countryside-poster-brand.jpg";
import kyotoBeyondTokyoPoster from "@/assets/kyoto-beyond-tokyo-poster-brand.jpg";
import londonPoster from "@/assets/london-poster-brand.jpg";
import mexicoPoster from "@/assets/mexico-poster-brand.jpg";
import mountainWestRanchesPoster from "@/assets/mountain-west-ranches-poster-brand.jpg";
import newYorkPoster from "@/assets/new-york-poster-brand.jpg";
import parisPoster from "@/assets/paris-poster-brand.jpg";
import sanFranciscoPoster from "@/assets/san-francisco-poster-brand.jpg";
import spainPoster from "@/assets/spain-poster-brand.jpg";
import tokyoPoster from "@/assets/tokyo-poster-brand.jpg";
import type {
  Destination,
  Hotel,
  HotelMedia,
  ListingsPayload,
  RoomOption,
} from "@/data/listing-types";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

type DestinationRow = Tables<"destinations">;
type HotelRow = Tables<"hotels">;
type RoomOptionRow = Tables<"room_options">;
type HotelMediaRow = Tables<"hotel_media">;

const MEDIA_BUCKET = "listing-media";
// Public editorial images are embedded in prerendered HTML. Keep their signed
// URLs valid across long-lived static deployments instead of expiring hourly.
const SIGNED_URL_TTL_SECONDS = 60 * 60 * 24 * 365 * 10;

// Destination posters are self-hosted under src/assets as `<slug>-poster-brand.jpg`
// (1024x1536). Keys must match `destinations.slug` in Supabase. A slug listed here
// wins over `poster_artwork_path`; one that isn't falls back to Storage.
const posterArtworkBySlug: Record<string, string> = {
  paris: parisPoster,
  "new-york": newYorkPoster,
  london: londonPoster,
  "san-francisco": sanFranciscoPoster,
  tokyo: tokyoPoster,
  "kyoto-beyond-tokyo": kyotoBeyondTokyoPoster,
  "italian-countryside": italianCountrysidePoster,
  "english-scottish-countryside": englishScottishCountrysidePoster,
  spain: spainPoster,
  california: californiaPoster,
  caribbean: caribbeanPoster,
  "mountain-west-ranches": mountainWestRanchesPoster,
  hawaii: hawaiiPoster,
  mexico: mexicoPoster,
};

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

function destinationStoragePaths(row: DestinationRow) {
  return [
    row.artwork_path,
    row.home_artwork_path,
    row.icon_artwork_path,
    row.poster_artwork_path,
  ].filter((path): path is string => Boolean(path));
}

async function signStoragePaths(paths: string[]) {
  const uniquePaths = [...new Set(paths)];
  if (!uniquePaths.length) return new Map<string, string>();

  const { data, error } = await supabase.storage
    .from(MEDIA_BUCKET)
    .createSignedUrls(uniquePaths, SIGNED_URL_TTL_SECONDS);

  if (error) throw error;

  return new Map(
    uniquePaths.flatMap((path, index) => {
      const signedUrl = data[index]?.signedUrl;
      return signedUrl ? [[path, signedUrl] as const] : [];
    }),
  );
}

function mapRoomOption(row: RoomOptionRow): RoomOption {
  return {
    id: row.id,
    slug: row.slug,
    roomType: row.room_type,
    maxOccupancy: row.max_occupancy,
    beds: row.beds,
    bathrooms: row.bathrooms,
    connectingStatus: row.connecting_status,
    fifthBedDetails: fifthBedCopy(row.fifth_bed_details),
    description: row.description ? publicCopy(row.description) : null,
    lastVerifiedAt: row.last_verified_at,
  };
}

function mapMedia(row: HotelMediaRow, signedUrls: Map<string, string>): HotelMedia | null {
  const url = signedUrls.get(row.storage_path);
  if (!url || !["hotel_photo", "room_photo", "floor_plan"].includes(row.media_kind)) {
    return null;
  }

  return {
    id: row.id,
    roomOptionId: row.room_option_id,
    kind: row.media_kind as HotelMedia["kind"],
    url,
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
  signedUrls: Map<string, string>,
): Hotel {
  const roomOptions = roomRows.map(mapRoomOption);
  const media = mediaRows
    .map((item) => mapMedia(item, signedUrls))
    .filter((item): item is HotelMedia => item !== null);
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
    priceLevel:
      row.price_level && row.price_level >= 1 && row.price_level <= 5 ? row.price_level : null,
    familyHighlights: (row.family_highlights ?? [])
      .map((item) => publicCopy(item.trim()))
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
  if (!room.connectingStatus.trim() || /not_confirmed|unknown|tbd/i.test(room.connectingStatus)) {
    return false;
  }
  return true;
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
  const signedUrls = await signStoragePaths([
    ...destinationResult.data.flatMap(destinationStoragePaths),
    ...mediaRows.map((row) => row.storage_path),
  ]);
  const destinationById = new Map(destinationResult.data.map((row) => [row.destination_id, row]));
  const roomsByHotel = groupByHotel(roomRows);
  const mediaByHotel = groupByHotel(mediaRows);
  const candidateHotels = publishedHotels.flatMap((row) => {
    const destination = destinationById.get(row.destination_id);
    if (!destination) return [];
    return [
      mapHotel(
        row,
        destination,
        roomsByHotel.get(row.id) ?? [],
        mediaByHotel.get(row.id) ?? [],
        signedUrls,
      ),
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
    image: row.artwork_path ? (signedUrls.get(row.artwork_path) ?? null) : null,
    homeImage: row.home_artwork_path ? (signedUrls.get(row.home_artwork_path) ?? null) : null,
    icon: row.icon_artwork_path ? (signedUrls.get(row.icon_artwork_path) ?? null) : null,
    posterImage:
      posterArtworkBySlug[row.slug] ??
      (row.poster_artwork_path ? (signedUrls.get(row.poster_artwork_path) ?? null) : null),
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
