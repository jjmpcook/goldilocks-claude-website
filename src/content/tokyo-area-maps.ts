import type { StreetPlan } from "./london-streets";
import east from "@/assets/tokyo-areas/asakusa-ueno-skytree.svg";
import central from "@/assets/tokyo-areas/tokyo-station-nihonbashi-ginza.svg";
import west from "@/assets/tokyo-areas/shinjuku-shibuya-ikebukuro.svg";

// Positions use the projected 1000 × 840 grid of each group sheet. Where hotels
// are close together, a leader connects an offset pin to its geographic point.
type Placement = [
  x: number,
  y: number,
  side: "left" | "right" | "below",
  pinX?: number,
  pinY?: number,
];
type AreaSheet = {
  src: string;
  icon: string;
  plan: StreetPlan;
  points: Record<string, Placement>;
};

// The fourth Tokyo group fits on the existing Akasaka street map.
export const tokyoAreaMaps: Record<string, AreaSheet> = {
  "asakusa-ueno-skytree": {
    src: east,
    icon: "kinshicho",
    plan: {
      landmark: [811, 363, "Tokyo Skytree"],
      labels: [
        ["Ueno Park", 145, 220, -7],
        ["Sensō-ji", 523, 157, 4],
        ["Akihabara", 201, 539, -6],
        ["Sumida River", 466, 568, -48],
        ["Ryogoku", 622, 502, 3],
        ["Kanda", 115, 705, 5],
      ],
      sketches: [
        ["trees", 83, 310],
        ["swifts", 372, 106],
        ["tree", 934, 510],
        ["cycle", 309, 723],
        ["lamp", 725, 728],
        ["dog", 581, 672],
      ],
    },
    points: {
      "mimaru-tokyo-ueno-east": [293, 255, "right", 357, 278],
      "mimaru-tokyo-ueno-north": [297, 218, "left", 266, 153],
      "mimaru-tokyo-ueno-okachimachi": [165, 407, "right"],
      "mimaru-suites-tokyo-asakusa": [588, 285, "right", 646, 186],
      "mimaru-tokyo-asakusa-station": [560, 336, "below", 502, 391],
      "mimaru-tokyo-kinshicho": [837, 633, "left"],
    },
  },
  "tokyo-station-nihonbashi-ginza": {
    src: central,
    icon: "nihonbashi",
    plan: {
      landmark: [594, 275, "Ningyocho"],
      labels: [
        ["Tokyo Station", 136, 516, -9],
        ["Nihonbashi", 333, 326, -5],
        ["Ginza", 109, 737, 4],
        ["Sumida River", 784, 650, -57],
        ["Hamacho Park", 826, 135, 6],
        ["Marunouchi", 114, 405, -7],
      ],
      sketches: [
        ["lamp", 148, 215],
        ["trees", 262, 164],
        ["dog", 372, 743],
        ["tree", 900, 790],
        ["swifts", 891, 236],
        ["cycle", 547, 760],
      ],
    },
    points: {
      "mimaru-suites-tokyo-nihombashi": [621, 126, "left", 616, 145],
      "mimaru-tokyo-nihombashi-suitengumae": [710, 397, "right"],
      "mimaru-tokyo-ginza-east": [336, 678, "right"],
      "mimaru-tokyo-hatchobori": [496, 509, "left", 423, 486],
      "mimaru-tokyo-station-east": [514, 529, "right", 596, 562],
    },
  },
  "shinjuku-shibuya-ikebukuro": {
    src: west,
    icon: "shinjuku",
    plan: {
      landmark: [390, 361, "City Hall"],
      labels: [
        ["Shinjuku Station", 599, 480, -5],
        ["Shibuya", 493, 721, 3],
        ["Nakano", 184, 327, 6],
        ["Toshima", 632, 202, -7],
        ["Yoyogi Park", 432, 622, -7],
        ["Shinjuku Gyoen", 679, 550, 7],
      ],
      sketches: [
        ["trees", 134, 611],
        ["fir", 574, 642],
        ["trees", 296, 191],
        ["cycle", 217, 720],
        ["swifts", 830, 342],
        ["lamp", 730, 718],
        ["dog", 386, 94],
      ],
    },
    points: {
      "mimaru-tokyo-ikebukuro": [578, 126, "right", 564, 155],
      "mimaru-tokyo-shinjuku-west": [457, 516, "left"],
    },
  },
};
