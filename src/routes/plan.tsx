import { createFileRoute, Link } from "@tanstack/react-router";

import familyPhoto from "@/assets/family-photo.png.asset.json";
import travelLogoAsset from "@/assets/Goldilocks_travel_logo_transparent.png.asset.json";
import planningImg from "@/assets/planning.jpg";
import { SiteFooter } from "@/components/layout/SiteFooter";

const title = "Travel Planning for Families of 5 — Goldilocks Travel";
const description =
  "Trip planning for families of five: well-appointed hotels booked with daily breakfast, hotel or food and beverage credits, and complimentary category upgrades when available.";

export const Route = createFileRoute("/plan")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://goldilockslist.com/plan" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          name: "Goldilocks Travel — Justine Cook",
          description,
          url: "https://goldilockslist.com/plan",
          areaServed: ["Paris", "New York", "London", "San Francisco", "Tokyo"],
          founder: { "@type": "Person", name: "Justine Cook", jobTitle: "Travel Advisor" },
          email: "justine.cook@fora.travel",
        }),
      },
    ],
  }),
  component: PlanPage,
});

const perks = [
  {
    label: "Daily breakfast",
    body: "Included for the whole room at most properties I book — for a family of five that is often $120–$200 back in your pocket every morning, before the day even starts.",
  },
  {
    label: "Hotel or F&B credit",
    body: "Many hotels add a property credit — typically $100 per stay — that you can spend on dinner, the bar, the spa or the pool. It is applied at checkout, not something you have to remember to claim.",
  },
  {
    label: "Category upgrade",
    body: "A complimentary upgrade at check-in when the hotel has space. With five people that can be the difference between a squeeze and a suite with a real living room.",
  },
  {
    label: "Early in, late out",
    body: "Priority for early check-in and late checkout. On a travel day with kids, four extra hours of a room is worth more than almost anything else on this list.",
  },
  {
    label: "Welcome amenity",
    body: "Something small and genuine on arrival — a note, a plate for the table, an experience the hotel is proud of.",
  },
  {
    label: "No planning fee surprises",
    body: "Hotel bookings through my preferred partner programs cost you the same rate as booking direct. The added value comes from the partnership, not from your budget.",
  },
];

const process = [
  {
    step: "01",
    title: "A conversation",
    body: "Dates, ages, budget range, and the honest version of how your family actually travels — early risers or slow mornings, museums or mountains, one hotel or three.",
  },
  {
    step: "02",
    title: "A shortlist with floor plans",
    body: "Two or three hotels per city, each one checked against a family of five: which room type, which layout, what it costs, and what is included.",
  },
  {
    step: "03",
    title: "Booked and looked after",
    body: "I book the rooms, register the amenities, note the arrival details with the hotel, and stay reachable while you are on the ground.",
  },
];

export function PlanPage() {
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <Link to="/" aria-label="Goldilocks Travel — home" className="block w-36 md:w-44">
            <img
              src={travelLogoAsset.url}
              alt="Goldilocks Travel"
              width={1000}
              height={1000}
              className="h-auto w-full object-contain"
            />
          </Link>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative isolate min-h-[78vh] overflow-hidden bg-chocolate">
          <img
            src={planningImg}
            alt="A travel notebook, pen and folded map on a linen surface"
            width={1280}
            height={1280}
            className="absolute inset-0 h-full w-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-chocolate via-chocolate/70 to-chocolate/40" />
          <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-6 pb-20 pt-40">
            <p className="eyebrow text-goldenrod">Travel planning for families of 5</p>
            <h1 className="display mt-5 max-w-4xl text-[clamp(2.25rem,6vw,4.5rem)] text-ivory">
              The same beautiful hotel. Better value, and a room that fits everyone.
            </h1>
            <p className="mt-7 max-w-xl text-sm leading-relaxed text-ivory/80">
              I plan trips for families of five into well-appointed, amenity-rich hotels — and book
              them through preferred partner programs so that breakfast, credits and upgrades come
              with the room rather than the invoice.
            </p>
            <a
              href="mailto:justine.cook@fora.travel?subject=Trip%20planning%20enquiry"
              className="mt-10 inline-block w-fit border-b border-goldenrod pb-1 text-xs tracking-[0.22em] text-ivory uppercase transition-colors hover:border-ivory hover:text-goldenrod"
            >
              Start a trip
            </a>
          </div>
        </section>

        {/* Value proposition */}
        <section className="bg-ivory">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <p className="eyebrow text-ember">What comes with the room</p>
            <h2 className="display mt-5 max-w-3xl text-[clamp(1.9rem,4vw,3.1rem)]">
              Value you can count, at hotels you'd choose anyway.
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Most of the hotels I can use in an itinerary sit in preferred partner programs. When
              they do, the same room booked through me comes with added benefits at no extra cost —
              usually daily breakfast, a hotel or food and beverage credit, and a complimentary
              category upgrade when the hotel has availability. Benefits vary by property and I will
              always tell you exactly which ones apply before you book.
            </p>

            <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {perks.map((perk) => (
                <div key={perk.label}>
                  <div className="h-px w-10 bg-goldenrod" />
                  <h3 className="display mt-5 text-xl">{perk.label}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{perk.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Personal */}
        <section className="bg-steel">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1.1fr_1fr] md:py-28">
            <img
              src={familyPhoto.url}
              alt="Justine Cook with her family of five by a lake in the French Alps"
              loading="lazy"
              width={1456}
              height={1092}
              className="w-full object-cover"
            />
            <div>
              <p className="eyebrow text-goldenrod">Who plans your trip</p>
              <h2 className="display mt-5 text-[clamp(1.9rem,4vw,3.1rem)] text-ivory">
                I've booked the bad room so you don't have to.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory/80">
                We're a family of five. I know what happens when the "family room" turns out to be a
                double with a rollaway wedged beside the bathroom door, and I know how much a second
                bathroom is worth on the fourth morning of a trip.
              </p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/80">
                So I plan the way I book for us: the hotel first, the layout verified, the value
                stacked — then the days built around it.
              </p>
              <p className="mt-6 text-sm text-ivory">
                <span className="font-medium">Justine Cook</span>
                <span className="mx-2 text-ivory/40">·</span>
                <span className="text-ivory/70">Travel Advisor</span>
              </p>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-ivory">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <p className="eyebrow text-ember">How it works</p>
            <h2 className="display mt-5 max-w-2xl text-[clamp(1.9rem,4vw,3.1rem)]">
              Three steps, and a plan you can actually follow.
            </h2>
            <div className="mt-14 grid gap-10 md:grid-cols-3">
              {process.map((s) => (
                <div key={s.step}>
                  <p className="eyebrow text-goldenrod">{s.step}</p>
                  <h3 className="display mt-4 text-2xl">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-chocolate">
          <div className="mx-auto max-w-3xl px-6 py-20 text-center md:py-28">
            <h2 className="display text-[clamp(1.9rem,4vw,3.1rem)] text-ivory">
              Tell me where you're going.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-ivory/75">
              A short note with your dates, your cities and the ages of your kids is enough to start.
              I take a small number of trips each season so that every itinerary gets the same
              attention.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4">
              <a
                href="mailto:justine.cook@fora.travel?subject=Trip%20planning%20enquiry"
                className="border-b border-goldenrod pb-1 text-xs tracking-[0.22em] text-ivory uppercase transition-colors hover:border-ivory hover:text-goldenrod"
              >
                justine.cook@fora.travel
              </a>
              <Link
                to="/"
                className="text-xs tracking-[0.22em] text-ivory/50 uppercase transition-colors hover:text-goldenrod"
              >
                Or browse the list
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
