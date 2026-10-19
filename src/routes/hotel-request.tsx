import { createFileRoute, redirect } from "@tanstack/react-router";

// Keep the retired URL working for old bookmarks and previously shared links.
// Hotel booking now happens entirely through the Client Portal.
export const Route = createFileRoute("/hotel-request")({
  beforeLoad: () => {
    throw redirect({ to: "/portal" });
  },
});
