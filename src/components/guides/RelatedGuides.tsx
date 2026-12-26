import { Link } from "@tanstack/react-router";

type GuideLink = { slug: string; title: string; description: string };

export function RelatedGuides({ guides }: { guides: GuideLink[] }) {
  if (!guides.length) return null;
  return (
    <section className="section-pad border-t border-border bg-cream px-6">
      <div className="mx-auto max-w-4xl">
        <h2 className="gl-heading text-chocolate">Plan your family’s stay</h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <h3 className="font-display text-2xl! leading-snug">
                <Link
                  to="/guides/$slug"
                  params={{ slug: guide.slug }}
                  className="text-chocolate underline underline-offset-4 hover:text-ember"
                >
                  {guide.title}
                </Link>
              </h3>
              <p className="gl-body-sm mt-3 text-muted-foreground">{guide.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
