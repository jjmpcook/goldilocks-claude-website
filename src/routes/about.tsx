import { createFileRoute, Link } from "@tanstack/react-router";

import familyPhoto from "@/assets/about-family-photo.jpg";
import { NextStepPanel } from "@/components/booking/NextStepPanel";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getPublishedDestinations } from "@/data/listings";
import {
  ABOUT_SOCIAL_IMAGE,
  ABOUT_SOCIAL_IMAGE_URL,
  SITE_ORIGIN,
  siteUrl,
  socialImageMeta,
} from "@/lib/seo";

const title = "About and Hotel Research Methodology | Goldilocks List";
const description =
  "Meet Justine Cook and learn how Goldilocks List researches hotel room layouts for families of five or more, plus what to reconfirm before booking.";
const pageUrl = siteUrl("/about");

const selectionCriteria = [
  {
    title: "A real fit for five or more",
    body: "The hotel must publish a room, suite, residence, or connecting-room setup that can accommodate the whole family. The exact arrangement matters as much as the number on the occupancy line.",
  },
  {
    title: "A premium hotel experience",
    body: "Service, design, upkeep, and location should make the property worth choosing, not simply one of the few places with enough beds.",
  },
  {
    title: "A layout worth understanding",
    body: "Bed types, bathrooms, doors, privacy, and the fifth sleeping place need to be clear enough to explain in practical terms.",
  },
  {
    title: "Booking details that hold up",
    body: "Room names, occupancy rules, connection language, and relevant restrictions should be specific enough to match a family to the right category.",
  },
];

const reconfirmItems = [
  "The exact room category for your dates",
  "Maximum occupancy for every guest's age",
  "Bed types and whether a sofa bed or rollaway will be set up",
  "Whether connecting rooms are guaranteed or only requested",
  "Crib, rollaway, extra-person, and connecting-room fees",
  "Current renovation, access, and room-location details that matter to your stay",
  "The rate terms and any preferred-partner benefits included with your booking",
];

