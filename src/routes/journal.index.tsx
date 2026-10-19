import { Link, createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { FoundHotelPanel } from "@/components/booking/FoundHotelPanel";
import { JournalCard } from "@/components/journal/JournalCard";
import { NewsletterSignup } from "@/components/journal/NewsletterSignup";
import {
  JOURNAL_CITIES,
  JOURNAL_CITY_NAMES,
  allJournalPosts,
  getVisibleJournalPosts,
  warnForUnknownJournalHotels,
} from "@/data/journal";
import { HOME_SOCIAL_IMAGE, siteUrl, socialImageMeta } from "@/lib/seo";
import { getRouteApi } from "@tanstack/react-router";

const title = "Journal | Goldilocks List";
const description =
  "Notes on hotel rooms, connecting-room setups and family travel for families of five or more.";
const pageUrl = siteUrl("/journal");

const journalRoute = getRouteApi("/journal");

export const Route = createFileRoute("/journal/")({
  validateSearch: z.object({ city: z.string().optional().catch(undefined) }),
  head: () => ({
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
  }),
  component: JournalIndexPage,
});

function JournalIndexPage() {
  const { city } = Route.useSearch();
  const { hotels } = journalRoute.useLoaderData();
  const posts = getVisibleJournalPosts();
  warnForUnknownJournalHotels(allJournalPosts, hotels);

  const availableCities = JOURNAL_CITIES.filter((candidate) =>
    posts.some((post) => post.city === candidate),
  );
  const activeCity = availableCities.includes(city as (typeof availableCities)[number])
    ? city
    : undefined;
  const visiblePosts = activeCity ? posts.filter((post) => post.city === activeCity) : posts;

  return (
    <main>
      <section className="section-pad px-6 pt-36 md:pt-40">
        <div className="mx-auto max-w-6xl">
          <p className="gl-section-label text-muted-foreground">Journal</p>
          <h1 className="gl-title mt-5 max-w-4xl text-foreground">
            Notes on hotels that fit big families
          </h1>
          <p className="gl-body mt-6 max-w-3xl text-muted-foreground">
            Practical notes on room layouts, hotel stays and planning thoughtful trips with three
            children in tow.
          </p>

          {availableCities.length > 0 && (
            <nav
              className="mt-10 flex flex-wrap gap-x-6 gap-y-3"
              aria-label="Filter journal by city"
            >
              <Link
                to="/journal"
                search={{}}
                className={`gl-caption border-b pb-1 transition-colors hover:text-ember ${
                  !activeCity
                    ? "border-chocolate text-chocolate"
                    : "border-transparent text-muted-foreground"
                }`}
              >
                All
              </Link>
              {availableCities.map((candidate) => (
                <Link
                  key={candidate}
                  to="/journal"
                  search={{ city: candidate }}
                  className={`gl-caption border-b pb-1 transition-colors hover:text-ember ${
                    activeCity === candidate
                      ? "border-chocolate text-chocolate"
                      : "border-transparent text-muted-foreground"
                  }`}
                >
                  {JOURNAL_CITY_NAMES[candidate]}
                </Link>
              ))}
            </nav>
          )}

          {visiblePosts.length > 0 ? (
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {visiblePosts.map((post) => (
                <JournalCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="gl-body mt-12 max-w-2xl text-muted-foreground">
              The first journal notes are being prepared. Please check back soon.
            </p>
          )}
        </div>
      </section>

      <NewsletterSignup />
      <FoundHotelPanel />
    </main>
  );
}
