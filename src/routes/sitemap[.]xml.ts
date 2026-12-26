import { createFileRoute } from "@tanstack/react-router";

import { londonNeighborhoodPaths } from "@/content/london-neighborhoods";
import { getPublishedSitemapEntries } from "@/data/listings";
import { getPublishedGuides } from "@/data/guides.server";
import { getPublishedJournalPosts } from "@/data/journal";
import { siteUrl } from "@/lib/seo";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const { destinations, hotels } = await getPublishedSitemapEntries();
        const guides = getPublishedGuides();
        const paths = [
          "/",
          "/about",
          "/book",
          "/faq",
          "/journal",
          ...(guides.length > 0 ? ["/guides"] : []),
          ...guides.map((guide) => `/guides/${guide.slug}`),
          "/plan",
          "/portal",
          "/privacy",
          ...getPublishedJournalPosts().map((post) => `/journal/${encodeURIComponent(post.slug)}`),
          ...destinations.map((slug) => `/destinations/${encodeURIComponent(slug)}`),
          ...(destinations.includes("london") ? londonNeighborhoodPaths : []),
          ...hotels.map(
            ({ destinationSlug, hotelSlug }) =>
              `/destinations/${encodeURIComponent(destinationSlug)}/${encodeURIComponent(hotelSlug)}`,
          ),
        ];
        const urls = [...new Set(paths.map((path) => siteUrl(path)))];
        const sitemap = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`),
          "</urlset>",
          "",
        ].join("\n");

        return new Response(sitemap, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=300, s-maxage=3600",
          },
        });
      },
    },
  },
});
