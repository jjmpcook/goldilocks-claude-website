import { createFileRoute } from "@tanstack/react-router";

import planningImg from "@/assets/planning.jpg";
import { StubPage } from "@/components/layout/StubPage";

const title = "Travel planning for families of five — Goldilocks List";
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
    />
  );
}
