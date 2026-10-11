import { Link } from "@tanstack/react-router";

import type { Hotel } from "@/data/listing-types";

const labels: Record<Hotel["researchBasis"], string> = {
  research_in_progress: "Research in progress",
  researched: "Researched property",
  personally_visited: "Personally visited",
};

export function ResearchBasis({
  basis,
  link = false,
  className = "",
}: {
  basis: Hotel["researchBasis"];
  link?: boolean;
  className?: string;
}) {
  const content = (
    <>
      <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-coral" />
      {labels[basis]}
    </>
  );
  const classes = `eyebrow inline-flex items-center gap-2 text-muted-foreground ${className}`;

  if (link) {
    return (
      <Link
        to="/about"
        title="What this label means"
        className={`${classes} transition-colors hover:text-coral`}
      >
        {content}
      </Link>
    );
  }

  return <span className={classes}>{content}</span>;
}
