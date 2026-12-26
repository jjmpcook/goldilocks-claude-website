import fm from "front-matter";
import { z } from "zod";

const text = z.string().trim().min(1);
const slug = text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const date = z.string().date();
const author = z.object({ name: text, bio: text, path: z.literal("/about").optional() });
const summary = z.object({ label: text, value: text });
const day = z.object({
  title: text,
  neighborhoods: z.array(text).min(1),
  timing: text,
  transportation: text.optional(),
  logistics: text,
  sources: z
    .array(z.object({ label: text, url: z.string().url().startsWith("https://") }))
    .default([]),
});
const reference = z.object({
  destination: slug,
  hotel: slug,
  rooms: z.array(slug).default([]),
  stayNote: text.optional(),
  draftName: text.optional(),
});
const internalLink = z.object({ label: text, path: text.regex(/^\/(?!\/)[a-z0-9/#_-]*$/) });

const fields = z.object({
  title: text,
  description: text.max(160),
  seoTitle: text.optional(),
  featured: z.boolean().default(false),
  category: z.enum(["itineraries", "where-to-stay", "practical-travel", "room-and-bedding"]),
  destination: z.object({ slug, name: text }).optional(),
  duration: z.number().int().positive().optional(),
  travelers: z.array(text).default([]),
  bestFor: text,
  summary: z.array(summary).min(1),
  days: z.array(day).default([]),
  highlights: z.array(summary).max(10).default([]),
  sections: z.array(z.object({ title: text, body: text })).default([]),
  sources: z
    .array(z.object({ label: text, url: z.string().url().startsWith("https://") }))
    .default([]),
  hotels: z.array(reference).default([]),
  faq: z.array(z.object({ question: text, answer: text })).default([]),
  links: z.array(internalLink).default([]),
  author,
  publishedAt: date.optional(),
  reviewedAt: date.optional(),
  status: z.enum(["draft", "published"]),
});

const sources = import.meta.glob("/content/guides/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const guides = Object.entries(sources).map(([path, source]) => {
  const guideSlug = slug.parse(path.split("/").at(-1)?.replace(/\.md$/, ""));
  const { attributes, body } = fm(source);
  const guide = fields.parse(attributes);
  const introduction = text.parse(body);
  if (guide.status === "published") {
    const { publishedAt, reviewedAt, category, duration, days, highlights, faq } = guide;
    if (
      !publishedAt ||
      !reviewedAt ||
      reviewedAt < publishedAt ||
      highlights.length < 5 ||
      faq.length === 0 ||
      (category === "itineraries" && (!duration || days.length !== duration))
    ) {
      throw new Error(`Guide "${guideSlug}" is missing required publication fields.`);
    }
  }
  return { ...guide, slug: guideSlug, introduction };
});

export type Guide = (typeof guides)[number];

function compareGuides(a: Guide, b: Guide) {
  return (
    Number(b.featured) - Number(a.featured) ||
    (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "") ||
    a.title.localeCompare(b.title)
  );
}

export function getPublishedGuides() {
  return guides.filter((guide) => guide.status === "published").sort(compareGuides);
}

export function getVisibleGuides() {
  return import.meta.env.DEV ? [...guides].sort(compareGuides) : getPublishedGuides();
}
