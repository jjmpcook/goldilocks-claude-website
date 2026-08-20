import { createFileRoute } from "@tanstack/react-router";

import { WindowExperience } from "@/components/home/WindowExperience";
import { Pullback } from "@/components/home/Pullback";
import { Destinations } from "@/components/home/Destinations";
import { LatestFinds } from "@/components/home/LatestFinds";
import { Planning } from "@/components/home/Planning";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

const title = "Goldilocks List — Beautiful hotels, rooms that actually fit";
const description =
  "A curated list of beautiful, well-located hotels with rooms that genuinely sleep a family of five. Paris, New York, London, San Francisco and Tokyo.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <SiteHeader />
      <main>
        <WindowExperience />
        <Pullback />
        <Destinations />
        <LatestFinds />
        <Planning />
      </main>
      <SiteFooter />
    </>
  );
}
