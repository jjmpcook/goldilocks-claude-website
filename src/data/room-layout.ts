import type { Hotel, RoomOption } from "./listing-types.ts";

export const layoutLabels = {
  shared: "Shared room",
  one_bedroom: "One bedroom + living area",
  two_bedroom: "Two-bedroom suite",
  three_bedroom: "Three-bedroom suite",
  connecting: "Connecting rooms",
  adjoining: "Adjoining rooms",
  corridor: "Rooms off a corridor",
  unknown: "Layout not verified",
} as const;
export type RoomLayout = keyof typeof layoutLabels;

export function roomLayout(room: RoomOption): RoomLayout {
  if (room.connectingStatus === "corridor") return "corridor";
  if (room.connectingStatus === "adjoining") return "adjoining";
  if (room.connectingStatus === "connecting") return "connecting";
  if (!["single_unit", "not_connecting"].includes(room.connectingStatus)) return "unknown";
  const bedrooms = room.enclosedBedrooms;
  if (bedrooms == null) return "unknown";
  if (bedrooms >= 3) return "three_bedroom";
  if (bedrooms === 2) return "two_bedroom";
  if (bedrooms === 1 && (room.additionalSleepingSpaces ?? 0) >= 1) return "one_bedroom";
  if (bedrooms === 0) return "shared";
  return "unknown";
}

/** Null means unverified, rather than a confirmed absence of separate sleeping space. */
export function hasSeparateBedrooms(room: RoomOption): boolean | null {
  if (room.connectingStatus === "adjoining") return false;
  if (room.connectingStatus === "connecting" && room.connectionGuarantee !== "guaranteed")
    return null;
  if (!["single_unit", "not_connecting", "connecting"].includes(room.connectingStatus)) return null;
  if (room.enclosedBedrooms == null) return null;
  if (room.enclosedBedrooms >= 2) return true;
  if (room.enclosedBedrooms === 0) return false;
  return room.additionalSleepingSpaces == null ? null : room.additionalSleepingSpaces >= 1;
}

export function connectionDescription(room: RoomOption): string {
  if (["not_connecting", "single_unit"].includes(room.connectingStatus)) return "Not applicable";
  if (room.connectingStatus === "adjoining")
    return "No interior connection; separate hallway entrances";
  if (room.connectingStatus !== "connecting") return "Connection not verified";
  if (room.connectionGuarantee === "guaranteed") return "Interior connection guaranteed";
  if (room.connectionGuarantee === "request_only")
    return "Interior connection on request; not guaranteed";
  return "Interior connection; booking guarantee not verified";
}

export function sleepingDescription(room: RoomOption): string {
  if (room.sleepingArrangement) return room.sleepingArrangement;
  switch (roomLayout(room)) {
    case "shared":
      return "Beds share one open sleeping space.";
    case "one_bedroom":
      return "An enclosed bedroom and a separate living area with a sleeping place.";
    case "two_bedroom":
      return "Two enclosed bedrooms within one suite.";
    case "three_bedroom":
      return `${room.enclosedBedrooms} enclosed bedrooms within one suite.`;
    case "connecting":
      return "Separate hotel rooms joined by an interior door.";
    case "adjoining":
      return "Separate rooms accessed through the hotel hallway.";
    default:
      return "Enclosed bedrooms and additional sleeping spaces need verification.";
  }
}

const numberWords = ["Zero", "One", "Two", "Three", "Four", "Five", "Six"];

/** Separate hotel rooms in a connecting setup: one more than the interior doors we know of, at least two. */
function connectedRoomCount(room: RoomOption): number {
  const doors = room.sleepingSpaces?.filter((space) => space.connectsToNext).length ?? 0;
  return Math.max(2, doors + 1);
}

/** Short setup name, e.g. "Two-bedroom suite" or "Two connecting rooms". Null when the layout is unverified. */
export function setupLabel(room: RoomOption): string | null {
  const layout = roomLayout(room);
  if (layout === "unknown") return null;
  if (layout === "connecting") {
    const count = connectedRoomCount(room);
    return `${numberWords[count] ?? count} connecting rooms`;
  }
  // A "family suite" with two bedrooms is better described as that, than as a generic suite.
  if (layout === "two_bedroom" && /family suite/i.test(room.roomType)) {
    return "Two-bedroom family suite";
  }
  return layoutLabels[layout];
}

/** The "At a glance" setup line. Derived from the verified fields, never stored. */
export function setupAndConnection(room: RoomOption): string | null {
  if (room.connectingStatus === "corridor") return "Rooms off a corridor · Direct door unconfirmed";
  const label = setupLabel(room);
  const parts: string[] = [];
  if (label) parts.push(label);
  if (["single_unit", "not_connecting"].includes(room.connectingStatus)) {
    parts.push("one private entrance");
  } else if (room.connectingStatus === "connecting") {
    parts.push(
      room.connectionGuarantee === "guaranteed"
        ? "interior door, guaranteed"
        : "interior door, guarantee to confirm",
    );
  } else if (room.connectingStatus === "adjoining") {
    parts.push("separate hallway entrances");
  }
  return parts.length > 0 ? parts.join(" · ") : null;
}

export function bathroomText(room: RoomOption): string | null {
  if (room.bathroomSummary) return room.bathroomSummary;
  if (room.bathrooms == null) return null;
  return `${room.bathrooms} ${room.bathrooms === 1 ? "bathroom" : "bathrooms"}`;
}

/** Hero line under the hotel name. */
export function heroSummary(rooms: RoomOption[]): string | null {
  if (rooms.length === 0) return null;
  const capacities = rooms.map((room) => room.maxOccupancy);
  const min = Math.min(...capacities);
  const max = Math.max(...capacities);
  const sleeps = min === max ? `Sleeps ${min}` : `Sleeps ${min}–${max}`;
  const [only] = rooms;
  if (only && rooms.length === 1) {
    const label = setupLabel(only);
    return label ? `${label} · ${sleeps}` : sleeps;
  }
  return `${rooms.length} family setups · ${sleeps}`;
}

export type RoomFilters = { occupancy: number; separateBedrooms: boolean };
export const defaultRoomFilters: RoomFilters = { occupancy: 5, separateBedrooms: false };
export function matchingRooms(rooms: RoomOption[], filters: RoomFilters): RoomOption[] {
  return rooms.filter(
    (room) =>
      room.maxOccupancy >= filters.occupancy &&
      (!filters.separateBedrooms || hasSeparateBedrooms(room) === true),
  );
}

/** Project the matching option into the existing listing summary, never another room's capacity. */
export function filterHotels(hotels: Hotel[], filters: RoomFilters): Hotel[] {
  return hotels.flatMap((hotel) => {
    const rooms = matchingRooms(hotel.roomOptions, filters);
    const primary = rooms[0];
    return primary
      ? [
          {
            ...hotel,
            roomOptions: rooms,
            roomType: primary.roomType,
            fitNote: `Sleeps ${primary.maxOccupancy} · ${primary.fifthBedDetails}`,
          },
        ]
      : [];
  });
}
