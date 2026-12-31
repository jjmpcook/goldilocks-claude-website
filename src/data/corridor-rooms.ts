import type { HotelMedia, RoomOption } from "./listing-types.ts";

// An editorial classification for documented corridor access. The database only
// records the door status, which cannot distinguish these from incomplete listings.
export function corridorRoom(city: string, hotel: string, room: string) {
  if (city !== "paris") return false;
  return (
    (hotel === "pavillon-des-lettres" && room === "family-rooms") ||
    (hotel === "pavillon-faubourg-saint-germain" &&
      (room === "family-junior-suite" || room === "family-suite"))
  );
}

export function hasListingAccess(status: string, corridor: boolean) {
  return (
    (status === "unknown" && corridor) ||
    (Boolean(status.trim()) && !/not_confirmed|unknown|tbd/i.test(status))
  );
}

// Apply before building summaries, room cards, filters or structured data.
// Older published records still assert a direct door in several separate fields.
export function corridorCopy(room: RoomOption): RoomOption {
  const three = room.slug === "family-rooms";
  const junior = room.slug === "family-junior-suite";
  const arrangement = three
    ? "One Deluxe Room and two Superior Rooms open onto a corridor. Each has its own bathroom."
    : junior
      ? "A small hallway links the Junior Suite and the Deluxe Room. The Junior Suite has a rollaway bed."
      : "A small hallway links the Suite and the Deluxe Room. The Suite has a separate room with a pull-out sofa bed.";
  return {
    ...room,
    // The Family Suite brochure and detailed plan disagree. Use the lower
    // limit for the directory and guest filter until the hotel confirms.
    maxOccupancy: room.slug === "family-suite" ? Math.min(room.maxOccupancy, 5) : room.maxOccupancy,
    roomType: three ? "Family Rooms (three rooms off a corridor)" : room.roomType,
    connectingStatus: "corridor",
    connectionGuarantee: "unknown",
    beds: room.beds.replace(
      "connecting to a Deluxe Room",
      "across a small hallway from a Deluxe Room",
    ),
    sleepingSpaces:
      room.sleepingSpaces?.map((space) => ({ ...space, connectsToNext: false })) ?? null,
    sleepingArrangement: three
      ? "Each room has a king bed, with twin beds available on request."
      : arrangement,
    description:
      arrangement + " Ask the hotel whether your family has exclusive use of the hallway.",
  };
}

export function corridorPhoto(photo: HotelMedia): HotelMedia {
  const clean = (text: string) =>
    text
      .replace("connecting rooms off a private corridor", "rooms off a corridor")
      .replace("two connecting rooms", "two rooms off a hallway")
      .replace("The connecting Deluxe Room", "The Deluxe Room");
  return {
    ...photo,
    caption: photo.caption && clean(photo.caption),
    altText: clean(photo.altText),
  };
}
