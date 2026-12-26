import landmarks from "@/assets/city-landmarks.svg?no-inline";
import londonLandmarks from "@/assets/london-landmarks.svg?no-inline";
import { cityMaps, type HotelPin } from "@/content/city-maps";
import pins from "@/content/london-hotel-pins.json";
import { londonStreets } from "@/content/london-streets";
import { groupHotelsByArea, type HotelAreaGroup } from "@/data/city-areas";
import type { Destination, Hotel } from "@/data/listing-types";

const londonPins: Record<string, Record<string, HotelPin>> = pins;

// Load just the URLs into the bundle. Fetch the selected SVG on zoom.
const sheets = import.meta.glob<string>(
  ["/src/assets/london-streets/*.svg", "/src/assets/city-maps/*/*.svg"],
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);
export function streetPlan(city: string, id: string) {
  const folder = city === "london" ? "london-streets" : `city-maps/${city}`;
  return sheets[`/src/assets/${folder}/${id}.svg`];
}

export function landmark(city: string, id: string) {
  return `${city === "london" ? londonLandmarks : landmarks}#${id}`;
}

export function areaDetails(city: string, id: string) {
  return city === "london"
    ? { plan: londonStreets[id], pins: londonPins[id] }
    : cityMaps[city]?.areas.find((area) => area.id === id);
}

// The street maps can be more local than the editorial groupings in the hotel list.
export function mapGroups({ slug, name }: Destination, hotels: Hotel[]): HotelAreaGroup[] {
  if (slug === "london") return groupHotelsByArea(slug, name, hotels) ?? [];
  return (cityMaps[slug]?.areas ?? [])
    .map(({ id, name, blurb, pins }) => ({
      id,
      name,
      blurb,
      hotels: hotels.filter((hotel) => Object.hasOwn(pins, hotel.slug)),
    }))
    .filter((group) => group.hotels.length);
}
