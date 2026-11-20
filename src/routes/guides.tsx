import { Outlet, createFileRoute } from "@tanstack/react-router";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getPublishedDestinations } from "@/data/listings";

export const Route = createFileRoute("/guides")({
  loader: () => getPublishedDestinations(),
  component: GuidesLayout,
});

function GuidesLayout() {
  const destinations = Route.useLoaderData();

  return (
    <div className="wes bg-cream">
      <SiteHeader destinations={destinations} />
      <Outlet />
      <SiteFooter destinations={destinations} />
    </div>
  );
}
