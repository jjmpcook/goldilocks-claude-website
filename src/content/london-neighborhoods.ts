import type { CityArea } from "../data/city-areas.ts";

type LondonNeighborhood = CityArea & {
  intro: string;
  // Centers of the clickable illustrations, in percentages of each map.
  map: { x: number; y: number; phoneX: number; phoneY: number; tilt: number };
};

export const londonNeighborhoods: LondonNeighborhood[] = [
  {
    id: "south-kensington",
    name: "South Kensington",
    map: { x: 20, y: 78, phoneX: 17, phoneY: 81, tilt: -4 },
    match: /south kensington/i,
    blurb: "Museum mornings and a short trip back for a nap.",
    intro:
      "This is London’s museum quarter, with the Natural History Museum, Science Museum and V&A within a few minutes’ walk of each other. White terraces and garden squares make the streets around them feel calm, and there are plenty of casual places to eat near the Tube station. It suits families who like to see one museum in the morning, rest, and go back out. Hyde Park and Kensington Gardens are a walk to the north.",
  },
  {
    id: "covent-garden-and-the-strand",
    name: "Covent Garden & the Strand",
    map: { x: 68, y: 44, phoneX: 70, phoneY: 51.8, tilt: 3 },
    match: /covent garden|seven dials|\bstrand\b/i,
    blurb: "West End shows and the London Transport Museum.",
    intro:
      "Covent Garden is lively from morning until after the theatres close. Children can climb aboard old buses at the London Transport Museum and watch street performers in the piazza, and many West End shows are close enough to walk home from. Trafalgar Square and the river are nearby too. It’s a good fit for older children and theatre lovers, though light sleepers may notice the evening crowds.",
  },
  {
    id: "mayfair",
    name: "Mayfair",
    map: { x: 39, y: 38, phoneX: 42, phoneY: 36.5, tilt: -4 },
    match: /mayfair|park lane/i,
    blurb: "Green Park picnics and walks to Buckingham Palace.",
    intro:
      "Mayfair is polished and central, with quieter streets than you’d expect so close to Piccadilly. Its best feature for families is the green space on either side: Green Park leads toward Buckingham Palace, and Hyde Park has room to run, playgrounds and boats on the Serpentine in season. Regent Street’s toy shops are at the eastern edge. Restaurants here lean formal, so plan ahead for easy family dinners.",
  },
  {
    id: "kings-cross-and-st-pancras",
    name: "King’s Cross & St Pancras",
    map: { x: 72, y: 15, phoneX: 72, phoneY: 12, tilt: 3 },
    match: /king['’]?s cross|st\.? pancras/i,
    blurb: "Early trains, late arrivals and luggage in tow.",
    intro:
      "Once mainly a place to change trains, King’s Cross now has car-free squares, canal paths and a good choice of casual restaurants. Children can run through the Granary Square fountains on a warm day and visit Platform 9¾ in the station. With Eurostar at St Pancras and six Tube lines, it’s especially practical for families arriving with luggage or adding Paris to the trip. The main sights are a Tube ride away.",
  },
  {
    id: "westminster-and-st-james",
    name: "Westminster & St James’s",
    map: { x: 56, y: 76, phoneX: 58, phoneY: 79.5, tilt: 2 },
    match: /westminster|whitehall|st\.? james['’]?s|haymarket/i,
    blurb: "Parliament, Big Ben and a break in St James’s Park.",
    intro:
      "This is the London children recognize from books: Big Ben, Westminster Abbey and Buckingham Palace, all within walking distance. St James’s Park sits in the middle, with a playground, a lake and resident pelicans that are usually fed around 2:30pm. It works well for a first visit, when you want to see the landmarks early and on foot. Streets near Parliament get crowded by day, while St James’s is quieter in the evening.",
  },
  {
    id: "soho-and-fitzrovia",
    name: "Soho & Fitzrovia",
    map: { x: 54, y: 21, phoneX: 35, phoneY: 15, tilt: -4 },
    match: /soho|fitzrovia/i,
    blurb: "Regent Street toy shopping and West End evenings.",
    intro:
      "These neighbors sit on either side of Oxford Street and feel quite different. Soho is busy and loud at night, with theatres, Chinatown and dinner options for almost any eater. Fitzrovia, to the north, is calmer and closer to the British Museum. Hamleys toy shop is on Regent Street nearby. The area suits families with older children or teens who want to walk to shows, shops and supper.",
  },
  {
    id: "knightsbridge-and-belgravia",
    name: "Knightsbridge & Belgravia",
    map: { x: 37, y: 64, phoneX: 32, phoneY: 59.5, tilt: 3 },
    match: /knightsbridge|belgravia/i,
    blurb: "Hyde Park walks and a stop at Harrods.",
    intro:
      "Knightsbridge pairs big-name shopping with Hyde Park, so an hour in Harrods can be followed by an hour outdoors. The Serpentine and the park’s playgrounds are close by, and the South Kensington museums are within walking distance of its western side. Belgravia is more residential, with white terraces, garden squares and quiet evenings. It’s a comfortable base for families who want a calm place to come back to.",
  },
  {
    id: "kensington",
    name: "Kensington",
    map: { x: 11, y: 49, phoneX: 15, phoneY: 40, tilt: -4 },
    match: /kensington/i,
    blurb: "Kensington Palace and a long afternoon in the gardens.",
    intro:
      "Kensington feels like a neighborhood where families live, with a useful high street for groceries, pharmacies and simple dinners. Kensington Palace and its gardens are the main draw, along with the Diana Memorial Playground, which reopened in 2026 with a new pirate ship. Holland Park is another good place to run around. It’s a little farther from the West End, which many families will happily trade for space and quiet, especially on a longer stay.",
  },
  {
    id: "holborn-and-the-city",
    name: "Holborn & the City",
    map: { x: 89, y: 31, phoneX: 83, phoneY: 32, tilt: -3 },
    match: /city of london|holborn|bishopsgate/i,
    blurb: "The British Museum, St Paul’s and the Thames.",
    intro:
      "This stretch runs from the British Museum in the west to St Paul’s and the Tower of London in the east. History-minded children have plenty to explore, including the new London Museum at Smithfield, which is free. Holborn is handy for both Covent Garden and Bloomsbury. The City is busy on weekdays and much quieter at weekends, when some restaurants close, so check what’s open near where you’re staying.",
  },
];
