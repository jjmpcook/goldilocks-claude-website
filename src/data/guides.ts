import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { getVisibleGuides } from "./guides.server";
import { getPublishedListings } from "./listings";

export const guideCategories = {
  itineraries: "Itineraries",
  "where-to-stay": "Where to Stay",
  "practical-travel": "Practical Travel Guides",
  "room-and-bedding": "Room & Bedding Guides",
} as const;

export const getGuideIndex = createServerFn({ method: "GET" }).handler(() =>
  getVisibleGuides().map(
    ({ slug, title, description, category, destination, travelers, duration, status, hotels }) => ({
      slug,
      title,
      description,
      category,
      destination,
      travelers,
      duration,
      status,
      hotels,
    }),
  ),
);

export const getGuideDetail = createServerFn({ method: "GET" })
  .validator(z.string())
  .handler(async ({ data: slug }) => {
    const guide = getVisibleGuides().find((entry) => entry.slug === slug);
    if (!guide) return null;

    const { hotels } = guide.hotels.length ? await getPublishedListings() : { hotels: [] };
    const relatedHotels = guide.hotels.flatMap((reference) => {
      const hotel = hotels.find(
        (candidate) =>
          candidate.city === reference.destination && candidate.slug === reference.hotel,
      );
      if (!hotel) return [];
      const rooms = hotel.roomOptions.filter(
        (room) => room.lastVerifiedAt && reference.rooms.includes(room.slug),
      );
      return [{ name: hotel.name, destination: hotel.city, slug: hotel.slug, rooms }];
    });
    return { guide, relatedHotels };
  });
