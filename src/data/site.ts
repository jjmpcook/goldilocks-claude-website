import newYorkImg from "@/assets/city-newyork.jpg";
import londonImg from "@/assets/city-london.jpg";
import sanFranciscoImg from "@/assets/city-sanfrancisco.jpg";
import tokyoImg from "@/assets/city-tokyo.jpg";
import parisIcon from "@/assets/paris-architectural-sketch-notext.jpg";
import newYorkIcon from "@/assets/icon-new-york-v2.png";
import londonIcon from "@/assets/icon-london-color-notext.png";
import newYorkEditorial from "@/assets/new-york-editorial-color.jpg";
import londonEditorial from "@/assets/london-editorial-color.jpg";
import londonSketch from "@/assets/london-sketch-plaque.png";
import sanFranciscoEditorial from "@/assets/san-francisco-editorial-color.jpg";
import tokyoEditorial from "@/assets/tokyo-editorial-color.jpg";
import parisSketch from "@/assets/paris-sketch-plaque.png";
import newYorkSketch from "@/assets/new-york-sketch-plaque.png";
import sanFranciscoSketch from "@/assets/san-francisco-sketch-plaque.png";
import tokyoSketch from "@/assets/tokyo-sketch-plaque.png";
import tokyoIcon from "@/assets/tokyo-architectural-sketch-notext.jpg";
import sanFranciscoIcon from "@/assets/icon-sf-color.jpg";
import parisEditorial from "@/assets/paris-editorial-color.jpg";
import storyOneImg from "@/assets/story-one.jpg";
import storyTwoImg from "@/assets/story-two.jpg";
import storyThreeImg from "@/assets/story-three.jpg";
import storyFeaturedImg from "@/assets/story-featured.jpg";

export type Destination = {
  slug: string;
  name: string;
  country: string;
  image: string;
  homeImage?: string;
  icon?: string;
  posterImage?: string;
  block: string;
  homeBlock?: string;
  note: string;
  windowNote: string;
  hotels: number;
};

export const destinations: Destination[] = [
  {
    slug: "paris",
    name: "Paris",
    country: "France",
    // Placeholder: the real city-paris.jpg was never recovered from Lovable's CDN, and
    // nothing currently renders `image` for Paris (the home card uses homeImage, the
    // destination page uses posterImage). Swap in a real city photo when there is one.
    image: parisEditorial,
    homeImage: parisSketch,
    icon: parisIcon,
    posterImage: parisEditorial,
    block: "bg-mint",
    homeBlock: "bg-mint",
    note: "Where the family rooms live behind the quietest courtyards.",
    windowNote: "Zinc roofs, first light",
    hotels: 14,
  },
  {
    slug: "new-york",
    name: "New York",
    country: "United States",
    image: newYorkImg,
    homeImage: newYorkSketch,
    icon: newYorkIcon,
    posterImage: newYorkEditorial,
    block: "bg-mustard",
    homeBlock: "bg-blush",
    note: "Two bathrooms is the whole game here. A few places manage it.",
    windowNote: "Water towers, late gold",
    hotels: 11,
  },
  {
    slug: "london",
    name: "London",
    country: "United Kingdom",
    image: londonImg,
    homeImage: londonSketch,
    icon: londonIcon,
    posterImage: londonEditorial,
    block: "bg-sky-pastel",
    homeBlock: "bg-mustard",
    note: "Georgian proportions, and the rare fifth bed that isn't a cot.",
    windowNote: "Stucco terraces, soft mist",
    hotels: 12,
  },
  {
    slug: "san-francisco",
    name: "San Francisco",
    country: "United States",
    image: sanFranciscoImg,
    homeImage: sanFranciscoSketch,
    icon: sanFranciscoIcon,
    posterImage: sanFranciscoEditorial,
    block: "bg-blush",
    homeBlock: "bg-cream",
    note: "Hill-top suites with real living rooms, if you know where to look.",
    windowNote: "Bay windows, fog rolling",
    hotels: 8,
  },
  {
    slug: "tokyo",
    name: "Tokyo",
    country: "Japan",
    image: tokyoImg,
    homeImage: tokyoSketch,
    icon: tokyoIcon,
    posterImage: tokyoEditorial,
    block: "bg-cream",
    homeBlock: "bg-mint",
    note: "Small by design — which makes the ones that fit five extraordinary.",
    windowNote: "Backstreets, blue hour",
    hotels: 9,
  },
];

export type Story = {
  slug: string;
  title: string;
  city: string;
  fitNote: string;
  image: string;
  excerpt: string;
};

