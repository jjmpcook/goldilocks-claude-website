import { createFileRoute } from "@tanstack/react-router";

import { TRIP_PLANNING_FORM_URL } from "@/config/links";
import { FaqSection } from "@/components/faq/FaqSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { FAQ_GROUP_HEADINGS, faqEntries, getFaqsForGroup } from "@/content/faq";
import { getPublishedDestinations } from "@/data/listings";
import { faqPageJsonLd } from "@/lib/faq";
import { HOME_SOCIAL_IMAGE, siteUrl, socialImageMeta } from "@/lib/seo";

const title = "FAQ: Booking Luxury Hotels for Families of 5+ | Goldilocks List";
const description =
  "Answers about booking with travel advisor Justine Cook, connecting rooms, occupancy limits and finding hotel rooms for families of five or more.";
const pageUrl = siteUrl("/faq");

export const Route = createFileRoute("/faq")({
  loader: () => getPublishedDestinations(),
  head: () => {
    const faqJsonLd = faqPageJsonLd(faqEntries);

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: pageUrl },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        ...socialImageMeta(HOME_SOCIAL_IMAGE),
      ],
      links: [{ rel: "canonical", href: pageUrl }],
      scripts: faqJsonLd
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify(faqJsonLd),
            },
          ]
        : [],
    };
  },
  component: FaqPage,
});

function FaqPage() {
  const destinations = Route.useLoaderData();

  return (
    <div className="wes bg-cream">
      <SiteHeader destinations={destinations} />

      <main>
        <section className="px-6 pt-36 pb-16 md:pt-40 md:pb-24">
          <div className="mx-auto max-w-[720px]">
            <p className="gl-section-label text-muted-foreground">Questions</p>
            <h1 className="gl-title mt-5 text-foreground">Questions families ask me</h1>
            <p className="gl-body mt-6 text-muted-foreground">
              Answers about booking with me, and about finding hotel rooms that fit a family of five
              or more.
            </p>
          </div>
        </section>

        <FaqSection
          entries={getFaqsForGroup("booking")}
          heading={FAQ_GROUP_HEADINGS.booking}
          showMoreLink={false}
        />
        <FaqSection
          entries={getFaqsForGroup("rooms")}
          heading={FAQ_GROUP_HEADINGS.rooms}
          showMoreLink={false}
        />

        <section className="section-pad border-t border-border bg-cream px-6">
          <div className="mx-auto max-w-[720px]">
            <p className="gl-body text-foreground">
              Not sure yet what you need? I can help with that too.
            </p>
            <div className="mt-4 inline-flex flex-col items-start gap-2">
              <a
                href={TRIP_PLANNING_FORM_URL}
                target="_blank"
                rel="noreferrer"
                className="primary-cta"
              >
                Explore my options
              </a>
              <span className="gl-caption text-muted-foreground">A short form. No commitment.</span>
            </div>
            <a
              href="mailto:justine.cook@fora.travel"
              className="gl-caption mt-7 block w-fit border-b border-current pb-1 text-chocolate transition-colors hover:text-ember"
            >
              Or email me →
            </a>
          </div>
        </section>
      </main>

      <SiteFooter destinations={destinations} />
    </div>
  );
}
