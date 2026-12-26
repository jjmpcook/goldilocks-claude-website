import { Link, createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { getGuideIndex, guideCategories } from "@/data/guides";
import { siteUrl, socialImageMeta } from "@/lib/seo";

const title = "Guides & Itineraries | Goldilocks List";
const description =
  "Family travel itineraries, where-to-stay advice, practical travel tips and guides to hotel rooms and bedding.";

export const Route = createFileRoute("/guides/")({
  validateSearch: z.object({
    destination: z.string().optional().catch(undefined),
    duration: z.coerce.string().optional().catch(undefined),
    traveler: z.string().optional().catch(undefined),
    category: z.string().optional().catch(undefined),
  }),
  loader: () => getGuideIndex(),
  head: ({ loaderData }) => ({
    meta: [
      { title },
      { name: "description", content: description },
      ...(!loaderData?.some((guide) => guide.status === "published")
        ? [{ name: "robots", content: "noindex, follow" }]
        : []),
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl("/guides") },
      ...socialImageMeta(),
    ],
    links: [{ rel: "canonical", href: siteUrl("/guides") }],
  }),
  component: GuidesIndex,
});

type Filter = "destination" | "duration" | "traveler" | "category";

function GuidesIndex() {
  const guides = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const options: Record<Filter, Map<string, string>> = {
    destination: new Map(),
    duration: new Map(),
    traveler: new Map(),
    category: new Map(),
  };

  for (const guide of guides) {
    if (guide.destination) options.destination.set(guide.destination.slug, guide.destination.name);
    if (guide.duration) {
      options.duration.set(
        String(guide.duration),
        `${guide.duration} ${guide.duration === 1 ? "day" : "days"}`,
      );
    }
    for (const traveler of guide.travelers) options.traveler.set(traveler, traveler);
    options.category.set(guide.category, guideCategories[guide.category]);
  }

  const filters: [Filter, string][] = [
    ["destination", "Destination"],
    ["duration", "Trip duration"],
    ["traveler", "Traveler type"],
    ["category", "Guide category"],
  ];
  const active = (key: Filter) => {
    const value = search[key];
    return value && options[key].has(value) ? value : "";
  };
  const visible = guides.filter(
    (guide) =>
      (!active("destination") || guide.destination?.slug === active("destination")) &&
      (!active("duration") || String(guide.duration) === active("duration")) &&
      (!active("traveler") || guide.travelers.includes(active("traveler"))) &&
      (!active("category") || guide.category === active("category")),
  );

  return (
    <main className="section-pad px-6 pt-36 md:pt-40">
      <div className="mx-auto max-w-6xl">
        <h1 className="gl-title text-foreground">Guides &amp; Itineraries</h1>
        <p className="gl-body mt-6 max-w-3xl text-muted-foreground">
          Plan your days, choose where to stay and find a hotel room that fits your family.
        </p>

        <ul
          aria-label="Guide categories"
          className="gl-caption mt-8 flex flex-wrap gap-x-6 gap-y-3"
        >
          {Object.entries(guideCategories).map(([category, label]) => (
            <li key={category}>
              {options.category.has(category) ? (
                <Link
                  to="/guides"
                  search={{ category }}
                  className="text-chocolate underline underline-offset-4"
                >
                  {label}
                </Link>
              ) : (
                label
              )}
            </li>
          ))}
        </ul>

        {guides.length > 0 && (
          <fieldset className="mt-10">
            <legend className="gl-heading-sm mb-4">Filter guides</legend>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {filters
                .filter(([key]) => options[key].size > 0)
                .map(([key, label]) => (
                  <label key={key} className="gl-body-sm grid gap-2">
                    {label}
                    <select
                      className="min-w-0 rounded-md border border-border bg-card px-3 py-2"
                      value={active(key)}
                      onChange={(event) => {
                        const value = event.target.value || undefined;
                        void navigate({ search: (previous) => ({ ...previous, [key]: value }) });
                      }}
                    >
                      <option value="">Any</option>
                      {Array.from(options[key], ([value, name]) => (
                        <option key={value} value={value}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
            </div>
          </fieldset>
        )}

        {visible.length > 0 ? (
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((guide) => (
              <li key={guide.slug} className="rounded-md border border-border bg-card p-6">
                <p className="gl-caption text-muted-foreground">
                  {guide.featured ? "Featured · " : ""}
                  {guideCategories[guide.category]}
                  {guide.status === "draft" ? " · Draft preview" : ""}
                </p>
                <h2 className="font-display mt-3 text-2xl! leading-snug md:text-3xl!">
                  <Link
                    to="/guides/$slug"
                    params={{ slug: guide.slug }}
                    className="text-chocolate underline underline-offset-4 hover:text-ember"
                  >
                    {guide.title}
                  </Link>
                </h2>
                <p className="gl-body-sm mt-3 text-muted-foreground">{guide.description}</p>
              </li>
            ))}
          </ul>
        ) : guides.length > 0 ? (
          <p className="gl-body mt-10" role="status">
            No guides match these filters.{" "}
            <Link to="/guides" search={{}} className="underline underline-offset-4">
              Clear filters
            </Link>
          </p>
        ) : (
          <p className="gl-body mt-10 max-w-2xl text-muted-foreground">
            Our first guides are in the works. Explore the{" "}
            <Link to="/journal" className="text-chocolate underline">
              Journal
            </Link>{" "}
            for room research or{" "}
            <Link to="/book" className="text-chocolate underline">
              browse hotels
            </Link>{" "}
            by destination.
          </p>
        )}
      </div>
    </main>
  );
}
