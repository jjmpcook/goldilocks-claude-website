import { createFileRoute, Link } from "@tanstack/react-router";

import { NextStepPanel } from "@/components/booking/NextStepPanel";
import { HotelListRow } from "@/components/hotels/HotelListRow";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getPublishedListings } from "@/data/listings";
import { HOME_SOCIAL_IMAGE, SITE_ORIGIN, siteUrl, socialImageMeta } from "@/lib/seo";

const title = "Hotels for Families of 5+ | Goldilocks List";
const description =
  "Browse premium and luxury hotels with room configurations for families of five or more. Compare sleeping arrangements, fit notes, and research status.";

export const Route = createFileRoute("/book")({
  loader: () => getPublishedListings(),
  head: ({ loaderData }) => {
    const url = siteUrl("/book");
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        ...socialImageMeta(HOME_SOCIAL_IMAGE),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: loaderData
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@graph": [
                  {
                    "@type": "CollectionPage",
                    "@id": `${url}#webpage`,
                    url,
                    name: title,
                    description,
                    isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
                    mainEntity: { "@id": `${url}#hotel-list` },
                  },
                  {
                    "@type": "ItemList",
                    "@id": `${url}#hotel-list`,
                    numberOfItems: loaderData.hotels.length,
                    itemListElement: loaderData.hotels.map((hotel, index) => ({
                      "@type": "ListItem",
                      position: index + 1,
                      name: hotel.name,
                      url: siteUrl(
                        `/destinations/${encodeURIComponent(hotel.city)}/${encodeURIComponent(hotel.slug)}`,
                      ),
                    })),
                  },
                ],
              }),
            },
          ]
        : [],
    };
  },
  component: BookPage,
});

const blockClasses: Record<string, string> = {
  "bg-mint": "bg-mint",
  "bg-mustard": "bg-mustard",
  "bg-sky-pastel": "bg-sky-pastel",
  "bg-blush": "bg-blush",
  "bg-cream": "bg-cream",
};

function BookPage() {
  const { destinations, hotels } = Route.useLoaderData();

  return (
    <div className="wes bg-cream">
      <SiteHeader destinations={destinations} />

      <main>
        <section className="bg-mint">
          <div className="mx-auto max-w-5xl px-6 pt-40 pb-16 text-center md:pt-44 md:pb-20">
            <p className="eyebrow text-muted-foreground">Premium hotels for families of 5+</p>
            <h1 className="poster mx-auto mt-6 max-w-4xl text-ember">
              Find the room that fits
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Browse hotel options by city. Each listing focuses on the room category, sleeping
              arrangement, connection details, and current research status. Always reconfirm the
              exact setup for your dates and children's ages before booking.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
              <Link
                to="/about"
                className="inline-block border-b border-chocolate pb-1 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:border-ember hover:text-ember"
              >
                How the list is researched →
              </Link>
            </div>
          </div>
        </section>

        {destinations.map((destination) => {
          const cityHotels = hotels.filter((h) => h.city === destination.slug);
          if (cityHotels.length === 0) return null;

          return (
            <section key={destination.slug} className="border-t-4 border-chocolate">
              <div
                className={`${blockClasses[destination.block] ?? "bg-cream"} px-6 py-10 md:py-12`}
              >
                <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow text-muted-foreground">{destination.country}</p>
                    <h2 className="poster mt-3 text-chocolate">
                      {destination.name}
                    </h2>
                  </div>
                  <Link
                    to="/destinations/$city"
                    params={{ city: destination.slug }}
                    className="border-b border-chocolate pb-1 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:border-ember hover:text-ember"
                  >
                    View destination
                  </Link>
                </div>
              </div>

              <ul className="mx-auto max-w-5xl divide-y divide-chocolate/15 px-6">
                {cityHotels.map((hotel) => (
                  // Same row as the destination pages: hotel photo thumbnail
                  // (falls back to a room photo, then the city sketch).
                  <HotelListRow key={hotel.id} hotel={hotel} destination={destination} />
                ))}
              </ul>
            </section>
          );
        })}

        <NextStepPanel />
      </main>

      <SiteFooter destinations={destinations} />
    </div>
  );
}
