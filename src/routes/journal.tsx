import { Outlet, createFileRoute } from "@tanstack/react-router";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getPublishedListings } from "@/data/listings";

export const Route = createFileRoute("/journal")({
  loader: () => getPublishedListings(),
  component: JournalLayout,
});

function JournalLayout() {
  const { destinations } = Route.useLoaderData();

  return (
    <div className="wes bg-cream">
      <SiteHeader destinations={destinations} />
      <Outlet />
      <SiteFooter destinations={destinations} />
    </div>
  );
}
