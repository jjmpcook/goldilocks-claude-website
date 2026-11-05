import { createFileRoute } from "@tanstack/react-router";

import { WindowExperience } from "@/components/home/WindowExperience";
import { Destinations } from "@/components/home/Destinations";
import { Planning } from "@/components/home/Planning";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BookingAccessPopup } from "@/components/booking/BookingAccessPopup";
import { FoundHotelPanel } from "@/components/booking/FoundHotelPanel";
import { getPublishedListings } from "@/data/listings";
import { HOME_SOCIAL_IMAGE, SITE_NAME, SITE_ORIGIN, siteUrl, socialImageMeta } from "@/lib/seo";

const title = "Family Hotels & Trip Planning | Goldilocks List";
const description =
  "Browse researched hotel rooms for families of five or more, or plan a trip with Fora travel advisor Justine Cook for couples and families of every size.";

export const Route = createFileRoute("/")({
  loader: () => getPublishedListings(),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl() },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...socialImageMeta(HOME_SOCIAL_IMAGE),
    ],
    links: [{ rel: "canonical", href: siteUrl() }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${SITE_ORIGIN}/#website`,
              name: SITE_NAME,
              url: siteUrl(),
              description,
              publisher: { "@id": `${SITE_ORIGIN}/#organization` },
            },
            {
              "@type": "WebPage",
              "@id": `${SITE_ORIGIN}/#webpage`,
              url: siteUrl(),
              name: title,
              description,
              isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
              about: [
                { "@id": `${SITE_ORIGIN}/book#webpage` },
                { "@id": `${SITE_ORIGIN}/plan#service` },
              ],
            },
            {
              "@type": "Person",
              "@id": `${SITE_ORIGIN}/about#justine-cook`,
              name: "Justine Cook",
              jobTitle: "Travel Advisor",
              url: siteUrl("/about"),
              sameAs: ["https://www.foratravel.com/advisor/justine-cook"],
            },
            {
              "@type": "Service",
              "@id": `${SITE_ORIGIN}/plan#service`,
              name: "Trip planning and hotel booking with Justine Cook",
              serviceType: "Travel planning and hotel booking assistance",
              url: siteUrl("/plan"),
              provider: { "@id": `${SITE_ORIGIN}/about#justine-cook` },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { destinations, hotels } = Route.useLoaderData();
  const featuredHotel = hotels.find((hotel) => hotel.featured) ?? null;

  return (
    <div className="wes">
      <SiteHeader destinations={destinations} />
      <main>
        <WindowExperience hotel={featuredHotel} />
        <Planning />
        <Destinations destinations={destinations} />
        <FoundHotelPanel />
      </main>
      <SiteFooter destinations={destinations} />
      <BookingAccessPopup />
    </div>
  );
}
