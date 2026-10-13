import {
  Link,
  createFileRoute,
  getRouteApi,
  notFound,
} from "@tanstack/react-router";
import type { ComponentPropsWithoutRef } from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import familyPhoto from "@/assets/family-photo.jpg";
import { NextStepPanel } from "@/components/booking/NextStepPanel";
import { FaqSection } from "@/components/faq/FaqSection";
import { HotelListRow } from "@/components/hotels/HotelListRow";
import { JournalCard } from "@/components/journal/JournalCard";
import {
  JOURNAL_CITY_NAMES,
  formatJournalDate,
  getVisibleJournalPost,
  getVisibleJournalPosts,
  warnForUnknownJournalHotels,
} from "@/data/journal";
import { faqPageJsonLd } from "@/lib/faq";
import { SITE_ORIGIN, siteUrl } from "@/lib/seo";

const journalRoute = getRouteApi("/journal");

export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    const post = getVisibleJournalPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Journal post not found" },
          { name: "robots", content: "noindex" },
        ],
      };
    }

    const { post } = loaderData;
    const pageTitle = `${post.title} | Goldilocks List`;
    const url = siteUrl(`/journal/${encodeURIComponent(post.slug)}`);
    const image = siteUrl(post.heroImage);
    const faqJsonLd = faqPageJsonLd(post.faq);

    return {
      meta: [
        { title: pageTitle },
        { name: "description", content: post.description },
        ...(post.draft
          ? [{ name: "robots", content: "noindex, nofollow" }]
          : []),
        { property: "og:title", content: pageTitle },
        { property: "og:description", content: post.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { property: "og:image:alt", content: post.heroAlt },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: pageTitle },
        { name: "twitter:description", content: post.description },
        { name: "twitter:image", content: image },
        { name: "twitter:image:alt", content: post.heroAlt },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.description,
            datePublished: post.date,
            image,
            mainEntityOfPage: url,
            author: {
              "@type": "Person",
              "@id": `${SITE_ORIGIN}/about#justine-cook`,
              name: "Justine Cook",
              jobTitle: "Travel Advisor",
              description:
                "Fora travel advisor and mother of three specializing in luxury hotels for families of five or more.",
              url: `${SITE_ORIGIN}/about`,
              worksFor: {
                "@type": "Organization",
                name: "Fora Travel",
              },
            },
          }),
        },
        ...(faqJsonLd
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify(faqJsonLd),
              },
            ]
          : []),
      ],
    };
  },
  component: JournalPostPage,
});

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h2 className="gl-heading mt-12 text-foreground">{children}</h2>
  ),
  h2: ({ children }) => (
    <h2 className="gl-heading mt-12 text-foreground">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="gl-heading-sm mt-9 text-foreground">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="gl-body mt-5 text-foreground">{children}</p>
  ),
  a: ({ children, href }) => (
    <a
      href={href}
      className="gl-body text-goldenrod-ink underline decoration-current underline-offset-4 transition-colors hover:text-ember"
    >
      {children}
    </a>
  ),
  blockquote: ({ children }) => (
    <blockquote className="gl-pullquote my-10 border-l-4 border-goldenrod pl-6">
      {children}
    </blockquote>
  ),
  ul: ({ children }) => (
    <ul className="gl-body mt-5 list-disc space-y-2 pl-6">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="gl-body mt-5 list-decimal space-y-2 pl-6">{children}</ol>
  ),
  li: ({ children }) => <li className="pl-1 text-foreground">{children}</li>,
  hr: () => <hr className="my-12 border-border" />,
  table: ({ children }) => (
    <div className="my-8 overflow-x-auto">
      <table className="gl-body w-full border-collapse">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border border-border bg-card px-4 py-3 text-left">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border border-border px-4 py-3">{children}</td>
  ),
  img: ({ src, alt, title }: ComponentPropsWithoutRef<"img">) => (
    <figure className="my-9">
      <img
        src={src}
        alt={alt ?? ""}
        title={title}
        loading="lazy"
        className={`${(alt ?? "").toLowerCase().startsWith("floor plan") ? "gl-floor-plan" : "gl-photo"} w-full`}
      />
      {title && (
        <figcaption className="gl-caption mt-3 text-muted-foreground">
          {title}
        </figcaption>
      )}
    </figure>
  ),
};

