// Street plans use the same north-up 1000 × 840 coordinate system as the hotel pins.
// Road and station positions from OpenStreetMap via OpenFreeMap. Captions are
// offset for legibility. The last coordinate on street labels is the angle.
type StreetPlan = {
  landmark: [x: number, y: number, name: string];
  stations: [name: string, x: number, y: number, dx?: number, dy?: number][];
  labels: [name: string, x: number, y: number, angle: number][];
  sketches: [name: string, x: number, y: number][];
};

export const londonStreets: Record<string, StreetPlan> = {
  "south-kensington": {
    landmark: [479, 235, "Natural History Museum"],
    stations: [["South Kensington", 698, 497]],
    labels: [
      ["Queen’s Gate", 249, 186, 82],
      ["Cromwell Road", 127, 366, -7],
      ["Exhibition Rd", 642, 187, 83],
      ["V&A", 815, 205, -5],
      ["Harrington Rd", 438, 511, -9],
      ["Old Brompton Rd", 231, 757, -30],
      ["Fulham Rd", 824, 701, -42],
    ],
    sketches: [
      ["trees", 158, 295],
      ["swifts", 710, 100],
      ["lamp", 569, 713],
      ["dog", 704, 624],
      ["cycle", 71, 568],
      ["tree", 111, 267],
      ["trees", 888, 345],
    ],
  },
  "covent-garden-and-the-strand": {
    landmark: [419, 355, "Covent Garden Market"],
    stations: [
      ["Embankment", 447, 772, -67, -33],
      ["Temple", 893, 432],
      ["Covent Garden", 333, 223, -70, -40],
    ],
    labels: [
      ["Long Acre", 205, 317, -32],
      ["Drury Lane", 539, 163, 34],
      ["Strand", 380, 559, -35],
      ["Aldwych", 728, 227, -18],
      ["River Thames", 629, 683, -27],
      ["Trafalgar Square", 115, 660, -5],
      ["St Martin’s Ln", 179, 485, 83],
    ],
    sketches: [
      ["trees", 233, 638],
      ["tree", 296, 757],
      ["cycle", 85, 410],
      ["lamp", 769, 366],
      ["swifts", 530, 761],
      ["trees", 857, 134],
    ],
  },
  mayfair: {
    landmark: [727, 667, "St James’s"],
    stations: [
      ["Bond Street", 311, 135, -59],
      ["Green Park", 565, 597, 4],
    ],
    labels: [
      ["Park Lane", 173, 576, 55],
      ["Regent St", 713, 248, 61],
      ["Oxford St", 715, 43, -9],
      ["Piccadilly", 385, 734, -37],
      ["The Mall", 813, 793, -34],
      ["Mount St", 366, 340, -16],
      ["Hyde Park", 111, 672, 6],
    ],
    sketches: [
      ["trees", 75, 782],
      ["trees", 505, 726],
      ["tree", 207, 765],
      ["swifts", 817, 147],
      ["cycle", 909, 551],
      ["dog", 646, 796],
      ["lamp", 296, 500],
    ],
  },
  "kings-cross-and-st-pancras": {
    landmark: [357, 370, "St Pancras International"],
    stations: [["King’s Cross", 532, 512, 34]],
    labels: [
      ["York Way", 617, 317, -87],
      ["Goods Way", 493, 133, -22],
      ["Regent’s Canal", 787, 81, 6],
      ["British Library", 201, 551, -6],
      ["Euston Rd", 252, 738, -32],
      ["Pentonville Rd", 799, 469, -8],
      ["Gray’s Inn Rd", 759, 636, 64],
    ],
    sketches: [
      ["trees", 144, 308],
      ["dog", 90, 376],
      ["cycle", 848, 589],
      ["swifts", 709, 191],
      ["tree", 915, 326],
      ["trees", 609, 697],
      ["lamp", 176, 776],
    ],
  },
  "westminster-and-st-james": {
    landmark: [659, 622, "Houses of Parliament"],
    stations: [["Embankment", 785, 237]],
    labels: [
      ["The Mall", 319, 433, -34],
      ["Victoria St", 312, 753, -13],
      ["St James’s Park", 403, 500, -10],
      ["Strand", 789, 81, -35],
      ["River Thames", 835, 449, -69],
      ["Whitehall", 649, 364, 79],
      ["Trafalgar Square", 636, 192, -3],
      ["Piccadilly", 165, 216, -32],
    ],
    sketches: [
      ["tree", 201, 482],
      ["trees", 278, 522],
      ["tree", 508, 437],
      ["eye", 927, 340],
      ["cycle", 107, 329],
      ["dog", 488, 552],
      ["swifts", 85, 738],
      ["lamp", 517, 271],
    ],
  },
  "soho-and-fitzrovia": {
    landmark: [227, 387, "Fitzrovia"],
    stations: [["Tottenham Court Rd", 819, 429]],
    labels: [
      ["Mortimer St", 196, 149, -26],
      ["Oxford Street", 374, 443, -10],
      ["Newman St", 485, 351, 65],
      ["Tottenham Court Rd", 773, 239, 62],
      ["Soho Square", 669, 535, -8],
      ["Broadwick St", 374, 740, -24],
      ["Greek St", 825, 745, 62],
    ],
    sketches: [
      ["trees", 104, 556],
      ["swifts", 592, 299],
      ["cycle", 197, 758],
      ["dog", 706, 775],
      ["trees", 641, 495],
      ["lamp", 925, 597],
      ["tree", 908, 175],
    ],
  },
  "knightsbridge-and-belgravia": {
    landmark: [788, 663, "Belgravia"],
    stations: [
      ["Knightsbridge", 243, 381],
      ["Hyde Park Corner", 583, 288, 30, -92],
    ],
    labels: [
      ["Hyde Park", 314, 181, -6],
      ["Serpentine", 128, 110, 11],
      ["Harrods", 143, 579, -10],
      ["Pont St", 324, 755, -10],
      ["Belgrave Sq", 569, 470, -10],
      ["Piccadilly", 854, 206, -33],
      ["Park Lane", 698, 123, 80],
    ],
    sketches: [
      ["trees", 439, 238],
      ["fir", 92, 287],
      ["trees", 168, 298],
      ["dog", 352, 258],
      ["cycle", 497, 739],
      ["swifts", 490, 90],
      ["lamp", 149, 744],
    ],
  },
  kensington: {
    landmark: [454, 216, "Kensington Palace"],
    stations: [["High St Kensington", 188, 656]],
    labels: [
      ["Kensington Gardens", 719, 331, 5],
      ["Round Pond", 737, 150, -3],
      ["Kensington High St", 313, 474, -9],
      ["Kensington Road", 752, 542, 7],
      ["Church St", 125, 279, 47],
      ["Palace Gate", 672, 688, 84],
      ["Holland St", 131, 397, -18],
    ],
    sketches: [
      ["trees", 627, 399],
      ["trees", 568, 113],
      ["tree", 883, 337],
      ["trees", 381, 376],
      ["dog", 810, 370],
      ["swifts", 666, 206],
      ["cycle", 390, 676],
      ["lamp", 477, 606],
    ],
  },
  "holborn-and-the-city": {
    landmark: [455, 396, "St Paul’s Cathedral"],
    stations: [
      ["Chancery Lane", 279, 306, 45, -48],
      ["London Bridge", 682, 672],
    ],
    labels: [
      ["Old Street", 614, 115, -19],
      ["River Thames", 411, 562, 4],
      ["Smithfield", 432, 183, -6],
      ["Fleet Street", 285, 449, -6],
      ["Blackfriars Rd", 405, 698, -87],
      ["Tate Modern", 495, 655, 6],
      ["Tower Bridge", 878, 639, 37],
      ["Barbican", 528, 273, 2],
    ],
    sketches: [
      ["trees", 79, 185],
      ["tree", 372, 204],
      ["trees", 206, 532],
      ["swifts", 264, 720],
      ["cycle", 835, 181],
      ["lamp", 892, 523],
      ["dog", 788, 784],
    ],
  },
};

// Vite emits separate assets so only the chosen plan needs to be downloaded.
const plans = import.meta.glob<string>("/src/assets/london-streets/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});
export function streetPlan(id: string) {
  return plans[`/src/assets/london-streets/${id}.svg`];
}
