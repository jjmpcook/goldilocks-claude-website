import parisImg from "@/assets/city-paris.jpg";
import newYorkImg from "@/assets/city-newyork.jpg";
import londonImg from "@/assets/city-london.jpg";
import sanFranciscoImg from "@/assets/city-sanfrancisco.jpg";
import tokyoImg from "@/assets/city-tokyo.jpg";
import parisIcon from "@/assets/icon-paris.png.asset.json";
import newYorkIcon from "@/assets/icon-new-york.png.asset.json";
import londonIcon from "@/assets/icon-london.png.asset.json";
import sanFranciscoIcon from "@/assets/icon-san-francisco.png.asset.json";
import tokyoIcon from "@/assets/icon-tokyo.png.asset.json";
import storyOneImg from "@/assets/story-one.jpg";
import storyTwoImg from "@/assets/story-two.jpg";
import storyThreeImg from "@/assets/story-three.jpg";
import storyFeaturedImg from "@/assets/story-featured.jpg";

export type Destination = {
  slug: string;
  name: string;
  country: string;
  image: string;
  icon: string;
  block: string;
  note: string;
  windowNote: string;
  hotels: number;
};

export const destinations: Destination[] = [
  {
    slug: "paris",
    name: "Paris",
    country: "France",
    image: parisImg,
    icon: parisIcon.url,
    block: "bg-mint",
    note: "Where the family rooms live behind the quietest courtyards.",
    windowNote: "Zinc roofs, first light",
    hotels: 14,
  },
  {
    slug: "new-york",
    name: "New York",
    country: "United States",
    image: newYorkImg,
    icon: newYorkIcon.url,
    block: "bg-mustard",
    note: "Two bathrooms is the whole game here. A few places manage it.",
    windowNote: "Water towers, late gold",
    hotels: 11,
  },
  {
    slug: "london",
    name: "London",
    country: "United Kingdom",
    image: londonImg,
    icon: londonIcon.url,
    block: "bg-sky-pastel",
    note: "Georgian proportions, and the rare fifth bed that isn't a cot.",
    windowNote: "Stucco terraces, soft mist",
    hotels: 12,
  },
  {
    slug: "san-francisco",
    name: "San Francisco",
    country: "United States",
    image: sanFranciscoImg,
    icon: sanFranciscoIcon.url,
    block: "bg-blush",
    note: "Hill-top suites with real living rooms, if you know where to look.",
    windowNote: "Bay windows, fog rolling",
    hotels: 8,
  },
  {
    slug: "tokyo",
    name: "Tokyo",
    country: "Japan",
    image: tokyoImg,
    icon: tokyoIcon.url,
    block: "bg-cream",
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
