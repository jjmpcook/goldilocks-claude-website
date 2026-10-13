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

export type RoomOption = {
  id: string;
  slug: string;
  roomType: string;
  maxOccupancy: number;
  beds: string;
  bathrooms: number | null;
  connectingStatus: string;
  fifthBedDetails: string;
  description: string | null;
  lastVerifiedAt: string | null;
};

export type HotelMedia = {
  id: string;
  roomOptionId: string | null;
  kind: "hotel_photo" | "room_photo" | "floor_plan";
  url: string;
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
