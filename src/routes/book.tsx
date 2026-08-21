import { createFileRoute, Link } from "@tanstack/react-router";

import { ClientPortalLink } from "@/components/booking/ClientPortalLink";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { destinations, hotels } from "@/data/site";

const title = "Book the List — hotels that fit a family of 5 | Goldilocks List";
const description =
  "Every hotel on the Goldilocks List, city by city — family suites, connecting rooms and real floor plans for families of five. Book directly with no planning fee.";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://goldilockslist.com/book" }],
  }),
  component: BookPage,
});

const blockClasses: Record<string, string> = {
  "bg-mint": "bg-mint",
  "bg-mustard": "bg-mustard",
  "bg-sky-pastel": "bg-sky-pastel",
  "bg-blush": "bg-blush",
  "bg-cream": "bg-cream",
};

function BookNow({ label = "Book now" }: { label?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <a
        href="mailto:justine.cook@fora.travel?subject=Booking%20from%20the%20Goldilocks%20List"
        className="inline-block bg-chocolate px-7 py-3 text-xs tracking-[0.22em] text-ivory uppercase transition-colors hover:bg-ember"
      >
        {label}
      </a>
      <div className="flex items-center gap-3">
        <ClientPortalLink />
        <span className="text-xs text-chocolate/60">or</span>
        <a
          href="https://secure.foratravel.com/intake/goldilocks-travel/288Mcmr5XY"
          className="inline-block border-b border-chocolate pb-1 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:border-ember hover:text-ember"
        >
          Send an inquiry
        </a>
        <a
          href="mailto:justine.cook@fora.travel"
          className="inline-block border-b border-chocolate/40 pb-1 text-xs tracking-[0.22em] text-chocolate/70 uppercase transition-colors hover:border-ember hover:text-ember"
        >
          Email Me
        </a>
      </div>
    </div>
  );
}

function BookPage() {
  return (
    <div className="wes bg-cream">
      <SiteHeader />

      <main>
        <section className="bg-mint">
          <div className="mx-auto max-w-5xl px-6 pt-40 pb-16 text-center md:pt-44 md:pb-20">
            <p className="eyebrow text-chocolate/70">Every hotel on the list</p>
            <h1 className="poster mx-auto mt-6 max-w-4xl text-[clamp(2.6rem,9vw,6rem)] leading-[1.08] text-ember">
              Book the
              <br />
              list
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-chocolate/80">
              Hotels I have checked against a family of five — the room type, the layout, and
              whether the fifth bed is a real bed. Booking a hotel from this list costs you nothing
              extra, and the amenities come with the room.
            </p>
            <div className="mt-9 flex justify-center">
              <BookNow />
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
                    <p className="eyebrow text-chocolate/70">{destination.country}</p>
                    <h2 className="poster mt-3 text-[clamp(1.9rem,5vw,3.2rem)] leading-[1.08] text-chocolate">
                      {destination.name}
                    </h2>
                  </div>
                  <Link
                    to="/destinations/$city"
                    params={{ city: destination.slug }}
                    className="border-b border-chocolate pb-1 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:border-ember hover:text-ember"
                  >
                    City guide
                  </Link>
                </div>
              </div>

              <ul className="mx-auto max-w-5xl divide-y divide-chocolate/15 px-6">
                {cityHotels.map((hotel) => (
                  <li
                    key={hotel.name}
                    className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-6"
                  >
                    <div>
                      <h3 className="display text-[clamp(1.15rem,2.4vw,1.6rem)] leading-[1.08] text-chocolate">
                        {hotel.name}
                      </h3>
                      <p className="mt-1 text-sm text-chocolate/70">{hotel.neighborhood}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-chocolate">{hotel.roomType}</p>
                      <p className="eyebrow mt-1 text-coral">{hotel.fitNote}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <section className="mt-16 bg-mustard">
          <div className="mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
            <h2 className="poster text-[clamp(1.9rem,5vw,3.2rem)] leading-[1.08] text-chocolate">
              Ready to book?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-chocolate/80">
              Send me the hotel and your dates and I will take it from there — no fee for booking a
              hotel you have already chosen.
            </p>
            <div className="mt-8 flex justify-center">
              <BookNow label="Book now" />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
