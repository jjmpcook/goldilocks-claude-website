import { createFileRoute, Link } from "@tanstack/react-router";

import familyPhoto from "@/assets/family-photo.jpg";
import { INTAKE_FORM_URL } from "@/components/booking/service-links";
import { FaqSection } from "@/components/faq/FaqSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getFaqsForPage } from "@/content/faq";
import { getPublishedDestinations } from "@/data/listings";
import { faqPageJsonLd } from "@/lib/faq";
import { ABOUT_SOCIAL_IMAGE, SITE_ORIGIN, siteUrl, socialImageMeta } from "@/lib/seo";

const title = "Family Travel Planning | Justine Cook, Fora Travel Advisor";
const description =
  "Plan a trip with Justine Cook, a Fora travel advisor specializing in larger families and working with couples and families of every size.";
const planFaqs = getFaqsForPage("plan");
const planFaqJsonLd = faqPageJsonLd(planFaqs);

export const Route = createFileRoute("/plan")({
  loader: () => getPublishedDestinations(),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl("/plan") },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...socialImageMeta(ABOUT_SOCIAL_IMAGE),
    ],
    links: [{ rel: "canonical", href: siteUrl("/plan") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${SITE_ORIGIN}/plan#service`,
          name: "Trip planning and hotel booking with Justine Cook",
          serviceType: "Travel planning and hotel booking assistance",
          description,
          url: siteUrl("/plan"),
          provider: {
            "@type": "Person",
            "@id": `${SITE_ORIGIN}/about#justine-cook`,
            name: "Justine Cook",
            jobTitle: "Travel Advisor",
            worksFor: {
              "@type": "Organization",
              name: "Fora Travel",
              url: "https://www.foratravel.com/",
            },
            sameAs: ["https://www.foratravel.com/advisor/justine-cook"],
          },
        }),
      },
      ...(planFaqJsonLd
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify(planFaqJsonLd),
            },
          ]
        : []),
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
];

const process = [
  {
    step: "01",
    title: "A conversation",
    body: "Dates, ages, budget range, and the honest version of how your family actually travels — early risers or slow mornings, museums or mountains, one hotel or three.",
  },
  {
    step: "02",
    title: "A shortlist",
    body: "Two or three hotels per city, each one checked against your family's exact needs: which room type, which layout, what it costs, and what is included.",
  },
  {
    step: "03",
    title: "Booked and looked after",
    body: "I book the rooms, verify amenities and any perks, note the arrival details with the hotel and stay reachable while you are on the ground.",
  },
];

