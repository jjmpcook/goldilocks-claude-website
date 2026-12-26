import { Link } from "@tanstack/react-router";

import { FaqSection } from "@/components/faq/FaqSection";
import { londonFaqs } from "@/content/london";
import type { Hotel } from "@/data/listing-types";

const textLink =
  "text-goldenrod-ink underline decoration-current underline-offset-4 transition-colors hover:text-ember";

const examples = [
  {
    slug: "the-ampersand-hotel",
    area: "South Kensington",
    note: "Review the Science Family Suite's bed arrangement and children's age limits before choosing it for your family.",
  },
  {
    slug: "browns-hotel",
    area: "Mayfair",
    note: "Compare the interconnecting family-room option, including the fifth sleeping space and any rollaway restrictions.",
  },
  {
    slug: "the-carlton-tower-jumeirah",
    area: "Knightsbridge",
    note: "Check the Family Garden Suite's connecting configuration, sofa bed and confirmation terms for your dates.",
  },
];

export function LondonFamilyGuide({ hotels }: { hotels: Hotel[] }) {
  const availableExamples = examples.flatMap((example) => {
    const hotel = hotels.find((candidate) => candidate.slug === example.slug);
    return hotel ? [{ ...example, hotel }] : [];
  });

  return (
    <>
      <section className="section-pad border-t border-border bg-cream px-6">
        <div className="mx-auto max-w-5xl">
          <p className="gl-section-label text-muted-foreground">Planning your London stay</p>
          <h2 className="gl-heading mt-4 text-foreground">Choose the room, then the hotel.</h2>
          <p className="gl-body mt-5 max-w-3xl text-foreground">
            For a family of five in London, the useful detail is where everyone sleeps. A beautiful
            suite may still put the fifth person on a sofa bed; two connecting rooms may offer more
            beds and a second bathroom. Start with the bed list, then check the bathroom count,
            doors between sleeping areas and occupancy rules for your children’s ages.
          </p>
          <p className="gl-body mt-5 max-w-3xl text-foreground">
            If the room names feel unclear, read the{" "}
            <Link
              to="/journal/$slug"
              params={{ slug: "connecting-rooms-explained" }}
              className={textLink}
            >
              connecting vs. adjoining rooms guide
            </Link>
            . Each hotel listing identifies a specific room setup to investigate, rather than a
            promise that every room at that hotel sleeps five.
          </p>
          <p className="gl-body mt-5 max-w-3xl text-foreground">
            Still choosing your base? Compare museum, theatre and rail-friendly areas in our{" "}
            <Link
              to="/guides/$slug"
              params={{ slug: "where-to-stay-in-london-with-kids" }}
              className={textLink}
            >
              guide to where to stay in London with kids
            </Link>
            , then use the{" "}
            <Link
              to="/guides/$slug"
              params={{ slug: "hotel-room-for-family-of-five" }}
              className={textLink}
            >
              family-of-five room checklist
            </Link>{" "}
            to compare the fifth bed, bathrooms and sleeping areas.
          </p>
          {availableExamples.length > 0 && (
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {availableExamples.map(({ hotel, area, note }) => (
                <article key={hotel.id} className="border-t border-border pt-5">
                  <p className="gl-caption text-muted-foreground">{area}</p>
                  <h3 className="gl-heading-sm mt-3">
                    <Link
                      to="/destinations/$city/$hotel"
                      params={{ city: "london", hotel: hotel.slug }}
                      className={textLink}
                    >
                      {hotel.name}
                    </Link>
                  </h3>
                  <p className="gl-body-sm mt-4 text-foreground">{note}</p>
                </article>
              ))}
            </div>
          )}
          <p className="gl-body mt-8 max-w-3xl text-foreground">
            These are starting points for comparing room layouts. Availability, rates and the
            connection policy need confirming for your dates. Learn{" "}
            <Link to="/about" className={textLink}>
              how the hotel list is researched
            </Link>
            , or{" "}
            <Link to="/plan" className={textLink}>
              plan a London trip with Justine
            </Link>{" "}
            if you would like help with the stay and the wider itinerary.
          </p>
        </div>
      </section>
      <FaqSection entries={londonFaqs} heading="Booking London hotels for a family of five" />
    </>
  );
}