export const Route = createFileRoute("/about")({
  loader: () => getPublishedDestinations(),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: pageUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...socialImageMeta(ABOUT_SOCIAL_IMAGE),
    ],
    links: [{ rel: "canonical", href: pageUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "@id": `${pageUrl}#webpage`,
              url: pageUrl,
              name: title,
              description,
              isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
              mainEntity: { "@id": `${SITE_ORIGIN}/about#justine-cook` },
              primaryImageOfPage: { "@id": `${pageUrl}#primaryimage` },
            },
            {
              "@type": "ImageObject",
              "@id": `${pageUrl}#primaryimage`,
              contentUrl: ABOUT_SOCIAL_IMAGE_URL,
              width: 1200,
              height: 630,
              caption:
                "Justine Cook with her family of five in the French Alps",
            },
            {
              "@type": "Person",
              "@id": `${SITE_ORIGIN}/about#justine-cook`,
              name: "Justine Cook",
              jobTitle: "Travel Advisor",
              url: pageUrl,
              description:
                "Fora travel advisor and mother of three specializing in luxury hotels for families of five or more.",
              image: siteUrl(familyPhoto),
              homeLocation: {
                "@type": "AdministrativeArea",
                name: "Sonoma County, California",
              },
              worksFor: {
                "@type": "Organization",
                name: "Fora Travel",
                url: "https://www.foratravel.com/",
              },
              sameAs: ["https://www.foratravel.com/advisor/justine-cook"],
            },
          ],
        }),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const destinations = Route.useLoaderData();

  return (
    <div className="wes bg-cream">
      <SiteHeader destinations={destinations} />

      <main>
        <section className="bg-sky-pastel">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-36 pb-20 md:grid-cols-[1fr_1.05fr] md:pt-40 md:pb-28">
            <div>
              <p className="eyebrow text-coral">About Goldilocks List</p>
              <h1 className="poster mt-5 text-chocolate">
                Hotel research for families who need room for five or more.
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground">
                I am Justine Cook, a Sonoma County travel advisor and mother of
                three. I built Goldilocks List to make one difficult part of
                family travel easier: finding premium and luxury hotels with
                room configurations that fit everyone.
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                I can book any hotel on the list or found elsewhere, or plan
                your entire trip.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link to="/book" className="primary-cta">
                  Browse the list
                </Link>
                <Link
                  to="/plan"
                  className="gl-caption border-b border-chocolate pb-1 text-chocolate transition-colors hover:border-ember hover:text-ember"
                >
                  Plan my whole trip →
                </Link>
              </div>
            </div>

            <figure>
              <img
                src={familyPhoto}
                alt="Justine Cook with her family of five overlooking a mountain village"
                width={1024}
                height={768}
                className="gl-photo w-full object-cover"
              />
              <figcaption className="mt-4 text-xs tracking-[0.18em] text-muted-foreground uppercase">
                Justine Cook, travel advisor and mother of three
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="bg-cream">
          <div className="section-pad mx-auto max-w-6xl px-6">
            <p className="eyebrow text-coral">What earns a place</p>
            <div className="mt-5 grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
              <h2 className="poster text-chocolate">More than enough beds.</h2>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                A hotel belongs on the list when its room setup works for a
                larger family and the property still delivers the quality,
                location, and sense of place that make a trip feel special.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {selectionCriteria.map((criterion, index) => (
                <article
                  key={criterion.title}
                  className={`border-4 border-chocolate p-7 md:p-8 ${
                    ["bg-mint", "bg-mustard", "bg-blush", "bg-sky-pastel"][
                      index
                    ]
                  }`}
                >
                  <h3 className="poster text-chocolate">{criterion.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {criterion.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y-4 border-chocolate bg-mint">
          <div className="section-pad mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
            <div>
              <p className="eyebrow text-coral">
                How room configurations are checked
              </p>
              <h2 className="poster mt-5 text-chocolate">
                Start with the hotel's own details. Follow every bed.
              </h2>
            </div>
            <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
              <p>
                Research starts with the hotel's room descriptions, published
                occupancy limits, bed details, floor plans, and room
                photography. I compare those sources to work out where each
                person sleeps and whether the setup depends on a sofa bed,
                rollaway, or connecting room.
              </p>
              <p>
                I also look for the practical details that often change the
                answer, including guest ages, bathroom count, privacy between
                sleeping areas, and whether a connecting door is confirmed or
                only requested. When information is incomplete, the missing
                point should be confirmed directly before a recommendation or
                booking is treated as final.
              </p>
              <p>
                Hotel inventory, policies, and room names can change. The list
                is a researched starting point, not a substitute for checking
                the exact arrangement available for your dates and family.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-ivory">
          <div className="section-pad mx-auto max-w-6xl px-6">
            <p className="eyebrow text-coral">
              Research status and personal experience
            </p>
            <h2 className="poster mt-5 max-w-3xl text-chocolate">
              Clear labels, without borrowed authority.
            </h2>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <article className="border-4 border-chocolate bg-mustard p-7 md:p-9">
                <p className="eyebrow text-coral">Research in progress</p>
                <h3 className="display mt-4 text-chocolate">
                  A room lead that still needs review.
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  This label means a published room option exists, but a dated
                  review is not recorded. Treat it as a lead and reconfirm every
                  detail before relying on it.
                </p>
              </article>

              <article className="border-4 border-chocolate bg-cream p-7 md:p-9">
                <p className="eyebrow text-goldenrod-ink">
                  Researched property
                </p>
                <h3 className="display mt-4 text-chocolate">
                  The room details have been studied.
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  A researched listing means I have reviewed available
                  information about the hotel and identified a room
                  configuration relevant to families of five or more. It does
                  not mean I have stayed at or inspected the property.
                </p>
              </article>

              <article className="border-4 border-chocolate bg-blush p-7 md:p-9">
                <p className="eyebrow text-coral">Personally visited</p>
                <h3 className="display mt-4 text-chocolate">
                  A visit is stated only when it happened.
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  If I have personally visited a hotel, that experience will be
                  stated on its listing. If a page does not say so, treat it as
                  research-based. A visit can add useful context, but current
                  occupancy and booking details still need to be checked.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-chocolate text-ivory">
          <div className="section-pad mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow text-goldenrod">Before you book</p>
              <h2 className="poster mt-5 !text-ivory">
                Reconfirm the room that is actually for sale.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory">
                The same hotel can sell several similarly named categories with
                different occupancy rules. Check these details against the exact
                rate and room offered for your stay.
              </p>
            </div>

            <div>
              <ul className="divide-y divide-ivory/20 border-y border-ivory/20">
                {reconfirmItems.map((item, index) => (
                  <li
                    key={item}
                    className="grid grid-cols-[2.5rem_1fr] gap-4 py-4"
                  >
                    <span className="poster text-xl text-goldenrod">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-relaxed text-ivory">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="gl-body-sm mt-6 text-ivory">
                When you book through me, I check every one of these for you.
              </p>
            </div>
          </div>
        </section>

        <NextStepPanel />
      </main>

      <SiteFooter destinations={destinations} />
    </div>
  );
}
