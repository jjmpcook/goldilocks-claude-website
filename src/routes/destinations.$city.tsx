import { createFileRoute, Link, notFound, Outlet, useMatchRoute } from "@tanstack/react-router";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ClientPortalLink } from "@/components/booking/ClientPortalLink";
import { getPublishedDestination } from "@/data/listings";
import type { Hotel } from "@/data/listing-types";

export const Route = createFileRoute("/destinations/$city")({
  loader: async ({ params }) => {
    const result = await getPublishedDestination({ data: { slug: params.city } });
    if (!result) throw notFound();
    return result;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Destination not found" }, { name: "robots", content: "noindex" }] };
    }
    const { destination } = loaderData;
    const title = `${destination.name} hotels for families of five — Goldilocks List`;
    const description = `${destination.note} ${destination.hotels} hotels in ${destination.name} on the Goldilocks List.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: DestinationPage,
});

const blockClasses: Record<string, string> = {
  "bg-mint": "bg-mint",
  "bg-mustard": "bg-mustard",
  "bg-sky-pastel": "bg-sky-pastel",
  "bg-blush": "bg-blush",
  "bg-cream": "bg-cream",
};

function DestinationPage() {
  const destinationData = Route.useLoaderData();
  const matchRoute = useMatchRoute();
  const hotelRouteMatch = matchRoute({
    to: "/destinations/$city/$hotel",
    fuzzy: false,
  });

  if (hotelRouteMatch) return <Outlet />;

  const { destination, navigationDestinations, hotels } = destinationData;

  return (
    <div className="wes">
      <SiteHeader destinations={navigationDestinations} />

      <main>
        {/* Poster hero: poster one side, city copy the other. Fits one viewport on
            desktop; stacks and scrolls on mobile. The poster carries the city name,
            so there is no <h1> and no separate facade icon. */}
        {destination.posterImage ? (
          <section
            className={`${blockClasses[destination.block] ?? "bg-cream"} grid md:min-h-screen md:grid-cols-2`}
          >
            <div className="flex items-center justify-center px-6 pt-28 pb-10 md:px-10 md:pt-32 md:pb-12">
              <img
                src={destination.posterImage}
                alt={`Illustrated poster of ${destination.name}`}
                width={1023}
                height={1537}
                className="max-h-[65vh] w-auto max-w-full object-contain md:max-h-[calc(100vh-11rem)]"
              />
            </div>

            <div className="flex flex-col justify-center px-6 py-16 md:px-12 md:py-20">
              <p className="eyebrow text-chocolate/70">{destination.country}</p>
              <p className="display mt-6 text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.08]">
                {destination.hotels > 0
                  ? `${destination.hotels} ${destination.hotels === 1 ? "hotel" : "hotels"} in ${destination.name} ${destination.hotels === 1 ? "is" : "are"} on the list.`
                  : `The ${destination.name} hotel edit is in progress.`}
              </p>
              <p className="mt-6 max-w-md text-base leading-relaxed text-chocolate/80">
                {destination.note}
              </p>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-chocolate/70">
                The full city edit — floor plans, sleeping arrangements and the neighbourhoods worth
                the walk — is being written now.
              </p>
              <div className="mt-10">
                <ClientPortalLink />
              </div>
              <div className="mt-10 h-px w-24 bg-goldenrod" />
              <Link
                to="/"
                className="mt-10 inline-block self-start border-b border-chocolate pb-1 text-xs tracking-[0.22em] uppercase transition-colors hover:border-ember hover:text-ember"
              >
                Back to the list
              </Link>
            </div>
          </section>
        ) : (
          <section className="grid pt-28 md:grid-cols-2 md:pt-40">
            <div
              className={`${blockClasses[destination.block] ?? "bg-cream"} flex flex-col items-center justify-center px-6 pt-20 pb-14 text-center md:px-12 md:pt-28 md:pb-20`}
            >
              <p className="eyebrow text-chocolate/70">{destination.country}</p>
              <h1 className="poster mt-5 text-[clamp(2.8rem,8vw,5.5rem)] leading-[1.08] text-ember">
                {destination.name}
              </h1>
              <div className="mt-8 flex h-52 w-52 items-center justify-center md:h-64 md:w-64">
                {destination.icon ? (
                  <img
                    src={destination.icon}
                    alt={`Hand-drawn sketch of a ${destination.name} hotel facade`}
                    width={640}
                    height={640}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-dashed border-chocolate/20">
                    <span className="eyebrow text-center text-chocolate/30">Icon coming soon</span>
                  </div>
                )}
              </div>
              <p className="mt-8 max-w-md text-base leading-relaxed text-chocolate/80">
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
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                  <span className="poster text-4xl text-chocolate/35">{destination.name}</span>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Poster cities carry this copy inside the hero, so it is not repeated here. */}
        {!destination.posterImage && (
          <section className="mx-auto max-w-3xl px-6 py-20 md:py-28">
            <p className="display text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.08]">
              {destination.hotels > 0
                ? `${destination.hotels} ${destination.hotels === 1 ? "hotel" : "hotels"} in ${destination.name} ${destination.hotels === 1 ? "is" : "are"} on the list.`
                : `The ${destination.name} hotel edit is in progress.`}
            </p>
            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
              The full city edit — floor plans, sleeping arrangements and the neighbourhoods worth
              the walk — is being written now.
            </p>
            <div className="mt-10">
              <ClientPortalLink />
            </div>
            <div className="mt-10 h-px w-24 bg-goldenrod" />
            <Link
              to="/"
              className="mt-10 inline-block border-b border-chocolate pb-1 text-xs tracking-[0.22em] uppercase transition-colors hover:border-ember hover:text-ember"
            >
              Back to the list
            </Link>
          </section>
        )}

        <DestinationHotels cityName={destination.name} hotels={hotels} />
      </main>

      <SiteFooter destinations={navigationDestinations} />
    </div>
  );
}

function DestinationHotels({ cityName, hotels }: { cityName: string; hotels: Hotel[] }) {
  if (!hotels.length) return null;

  return (
    <section className="border-t-4 border-chocolate bg-ivory">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <p className="eyebrow text-coral">Hotels on the list</p>
        <h2 className="poster mt-4 text-[clamp(1.9rem,5vw,3.2rem)] leading-[1.08] text-chocolate">
          Rooms that fit in {cityName}
        </h2>

        <ul className="mt-10 divide-y divide-chocolate/15 border-y border-chocolate/15">
          {hotels.map((hotel) => (
            <li
              key={hotel.id}
              className="grid gap-4 py-7 md:grid-cols-[1fr_auto] md:items-start md:gap-10"
            >
              <div>
                <Link
                  to="/destinations/$city/$hotel"
                  params={{ city: hotel.city, hotel: hotel.slug }}
                  className="display text-[clamp(1.2rem,2.8vw,1.75rem)] leading-[1.08] text-chocolate underline decoration-chocolate/30 underline-offset-4 transition-colors hover:text-ember"
                >
                  {hotel.name}
                </Link>
                <p className="mt-2 text-sm text-chocolate/65">{hotel.neighborhood}</p>
                {hotel.summary && (
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-chocolate/70">
                    {hotel.summary}
                  </p>
                )}
              </div>
              <div className="md:max-w-xs md:text-right">
                <p className="text-sm text-chocolate">{hotel.roomType}</p>
                <p className="eyebrow mt-2 text-coral">{hotel.fitNote}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
