import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { destinations } from "@/data/site";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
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

const blockClasses: Record<string, string> = {
  "bg-mint": "bg-mint",
  "bg-mustard": "bg-mustard",
  "bg-sky-pastel": "bg-sky-pastel",
  "bg-blush": "bg-blush",
  "bg-cream": "bg-cream",
};

function DestinationPage() {
  const { destination } = Route.useLoaderData();

  return (
    <div className="wes">
      <SiteHeader />

      <main>
        {/* Poster hero: centered, full-bleed background, no city photo */}
        {destination.posterImage ? (
          <section className="bg-sand flex flex-col items-center justify-center px-6 pt-28 pb-20 md:pt-40 md:pb-28 min-h-[70vh] md:min-h-[90vh]">
            <img
              src={destination.posterImage}
              alt={`Illustrated poster of ${destination.name}`}
              width={1280}
              height={960}
              className="max-h-[60vh] w-auto max-w-full object-contain md:max-h-[70vh]"
            />
          </section>
        ) : (
          <section className="grid pt-28 md:grid-cols-2 md:pt-40">
            <div
              className={`${blockClasses[destination.block] ?? "bg-cream"} flex flex-col items-center justify-center px-6 pt-20 pb-14 text-center md:px-12 md:pt-28 md:pb-20`}
            >
              <p className="eyebrow text-chocolate/70">{destination.country}</p>
              <h1 className="poster mt-5 text-[clamp(2.8rem,8vw,5.5rem)] leading-[1.08] text-ember">
                {destination.name}
              </h1>
              <div className="mt-8 flex h-52 w-52 items-center justify-center md:h-64 md:w-64">
                {destination.icon ? (
                  <img
                    src={destination.icon}
                    alt={`Hand-drawn sketch of a ${destination.name} hotel facade`}
                    width={640}
                    height={640}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-dashed border-chocolate/20">
                    <span className="eyebrow text-center text-chocolate/30">Icon coming soon</span>
                  </div>
                )}
              </div>
              <p className="mt-8 max-w-md text-base leading-relaxed text-chocolate/80">
                {destination.note}
              </p>
            </div>

            <div className="relative min-h-[55vh] md:min-h-[90vh]">
              <img
                src={destination.image}
                alt={`A view over ${destination.name}`}
                width={1280}
                height={960}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </section>
        )}

        <section className="mx-auto max-w-3xl px-6 py-20 md:py-28">
          <p className="display text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.08]">
            {destination.hotels} hotels in {destination.name} are on the list.
          </p>
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            The full city edit — floor plans, sleeping arrangements and the neighbourhoods worth the
            walk — is being written now.
          </p>
          <div className="mt-10">
            <ClientPortalLink
              label="Book a hotel in this city"
              comingSoonLabel="Book a hotel in this city"
            />
          </div>
          <div className="mt-10 h-px w-24 bg-goldenrod" />
          <Link
            to="/"
            className="mt-10 inline-block border-b border-chocolate pb-1 text-xs tracking-[0.22em] uppercase transition-colors hover:border-ember hover:text-ember"
          >
            Back to the list
          </Link>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
