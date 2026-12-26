import type { StreetPlan } from "./london-streets.ts";
import { londonNeighborhoods } from "./london-neighborhoods.ts";

export type HotelPin = { x: number; y: number; label: string; side: string; street: string };
export type Area = {
  id: string;
  name: string;
  blurb: string;
  intro: string;
  roomTip?: string;
  map: { x: number; y: number; phoneX: number; phoneY: number; tilt: number };
};
type IllustratedArea = Area & {
  center: [number, number];
  pins: Record<string, HotelPin>;
  plan: StreetPlan;
};

// Each sheet uses a 1000 × 840 grid. Map label positions use percentages so
// that the overview can be recomposed on narrow screens without moving pins.
export const cityMaps: Record<
  string,
  {
    name: string;
    notes: StreetPlan["labels"];
    sketches: StreetPlan["sketches"];
    areas: IllustratedArea[];
  }
> = {
  paris: {
    name: "Paris",
    sketches: [
      ["cycle", 516, 584],
      ["trees", 88, 421],
      ["tree", 812, 503],
      ["dog", 904, 580],
      ["lamp", 523, 243],
    ],
    notes: [
      ["Seine", 437, 380, 17],
      ["Les Halles", 687, 349, -8],
      ["Montparnasse", 307, 773, -6],
    ],
    areas: [
      {
        id: "eiffel-tower-and-invalides",
        name: "Eiffel Tower & Invalides",
        blurb: "Two addresses on either side of the Champ de Mars.",
        intro:
          "Pick the tower end for an early start at the Eiffel Tower. For museum days at Les Invalides, look east of the lawns toward avenue de Lowendal.",
        map: { x: 20, y: 63, phoneX: 19, phoneY: 61, tilt: -4 },
        center: [256, 498],
        pins: {
          "1-75-paris-la-treve": {
            x: 804,
            y: 530,
            label: "La Trêve",
            side: "below",
            street: "5 avenue de Lowendal",
          },
          "residence-charles-floquet": {
            x: 288,
            y: 357,
            label: "Charles Floquet",
            side: "right",
            street: "8 avenue Charles Floquet",
          },
        },
        plan: {
          landmark: [296, 181, "Eiffel Tower"],
          labels: [
            ["Seine", 145, 165, -32],
            ["École Militaire", 696, 417, -6],
            ["Champ de Mars", 532, 510, 32],
            ["Boulevard de Grenelle", 360, 715, 36],
            ["Bir-Hakeim", 120, 478, -12],
          ],
          sketches: [
            ["trees", 861, 121],
            ["cycle", 637, 120],
            ["swifts", 680, 777],
            ["tree", 70, 802],
            ["lamp", 819, 287],
            ["dog", 94, 654],
            ["trees", 335, 522],
          ],
        },
      },
      {
        id: "saint-germain-des-pres",
        name: "Saint-Germain-des-Prés",
        blurb: "Bookshops, small squares and Luxembourg Gardens.",
        intro:
          "One hotel sits toward the Seine and the other near Saint-Sulpice. Choose the southern address if the children will want an afternoon in Luxembourg Gardens.",
        map: { x: 50, y: 72, phoneX: 50, phoneY: 82, tilt: 3 },
        center: [530, 515],
        pins: {
          "hotel-odeon-saint-germain": {
            x: 674,
            y: 598,
            label: "Hôtel Odéon",
            side: "left",
            street: "13 rue Saint-Sulpice",
          },
          "pavillon-faubourg-saint-germain": {
            x: 345,
            y: 250,
            label: "Pavillon Faubourg",
            side: "right",
            street: "5 rue du Pré-aux-Clercs",
          },
        },
        plan: {
          landmark: [508, 415, "Saint-Germain"],
          labels: [
            ["Rue de Vaugirard", 494, 777, -9],
            ["Musée d’Orsay", 170, 67, -4],
            ["Saint-Sulpice", 379, 668, 5],
            ["Boulevard Raspail", 154, 440, 67],
            ["Odéon", 838, 490, 4],
          ],
          sketches: [
            ["trees", 905, 119],
            ["cycle", 100, 760],
            ["swifts", 834, 299],
            ["tree", 722, 796],
            ["lamp", 829, 617],
            ["dog", 78, 212],
            ["trees", 331, 378],
          ],
        },
      },
      {
        id: "le-marais",
        name: "Le Marais",
        blurb: "A garden square in the middle of the old streets.",
        intro:
          "Start in the arcades of Place des Vosges, then take the children into the garden. Keep a little time for a wander along rue des Rosiers before heading back.",
        map: { x: 81, y: 54, phoneX: 81, phoneY: 57, tilt: -3 },
        center: [778, 462],
        pins: {
          "pavillon-de-la-reine": {
            x: 635,
            y: 468,
            label: "Pavillon de la Reine",
            side: "left",
            street: "28 place des Vosges",
          },
        },
        plan: {
          landmark: [647, 575, "Place des Vosges"],
          labels: [
            ["Bastille", 792, 755, -8],
            ["Rue des Rosiers", 172, 338, 6],
            ["Musée Carnavalet", 333, 287, -7],
            ["Rue Amelot", 766, 180, 8],
            ["Pont Marie", 116, 690, -8],
          ],
          sketches: [
            ["trees", 395, 751],
            ["cycle", 935, 493],
            ["swifts", 364, 98],
            ["tree", 73, 160],
            ["lamp", 937, 312],
            ["dog", 194, 513],
            ["trees", 572, 180],
          ],
        },
      },
      {
        id: "opera-and-bourse",
        name: "Opéra & Bourse",
        blurb: "A base between the opera house and the covered passages.",
        intro:
          "Pair a look at the Palais Garnier with a walk through the covered shopping passages. If the children need fresh air, turn south toward the Tuileries.",
        map: { x: 61, y: 23, phoneX: 72, phoneY: 22, tilt: 4 },
        center: [533, 227],
        pins: {
          "hotel-square-louvois": {
            x: 645,
            y: 472,
            label: "Square Louvois",
            side: "right",
            street: "12 rue de Louvois",
          },
        },
        plan: {
          landmark: [404, 248, "Palais Garnier"],
          labels: [
            ["Boulevard Haussmann", 620, 118, -8],
            ["Place Vendôme", 260, 550, -7],
            ["Pyramides", 521, 670, 2],
            ["Bourse", 854, 502, -6],
            ["Tuileries", 244, 785, 5],
          ],
          sketches: [
            ["trees", 68, 204],
            ["cycle", 84, 397],
            ["swifts", 753, 658],
            ["tree", 929, 182],
            ["lamp", 67, 696],
            ["dog", 471, 447],
            ["trees", 250, 393],
          ],
        },
      },
      {
        id: "faubourg-saint-honore",
        name: "Faubourg Saint-Honoré",
        blurb: "A quiet starting point above the Champs-Élysées.",
        intro:
          "Head south to the gardens beside the Champs-Élysées or west along boulevard Haussmann for the Musée Jacquemart-André. Plan a pastry stop before the walk back.",
        map: { x: 30, y: 20, phoneX: 26, phoneY: 23, tilt: -2 },
        center: [381, 172],
        pins: {
          "pavillon-des-lettres": {
            x: 627,
            y: 468,
            label: "Pavillon des Lettres",
            side: "left",
            street: "12 rue des Saussaies",
          },
        },
        plan: {
          landmark: [519, 584, "Élysée Palace"],
          labels: [
            ["Miromesnil", 439, 284, -6],
            ["Bd Haussmann", 640, 194, 16],
            ["Champs-Élysées", 382, 709, -18],
            ["Madeleine", 833, 666, 4],
            ["Saint-Augustin", 822, 235, 0],
          ],
          sketches: [
            ["trees", 67, 230],
            ["cycle", 75, 523],
            ["swifts", 932, 424],
            ["tree", 276, 129],
            ["lamp", 78, 790],
            ["dog", 915, 117],
            ["trees", 769, 359],
          ],
        },
      },
    ],
  },
  "new-york": {
    name: "New York",
    sketches: [
      ["cycle", 844, 495],
      ["trees", 71, 408],
      ["tree", 971, 311],
      ["dog", 905, 580],
      ["lamp", 535, 236],
    ],
    notes: [
      ["Hudson River", 265, 444, -67],
      ["East River", 635, 528, 68],
      ["SoHo", 372, 535, -7],
    ],
    areas: [
      {
        id: "midtown-east",
        name: "Midtown East",
        blurb: "Fifth Avenue shops and a morning at MoMA.",
        intro:
          "Compare the streets as well as the avenues. The two northern hotels work well for Central Park, while the Madison Avenue address puts Rockefeller Center near the start of the day.",
        map: { x: 75, y: 18, phoneX: 75, phoneY: 15, tilt: 3 },
        center: [619, 150],
        pins: {
          "four-seasons-hotel-new-york": {
            x: 619,
            y: 291,
            label: "Four Seasons",
            side: "right",
            street: "57 East 57th Street",
          },
          "the-peninsula-new-york": {
            x: 374,
            y: 339,
            label: "The Peninsula",
            side: "left",
            street: "700 Fifth Avenue",
          },
          "the-towers-at-lotte-new-york-palace": {
            x: 404,
            y: 625,
            label: "Lotte Palace",
            side: "right",
            street: "455 Madison Avenue",
          },
        },
        plan: {
          landmark: [188, 547, "Rockefeller Center"],
          labels: [
            ["Central Park", 275, 78, -8],
            ["MoMA", 236, 365, 4],
            ["Fifth Ave", 315, 478, 64],
            ["Park Ave", 608, 447, 65],
            ["Lexington Ave", 698, 676, 63],
          ],
          sketches: [
            ["trees", 91, 799],
            ["cycle", 925, 479],
            ["swifts", 369, 783],
            ["tree", 755, 444],
            ["lamp", 458, 162],
            ["dog", 551, 719],
            ["trees", 777, 114],
          ],
        },
      },
      {
        id: "times-square-and-hudson-yards",
        name: "Times Square & Hudson Yards",
        blurb: "Broadway evenings or a start beside the High Line.",
        intro:
          "These two Midtown hotels are on opposite sides of the map. Stay near Times Square for a late curtain call or by Hudson Yards to start a walk along the High Line.",
        map: { x: 29, y: 22, phoneX: 24, phoneY: 24, tilt: -4 },
        center: [453, 178],
        pins: {
          "equinox-hotel-new-york": {
            x: 216,
            y: 544,
            label: "Equinox",
            side: "right",
            street: "33 Hudson Yards",
          },
          "hotel-riu-plaza-manhattan-times-square": {
            x: 755,
            y: 377,
            label: "Riu Plaza",
            side: "left",
            street: "145 West 47th Street",
          },
        },
        plan: {
          landmark: [719, 486, "Times Square"],
          labels: [
            ["High Line", 208, 712, -17],
            ["Hudson River", 90, 340, -62],
            ["8th Ave", 545, 533, 62],
            ["Pier 84", 244, 218, 3],
            ["Hudson Yards", 238, 594, -8],
          ],
          sketches: [
            ["trees", 540, 801],
            ["cycle", 903, 151],
            ["swifts", 544, 115],
            ["tree", 749, 755],
            ["lamp", 430, 352],
            ["dog", 934, 457],
            ["trees", 711, 139],
          ],
        },
      },
      {
        id: "murray-hill",
        name: "Murray Hill",
        blurb: "Grand Central and the Morgan Library.",
        intro:
          "Stop at the Morgan Library on the way toward Fifth Avenue. On a train day, follow the cross streets north to Grand Central and leave time to look up at the ceiling.",
        map: { x: 68, y: 48, phoneX: 67, phoneY: 41, tilt: -2 },
        center: [574, 260],
        pins: {
          "the-shelburne-sonesta-new-york": {
            x: 528,
            y: 519,
            label: "The Shelburne",
            side: "right",
            street: "303 Lexington Avenue",
          },
        },
        plan: {
          landmark: [575, 198, "Grand Central"],
          labels: [
            ["Bryant Park", 171, 83, -6],
            ["Morgan Library", 300, 439, 5],
            ["East 42nd St", 804, 304, 27],
            ["33rd Street", 293, 679, -5],
            ["St Vartan Park", 730, 744, 2],
          ],
          sketches: [
            ["trees", 275, 272],
            ["cycle", 73, 329],
            ["swifts", 70, 587],
            ["tree", 863, 150],
            ["lamp", 491, 694],
            ["dog", 73, 777],
            ["trees", 712, 632],
          ],
        },
      },
      {
        id: "financial-district",
        name: "Financial District",
        blurb: "Wall Street, the seaport and the ferries.",
        intro:
          "Leave a little space between plans downtown. The narrow streets open out onto the East River, where the kids can watch boats from the piers.",
        map: { x: 23, y: 76, phoneX: 23, phoneY: 72, tilt: 3 },
        center: [311, 684],
        pins: {
          "the-wall-street-hotel-new-york-city": {
            x: 562,
            y: 531,
            label: "Wall Street Hotel",
            side: "left",
            street: "88 Wall Street",
          },
        },
        plan: {
          landmark: [360, 215, "Lower Manhattan"],
          labels: [
            ["Wall Street", 500, 369, 12],
            ["South St Seaport", 782, 476, -6],
            ["Bowling Green", 256, 591, -4],
            ["East River", 740, 682, -38],
            ["The Battery", 176, 759, 8],
          ],
          sketches: [
            ["trees", 936, 169],
            ["cycle", 654, 141],
            ["swifts", 74, 201],
            ["tree", 381, 753],
            ["lamp", 73, 405],
            ["dog", 748, 325],
            ["trees", 468, 655],
          ],
        },
      },
      {
        id: "brooklyn-heights",
        name: "Brooklyn Heights",
        blurb: "Waterfront playgrounds and views across the East River.",
        intro:
          "Start with the carousel on the DUMBO side of the bridge. Follow the waterfront toward Brooklyn Bridge Park for a picnic, then come back along the promenade.",
        map: { x: 54, y: 80, phoneX: 60, phoneY: 79, tilt: -4 },
        center: [427, 738],
        pins: {
          "1-hotel-brooklyn-bridge": {
            x: 494,
            y: 368,
            label: "1 Hotel",
            side: "right",
            street: "60 Furman Street",
          },
        },
        plan: {
          landmark: [472, 208, "Brooklyn Bridge"],
          labels: [
            ["East River", 217, 370, 32],
            ["Brooklyn Bridge Park", 281, 641, -14],
            ["High Street", 686, 566, 3],
            ["DUMBO", 789, 269, 4],
            ["Pier 17", 182, 122, -9],
          ],
          sketches: [
            ["trees", 638, 802],
            ["cycle", 753, 389],
            ["swifts", 865, 441],
            ["tree", 569, 704],
            ["lamp", 294, 791],
            ["dog", 500, 496],
            ["trees", 793, 699],
          ],
        },
      },
    ],
  },
  "san-francisco": {
    name: "San Francisco",
    sketches: [
      ["cycle", 425, 613],
      ["trees", 85, 361],
      ["tree", 810, 492],
      ["dog", 904, 580],
      ["lamp", 523, 243],
    ],
    notes: [
      ["San Francisco Bay", 708, 110, -7],
      ["Russian Hill", 228, 331, -5],
      ["Pacific Heights", 128, 541, -6],
    ],
    areas: [
      {
        id: "fishermans-wharf",
        name: "Fisherman’s Wharf",
        blurb: "Ghirardelli Square and a day on the waterfront.",
        intro:
          "The waterfront is an easy place to divide the day into short outings. Start at Aquatic Park and leave the hill up to Lombard Street for a separate walk.",
        map: { x: 30, y: 23, phoneX: 29, phoneY: 21, tilt: -4 },
        center: [281, 176],
        pins: {
          "the-fairmont-heritage-place-ghirardelli-square": {
            x: 382,
            y: 453,
            label: "Fairmont Heritage",
            side: "right",
            street: "900 North Point Street",
          },
        },
        plan: {
          landmark: [564, 259, "Hyde Street Pier"],
          labels: [
            ["Aquatic Park", 312, 211, -7],
            ["Ghirardelli Sq", 366, 520, 3],
            ["Lombard St", 610, 747, -6],
            ["Beach St", 817, 305, -14],
            ["Hyde St", 589, 598, 81],
          ],
          sketches: [
            ["trees", 239, 796],
            ["cycle", 89, 412],
            ["swifts", 858, 490],
            ["tree", 873, 554],
            ["lamp", 71, 604],
            ["dog", 83, 244],
            ["trees", 410, 708],
          ],
        },
      },
      {
        id: "nob-hill",
        name: "Nob Hill",
        blurb: "Grand hotels along the cable car line.",
        intro:
          "The hotels look close on a map, but the slopes matter with a stroller. Start at Huntington Park and check the hill on the return from Union Square.",
        map: { x: 38, y: 58, phoneX: 33, phoneY: 52, tilt: 3 },
        center: [485, 547],
        pins: {
          "fairmont-san-francisco": {
            x: 432,
            y: 383,
            label: "Fairmont",
            side: "left",
            street: "950 Mason Street",
          },
          "the-huntington-hotel": {
            x: 268,
            y: 540,
            label: "Huntington",
            side: "right",
            street: "1075 California Street",
          },
          "the-ritz-carlton-san-francisco": {
            x: 794,
            y: 480,
            label: "Ritz-Carlton",
            side: "below",
            street: "600 Stockton Street",
          },
        },
        plan: {
          landmark: [149, 414, "Grace Cathedral"],
          labels: [
            ["California St", 595, 445, -8],
            ["Huntington Park", 216, 244, 0],
            ["Powell St", 514, 181, 81],
            ["Chinatown", 844, 168, 4],
            ["Mason St", 385, 689, 80],
          ],
          sketches: [
            ["trees", 87, 751],
            ["cycle", 116, 113],
            ["swifts", 691, 758],
            ["tree", 311, 182],
            ["lamp", 683, 287],
            ["dog", 519, 727],
            ["trees", 938, 357],
          ],
        },
      },
      {
        id: "embarcadero-and-financial-district",
        name: "Embarcadero & Financial District",
        blurb: "The Ferry Building and downtown streets.",
        intro:
          "For a morning along the piers, start near the Ferry Building. The other end of the map puts the Transamerica Pyramid and the streets of Chinatown closer.",
        map: { x: 76, y: 48, phoneX: 76, phoneY: 42, tilt: -3 },
        center: [690, 496],
        pins: {
          "1-hotel-san-francisco": {
            x: 765,
            y: 454,
            label: "1 Hotel",
            side: "below",
            street: "8 Mission Street",
          },
          "omni-san-francisco": {
            x: 240,
            y: 492,
            label: "Omni",
            side: "right",
            street: "500 California Street",
          },
        },
        plan: {
          landmark: [726, 288, "Ferry Building"],
          labels: [
            ["Transamerica Pyramid", 240, 300, -5],
            ["Market St", 422, 669, -43],
            ["San Francisco Bay", 795, 128, -10],
            ["Salesforce Park", 641, 732, 7],
            ["Dragon Gate", 142, 643, -5],
          ],
          sketches: [
            ["trees", 183, 129],
            ["cycle", 475, 169],
            ["swifts", 72, 486],
            ["tree", 174, 791],
            ["lamp", 528, 314],
            ["dog", 281, 576],
          ],
        },
      },
      {
        id: "union-square-and-soma",
        name: "Union Square & SoMa",
        blurb: "Shopping, gardens and the modern art museum.",
        intro:
          "Use Market Street to orient the family. Union Square is on one side and the museums and open spaces around Yerba Buena Gardens are on the other.",
        map: { x: 60, y: 80, phoneX: 64, phoneY: 79, tilt: 4 },
        center: [589, 667],
        pins: {
          "taj-campton-place": {
            x: 330,
            y: 318,
            label: "Taj Campton Place",
            side: "right",
            street: "340 Stockton Street",
          },
          "the-st-regis-san-francisco": {
            x: 663,
            y: 565,
            label: "St. Regis",
            side: "left",
            street: "125 Third Street",
          },
        },
        plan: {
          landmark: [553, 692, "Yerba Buena"],
          labels: [
            ["Union Square", 261, 414, -6],
            ["Market St", 352, 613, -44],
            ["SFMOMA", 751, 594, 3],
            ["Powell St", 171, 227, 81],
            ["Montgomery St", 709, 334, -12],
          ],
          sketches: [
            ["trees", 68, 744],
            ["cycle", 919, 156],
            ["swifts", 934, 483],
            ["tree", 722, 127],
            ["lamp", 763, 762],
            ["dog", 100, 580],
            ["trees", 323, 797],
          ],
        },
      },
    ],
  },
  tokyo: {
    name: "Tokyo",
    sketches: [
      ["cycle", 443, 638],
      ["trees", 65, 475],
      ["tree", 629, 431],
      ["dog", 326, 293],
      ["lamp", 523, 243],
    ],
    notes: [
      ["Imperial Palace", 459, 464, -7],
      ["Shibuya", 133, 733, -4],
      ["Sumida River", 845, 567, 34],
    ],
    areas: [
      {
        id: "ueno",
        name: "Ueno",
        blurb: "Ueno Park, its museums and the zoo.",
        intro:
          "Pick a hotel near the north or east side of Ueno Station for museum mornings. The Okachimachi address is farther south, closer to the shopping streets.",
        map: { x: 54, y: 18, phoneX: 47, phoneY: 15, tilt: -4 },
        center: [634, 237],
        pins: {
          "mimaru-tokyo-ueno-east": {
            x: 661,
            y: 269,
            label: "Ueno East",
            side: "left",
            street: "4-26-3 Higashiueno",
          },
          "mimaru-tokyo-ueno-north": {
            x: 673,
            y: 167,
            label: "Ueno North",
            side: "right",
            street: "7-14-4 Ueno",
          },
          "mimaru-tokyo-ueno-okachimachi": {
            x: 311,
            y: 683,
            label: "Okachimachi",
            side: "right",
            street: "1-17-1 Ueno",
          },
        },
        plan: {
          landmark: [284, 298, "Ueno Park"],
          labels: [
            ["Shinobazu Pond", 280, 498, -6],
            ["Ueno Station", 517, 374, -4],
            ["Okachimachi", 424, 735, 3],
            ["Asakusa-dori", 787, 401, 6],
            ["National Museum", 477, 96, -6],
          ],
          sketches: [
            ["trees", 70, 749],
            ["cycle", 798, 589],
            ["swifts", 739, 783],
            ["tree", 84, 130],
            ["lamp", 81, 404],
            ["dog", 930, 269],
            ["trees", 101, 602],
          ],
        },
      },
      {
        id: "asakusa",
        name: "Asakusa",
        blurb: "Sensō-ji and walks along the Sumida.",
        intro:
          "One hotel is near the station and the other is farther north toward Sumida Park. Start early on Nakamise before heading to the river.",
        map: { x: 76, y: 21, phoneX: 80, phoneY: 16, tilt: 4 },
        center: [749, 231],
        pins: {
          "mimaru-suites-tokyo-asakusa": {
            x: 618,
            y: 352,
            label: "Asakusa Suites",
            side: "right",
            street: "1-10-13 Hanakawado",
          },
          "mimaru-tokyo-asakusa-station": {
            x: 481,
            y: 599,
            label: "Asakusa Station",
            side: "left",
            street: "2-20-4 Kaminarimon",
          },
        },
        plan: {
          landmark: [382, 229, "Sensō-ji"],
          labels: [
            ["Sumida Park", 837, 119, 6],
            ["Sumida River", 814, 483, 58],
            ["Nakamise", 382, 388, -4],
            ["Asakusa Station", 463, 729, -7],
            ["Kokusai-dori", 86, 386, 80],
          ],
          sketches: [
            ["trees", 131, 800],
            ["cycle", 152, 168],
            ["swifts", 735, 726],
            ["tree", 908, 480],
            ["lamp", 603, 140],
            ["dog", 75, 640],
          ],
        },
      },
      {
        id: "kinshicho",
        name: "Kinshicho",
        blurb: "A park break on the other side of the tracks.",
        intro:
          "The hotel is south of Kinshicho Station. Cross to the north side for Kinshi Park and a stretch outdoors between train journeys.",
        map: { x: 89, y: 49, phoneX: 82, phoneY: 45, tilt: -3 },
        center: [838, 394],
        pins: {
          "mimaru-tokyo-kinshicho": {
            x: 597,
            y: 525,
            label: "Kinshicho",
            side: "right",
            street: "4-11-5 Kotobashi",
          },
        },
        plan: {
          landmark: [454, 294, "Kinshicho"],
          labels: [
            ["Kinshi Park", 681, 119, 5],
            ["Keiyo Road", 244, 437, -4],
            ["Kotobashi Park", 284, 565, 5],
            ["Yotsume-dori", 540, 678, 81],
            ["Sarue Park", 771, 772, 4],
          ],
          sketches: [
            ["trees", 101, 791],
            ["cycle", 82, 164],
            ["swifts", 930, 229],
            ["tree", 297, 750],
            ["lamp", 708, 316],
            ["dog", 237, 292],
            ["trees", 752, 631],
          ],
        },
      },
      {
        id: "nihonbashi",
        name: "Nihonbashi",
        blurb: "Small shops and the lanes around Ningyocho.",
        intro:
          "The two hotels sit at opposite ends of this map. Walk between them by way of Amazake Yokocho, with a stop for a snack along the way.",
        map: { x: 72, y: 52, phoneX: 55, phoneY: 44, tilt: 3 },
        center: [670, 505],
        pins: {
          "mimaru-suites-tokyo-nihombashi": {
            x: 466,
            y: 185,
            label: "Nihombashi Suites",
            side: "left",
            street: "2-10-9 Horidome-cho",
          },
          "mimaru-tokyo-nihombashi-suitengumae": {
            x: 620,
            y: 656,
            label: "Suitengumae",
            side: "right",
            street: "17-6 Hakozaki-cho",
          },
        },
        plan: {
          landmark: [459, 324, "Ningyocho"],
          labels: [
            ["Hamacho Park", 817, 150, -6],
            ["Amazake Yokocho", 493, 450, 17],
            ["Nihonbashi", 152, 562, 4],
            ["Kayabacho", 328, 739, -8],
            ["Sumida River", 868, 393, 66],
          ],
          sketches: [
            ["trees", 185, 374],
            ["cycle", 104, 733],
            ["swifts", 645, 775],
            ["tree", 701, 325],
            ["lamp", 713, 469],
            ["dog", 426, 614],
            ["trees", 69, 175],
          ],
        },
      },
      {
        id: "ginza-east",
        name: "Ginza East",
        blurb: "Department stores and the streets of Shintomi.",
        intro:
          "Start near the hotel in Shintomi and work west toward the Ginza crossing. Leave time for a food hall visit to pick out dinner for the apartment.",
        map: { x: 54, y: 84, phoneX: 50, phoneY: 84, tilt: -4 },
        center: [606, 613],
        pins: {
          "mimaru-tokyo-ginza-east": {
            x: 624,
            y: 445,
            label: "Ginza East",
            side: "right",
            street: "1-4-4 Shintomi",
          },
        },
        plan: {
          landmark: [207, 576, "Ginza"],
          labels: [
            ["Kyobashi", 406, 143, 3],
            ["Takaracho", 572, 239, -6],
            ["Showa-dori", 423, 398, 68],
            ["Shintomi", 773, 589, -3],
            ["Higashi-ginza", 452, 692, 6],
          ],
          sketches: [
            ["trees", 77, 152],
            ["cycle", 892, 121],
            ["swifts", 126, 324],
            ["tree", 104, 786],
            ["lamp", 737, 745],
            ["dog", 642, 138],
            ["trees", 605, 582],
          ],
        },
      },
      {
        id: "hatchobori",
        name: "Hatchobori",
        blurb: "Two apartment hotels near the same intersection.",
        intro:
          "The two hotel names can be easy to mix up. Check the street address on your confirmation before leaving Kayabacho or Hatchobori Station.",
        map: { x: 78, y: 80, phoneX: 82, phoneY: 79, tilt: 3 },
        center: [645, 572],
        pins: {
          "mimaru-tokyo-hatchobori": {
            x: 466,
            y: 396,
            label: "Hatchobori",
            side: "left",
            street: "3-8-8 Kayaba-cho",
          },
          "mimaru-tokyo-station-east": {
            x: 546,
            y: 486,
            label: "Station East",
            side: "right",
            street: "1-12-8 Hatchobori",
          },
        },
        plan: {
          landmark: [676, 170, "Kayabacho"],
          labels: [
            ["Kabutocho", 274, 107, -7],
            ["Shin-ohashi-dori", 677, 297, -54],
            ["Heisei-dori", 245, 547, 69],
            ["Kajibashi-dori", 299, 767, 12],
            ["Hatchobori", 601, 730, -5],
          ],
          sketches: [
            ["trees", 70, 180],
            ["cycle", 932, 246],
            ["swifts", 84, 528],
            ["tree", 785, 625],
            ["lamp", 396, 545],
            ["dog", 75, 713],
            ["trees", 616, 613],
          ],
        },
      },
      {
        id: "ikebukuro",
        name: "Ikebukuro",
        blurb: "A busy rail hub with quieter streets to the north.",
        intro:
          "The hotel is north of the station. For a Sunshine City day, allow time to make your way across the rail lines to the east side.",
        map: { x: 24, y: 16, phoneX: 17, phoneY: 18, tilt: -4 },
        center: [277, 32],
        pins: {
          "mimaru-tokyo-ikebukuro": {
            x: 546,
            y: 289,
            label: "Ikebukuro",
            side: "right",
            street: "2-61-1 Ikebukuro",
          },
        },
        plan: {
          landmark: [589, 666, "Ikebukuro"],
          labels: [
            ["Mitake-dori", 297, 247, -18],
            ["West Gate Park", 415, 573, -6],
            ["Sunshine City", 861, 614, 5],
            ["Naka-Ikebukuro Park", 795, 467, -4],
            ["Kawagoe Kaido", 609, 68, 5],
          ],
          sketches: [
            ["trees", 100, 802],
            ["cycle", 84, 501],
            ["swifts", 347, 749],
            ["tree", 381, 429],
            ["lamp", 95, 155],
            ["dog", 299, 120],
            ["trees", 907, 113],
          ],
        },
      },
      {
        id: "shinjuku",
        name: "Shinjuku",
        blurb: "A west-side base near Shinjuku Central Park.",
        intro:
          "Look for the west side of Shinjuku Station when planning the trip back. For a slower afternoon, pair the park with a look at the towers of the Tokyo Metropolitan Government Building.",
        map: { x: 15, y: 50, phoneX: 17, phoneY: 48, tilt: 4 },
        center: [202, 472],
        pins: {
          "mimaru-tokyo-shinjuku-west": {
            x: 401,
            y: 523,
            label: "Shinjuku West",
            side: "right",
            street: "3-3-11 Nishishinjuku",
          },
        },
        plan: {
          landmark: [377, 282, "City Hall"],
          labels: [
            ["Central Park", 191, 263, -6],
            ["Shinjuku Station", 777, 388, 5],
            ["Kita-dori", 379, 137, -6],
            ["West Shinjuku", 211, 628, 7],
            ["Southern Terrace", 747, 670, -6],
          ],
          sketches: [
            ["trees", 899, 113],
            ["cycle", 179, 460],
            ["swifts", 660, 119],
            ["tree", 425, 779],
            ["lamp", 127, 130],
            ["dog", 153, 781],
            ["trees", 908, 546],
          ],
        },
      },
      {
        id: "akasaka",
        name: "Akasaka",
        blurb: "A neighborhood of shrines and small parks.",
        intro:
          "Choose a short outing toward Hie Shrine or a longer afternoon around Tokyo Midtown. With a stroller, check the approach to the shrine before setting off.",
        map: { x: 32, y: 77, phoneX: 19, phoneY: 78, tilt: -3 },
        center: [412, 635],
        pins: {
          "mimaru-tokyo-akasaka": {
            x: 406,
            y: 505,
            label: "Akasaka",
            side: "right",
            street: "7-9-6 Akasaka",
          },
        },
        plan: {
          landmark: [822, 164, "Hie Shrine"],
          labels: [
            ["Akasaka Station", 622, 305, -5],
            ["Nogi Shrine", 124, 631, 4],
            ["Hinokicho Park", 365, 753, -9],
            ["Hikawa Park", 716, 545, 5],
            ["Sogetsu", 163, 168, -5],
          ],
          sketches: [
            ["trees", 698, 767],
            ["cycle", 92, 386],
            ["swifts", 936, 392],
            ["tree", 553, 118],
            ["lamp", 99, 798],
            ["dog", 349, 221],
            ["trees", 496, 637],
          ],
        },
      },
    ],
  },
};

export function neighborhoodMap(city: string): { name: string; areas: Area[] } | undefined {
  if (city === "london") return { name: "London", areas: londonNeighborhoods };
  return Object.hasOwn(cityMaps, city) ? cityMaps[city] : undefined;
}

export function neighborhoodPaths(city: string) {
  return (
    neighborhoodMap(city)?.areas.map(({ id }) => `/destinations/${city}/neighborhoods/${id}`) ?? []
  );
}

export const mappedCities = ["london", ...Object.keys(cityMaps)];
