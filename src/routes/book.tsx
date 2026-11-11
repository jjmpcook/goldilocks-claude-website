import { useState } from "react";
import { RoomFilters } from "@/components/rooms/RoomFilters";
import { defaultRoomFilters, filterHotels } from "@/data/room-layout";
import { HotelListRow } from "@/components/hotels/HotelListRow";
import { createFileRoute, Link } from "@tanstack/react-router";

import { FoundHotelPanel } from "@/components/booking/FoundHotelPanel";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { groupHotelsByArea } from "@/data/city-areas";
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
  const filtering = filters.separateBedrooms || filters.occupancy !== 5;

  return (
    <div className="wes bg-cream">
      <SiteHeader destinations={destinations} />

      <main>
        <section className="bg-mint">
          <div className="mx-auto max-w-5xl px-6 pt-40 pb-16 text-center md:pt-44 md:pb-20">
            <p className="eyebrow text-muted-foreground">Premium hotels for families of 5+</p>
            <h1 className="poster mx-auto mt-6 max-w-4xl text-ember">Find the room that fits</h1>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Choose a destination to explore its researched hotel list. Each city page focuses on
              the room category, sleeping arrangement, connection details, and current research
              status.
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
            const areaGroups = groupHotelsByArea(destination.slug, destination.name, cityHotels);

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
                    {filtering ? (
                      <ul className="divide-y divide-chocolate/15">
                        {cityHotels.map((hotel) => (
                          <HotelListRow key={hotel.id} hotel={hotel} destination={destination} />
                        ))}
                      </ul>
                    ) : areaGroups?.length ? (
                      <>
                        <div className="max-w-2xl">
                          <p className="eyebrow text-coral">Browse Tokyo by neighborhood</p>
                          <p className="gl-body-sm mt-3 text-muted-foreground">
                            Choose an area to jump directly to its researched hotel listings.
                          </p>
                        </div>
                        <ul className="mt-7 grid gap-4 md:grid-cols-2">
                          {areaGroups.map((group) => (
                            <li key={group.id}>
                              <Link
                                to="/destinations/$city"
                                params={{ city: destination.slug }}
                                hash={`area-${group.id}`}
                                className="group block h-full border border-chocolate/20 bg-cream p-5 transition-colors hover:border-ember"
                              >
                                <div className="flex items-baseline justify-between gap-4">
                                  <h3 className="display text-chocolate transition-colors group-hover:text-ember">
                                    {group.name}
                                  </h3>
                                  <span className="eyebrow whitespace-nowrap text-muted-foreground">
                                    {group.hotels.length}{" "}
                                    {group.hotels.length === 1 ? "hotel" : "hotels"}
                                  </span>
                                </div>
                                {group.blurb && (
                                  <p className="gl-body-sm mt-3 text-muted-foreground">
                                    {group.blurb}
                                  </p>
                                )}
                                <span className="mt-5 inline-block border-b border-chocolate pb-1 text-xs tracking-[0.18em] text-chocolate uppercase transition-colors group-hover:border-ember group-hover:text-ember">
                                  View neighborhood →
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-5">
                        <p className="gl-body-sm max-w-2xl text-muted-foreground">
                          Explore {cityHotels.length} researched{" "}
                          {cityHotels.length === 1 ? "hotel" : "hotels"} with room and fit details
                          for larger families.
                        </p>
                        <Link
                          to="/destinations/$city"
                          params={{ city: destination.slug }}
                          className="border-b border-chocolate pb-1 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:border-ember hover:text-ember"
                        >
                          Browse {destination.name} hotels →
                        </Link>
                      </div>
                    )}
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
