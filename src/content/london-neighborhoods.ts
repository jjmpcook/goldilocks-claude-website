import type { CityArea } from "../data/city-areas.ts";

type LondonNeighborhood = CityArea & {
  intro: string;
  roomTip: string;
  // The four bases in the comparison table in Where to Stay in London with Kids.
  map?: { label: string; x: number; y: number };
};

export const londonNeighborhoods: LondonNeighborhood[] = [
  {
    id: "south-kensington",
    name: "South Kensington",
    map: { label: "South Kensington", x: 22, y: 82 },
    match: /south kensington/i,
    blurb: "Museum mornings and a short trip back for a nap.",
    intro:
      "Start with the blue whale at the Natural History Museum. If everyone still has energy after lunch, try the Science Museum or the V&A. Staying here makes it easy to save a whole museum for tomorrow.",
    roomTip:
      "If the children are excited about bunk beds, check the age limits for each bunk. At the Ampersand, compare the Science Family Suite with the suite that connects to a Deluxe Room.",
  },
  {
    id: "covent-garden-and-the-strand",
    name: "Covent Garden & the Strand",
    map: { label: "Covent Garden", x: 71, y: 49 },
    match: /covent garden|seven dials|\bstrand\b/i,
    blurb: "West End shows and the London Transport Museum.",
    intro:
      "Take the kids to see the old buses at the London Transport Museum, then leave time for the street performers in the piazza. If you have theatre tickets, check the walk back from the theatre before you choose a hotel.",
    roomTip:
      "For a late return from a show, ask whether the fifth bed can be made up before you get back. At the Savoy, check the bedroom layout and permitted ages in the Two-Bedroom Family Room.",
  },
  {
    id: "mayfair",
    name: "Mayfair",
    map: { label: "Mayfair", x: 40, y: 38 },
    match: /mayfair|park lane/i,
    blurb: "Green Park picnics and walks to Buckingham Palace.",
    intro:
      "Choose the Green Park side of Mayfair for a walk through the trees to Buckingham Palace. If your family would rather spend an afternoon in Hyde Park, start with addresses on the Park Lane side.",
    roomTip:
      "For two rooms with an inside door, ask for the exact pair on your confirmation. At Brown’s, check which bed the fifth guest will use and whether the rate includes it.",
  },
  {
    id: "kings-cross-and-st-pancras",
    name: "King’s Cross & St Pancras",
    map: { label: "King’s Cross", x: 66, y: 21 },
    match: /king['’]?s cross|st\.? pancras/i,
    blurb: "Early trains, late arrivals and luggage in tow.",
    intro:
      "A morning train is a good reason to sleep near the station. Check whether you leave from King’s Cross or St Pancras, then trace the walk from the hotel entrance with all your bags in mind.",
    roomTip:
      "For a one-night stop, ask for the extra bed to be ready on arrival. Check the suite’s sleeping arrangement and allow time to get from your room to the right departure hall.",
  },
  {
    id: "westminster-and-st-james",
    name: "Westminster & St James’s",
    match: /westminster|whitehall|st\.? james['’]?s|haymarket/i,
    blurb: "Parliament, Big Ben and a break in St James’s Park.",
    intro:
      "Give Parliament a morning of its own, then follow the river or take a picnic to St James’s Park. For a show near Haymarket, compare the walk back to St James’s with the one to Westminster.",
    roomTip:
      "If a park break doubles as nap time for the youngest, look for a bedroom door that lets everyone else use the sitting area.",
  },
  {
    id: "soho-and-fitzrovia",
    name: "Soho & Fitzrovia",
    match: /soho|fitzrovia/i,
    blurb: "Regent Street toy shopping and West End evenings.",
    intro:
      "Try Hamleys early in the day and leave the afternoon free for a matinee. Look south of Oxford Street for Soho or north for Fitzrovia, especially if you’re also planning a British Museum day.",
    roomTip:
      "If bedtime comes before the West End crowds head home, ask which way the children’s room faces and whether your family category is available away from the street.",
  },
  {
    id: "knightsbridge-and-belgravia",
    name: "Knightsbridge & Belgravia",
    match: /knightsbridge|belgravia/i,
    blurb: "Hyde Park walks and a stop at Harrods.",
    intro:
      "Pair a morning in Hyde Park with a visit to Harrods. If you’re bringing a stroller, compare the hotel’s route to a park entrance with the walk to the shops.",
    roomTip:
      "Check how much of the sitting area remains once the sofa bed opens. Ask for a floor plan if you’ll also need space for a crib.",
  },
  {
    id: "kensington",
    name: "Kensington",
    match: /kensington/i,
    blurb: "Kensington Palace and a long afternoon in the gardens.",
    intro:
      "Start at Kensington Palace and let the children set the pace through Kensington Gardens. If you’ll spend more time at the science and natural history museums, compare South Kensington too.",
    roomTip:
      "For a longer stay, compare a residence with a suite. Check the kitchen facilities and whether you can reach the bathroom without walking through the children’s bedroom.",
  },
  {
    id: "holborn-and-the-city",
    name: "Holborn & the City",
    match: /city of london|holborn|bishopsgate/i,
    blurb: "The British Museum, St Paul’s and the Thames.",
    intro:
      "Choose Holborn for a morning at the British Museum. Farther east, the City suits a day around St Paul’s Cathedral and the riverside. Check your route from the actual hotel, since these addresses cover quite a stretch of London.",
    roomTip:
      "For a family splitting into two rooms, confirm who can sleep in each one and whether the connecting door is guaranteed for your dates.",
  },
];

export const londonNeighborhoodPaths = londonNeighborhoods.map(
  ({ id }) => `/destinations/london/neighborhoods/${id}`,
);
