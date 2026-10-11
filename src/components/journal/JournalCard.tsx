import { Link } from "@tanstack/react-router";

import {
  JOURNAL_CITY_NAMES,
  formatJournalDate,
  type JournalPost,
} from "@/data/journal";

export function JournalCard({
  post,
  compact = false,
}: {
  post: JournalPost;
  compact?: boolean;
}) {
  return (
    <article className="h-full">
      <Link
        to="/journal/$slug"
        params={{ slug: post.slug }}
        className="group flex h-full flex-col rounded-md border border-border bg-card p-3 transition-transform hover:-translate-y-1 md:p-4"
      >
        <div className="aspect-[3/2] overflow-hidden bg-muted">
          <img
            src={post.heroImage}
            alt={post.heroAlt}
            loading="lazy"
            className={`${post.heroAlt.toLowerCase().startsWith("floor plan") ? "gl-floor-plan object-contain" : "gl-photo object-cover"} h-full w-full transition-transform duration-300 group-hover:scale-[1.02]`}
          />
        </div>
        <div className={compact ? "px-1 pt-4" : "px-1 pt-5"}>
          <p className="gl-caption text-muted-foreground">
            {post.city ? JOURNAL_CITY_NAMES[post.city] : "Journal"}
          </p>
          <h2 className="gl-heading-sm mt-2 text-foreground transition-colors group-hover:text-ember">
            {post.title}
          </h2>
          {!compact && (
            <p className="gl-body-sm mt-3 text-muted-foreground">
              {post.description}
            </p>
          )}
          <p className="gl-caption mt-4 text-muted-foreground">
            {formatJournalDate(post.date)}
          </p>
        </div>
      </Link>
    </article>
  );
}
