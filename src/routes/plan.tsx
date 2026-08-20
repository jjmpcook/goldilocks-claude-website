import { createFileRoute } from "@tanstack/react-router";

import planningImg from "@/assets/planning.jpg";
import travelLogoAsset from "@/assets/Goldilocks_travel_logo_transparent.png.asset.json";
import { StubPage } from "@/components/layout/StubPage";

const title = "Travel planning for families of five — Goldilocks Travel";
const description =
  "Consultative trip planning for families of five: hotels chosen first, then the shape of the days around them.";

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
  }),
  component: PlanPage,
});

function PlanPage() {
  return (
    <StubPage
      eyebrow="Travel planning"
      title="Work with me"
      image={planningImg}
      lede="A small number of trips each season, planned properly."
      body="Hotels first — measured against your dates, your kids and your tolerance for early flights — then the days around them. Enquiries open again shortly."
      logo={
        <img
          src={travelLogoAsset.url}
          alt="Goldilocks Travel"
          width={1000}
          height={1000}
          className="h-auto w-full object-contain"
        />
      }
      contact={
        <div className="space-y-2 text-sm text-muted-foreground">
          <p className="font-medium text-chocolate">Justine Cook</p>
          <p>Travel Advisor</p>
          <a
            href="https://www.foratravel.com/advisor/justine-cook"
            target="_blank"
            rel="noreferrer"
            className="block transition-colors hover:text-ember"
          >
            www.foratravel.com/advisor/justine-cook
          </a>
          <a
            href="mailto:justine.cook@fora.travel"
            className="block transition-colors hover:text-ember"
          >
            justine.cook@fora.travel
          </a>
        </div>
      }
    />
  );
}
