import { Link } from "@tanstack/react-router";
import ReactMarkdown, { type Components } from "react-markdown";

import {
  getFaqById,
  getFaqsForPage,
  getVisibleFaqs,
  type FaqEntry,
  type FaqPageKey,
} from "@/content/faq";

const answerComponents: Components = {
  p: ({ children }) => <p className="gl-body mt-4 text-foreground">{children}</p>,
  a: ({ children, href }) => (
    <a
      href={href}
      className="text-gold-deep underline decoration-current underline-offset-4 transition-colors hover:text-ember"
    >
      {children}
    </a>
  ),
};

type FaqSectionProps = {
  ids?: string[];
  page?: FaqPageKey;
  entries?: FaqEntry[];
  heading?: string;
  showMoreLink?: boolean;
};

export function FaqSection({
  ids,
  page,
  entries,
  heading = "Questions",
  showMoreLink = true,
}: FaqSectionProps) {
  const sourceEntries =
    entries ??
    (page
      ? getFaqsForPage(page)
      : ids
        ? ids.flatMap((id) => {
            const entry = getFaqById(id);
            return entry ? [entry] : [];
          })
        : []);
  const visibleEntries = getVisibleFaqs(sourceEntries);

  if (!visibleEntries.length) return null;

  return (
    <section className="section-pad border-t border-border bg-cream px-6">
      <div className="mx-auto max-w-[720px]">
        <h2 className="gl-heading text-foreground">{heading}</h2>
        <div className="mt-8">
          {visibleEntries.map((entry) => (
            <article
              id={entry.id}
              key={entry.id}
              className="group scroll-mt-28 border-t border-border py-8 first:pt-0 first:border-t-0"
            >
              <div className="flex items-start gap-3">
                <h3 className="gl-heading-sm text-foreground">{entry.q}</h3>
                <a
                  href={`#${entry.id}`}
                  aria-label={`Link to ${entry.q}`}
                  className="gl-caption mt-2 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100"
                >
                  #
                </a>
              </div>
              {entry.a.trim() ? (
                <ReactMarkdown components={answerComponents}>{entry.a}</ReactMarkdown>
              ) : (
                <span className="gl-caption mt-4 inline-block [color:var(--orange-deep)]">
                  Answer needed
                </span>
              )}
            </article>
          ))}
        </div>
        {showMoreLink && (
          <Link
            to="/faq"
            className="gl-caption inline-block border-b border-current pb-1 text-chocolate transition-colors hover:text-ember"
          >
            More questions →
          </Link>
        )}
      </div>
    </section>
  );
}
