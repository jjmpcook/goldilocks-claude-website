import { createFileRoute } from "@tanstack/react-router";

import { WindowExperience } from "@/components/home/WindowExperience";
import { Pullback } from "@/components/home/Pullback";
import { Destinations } from "@/components/home/Destinations";
import { LatestFinds } from "@/components/home/LatestFinds";
import { Planning } from "@/components/home/Planning";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ClientPortalLink } from "@/components/booking/ClientPortalLink";

const title = "Goldilocks List — Trips for Families of 5 in Beautiful Hotels";
const description =
  "A curated list of hotels and trips for families of 5 — real rooms that sleep five, from connecting rooms to family suites in Paris, New York, London, San Francisco and Tokyo.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://goldilockslist.com/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://goldilockslist.com/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Goldilocks List",
          url: "https://goldilockslist.com/",
          description:
            "Curated family travel: hotels and trips for families of 5, with rooms that genuinely sleep five.",
        }),
      },
    ],
  }),
  component: Index,
});


function Index() {
  return (
    <div className="wes">
      <SiteHeader />
      <main>
        <WindowExperience />
        <Pullback />
        <Destinations />
        <LatestFinds />
        <Planning />
        <section className="bg-mustard">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center">
            <div>
              <p className="eyebrow text-coral">Book directly</p>
              <h2 className="poster mt-3 max-w-2xl text-[clamp(1.5rem,3vw,2.25rem)] text-chocolate">
                Already found the room you want?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-chocolate/80">
                Hotels booked through the portal come with the same preferred-partner perks at the same rate as booking direct.
              </p>
            </div>
            <ClientPortalLink label="Open the client portal" comingSoonLabel="Client portal" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
