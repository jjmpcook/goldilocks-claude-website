import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { FoundHotelPanel } from "@/components/booking/FoundHotelPanel";
import { TripPlanningPanel } from "@/components/booking/TripPlanningPanel";
import { RoomLayoutDetails } from "@/components/rooms/RoomLayoutDetails";
import { getGuideDetail, guideCategories } from "@/data/guides";
import { formatJournalDate } from "@/data/journal";
import { SITE_NAME, siteUrl, socialImageMeta } from "@/lib/seo";

export const Route = createFileRoute("/guides/$slug")({
  loader: async ({ params }) => {
    const detail = await getGuideDetail({ data: params.slug });
    if (!detail) throw notFound();
    return detail;
  },
  head: ({ loaderData }) => {
    const guide = loaderData?.guide;
    if (!guide || guide.status === "draft") {
      return {
        meta: [
          { title: guide ? `${guide.title} | Draft preview` : "Guide not found" },
          { name: "robots", content: "noindex, nofollow" },
        ],
      };
    }
    const url = siteUrl(`/guides/${guide.slug}`);
    const title = `${guide.seoTitle ?? guide.title} | ${SITE_NAME}`;
    return {
      meta: [
        { title },
        { name: "description", content: guide.description },
        { property: "og:title", content: title },
        { property: "og:description", content: guide.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        ...socialImageMeta(),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title,
            description: guide.description,
            mainEntityOfPage: url,
            datePublished: guide.publishedAt,
            dateModified: guide.reviewedAt,
            articleSection: guideCategories[guide.category],
            author: {
              "@type": "Person",
              name: guide.author.name,
              description: guide.author.bio,
              ...(guide.author.path ? { url: siteUrl(guide.author.path) } : {}),
            },
            publisher: { "@type": "Organization", name: SITE_NAME, url: siteUrl() },
          }).replaceAll("<", "\\u003c"),
        },
      ],
    };
  },
  component: GuidePage,
});

const heading = "gl-heading text-chocolate";
const textLink = "text-chocolate underline underline-offset-4 hover:text-ember";

const markdownComponents: Components = {
  p: ({ children }) => <p className="gl-body mt-4">{children}</p>,
  a: ({ children, href }) => (
    <a href={href} className={textLink}>
      {children}
    </a>
  ),
  ul: ({ children }) => <ul className="gl-body mt-4 list-disc space-y-2 pl-6">{children}</ul>,
  ol: ({ children }) => <ol className="gl-body mt-4 list-decimal space-y-2 pl-6">{children}</ol>,
  table: ({ children }) => (
    <div
      className="mt-6 overflow-x-auto rounded-md border border-border"
      role="region"
      aria-label="Comparison table"
      tabIndex={0}
    >
      <table className="gl-body-sm w-full min-w-[36rem] border-collapse">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th scope="col" className="border-b border-border bg-card px-4 py-3 text-left">
      {children}
    </th>
  ),
  td: ({ children }) => <td className="border-b border-border px-4 py-3 align-top">{children}</td>,
};