function JournalPostPage() {
  const { post } = Route.useLoaderData();
  const { destinations, hotels } = journalRoute.useLoaderData();
  const allPosts = getVisibleJournalPosts();
  warnForUnknownJournalHotels([post], hotels);

  const postHotels = post.hotels.flatMap((slug) => {
    const hotel = hotels.find((candidate) => candidate.slug === slug);
    return hotel ? [hotel] : [];
  });
  const relatedPosts = (
    post.city
      ? allPosts.filter((candidate) => candidate.city === post.city)
      : allPosts
  )
    .filter((candidate) => candidate.slug !== post.slug)
    .slice(0, 3);

  return (
    <main>
      <article>
        <header className="px-6 pt-36 pb-12 md:pt-40 md:pb-16">
          <div className="mx-auto max-w-5xl">
            {post.city ? (
              <Link
                to="/destinations/$city"
                params={{ city: post.city }}
                className="gl-section-label text-muted-foreground transition-colors hover:text-ember"
              >
                {JOURNAL_CITY_NAMES[post.city]} →
              </Link>
            ) : (
              <p className="gl-section-label text-muted-foreground">Journal</p>
            )}
            <h1 className="gl-title mt-5 max-w-4xl text-foreground">
              {post.title}
            </h1>
            <p className="gl-caption mt-6 text-muted-foreground">
              {formatJournalDate(post.date)} · {post.readingMinutes} min read
              {post.draft ? " · Draft preview" : ""}
            </p>
            <img
              src={post.heroImage}
              alt={post.heroAlt}
              width={1200}
              height={800}
              className={`${post.heroAlt.toLowerCase().startsWith("floor plan") ? "gl-floor-plan object-contain" : "gl-photo object-cover"} mt-10 aspect-[3/2] w-full`}
            />
            {post.heroCredit && (
              <p className="gl-caption mt-2 text-right text-muted-foreground">{post.heroCredit}</p>
            )}
          </div>
        </header>

        <div className="mx-auto max-w-[680px] px-6 pb-16 md:pb-24">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={markdownComponents}
          >
            {post.body}
          </ReactMarkdown>

          {post.faq.length > 0 && (
            <FaqSection entries={post.faq} showMoreLink />
          )}

          <aside className="mt-16 flex items-center gap-5 border-y border-border py-6">
            <img
              src={familyPhoto}
              alt="Justine Cook with her family of five"
              width={112}
              height={112}
              className="gl-photo h-24 w-24 shrink-0 object-cover"
            />
            <div>
              <p className="gl-body-sm text-foreground">
                Justine Cook, Fora travel advisor and mother of three
              </p>
              <Link
                to="/about"
                className="gl-caption mt-2 inline-block border-b border-current text-chocolate transition-colors hover:text-ember"
              >
                How the list is researched →
              </Link>
            </div>
          </aside>
        </div>
      </article>

      {postHotels.length > 0 && (
        <section className="section-pad border-t border-border bg-card px-6">
          <div className="mx-auto max-w-5xl">
            <p className="gl-section-label text-muted-foreground">
              Room research
            </p>
            <h2 className="gl-heading mt-4 text-foreground">
              Hotels in this post
            </h2>
            <ul className="mt-10 divide-y divide-border border-y border-border">
              {postHotels.map((hotel) => {
                const destination = destinations.find(
                  (candidate) => candidate.slug === hotel.city,
                );
                return (
                  <HotelListRow
                    key={hotel.id}
                    hotel={hotel}
                    {...(destination ? { destination } : {})}
                  />
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {relatedPosts.length > 0 && (
        <section className="section-pad border-t border-border bg-cream px-6">
          <div className="mx-auto max-w-6xl">
            <p className="gl-section-label text-muted-foreground">
              Keep reading
            </p>
            <h2 className="gl-heading mt-4 text-foreground">
              {post.city
                ? `More from ${JOURNAL_CITY_NAMES[post.city]}`
                : "More from the journal"}
            </h2>
            <div className="mt-10 grid gap-7 md:grid-cols-3">
              {relatedPosts.map((relatedPost) => (
                <JournalCard
                  key={relatedPost.slug}
                  post={relatedPost}
                  compact
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <NextStepPanel
        primaryAction={post.hotels.length > 0 ? "book" : "plan"}
        bookLabel="Have me book it"
        secondaryPrompt="Want the whole trip handled?"
        hotelSlugs={postHotels.map((hotel) => hotel.slug)}
      />
    </main>
  );
}
