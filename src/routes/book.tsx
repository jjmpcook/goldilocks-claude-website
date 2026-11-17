import { useState } from "react";
import { RoomFilters } from "@/components/rooms/RoomFilters";
import { defaultRoomFilters, filterHotels } from "@/data/room-layout";
import { HotelListRow } from "@/components/hotels/HotelListRow";
import { createFileRoute, Link } from "@tanstack/react-router";

import { FoundHotelPanel } from "@/components/booking/FoundHotelPanel";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getPublishedListings } from "@/data/listings";
import { HOME_SOCIAL_IMAGE, SITE_ORIGIN, siteUrl, socialImageMeta } from "@/lib/seo";

const title = "Hotels for Families of 5+ | Goldilocks List";
const description =
  "Browse destination guides to premium and luxury hotels with room configurations for families of five or more.";

export const Route = createFileRoute("/book")({
  loader: () => getPublishedListings(),
  head: ({ loaderData }) => {
    const url = siteUrl("/book");
    const listedDestinations = loaderData?.destinations.filter((destination) =>
      loaderData.hotels.some((hotel) => hotel.city === destination.slug),
    );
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
                    mainEntity: { "@id": `${url}#destination-list` },
                  },
                  {
                    "@type": "ItemList",
                    "@id": `${url}#destination-list`,
                    numberOfItems: listedDestinations?.length ?? 0,
                    itemListElement: (listedDestinations ?? []).map((destination, index) => ({
                      "@type": "ListItem",
                      position: index + 1,
                      name: destination.name,
                      url: siteUrl(`/destinations/${encodeURIComponent(destination.slug)}`),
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

function BookPage() {
  const { destinations, hotels: allHotels } = Route.useLoaderData();
  const [filters, setFilters] = useState(defaultRoomFilters);
  const hotels = filterHotels(allHotels, filters);

  return (
    <div className="wes bg-cream">
      <SiteHeader destinations={destinations} />

      <main>
        <section className="bg-mint">
          <div className="mx-auto max-w-5xl px-6 pt-40 pb-16 text-center md:pt-44 md:pb-20">
            <p className="eyebrow text-muted-foreground">Premium hotels for families of 5+</p>
            <h1 className="poster mx-auto mt-6 max-w-4xl text-ember">Find the room that fits</h1>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Choose your guest count to see hotels with a room that sleeps that many or more. Each
              listing shows the matching room category and sleeping arrangement.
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

        <div className="mx-auto max-w-5xl px-6">
          <RoomFilters value={filters} onChange={setFilters} count={hotels.length} />
        </div>
        <div id="destination-list">
          {destinations.map((destination) => {
            const cityHotels = hotels.filter((h) => h.city === destination.slug);
            if (cityHotels.length === 0) return null;

            return (
              <section key={destination.slug} className="border-t-4 border-chocolate">
                <div className="bg-blush px-6 py-10 md:py-12">
                  <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="eyebrow text-muted-foreground">{destination.country}</p>
                      <h2 className="poster mt-3 text-chocolate">{destination.name}</h2>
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

                <div className="bg-ivory px-6 py-8 md:py-10">
                  <div className="mx-auto max-w-5xl">
                    <ul className="divide-y divide-chocolate/15">
                      {cityHotels.map((hotel) => (
                        <HotelListRow key={hotel.id} hotel={hotel} destination={destination} />
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <FoundHotelPanel />
      </main>

      <SiteFooter destinations={destinations} />
    </div>
  );
}