function GuidePage() {
  const { guide, relatedHotels } = Route.useLoaderData();

  return (
    <main>
      <article className="mx-auto max-w-4xl px-6 pt-36 pb-16 md:pt-40">
        <header>
          <Link to="/guides" className={`gl-caption ${textLink}`}>
            All guides
          </Link>
          <p className="gl-section-label mt-6 text-muted-foreground">
            {guideCategories[guide.category]}
            {guide.status === "draft" ? " · Draft preview" : ""}
          </p>
          <h1 className="gl-title mt-4">{guide.title}</h1>
          <p className="gl-body mt-6 whitespace-pre-line">{guide.introduction}</p>
          <p className="gl-caption mt-6 text-muted-foreground">
            By{" "}
            {guide.author.path ? (
              <Link to={guide.author.path} className={textLink}>
                {guide.author.name}
              </Link>
            ) : (
              guide.author.name
            )}
            {" · "}
            {guide.author.bio}
          </p>
          {(guide.publishedAt || guide.reviewedAt) && (
            <div className="gl-caption mt-2 flex flex-wrap gap-x-5 gap-y-2 text-muted-foreground">
              {guide.publishedAt && (
                <span>
                  Published{" "}
                  <time dateTime={guide.publishedAt}>{formatJournalDate(guide.publishedAt)}</time>
                </span>
              )}
              {guide.reviewedAt && (
                <span>
                  Last reviewed{" "}
                  <time dateTime={guide.reviewedAt}>{formatJournalDate(guide.reviewedAt)}</time>
                </span>
              )}
            </div>
          )}
        </header>

        <section className="mt-10">
          <h2 className={heading}>Who this guide is best for</h2>
          <p className="gl-body mt-4">{guide.bestFor}</p>
        </section>

        <section className="mt-10 rounded-md border border-border bg-card p-6">
          <h2 className={heading}>At a glance</h2>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            {guide.summary.map(({ label, value }) => (
              <div key={label}>
                <dt className="gl-caption text-muted-foreground">{label}</dt>
                <dd className="gl-body-sm mt-1">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {relatedHotels.length > 0 && (
          <section className="mt-12">
            <h2 className={heading}>Where to stay</h2>
            <ul className="mt-4 divide-y divide-border">
              {relatedHotels.map((hotel) => (
                <li key={`${hotel.destination}/${hotel.slug}`} className="py-5">
                  <h3 className="gl-heading-sm">
                    {hotel.hasListing ? (
                      <Link
                        to="/destinations/$city/$hotel"
                        params={{ city: hotel.destination, hotel: hotel.slug }}
                        className={textLink}
                      >
                        {hotel.name}
                      </Link>
                    ) : (
                      hotel.name
                    )}
                  </h3>
                  {hotel.stayNote && <p className="gl-body mt-2">{hotel.stayNote}</p>}
                  {!hotel.hasListing && (
                    <p className="gl-caption mt-2">Goldilocks listing currently unavailable.</p>
                  )}
                  {hotel.rooms.map((room) => (
                    <div key={room.id} className="mt-5">
                      <h4 className="gl-body font-semibold">{room.roomType}</h4>
                      <p className="gl-body-sm mt-2">
                        Sleeps up to {room.maxOccupancy} · {room.beds}
                      </p>
                      <RoomLayoutDetails room={room} />
                    </div>
                  ))}
                </li>
              ))}
            </ul>
          </section>
        )}

        {guide.sections.map((section) => (
          <section key={section.title} className="mt-12">
            <h2 className={heading}>{section.title}</h2>
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
              {section.body}
            </ReactMarkdown>
          </section>
        ))}

        {guide.days.length > 0 && (
          <section className="mt-12">
            <h2 className={heading}>Day-by-day itinerary</h2>
            <ol className="mt-4 divide-y divide-border">
              {guide.days.map((day, index) => (
                <li key={index} className="py-5">
                  <h3 className="gl-heading-sm">
                    Day {index + 1} · {day.title}
                  </h3>
                  <dl className="gl-body-sm mt-4 grid gap-3">
                    <div>
                      <dt className="font-semibold">Neighborhoods</dt>
                      <dd>{day.neighborhoods.join(", ")}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold">Approximate timing</dt>
                      <dd>{day.timing}</dd>
                    </div>
                    {day.transportation && (
                      <div>
                        <dt className="font-semibold">Transportation</dt>
                        <dd>{day.transportation}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="font-semibold">Logistics</dt>
                      <dd>{day.logistics}</dd>
                    </div>
                  </dl>
                  {day.sources.length > 0 && (
                    <ul className="gl-caption mt-4 flex flex-wrap gap-x-4 gap-y-2">
                      {day.sources.map(({ label, url }) => (
                        <li key={url}>
                          <a href={url} className={textLink}>
                            {label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}

        {guide.highlights.length > 0 && (
          <section className="mt-12">
            <h2 className={heading}>Highlights and recommendations</h2>
            <ul className="mt-5 grid gap-5">
              {guide.highlights.map(({ label, value }) => (
                <li key={label}>
                  <h3 className="font-display text-xl! leading-snug font-medium">{label}</h3>
                  <p className="gl-body mt-2">{value}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {guide.faq.length > 0 && (
          <section className="mt-12">
            <h2 className={heading}>Frequently asked questions</h2>
            {guide.faq.map(({ question, answer }) => (
              <div key={question} className="mt-5">
                <h3 className="font-display text-xl! leading-snug font-medium">{question}</h3>
                <p className="gl-body mt-2">{answer}</p>
              </div>
            ))}
          </section>
        )}

        {guide.sources.length > 0 && (
          <section className="mt-12">
            <h2 className={heading}>Sources and further reading</h2>
            <ul className="gl-body-sm mt-4 space-y-3">
              {guide.sources.map(({ label, url }) => (
                <li key={url}>
                  <a href={url} className={textLink}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {guide.links.length > 0 && (
          <section className="mt-12">
            <h2 className={heading}>Keep planning</h2>
            <ul className="gl-body mt-4 space-y-3">
              {guide.links.map(({ path, label }) => (
                <li key={path}>
                  <a href={path} className={textLink}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
      <FoundHotelPanel />
      <TripPlanningPanel />
    </main>
  );
}
