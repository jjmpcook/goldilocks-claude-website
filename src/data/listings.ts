import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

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
const SIGNED_URL_TTL_SECONDS = 60 * 60;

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
    fifthBedDetails: row.fifth_bed_details,
    description: row.description,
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
    altText: row.alt_text,
    caption: row.caption,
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

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    city: destination.slug,
    destinationName: destination.name,
    neighborhood: row.neighborhood,
    summary: row.description,
    bookingUrl: row.booking_url,
    featured: row.featured,
    roomType: primaryRoom?.roomType ?? "Family-room details coming soon",
    fitNote: fitNote(primaryRoom),
    imageUrl: primaryImage?.url ?? null,
    roomOptions,
    media,
    lastVerifiedAt: row.last_verified_at,
  };
}

async function loadPublishedListings(): Promise<ListingsPayload> {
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
  const hotelCountByDestination = new Map<string, number>();

  for (const hotel of publishedHotels) {
    hotelCountByDestination.set(
      hotel.destination_id,
      (hotelCountByDestination.get(hotel.destination_id) ?? 0) + 1,
    );
  }

  const destinations: Destination[] = destinationResult.data.map((row) => ({
    id: row.destination_id,
    slug: row.slug,
    name: row.name,
    country: row.country ?? "",
    note: row.description ?? `The family-room edit for ${row.name}.`,
    windowNote: row.window_note,
    image: row.artwork_path ? (signedUrls.get(row.artwork_path) ?? null) : null,
    homeImage: row.home_artwork_path ? (signedUrls.get(row.home_artwork_path) ?? null) : null,
    icon: row.icon_artwork_path ? (signedUrls.get(row.icon_artwork_path) ?? null) : null,
    posterImage: row.poster_artwork_path ? (signedUrls.get(row.poster_artwork_path) ?? null) : null,
    block: row.theme_class,
    homeBlock: row.home_theme_class,
    hotels: hotelCountByDestination.get(row.destination_id) ?? 0,
    lastVerifiedAt: row.last_verified_at,
  }));
  const destinationById = new Map(destinationResult.data.map((row) => [row.destination_id, row]));
  const roomsByHotel = groupByHotel(roomRows);
  const mediaByHotel = groupByHotel(mediaRows);
  const hotels = publishedHotels.flatMap((row) => {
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

  return { destinations, hotels };
}

export const getPublishedListings = createServerFn({ method: "GET" }).handler(
  loadPublishedListings,
);

export const getPublishedDestinations = createServerFn({ method: "GET" }).handler(async () => {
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
    const listings = await loadPublishedListings();
    const destination = listings.destinations.find((entry) => entry.slug === data.citySlug);
    const hotel = listings.hotels.find(
      (entry) => entry.city === data.citySlug && entry.slug === data.hotelSlug,
    );

    if (!destination || !hotel) return null;

    return { destination, hotel, navigationDestinations: listings.destinations };
  });
