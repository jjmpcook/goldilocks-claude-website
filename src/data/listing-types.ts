export type Destination = {
  id: string;
  slug: string;
  name: string;
  country: string;
  note: string;
  windowNote: string;
  image: string | null;
  homeImage: string | null;
  icon: string | null;
  posterImage: string | null;
  block: string;
  homeBlock: string;
  hotels: number;
  lastVerifiedAt: string | null;
};

/** One place people sleep within a room option (a bedroom, a living room, a connecting room). */
export type SleepingSpace = {
  name: string;
  /** Short grey note under the name, e.g. "Off the entrance hall". */
  note?: string | null;
  /** Main bed choices, joined with "or" (e.g. ["King"]). */
  beds: string[];
  /** Alternative to `beds`, shown after "or" (e.g. ["2 twins"]). */
  bedsAlt?: string[];
  /** Extra beds, shown as blush tags (e.g. ["Rollaway"]). */
  extraBeds?: string[];
  bathroom?: string | null;
  /** Optional grey line under the bathroom. */
  detail?: string | null;
  /** True draws the "interior connecting door" rule after this space. */
  connectsToNext?: boolean;
};

export type RoomOption = {
  id: string;
  slug: string;
  roomType: string;
  maxOccupancy: number;
  beds: string;
  bathrooms: number | null;
  /** Free-text bathroom summary, e.g. "2 full baths + powder room". Falls back to the count. */
  bathroomSummary?: string | null;
  /** Where everyone sleeps, space by space. Null until the hotel's layout is confirmed. */
  sleepingSpaces?: SleepingSpace[] | null;
  /** Total size of the room or setup in square feet (null when unknown). */
  sizeSqFt: number | null;
  connectingStatus: string;
  enclosedBedrooms?: number | null;
  additionalSleepingSpaces?: number | null;
  connectionGuarantee?: "guaranteed" | "request_only" | "unknown";
  sleepingArrangement?: string | null;
  fifthBedDetails: string;
  description: string | null;
  lastVerifiedAt: string | null;
};

export type HotelMedia = {
  id: string;
  roomOptionId: string | null;
  kind: "hotel_photo" | "room_photo" | "floor_plan";
  url: string;
  /** 320px square thumbnail for photos (not floor plans). The file may be missing; fall back to `url`. */
  thumbUrl?: string | null;
  /** Pixel size of the image at `url`, when known. */
  width?: number | null;
  height?: number | null;
  altText: string;
  caption: string | null;
  /** Photo credit, e.g. "Photo courtesy of Pavillon de la Reine". Show small, apart from the caption. */
  credit: string | null;
};

export type Hotel = {
  id: string;
  slug: string;
  name: string;
  city: string;
  destinationName: string;
  neighborhood: string;
  summary: string | null;
  bookingUrl: string | null;
  featured: boolean;
  roomType: string;
  fitNote: string;
  imageUrl: string | null;
  /** 320px square thumbnail of `imageUrl` for list rows. The file may be missing; fall back to `imageUrl`. */
  thumbUrl?: string | null;
  /** 1–5, shown as $–$$$$$. Per night for the family setup, refundable rate before tax (USD): $ under 1,000, $$ 1,000–2,000, $$$ 2,000–3,500, $$$$ 3,500–6,000, $$$$$ 6,000+. */
  priceLevel: number | null;
  /** Short family-friendly feature highlights (kids' club, cots, babysitting...). */
  familyHighlights: string[];
  roomOptions: RoomOption[];
  media: HotelMedia[];
  lastVerifiedAt: string | null;
  researchBasis: "research_in_progress" | "researched" | "personally_visited";
};

export type ListingsPayload = {
  destinations: Destination[];
  hotels: Hotel[];
};
