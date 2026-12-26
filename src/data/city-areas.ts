import type { Hotel } from "@/data/listing-types";

/**
 * Areas used to split a destination page's hotel list into sections.
 * A hotel joins the first area whose `match` pattern fits its neighborhood
 * (or whose `slugs` list names it). Hotels that match no area are shown
 * last under "More in <city>", so a new hotel never disappears from the page.
 * Destinations without an entry here keep the single list.
 */
export type CityArea = {
  id: string;
  name: string;
  blurb: string;
  match: RegExp;
  slugs?: string[];
};

export const CITY_AREAS: Record<string, CityArea[]> = {
  tokyo: [
    {
      id: "asakusa-ueno-skytree",
      name: "Asakusa, Ueno & Skytree",
      blurb: "Old Tokyo: Senso-ji temple, Ueno Zoo and its museums, and Tokyo Skytree.",
      match: /asakusa|ueno|okachimachi|inaricho|kinshicho|sumida|ryogoku|skytree|oshiage/i,
    },
    {
      id: "tokyo-station-nihonbashi-ginza",
      name: "Tokyo Station, Nihonbashi & Ginza",
      blurb:
        "Bullet trains from Tokyo Station, Ginza for shopping, and a direct train line to Tokyo Disney.",
      match:
        /tokyo station|nihonbashi|nihombashi|ningyocho|suitengumae|ginza|shintomicho|hatchobori|marunouchi|otemachi|kyobashi/i,
    },
    {
      id: "shinjuku-shibuya-ikebukuro",
      name: "Shinjuku, Shibuya & Ikebukuro",
      blurb:
        "Tokyo's big west-side hubs, with Sunshine City's aquarium and the Pokémon Center in Ikebukuro.",
      match: /shinjuku|shibuya|ikebukuro|mejiro|bunkyo|harajuku|omotesando|ebisu/i,
    },
    {
      id: "akasaka-roppongi",
      name: "Akasaka & Roppongi",
      blurb: "Quieter streets close to Roppongi and the Imperial Palace.",
      match: /akasaka|roppongi|azabu|toranomon|minato|gotanda|shinagawa/i,
    },
  ],
  london: [
    {
      id: "mayfair-st-james",
      name: "Mayfair & St James's",
      blurb:
        "Classic London between Hyde Park and Green Park, a short walk from Buckingham Palace and Piccadilly.",
      match: /mayfair|park lane|st\.? james['’]?s(?! park)|haymarket|piccadilly|marylebone/i,
    },
    {
      id: "westminster",
      name: "Westminster",
      blurb:
        "Big Ben, Westminster Abbey and St James's Park on the doorstep, with the London Eye just across the river.",
      match: /westminster|whitehall|victoria|pimlico|st\.? james['’]?s park/i,
    },
    {
      id: "soho-covent-garden-fitzrovia",
      name: "Soho, Covent Garden & Fitzrovia",
      blurb:
        "Theatreland, Covent Garden's street performers and Hamleys toy shop, with the British Museum close by.",
      match: /soho|covent garden|fitzrovia|bloomsbury|leicester square|seven dials|strand/i,
    },
    {
      id: "knightsbridge-south-kensington",
      name: "Knightsbridge & South Kensington",
      blurb:
        "The Natural History, Science and V&A museums, Hyde Park and Harrods, all within walking distance.",
      match: /knightsbridge|kensington|chelsea|belgravia/i,
    },
    {
      id: "city-holborn-kings-cross",
      name: "The City, Holborn & King's Cross",
      blurb:
        "The Tower of London, Tower Bridge and St Paul's Cathedral, plus the Eurostar at St Pancras.",
      match:
        /city of london|holborn|king['’]?s cross|st\.? pancras|bishopsgate|shoreditch|clerkenwell|southwark|bankside/i,
    },
  ],
};

export type HotelAreaGroup = {
  id: string;
  name: string;
  blurb: string | null;
  hotels: Hotel[];
};

/** Splits hotels into their city's areas, in the configured order. Returns null
 * for a destination with no areas configured. Empty areas are left out. */
export function groupHotelsByArea(
  citySlug: string,
  cityName: string,
  hotels: Hotel[],
): HotelAreaGroup[] | null {
  const areas = CITY_AREAS[citySlug];
  if (!areas?.length) return null;

  const groups: HotelAreaGroup[] = areas.map((area) => ({
    id: area.id,
    name: area.name,
    blurb: area.blurb,
    hotels: [],
  }));
  const other: HotelAreaGroup = {
    id: "more",
    name: `More in ${cityName}`,
    blurb: null,
    hotels: [],
  };

  for (const hotel of hotels) {
    const index = areas.findIndex(
      (area) => area.slugs?.includes(hotel.slug) || area.match.test(hotel.neighborhood ?? ""),
    );
    (index === -1 ? other : groups[index]).hotels.push(hotel);
  }

  return [...groups, other].filter((group) => group.hotels.length > 0);
}
