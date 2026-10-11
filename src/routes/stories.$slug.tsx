import { createFileRoute, notFound } from "@tanstack/react-router";

import { featuredStory, stories } from "@/data/site";
import { StubPage } from "@/components/layout/StubPage";
import { getPublishedDestinations } from "@/data/listings";
import { siteUrl } from "@/lib/seo";

export const Route = createFileRoute("/stories/$slug")({
  loader: async ({ params }) => {
    const story = [featuredStory, ...stories].find((s) => s.slug === params.slug);
    if (!story) throw notFound();
    const destinations = await getPublishedDestinations();
    return { story, destinations };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Story not found" }, { name: "robots", content: "noindex" }] };
    }
    const { story } = loaderData;
    const title = `${story.title} | Goldilocks List`;
    const url = siteUrl(`/stories/${encodeURIComponent(story.slug)}`);
    return {
      meta: [
        { title },
        { name: "robots", content: "noindex, follow" },
        { name: "description", content: story.excerpt },
        { property: "og:title", content: title },
        { property: "og:description", content: story.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: StoryPage,
});

function StoryPage() {
  const { story, destinations } = Route.useLoaderData();

  return (
    <StubPage
      eyebrow={story.city}
      title={story.title}
      image={story.image}
      lede={story.excerpt}
      body={`${story.fitNote}. This editorial story is still in development and is not part of the published hotel research.`}
      destinations={destinations}
    />
  );
}
