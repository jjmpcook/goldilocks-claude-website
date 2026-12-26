import { useState } from "react";
import { createFileRoute, getRouteApi, Link, notFound } from "@tanstack/react-router";

import { LondonHotelMap } from "@/components/cities/LondonHotelMap";
import { HotelListRow } from "@/components/hotels/HotelListRow";
import { ListingImage } from "@/components/hotels/ListingImage";
import { PriceLevelKey } from "@/components/hotels/PriceLevel";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { RoomFilters } from "@/components/rooms/RoomFilters";
import { londonNeighborhoods } from "@/content/london-neighborhoods";
import { groupHotelsByArea } from "@/data/city-areas";
import type { Destination, Hotel } from "@/data/listing-types";
import { defaultRoomFilters, filterHotels } from "@/data/room-layout";
import { siteUrl, socialImageMeta } from "@/lib/seo";

const cityRoute = getRouteApi("/destinations/$city");
const textLink =
  "text-chocolate underline decoration-chocolate/40 underline-offset-4 hover:text-ember";

export const Route = createFileRoute("/destinations/$city/neighborhoods/$neighborhood")({
  loader: ({ params }) => {
    const area = londonNeighborhoods.find(({ id }) => id === params.neighborhood);
    if (params.city !== "london" || !area) throw notFound();
    const { id, name, blurb, intro, roomTip } = area;
    return { id, name, blurb, intro, roomTip };
  },
  head: ({ loaderData: area }) => {
    if (!area)
      return {
        meta: [{ title: "Neighborhood not found" }, { name: "robots", content: "noindex" }],
      };
    const title = `${area.name} with Kids | London | Goldilocks List`;
    const description = `${area.blurb} Explore ${area.name} and compare London hotel rooms for families of five or more.`;
    const url = siteUrl(`/destinations/london/neighborhoods/${area.id}`);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        ...socialImageMeta(),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Hotels", item: siteUrl("/book") },
              {
                "@type": "ListItem",
                position: 2,
                name: "London",
                item: siteUrl("/destinations/london"),
              },
              { "@type": "ListItem", position: 3, name: area.name, item: url },
            ],
          }),
        },
      ],
    };
  },
  component: NeighborhoodPage,
});

function NeighborhoodPage() {
  const area = Route.useLoaderData();
  const { destination, hotels, navigationDestinations } = cityRoute.useLoaderData();
  const groups = groupHotelsByArea("london", "London", hotels);
  const group = groups?.find(({ id }) => id === area.id);
  const listings = group?.hotels ?? [];
  const lead = listings[0];
  const photo = lead?.media.find(({ url }) => url === lead.imageUrl);
  return (
    <div className="wes">
      <SiteHeader destinations={navigationDestinations} />
      <main className="mx-auto max-w-6xl px-6 pt-28 pb-16 md:pt-36">
        <Link
          to="/destinations/$city"
          params={{ city: "london" }}
          hash="neighborhoods"
          className="eyebrow hover:underline"
        >
          ← London neighborhood map
        </Link>
        <div className="mt-6 grid items-center gap-8 md:grid-cols-2 md:gap-14">
          <div>
            <h1>{area.name}</h1>
            <p className="gl-subhead mt-4 text-goldenrod-ink">{area.blurb}</p>
            <p className="gl-body mt-5">{area.intro}</p>
            {group && (
              <a href={`#map-${area.id}`} className={`mt-3 inline-block ${textLink}`}>
                View {listings.length === 1 ? "the hotel" : "hotels"} on the map ↓
              </a>
            )}
            <aside className="mt-6 border-l-2 border-goldenrod pl-5">
              <h2 className="sr-only">Family room advice</h2>
              <span className="eyebrow">Before you book</span>
              <p className="gl-body-sm mt-1">{area.roomTip}</p>
            </aside>
          </div>
          {lead && photo && (
            <figure>
              <Link to="/destinations/$city/$hotel" params={{ city: "london", hotel: lead.slug }}>
                <ListingImage
                  key={lead.slug}
                  sources={[photo.url]}
                  alt={photo.altText || lead.name}
                  width={720}
                  height={540}
                  className="gl-photo aspect-[4/3] w-full object-cover"
                />
                <span className={`gl-body-sm mt-2 inline-block ${textLink}`}>{lead.name} →</span>
              </Link>
              {photo.credit && (
                <figcaption className="gl-body-sm text-muted-foreground">{photo.credit}</figcaption>
              )}
            </figure>
          )}
        </div>
        {group && (
          <section
            className="london-map -mx-6 mt-12 md:mx-0 md:mt-16"
            aria-label={`Hotel map of ${area.name}`}
          >
            <LondonHotelMap key={area.id} area={group} onGuide />
          </section>
        )}
        <NeighborhoodHotels key={area.id} hotels={listings} destination={destination} />
        <nav className="mt-12 border-t border-border pt-8" aria-label="More London neighborhoods">
          <h2>Elsewhere in London</h2>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            {londonNeighborhoods
              .filter(({ id }) => id !== area.id)
              .map(({ id, name }) => (
                <li key={id}>
                  <Link
                    to="/destinations/$city/neighborhoods/$neighborhood"
                    params={{ city: "london", neighborhood: id }}
                    className={textLink}
                  >
                    {name}
                  </Link>
                </li>
              ))}
          </ul>
          <Link
            to="/guides/$slug"
            params={{ slug: "where-to-stay-in-london-with-kids" }}
            className={`mt-8 inline-block ${textLink}`}
          >
            Where to stay in London with kids →
          </Link>
        </nav>
      </main>
      <SiteFooter destinations={navigationDestinations} />
    </div>
  );
}

function NeighborhoodHotels({
  hotels,
  destination,
}: {
  hotels: Hotel[];
  destination: Destination;
}) {
  const [filters, setFilters] = useState(defaultRoomFilters);
  const matches = filterHotels(hotels, filters);
  return (
    <section className="mt-12 md:mt-16">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2>Family rooms in this area</h2>
        <Link
          to="/destinations/$city"
          params={{ city: "london" }}
          hash="hotel-list"
          className={textLink}
        >
          All London hotels →
        </Link>
      </div>
      {hotels.length ? (
        <RoomFilters value={filters} onChange={setFilters} count={matches.length} />
      ) : (
        <p className="gl-body mt-4">
          We don’t have a family room listed here yet. Browse all London hotels for nearby options.
        </p>
      )}
      <ul className="divide-y divide-chocolate/15">
        {matches.map((hotel) => (
          <HotelListRow key={hotel.id} hotel={hotel} destination={destination} />
        ))}
      </ul>
      {matches.some((hotel) => hotel.priceLevel) && <PriceLevelKey className="mt-6 max-w-3xl" />}
    </section>
  );
}
