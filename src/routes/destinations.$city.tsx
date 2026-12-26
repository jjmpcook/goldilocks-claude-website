import { useState } from "react";
import { RoomFilters } from "@/components/rooms/RoomFilters";
import { defaultRoomFilters, filterHotels } from "@/data/room-layout";
import { createFileRoute, Link, notFound, Outlet, useChildMatches } from "@tanstack/react-router";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { neighborhoodMap } from "@/content/city-maps";
import { TokyoAreaMap } from "@/components/cities/TokyoAreaMap";
import { DestinationMap } from "@/components/cities/LondonNeighborhoodMap";
import { LondonFamilyGuide, LondonGuideLinks } from "@/components/cities/LondonFamilyGuide";
import { londonFaqs, londonSeo } from "@/content/london";
import { faqPageJsonLd } from "@/lib/faq";
import { FoundHotelPanel } from "@/components/booking/FoundHotelPanel";
import { HotelListRow } from "@/components/hotels/HotelListRow";
import { PriceLevelKey } from "@/components/hotels/PriceLevel";
import { JournalCard } from "@/components/journal/JournalCard";
import { JOURNAL_CITIES, getJournalPostsForCity, type JournalCity } from "@/data/journal";
import { groupHotelsByArea } from "@/data/city-areas";
import { getPublishedDestination } from "@/data/listings";
import type { Destination, Hotel } from "@/data/listing-types";
import { HOME_SOCIAL_IMAGE, SITE_ORIGIN, siteUrl, socialImageMeta } from "@/lib/seo";

export const Route = createFileRoute("/destinations/$city")({
  loader: async ({ params }) => {
    const result = await getPublishedDestination({
      data: { slug: params.city },
    });
    if (!result) throw notFound();
    return result;
  },
  head: ({ loaderData, matches }) => {
    if (matches.some((match) => match.routeId.startsWith("/destinations/$city/"))) return {};
    if (!loaderData) {
      return {
        meta: [{ title: "Destination not found" }, { name: "robots", content: "noindex" }],
      };
    }
    const { destination, hotels } = loaderData;
    const isLondon = destination.slug === "london";
    const title = isLondon
      ? londonSeo.title
      : `${destination.name} Hotels for Families of 5+ | Goldilocks List`;
    const description = isLondon
      ? londonSeo.description
      : destination.slug === "tokyo"
        ? `Compare ${hotels.length} Tokyo hotels for families of five or more. Explore neighborhood maps from Asakusa to Shinjuku and check room layouts and sleeping arrangements.`
        : `Browse ${hotels.length} ${hotels.length === 1 ? "hotel" : "hotels"} in ${destination.name} with room configurations that may fit families of five or more.`;
    const url = siteUrl(`/destinations/${encodeURIComponent(destination.slug)}`);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        ...(isLondon
          ? [
              { name: "twitter:title", content: title },
              { name: "twitter:description", content: description },
            ]
          : []),
        ...socialImageMeta(HOME_SOCIAL_IMAGE),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        ...(isLondon
          ? [{ type: "application/ld+json", children: JSON.stringify(faqPageJsonLd(londonFaqs)) }]
          : []),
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
                numberOfItems: hotels.length,
                itemListElement: hotels.map((hotel, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: hotel.name,
                  url: siteUrl(
                    `/destinations/${encodeURIComponent(destination.slug)}/${encodeURIComponent(hotel.slug)}`,
                  ),
                })),
              },
              {
                "@type": "BreadcrumbList",
                "@id": `${url}#breadcrumb`,
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Hotels",
                    item: siteUrl("/book"),
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: destination.name,
                    item: url,
                  },
                ],
              },
            ],
          }),
        },
      ],
    };
  },
  component: DestinationPage,
});

const blockClasses: Record<string, string> = {
  "bg-mint": "bg-cream",
  "bg-mustard": "bg-cream",
  "bg-sky-pastel": "bg-cream",
  "bg-blush": "bg-cream",
  "bg-cream": "bg-cream",
};