export function PlanPage() {
  const destinations = Route.useLoaderData();

  return (
    <div className="wes bg-cream">
      <SiteHeader destinations={destinations} />

      <main>
        {/* Personal hero */}
        <section className="bg-cream">
          <div className="section-pad mx-auto max-w-6xl px-6">
            <p className="eyebrow text-coral">Who plans your trip</p>
            <h1 className="poster mt-5 max-w-3xl text-chocolate">
              Trips built for families of five, from someone raising one.
            </h1>

            <div className="mt-12 grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-start">
              <img
                src={familyPhoto}
                alt="Justine Cook with her family of five by a lake in the French Alps"
                width={1456}
                height={1092}
                className="gl-photo aspect-[4/3] w-full object-cover"
              />
              <div>
                <p className="gl-body-sm text-muted-foreground">
                  As a mother of three, I know how much changes once your group reaches five. The
                  rooms, transportation, itinerary and budget all take more research, and that's
                  where I come in.
                </p>
                <p className="gl-body-sm mt-4 text-muted-foreground">
                  Larger families are my specialty, but I also plan travel for couples and families
                  of every size—from simple work trips and weekend getaways to milestone vacations
                  and multigenerational journeys.
                </p>
                <p className="gl-body-sm mt-4 text-muted-foreground">
                  Already found a hotel on the list? I can{" "}
                  <Link
                    to="/hotel-request"
                    className="text-gold-deep underline decoration-gold-deep underline-offset-4 transition-colors hover:text-ember"
                  >
                    book just that hotel
                  </Link>
                  , or plan the whole trip around it.
                </p>
                <p className="gl-body-sm mt-5 italic text-muted-foreground">
                  Justine Cook, Fora travel advisor
                </p>
                <p className="mt-8 text-xl leading-relaxed text-foreground">
                  Not sure yet what you need? I can help with that too.
                </p>
                <div className="mt-4 inline-flex flex-col items-start gap-2">
                  <a
                    href={INTAKE_FORM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="primary-cta"
                  >
                    Explore my options
                  </a>
                  <span className="gl-caption text-muted-foreground">
                    A short form. No commitment.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="bg-cream">
          <div className="section-pad mx-auto max-w-6xl px-6 text-center">
            <p className="eyebrow text-coral">How it works</p>
            <h2 className="poster mx-auto mt-5 max-w-2xl text-chocolate">Three steps</h2>
            <div className="mt-14 grid gap-10 text-left md:grid-cols-3">
              {process.map((s) => (
                <div key={s.step} className="border-t-4 border-chocolate pt-6">
                  <p className="poster text-4xl text-ember">{s.step}</p>
                  <h3 className="poster mt-3 text-chocolate">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Value proposition */}
        <section className="bg-cream">
          <div className="section-pad mx-auto max-w-6xl px-6 text-center">
            <p className="eyebrow text-coral">What comes with the room</p>
            <h2 className="poster mx-auto mt-5 max-w-3xl text-chocolate">Value you can count</h2>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Most premium and luxury hotels booked through me come with added benefits at no extra
              cost to you. These usually include daily breakfast, food and beverage or hotel stay
              credit and a complimentary category upgrade when available. Benefits vary by property
              and I will always tell you exactly which ones apply before you book.
            </p>

            <div className="mt-14 grid gap-6 text-left md:grid-cols-2 lg:grid-cols-3">
              {perks.map((perk, i) => (
                <div
                  key={perk.label}
                  className={`border-4 border-chocolate p-7 ${
                    ["bg-blush", "bg-sky-pastel", "bg-blush", "bg-mint", "bg-blush"][i % 5]
                  }`}
                >
                  <h3 className="poster text-chocolate">{perk.label}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{perk.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqSection page="plan" />

        {/* CTA */}
        <section className="bg-mustard">
          <div className="section-pad mx-auto max-w-3xl px-6 text-center">
            <h2 className="poster text-chocolate">Tell me where you're going</h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
              A short note with your dates, your cities and the ages of your kids is enough to
              start.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4">
              <div className="inline-flex flex-col items-center gap-2">
                <a href={INTAKE_FORM_URL} target="_blank" rel="noreferrer" className="primary-cta">
                  Explore my options
                </a>
                <span className="gl-caption text-muted-foreground">
                  A short form. No commitment.
                </span>
              </div>
              <a
                href="mailto:justine.cook@fora.travel?subject=Trip%20planning%20enquiry"
                className="gl-caption border-b border-chocolate pb-1 text-chocolate transition-colors hover:border-ember hover:text-ember"
              >
                Email me →
              </a>
              <Link
                to="/book"
                className="text-xs tracking-[0.22em] text-muted-foreground uppercase transition-colors hover:text-ember"
              >
                Browse the hotel directory →
              </Link>
            </div>

            <nav
              aria-label="Browse hotel research by destination"
              className="mt-10 border-t border-chocolate/20 pt-7"
            >
              <p className="gl-caption text-muted-foreground">Hotel research by city</p>
              <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-3">
                {destinations.map((destination) => (
                  <Link
                    key={destination.slug}
                    to="/destinations/$city"
                    params={{ city: destination.slug }}
                    className="gl-caption border-b border-current pb-1 text-chocolate transition-colors hover:text-ember"
                  >
                    {destination.name}
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        </section>
      </main>

      <SiteFooter destinations={destinations} />
    </div>
  );
}
