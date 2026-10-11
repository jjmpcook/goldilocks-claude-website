import { Link } from "@tanstack/react-router";

import type { Destination } from "@/data/listing-types";

const posterOrder = ["paris", "london", "tokyo", "san-francisco", "new-york"];

export function Destinations({
  destinations,
}: {
  destinations: Destination[];
}) {
  const ordered = posterOrder.flatMap((slug) => {
    const destination = destinations.find((entry) => entry.slug === slug);
    return destination ? [destination] : [];
  });

  return (
    <section id="destinations" className="section-pad scroll-mt-24 bg-cream">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid items-end gap-6 border-b border-chocolate pb-6 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="gl-section-label text-coral">Choose a city</p>
            <h2 className="gl-heading mt-4 text-chocolate">
              Start with the city. Then find the room.
            </h2>
          </div>
          <p className="gl-body-sm max-w-md text-muted-foreground md:justify-self-end">
            Each destination page gathers hotel options with the room setup and
            fit notes up front. Open a property to see the details that matter
            for five or more travelers.
          </p>
        </div>

        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 md:grid md:grid-cols-5 md:gap-5 md:overflow-visible md:pb-0">
          {ordered.map((destination) => (
            <article
              key={destination.slug}
              className="group w-[74vw] shrink-0 snap-start sm:w-[44vw] md:w-auto"
            >
              <Link
                to="/destinations/$city"
                params={{ city: destination.slug }}
                className="block"
              >
                {destination.posterImage && (
                  <img
                    src={destination.posterImage}
                    alt={`Illustrated poster of ${destination.name}`}
                    loading="lazy"
                    width={1024}
                    height={1536}
                    className="gl-city-poster aspect-[2/3] w-full object-cover transition-transform duration-300 ease-out group-hover:-translate-y-1"
                  />
                )}
                <p className="gl-body-sm mt-4 text-muted-foreground transition-colors group-hover:text-chocolate">
                  {destination.note}
                </p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