export const featuredStory: Story = {
  slug: "the-suite-that-changed-my-mind",
  title: "The suite that changed my mind about connecting rooms",
  city: "London",
  fitNote: "Sleeps five without a rollaway",
  image: storyFeaturedImg,
  excerpt:
    "For years I booked two rooms and accepted the hallway shuffle. Then a small hotel in Marylebone showed me a floor plan that quietly solves it — one door, two rooms, and nobody sleeping beside a bathroom.",
};

export const stories: Story[] = [
  {
    slug: "a-daybed-worth-planning-around",
    title: "A daybed worth planning around",
    city: "Paris",
    fitNote: "Fifth sleeps by the window",
    image: storyOneImg,
    excerpt:
      "The room is small on paper. In practice, the window alcove does the work of an entire extra bedroom.",
  },
  {
    slug: "the-honest-connecting-room",
    title: "The honest connecting room",
    city: "New York",
    fitNote: "Two baths, one door",
    image: storyTwoImg,
    excerpt:
      "Most hotels call anything with a shared wall a family suite. This one actually opens.",
  },
  {
    slug: "breakfast-that-buys-you-an-hour",
    title: "Breakfast that buys you an hour",
    city: "Tokyo",
    fitNote: "Included for five",
    image: storyThreeImg,
    excerpt:
      "A small detail with an outsized effect on how the first morning of a trip actually goes.",
  },
];

// Set this URL when the client booking portal is available. Leave empty to show a "Coming soon" placeholder.
export const clientBookingPortalUrl = ""; // e.g. "https://portal.example.com"

export type Hotel = {
  id?: string;
  slug?: string;
  name: string;
  city: string; // destination slug
  neighborhood: string;
  fitNote: string;
  roomType: string;
  summary?: string;
  imageUrl?: string;
  bookingUrl?: string;
  featured?: boolean;
};

// Sample list — edit names, neighborhoods and room types as your list grows.
export const hotels: Hotel[] = [
  {
    name: "Hôtel du Jardin Clos",
    city: "paris",
    neighborhood: "7th — Rue Cler",
    fitNote: "Sleeps 5 without a rollaway",
    roomType: "Family suite, two rooms",
  },
  {
    name: "Maison Marais",
    city: "paris",
    neighborhood: "3rd — Marais",
    fitNote: "Connecting doors on floors 2–5",
    roomType: "Two connecting doubles",
  },
  {
    name: "Le Cinq Cour",
    city: "paris",
    neighborhood: "6th — Saint-Germain",
    fitNote: "Daybed in the window alcove",
    roomType: "Junior suite + daybed",
  },
  {
    name: "The Water Tower House",
    city: "new-york",
    neighborhood: "Tribeca",
    fitNote: "Two full bathrooms",
    roomType: "Two-bedroom suite",
  },
  {
    name: "Park & Ninth",
    city: "new-york",
    neighborhood: "Upper West Side",
    fitNote: "Kitchenette, laundry on floor",
    roomType: "One-bedroom residence",
  },
  {
    name: "The Bowery Rooms",
    city: "new-york",
    neighborhood: "NoHo",
    fitNote: "True connecting rooms",
    roomType: "Two connecting queens",
  },
  {
    name: "The Marylebone Terrace",
    city: "london",
    neighborhood: "Marylebone",
    fitNote: "One door, two rooms, two baths",
    roomType: "Connecting family rooms",
  },
  {
    name: "Bloomsbury Georgian",
    city: "london",
    neighborhood: "Bloomsbury",
    fitNote: "Fifth bed is a real bed",
    roomType: "Family room for five",
  },
  {
    name: "South Ken Garden",
    city: "london",
    neighborhood: "South Kensington",
    fitNote: "Museums on foot",
    roomType: "Two-bedroom apartment",
  },
  {
    name: "1 Hotel San Francisco",
    city: "san-francisco",
    neighborhood: "Embarcadero",
    fitNote: "Floor plan verified for a family of 5+",
    roomType: "Connecting king + two queens",
    summary: "The reference layout shown on the Goldilocks List homepage.",
    featured: true,
  },
  {
    name: "Nob Hill Residences",
    city: "san-francisco",
    neighborhood: "Nob Hill",
    fitNote: "Separate living room",
    roomType: "One-bedroom suite + sofa bed",
  },
  {
    name: "Presidio Lodge",
    city: "san-francisco",
    neighborhood: "Presidio",
    fitNote: "Adjoining rooms, park side",
    roomType: "Two adjoining rooms",
  },
  {
    name: "Shibuya Maisonette",
    city: "tokyo",
    neighborhood: "Shibuya",
    fitNote: "Rare five-person occupancy",
    roomType: "Maisonette suite",
  },
  {
    name: "Nihonbashi Family Stay",
    city: "tokyo",
    neighborhood: "Nihonbashi",
    fitNote: "Two bunks plus a king",
    roomType: "Family room for five",
  },
];
