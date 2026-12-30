import fm from "front-matter";

import { faqEntries, getFaqById, type FaqEntry } from "@/content/faq";
import type { Hotel } from "@/data/listing-types";

export const JOURNAL_CITIES = ["paris", "london", "tokyo", "san-francisco", "new-york"] as const;

export type JournalCity = (typeof JOURNAL_CITIES)[number];

export const JOURNAL_CITY_NAMES: Record<JournalCity, string> = {
  paris: "Paris",
  london: "London",
  tokyo: "Tokyo",
  "san-francisco": "San Francisco",
  "new-york": "New York",
};

export type JournalPost = {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  date: string;
  heroImage: string;
  heroAlt: string;
  heroCredit?: string;
  city?: JournalCity;
  hotels: string[];
  draft: boolean;
  faq: FaqEntry[];
  body: string;
  readingMinutes: number;
};

const rawPostFiles = import.meta.glob("/content/journal/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const requiredFields = ["title", "description", "date", "heroImage", "heroAlt"] as const;

function warn(slug: string, message: string) {
  console.warn(`[journal:${slug}] ${message}`);
}

function stringValue(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function dateValue(value: unknown) {
  if (value instanceof Date && !Number.isNaN(value.valueOf())) {
    return value.toISOString().slice(0, 10);
  }
  return stringValue(value);
}

function parsePostFaq(value: unknown, slug: string): FaqEntry[] {
  if (value === undefined) return [];
  if (!Array.isArray(value)) {
    warn(slug, "faq must be a YAML list");
    return [];
  }

  return value.flatMap((rawEntry, index) => {
    if (typeof rawEntry === "string") {
      const centralEntry = getFaqById(rawEntry.trim());
      if (!centralEntry) {
        warn(slug, `faq entry ${index + 1} references unknown id "${rawEntry}"`);
        return [];
      }
      return [centralEntry];
    }

    if (!rawEntry || typeof rawEntry !== "object") {
      warn(slug, `faq entry ${index + 1} must be an object or FAQ id`);
      return [];
    }

    const entry = rawEntry as Record<string, unknown>;
    const id = stringValue(entry["id"]);
    const question = stringValue(entry["q"]);
    const answer = stringValue(entry["a"]);
    const centralEntry = getFaqById(id) ?? faqEntries.find((candidate) => candidate.q === question);

    if (centralEntry) {
      if (question && question !== centralEntry.q) {
        warn(
          slug,
          `faq "${centralEntry.id}" question differs from src/content/faq.ts; using the central wording`,
        );
      }
      if (answer && answer !== centralEntry.a) {
        warn(
          slug,
          `faq "${centralEntry.id}" answer differs from src/content/faq.ts; using the central wording`,
        );
      }
      return [centralEntry];
    }

    if (!id || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
      warn(slug, `faq entry ${index + 1} needs a kebab-case id`);
      return [];
    }
    if (!question) {
      warn(slug, `faq "${id}" is missing q`);
      return [];
    }

    return [
      {
        id,
        group: "rooms" as const,
        q: question,
        a: answer,
        pages: ["journal" as const],
      },
    ];
  });
}

function parsePost(path: string, source: string): JournalPost {
  const slug = path.split("/").at(-1)?.replace(/\.md$/, "") ?? "untitled";
  const { attributes, body } = fm<Record<string, unknown>>(source);

  for (const field of requiredFields) {
    const value = field === "date" ? dateValue(attributes[field]) : stringValue(attributes[field]);
    if (!value) warn(slug, `missing required frontmatter field "${field}"`);
  }

  const title = stringValue(attributes["title"]) || slug.replaceAll("-", " ");
  const description = stringValue(attributes["description"]);
  const date = dateValue(attributes["date"]);
  const heroImage = stringValue(attributes["heroImage"]);
  const heroAlt = stringValue(attributes["heroAlt"]);
  const heroCredit = stringValue(attributes["heroCredit"]);
  const rawCity = stringValue(attributes["city"]);
  const city = JOURNAL_CITIES.includes(rawCity as JournalCity)
    ? (rawCity as JournalCity)
    : undefined;

  if (rawCity && !city) {
    warn(slug, `unsupported city "${rawCity}"; expected one of ${JOURNAL_CITIES.join(", ")}`);
  }
  if (description.length > 160) {
    warn(slug, `description is ${description.length} characters; keep it near 160 or fewer`);
  }
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    warn(slug, `date "${date}" must use YYYY-MM-DD`);
  }
  if (heroImage && !heroImage.startsWith("/images/journal/")) {
    warn(slug, `heroImage should live under /public/images/journal/`);
  }

  const hotels = Array.isArray(attributes["hotels"])
    ? attributes["hotels"].map(stringValue).filter(Boolean)
    : [];
  if (attributes["hotels"] !== undefined && !Array.isArray(attributes["hotels"])) {
    warn(slug, "hotels must be a YAML list of hotel slugs");
  }

  const wordCount = body.trim().split(/\s+/).filter(Boolean).length;
  const faq = parsePostFaq(attributes["faq"], slug);

  return {
    slug,
    title,
    seoTitle: stringValue(attributes["seoTitle"]) || undefined,
    description,
    date,
    heroImage,
    heroAlt,
    ...(heroCredit ? { heroCredit } : {}),
    ...(city ? { city } : {}),
    hotels,
    draft: attributes["draft"] === true,
    faq,
    body: body.trim(),
    readingMinutes: Math.max(1, Math.ceil(wordCount / 220)),
  };
}

export const allJournalPosts = Object.entries(rawPostFiles)
  .map(([path, source]) => parsePost(path, source))
  .sort((a, b) => b.date.localeCompare(a.date));

export function getPublishedJournalPosts() {
  return allJournalPosts.filter((post) => !post.draft);
}

export function getVisibleJournalPosts() {
  return import.meta.env.DEV ? allJournalPosts : getPublishedJournalPosts();
}

export function getVisibleJournalPost(slug: string) {
  return getVisibleJournalPosts().find((post) => post.slug === slug);
}

export function getJournalPostsForCity(city: JournalCity) {
  return getVisibleJournalPosts().filter((post) => post.city === city);
}

const warnedHotelReferences = new Set<string>();

export function warnForUnknownJournalHotels(posts: JournalPost[], hotels: Hotel[]) {
  const knownSlugs = new Set(hotels.map((hotel) => hotel.slug));
  for (const post of posts) {
    for (const hotelSlug of post.hotels) {
      const warningKey = `${post.slug}:${hotelSlug}`;
      if (!knownSlugs.has(hotelSlug) && !warnedHotelReferences.has(warningKey)) {
        warnedHotelReferences.add(warningKey);
        warn(post.slug, `hotel slug "${hotelSlug}" does not match a published hotel`);
      }
    }
  }
}

export function formatJournalDate(date: string) {
  if (!date) return "Date forthcoming";
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
