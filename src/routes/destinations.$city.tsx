import { createFileRoute, notFound } from "@tanstack/react-router";

import { destinations } from "@/data/site";
import { StubPage } from "@/components/layout/StubPage";
import { ClientPortalLink } from "@/components/booking/ClientPortalLink";

export const Route = createFileRoute("/destinations/$city")({
  loader: ({ params }) => {
    const destination = destinations.find((d) => d.slug === params.city);
    if (!destination) throw notFound();
    return { destination };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Destination not found" }, { name: "robots", content: "noindex" }] };
    }
    const { destination } = loaderData;
    const title = `${destination.name} hotels for families of five — Goldilocks List`;
    const description = `${destination.note} ${destination.hotels} hotels in ${destination.name} on the Goldilocks List.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: DestinationPage,
});

function DestinationPage() {
  const { destination } = Route.useLoaderData();

  return (
    <StubPage
      eyebrow={destination.country}
      title={destination.name}
      image={destination.image}
      lede={destination.note}
      body={`${destination.hotels} hotels in ${destination.name} are on the list. The full city edit — floor plans, sleeping arrangements and the neighbourhoods worth the walk — is being written now.`}
      action={
        <ClientPortalLink
          label="Book a hotel in this city"
          comingSoonLabel="Book a hotel in this city"
        />
      }
    />
  );
}