function DestinationPage() {
  const destinationData = Route.useLoaderData();
  // A matched child takes over; this works with or without a trailing slash.
  const childMatches = useChildMatches();

  if (childMatches.length > 0) return <Outlet />;

  const { destination, navigationDestinations, hotels } = destinationData;
  const map = neighborhoodMap(destination.slug);
  const heroBackground = ["san-francisco", "new-york"].includes(destination.slug)
    ? "bg-cream"
    : (blockClasses[destination.block] ?? "bg-cream");
  const journalPosts = JOURNAL_CITIES.includes(destination.slug as JournalCity)
    ? getJournalPostsForCity(destination.slug as JournalCity).slice(0, 3)
    : [];

  return (
    <div className="wes">
      <SiteHeader destinations={navigationDestinations} />

      <main>
        {/* Poster hero: poster one side, city copy the other. Fits one viewport on
            desktop and stacks on mobile. */}
        {destination.posterImage ? (
          <section className={`${heroBackground} grid md:min-h-screen md:grid-cols-2`}>
            <div className="flex items-center justify-center px-6 pt-28 pb-10 md:px-10 md:pt-32 md:pb-12">
              <img
                src={destination.posterImage}
                alt={`Illustrated poster of ${destination.name}`}
                width={1023}
                height={1537}
                decoding="async"
                className="gl-city-poster max-h-[65vh] w-auto max-w-full object-contain md:max-h-[calc(100vh-11rem)]"
              />
            </div>

            <div className="flex flex-col justify-center px-6 py-16 md:px-12 md:py-20">
              <p className="eyebrow text-muted-foreground">{destination.country}</p>
              <h1 className="poster mt-5 max-w-xl text-chocolate">
                {destination.name} hotels for families of five
              </h1>
              <div className="gl-hand gl-tilt mt-4 flex items-end gap-2 text-ember">
                <HandArrow />
                Trust me, these actually fit five.
              </div>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                {destination.note}
              </p>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
                {destination.slug === "london" ? (
                  <>
                    Compare London family suites and connecting rooms that can accommodate five or
                    more. Check the beds, bathrooms and age limits for each room category, then
                    confirm the setup for your dates. Start with our{" "}
                    <Link
                      to="/journal/$slug"
                      params={{ slug: "connecting-rooms-explained" }}
                      className="text-goldenrod-ink underline underline-offset-4 hover:text-ember"
                    >
                      guide to connecting and adjoining rooms
                    </Link>
                    .
                  </>
                ) : (
                  <>
                    Each listing focuses on the room category, sleeping arrangement, occupancy, and
                    connection details that matter for a family of five or more.
                  </>
                )}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <div className="inline-flex flex-col items-center gap-2">
                  <Link to="/plan" className="primary-cta [text-wrap:balance] sm:whitespace-nowrap">
                    Plan my trip
                  </Link>
                  <span className="gl-caption text-muted-foreground">
                    Whole-trip planning with Justine
                  </span>
                </div>
                <a
                  href={map ? "#neighborhoods" : "#hotel-list"}
                  className="gl-caption border-b border-chocolate pb-1 text-chocolate transition-colors hover:border-ember hover:text-ember"
                >
                  {map ? "Explore the neighborhood map ↓" : "Browse the hotels below →"}
                </a>
              </div>
              <div className="gl-script gl-trip-note gl-tilt mt-5 ml-2 text-chocolate">
                or hand me the whole trip, I love this part
              </div>
            </div>
          </section>
        ) : (
          <section className="grid pt-28 md:grid-cols-2 md:pt-40">
            <div
              className={`${heroBackground} flex flex-col items-center justify-center px-6 pt-20 pb-14 text-center md:px-12 md:pt-28 md:pb-20`}
            >
              <p className="eyebrow text-muted-foreground">{destination.country}</p>
              <h1 className="poster mt-5 text-ember">{destination.name}</h1>
              <div className="mt-8 flex h-52 w-52 items-center justify-center md:h-64 md:w-64">
                {destination.icon ? (
                  <img
                    src={destination.icon}
                    alt={`Hand-drawn sketch of a ${destination.name} hotel facade`}
                    width={640}
                    height={640}
                    decoding="async"
                    className="gl-city-poster h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-dashed border-chocolate/20">
                    <span className="eyebrow text-center text-muted-foreground">
                      Icon coming soon
                    </span>
                  </div>
                )}
              </div>
              <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
                {destination.note}
              </p>
            </div>

            <div className="relative min-h-[55vh] bg-chocolate/5 md:min-h-[90vh]">
              {destination.image ? (
                <img
                  src={destination.image}
                  alt={`A view over ${destination.name}`}
                  width={1280}
                  height={960}
                  decoding="async"
                  className="gl-photo absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                  <span className="poster text-4xl text-muted-foreground">{destination.name}</span>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Poster cities carry this copy inside the hero, so it is not repeated here. */}
        {!destination.posterImage && (
          <section className="section-pad mx-auto max-w-3xl px-6">
            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
              Each listing focuses on the room category, sleeping arrangement, occupancy, and
              connection details that matter for a family of five or more.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <div className="inline-flex flex-col items-center gap-2">
                <Link to="/plan" className="primary-cta [text-wrap:balance] sm:whitespace-nowrap">
                  Plan my trip
                </Link>
                <span className="gl-caption text-muted-foreground">
                  Whole-trip planning with Justine
                </span>
              </div>
              <a
                href={map ? "#neighborhoods" : "#hotel-list"}
                className="gl-caption border-b border-chocolate pb-1 text-chocolate transition-colors hover:border-ember hover:text-ember"
              >
                {map ? "Explore the neighborhood map ↓" : "Browse the hotels below →"}
              </a>
            </div>
          </section>
        )}

        {map && (
          <DestinationMap
            key={destination.slug}
            destination={destination}
            neighborhoods={map.areas}
            hotels={hotels}
          />
        )}
        {destination.slug === "london" && <LondonGuideLinks />}
        <DestinationHotels destination={destination} hotels={hotels} />
        {destination.slug === "london" && <LondonFamilyGuide hotels={hotels} />}
        {journalPosts.length > 0 && (
          <section className="section-pad border-t border-border bg-cream px-6">
            <div className="mx-auto max-w-6xl">
              <p className="gl-section-label text-muted-foreground">From the journal</p>
              <h2 className="gl-heading mt-4 text-foreground">Notes from {destination.name}</h2>
              <div className="mt-10 grid gap-7 md:grid-cols-3">
                {journalPosts.map((post) => (
                  <JournalCard key={post.slug} post={post} compact />
                ))}
              </div>
            </div>
          </section>
        )}
        <FoundHotelPanel />
      </main>

      <SiteFooter destinations={navigationDestinations} />
    </div>
  );
}

function DestinationHotels({
  destination,
  hotels: allHotels,
}: {
  destination: Destination;
  hotels: Hotel[];
}) {
  const [filters, setFilters] = useState(defaultRoomFilters);
  const hotels = filterHotels(allHotels, filters);
  const areaGroups = groupHotelsByArea(destination.slug, destination.name, hotels);
  const showSingleArea = destination.slug === "london" || destination.slug === "tokyo";

  return (
    <section id="hotel-list" className="scroll-mt-24 border-t-4 border-chocolate bg-ivory">
      <div className="section-pad mx-auto max-w-5xl px-6">
        <p className="eyebrow text-coral">Hotels on the list</p>
        <div className="mt-4 flex flex-wrap items-end gap-x-7 gap-y-2">
          <h2 className="poster text-chocolate">Rooms that fit in {destination.name}</h2>
          <div className="gl-hand gl-tilt pb-1 text-ember">only rooms that truly sleep five</div>
        </div>

        <RoomFilters value={filters} onChange={setFilters} count={hotels.length} />
        {!allHotels.length && (
          <p className="gl-body mt-8 max-w-2xl text-muted-foreground">
            The published hotel edit for {destination.name} is still being prepared. You can plan
            the full trip with Justine now, or browse another city.
          </p>
        )}
        {areaGroups && areaGroups.length >= (showSingleArea ? 1 : 2) ? (
          <>
            {areaGroups.length > 1 && (
              <nav aria-label={`${destination.name} areas`} className="mt-8">
                <p className="eyebrow text-muted-foreground">Jump to an area</p>
                <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
                  {areaGroups.map((group) => (
                    <li key={group.id}>
                      <a
                        href={`#area-${group.id}`}
                        className="gl-caption border-b border-chocolate pb-1 text-chocolate transition-colors hover:border-ember hover:text-ember"
                      >
                        {group.name} ({group.hotels.length})
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            {areaGroups.map((group) => (
              <section
                key={group.id}
                id={`area-${group.id}`}
                aria-labelledby={`area-${group.id}-title`}
                className="mt-14 scroll-mt-24"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 id={`area-${group.id}-title`} className="display text-chocolate">
                    {destination.slug === "london" && group.id !== "more" ? (
                      <Link
                        to="/destinations/$city/neighborhoods/$neighborhood"
                        params={{ city: "london", neighborhood: group.id }}
                        className="underline decoration-chocolate/25 underline-offset-4 hover:text-ember"
                      >
                        {group.name} <span aria-hidden="true">→</span>
                      </Link>
                    ) : (
                      group.name
                    )}
                  </h3>
                  <span className="eyebrow text-muted-foreground">
                    {group.hotels.length} {group.hotels.length === 1 ? "hotel" : "hotels"}
                  </span>
                </div>
                {group.blurb && (
                  <p className="gl-body-sm mt-2 max-w-2xl text-muted-foreground">{group.blurb}</p>
                )}
                {destination.slug === "tokyo" && <TokyoAreaMap group={group} />}
                <ul className="mt-5 divide-y divide-chocolate/15 border-y border-chocolate/15">
                  {group.hotels.map((hotel) => (
                    <HotelListRow key={hotel.id} hotel={hotel} destination={destination} />
                  ))}
                </ul>
              </section>
            ))}
          </>
        ) : (
          <ul className="mt-10 divide-y divide-chocolate/15 border-y border-chocolate/15">
            {hotels.map((hotel) => (
              <HotelListRow key={hotel.id} hotel={hotel} destination={destination} />
            ))}
          </ul>
        )}
        {hotels.some((hotel) => hotel.priceLevel) && <PriceLevelKey className="mt-6 max-w-3xl" />}
        <div className="mt-16 flex flex-col items-end text-right">
          <div className="gl-hand text-chocolate">
            Don&apos;t see your dates or your crew size?{" "}
            <Link
              to="/plan"
              className="underline decoration-ember/40 underline-offset-4 hover:text-ember"
            >
              Ask me.
            </Link>
          </div>
          <div className="gl-script mt-2 text-chocolate">xx, Justine</div>
        </div>
      </div>
    </section>
  );
}

/** Little hand-drawn arrow that points up at the headline above a handwritten note. */
function HandArrow() {
  return (
    <svg
      width="44"
      height="32"
      viewBox="0 0 54 40"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M50 36C34 34 18 26 10 8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4 14l6-8 6 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
