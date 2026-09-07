import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getPublishedHotel } from "@/data/listings";

export const Route = createFileRoute("/destinations/$city/$hotel")({
  loader: async ({ params }) => {
    const result = await getPublishedHotel({
      data: { citySlug: params.city, hotelSlug: params.hotel },
    });
    if (!result) throw notFound();
    return result;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Hotel not found" }, { name: "robots", content: "noindex" }] };
    }

    const { destination, hotel } = loaderData;
    const title = `${hotel.name}, ${destination.name} — Goldilocks List`;
    const description =
      hotel.summary ?? `${hotel.roomType} in ${hotel.neighborhood}, checked for a family of five.`;
    const url = `https://goldilockslist.com/destinations/${destination.slug}/${hotel.slug}`;
    const imageMeta = hotel.imageUrl
      ? [
          { property: "og:image", content: hotel.imageUrl },
          { name: "twitter:image", content: hotel.imageUrl },
        ]
      : [];

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: hotel.imageUrl ? "summary_large_image" : "summary" },
        ...imageMeta,
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Hotel",
            name: hotel.name,
            description,
            url,
            image: hotel.media.map((item) => item.url),
            address: {
              "@type": "PostalAddress",
              addressLocality: destination.name,
              addressCountry: destination.country,
            },
          }),
        },
      ],
    };
  },
  component: HotelPage,
});

const blockClasses: Record<string, string> = {
  "bg-mint": "bg-mint",
  "bg-mustard": "bg-mustard",
  "bg-sky-pastel": "bg-sky-pastel",
  "bg-blush": "bg-blush",
  "bg-cream": "bg-cream",
};

function formatVerifiedDate(value: string | null) {
  if (!value) return null;
  return new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(
    new Date(value),
  );
}

function HotelPage() {
  const { destination, hotel, navigationDestinations } = Route.useLoaderData();
  const verifiedDate = formatVerifiedDate(hotel.lastVerifiedAt);

  return (
    <div className="wes bg-cream">
      <SiteHeader destinations={navigationDestinations} />

      <main>
        <section
          className={`${blockClasses[destination.block] ?? "bg-cream"} grid min-h-[70vh] pt-24 md:grid-cols-2 md:pt-0`}
        >
          <div className="flex flex-col justify-end px-6 py-14 md:px-12 md:py-20">
            <p className="eyebrow text-chocolate/70">
              {destination.name} · {hotel.neighborhood}
            </p>
            <h1 className="poster mt-6 max-w-2xl text-[clamp(2.6rem,7vw,5.6rem)] leading-[1.02] text-chocolate">
              {hotel.name}
            </h1>
            <p className="display mt-8 max-w-xl text-[clamp(1.25rem,2.7vw,1.8rem)] leading-[1.15] text-chocolate/85">
              {hotel.fitNote}
            </p>
            {hotel.summary && (
              <p className="mt-6 max-w-lg text-base leading-relaxed text-chocolate/75">
                {hotel.summary}
              </p>
            )}
            <div className="mt-10 flex flex-wrap items-center gap-6">
              {hotel.bookingUrl ? (
                <a
                  href={hotel.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-chocolate px-7 py-3 text-xs tracking-[0.22em] text-ivory uppercase transition-colors hover:bg-ember"
                >
                  Check availability
                </a>
              ) : (
                <a
                  href={`mailto:justine.cook@fora.travel?subject=${encodeURIComponent(`Booking ${hotel.name}`)}`}
                  className="bg-chocolate px-7 py-3 text-xs tracking-[0.22em] text-ivory uppercase transition-colors hover:bg-ember"
                >
                  Ask about this hotel
                </a>
              )}
              <Link
                to="/destinations/$city"
                params={{ city: destination.slug }}
                className="border-b border-chocolate pb-1 text-xs tracking-[0.22em] uppercase transition-colors hover:border-ember hover:text-ember"
              >
                Back to {destination.name}
              </Link>
            </div>
          </div>

          <div className="relative min-h-[48vh] bg-chocolate/10 md:min-h-[70vh]">
            {hotel.imageUrl ? (
              <img
                src={hotel.imageUrl}
                alt={`${hotel.name} in ${destination.name}`}
                width={1600}
                height={1200}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center p-10 text-center">
                <span className="display text-4xl text-chocolate/35">{hotel.neighborhood}</span>
              </div>
            )}
          </div>
        </section>

        <section className="border-t-4 border-chocolate bg-ivory">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
            <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr]">
              <div>
                <p className="eyebrow text-coral">Rooms that fit</p>
                <h2 className="poster mt-4 text-[clamp(1.9rem,5vw,3.2rem)] leading-[1.08] text-chocolate">
                  The practical details
                </h2>
                {verifiedDate && (
                  <p className="mt-5 text-sm text-chocolate/60">Last verified {verifiedDate}</p>
                )}
              </div>

              <div className="space-y-6">
                {hotel.roomOptions.map((room) => (
                  <article key={room.id} className="border-4 border-chocolate bg-cream p-6 md:p-8">
                    <p className="eyebrow text-goldenrod">Sleeps {room.maxOccupancy}</p>
                    <h3 className="display mt-3 text-[clamp(1.35rem,3vw,2rem)] leading-[1.1] text-chocolate">
                      {room.roomType}
                    </h3>
                    <dl className="mt-6 grid gap-5 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="eyebrow text-chocolate/55">Beds</dt>
                        <dd className="mt-2 text-chocolate">{room.beds}</dd>
                      </div>
                      <div>
                        <dt className="eyebrow text-chocolate/55">Bathrooms</dt>
                        <dd className="mt-2 text-chocolate">
                          {room.bathrooms ?? "Confirm with hotel"}
                        </dd>
                      </div>
                      <div>
                        <dt className="eyebrow text-chocolate/55">Room connection</dt>
                        <dd className="mt-2 capitalize text-chocolate">
                          {room.connectingStatus.replace("_", " ")}
                        </dd>
                      </div>
                      <div>
                        <dt className="eyebrow text-chocolate/55">The fifth bed</dt>
                        <dd className="mt-2 text-chocolate">{room.fifthBedDetails}</dd>
                      </div>
                    </dl>
                    {room.description && (
                      <p className="mt-6 text-sm leading-relaxed text-chocolate/70">
                        {room.description}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {hotel.media.length > 0 && (
          <section className="border-t-4 border-chocolate bg-cream">
            <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
              <p className="eyebrow text-coral">Photography & floor plans</p>
              <h2 className="poster mt-4 text-[clamp(1.9rem,5vw,3.2rem)] leading-[1.08] text-chocolate">
                See how the rooms work
              </h2>
              <div className="mt-10 grid gap-8 md:grid-cols-2">
                {hotel.media.map((item) => (
                  <figure
                    key={item.id}
                    className={item.kind === "floor_plan" ? "md:col-span-2" : undefined}
                  >
                    <img
                      src={item.url}
                      alt={item.altText}
                      loading="lazy"
                      className={`w-full border-8 border-chocolate ${item.kind === "floor_plan" ? "max-h-[48rem] bg-ivory object-contain" : "aspect-[4/3] object-cover"}`}
                    />
                    {item.caption && (
                      <figcaption className="mt-3 text-xs tracking-[0.18em] text-chocolate/60 uppercase">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <SiteFooter destinations={navigationDestinations} />
    </div>
  );
}
