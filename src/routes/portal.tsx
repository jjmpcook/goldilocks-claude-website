import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PORTAL_REGISTER_URL, PORTAL_SIGNIN_URL } from "@/config/links";
import { getPublishedDestinations } from "@/data/listings";
import { useConversionTracking } from "@/hooks/useConversionTracking";
import { siteUrl } from "@/lib/seo";

const title = "Booking Portal | Goldilocks List";
const description =
  "Search and book a wider selection of hotels through the Goldilocks Travel Client Portal.";

export const Route = createFileRoute("/portal")({
  loader: () => getPublishedDestinations(),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: siteUrl("/portal") },
    ],
    links: [{ rel: "canonical", href: siteUrl("/portal") }],
  }),
  component: BookingPortalPage,
});

function BookingPortalPage() {
  const destinations = Route.useLoaderData();
  const trackConversion = useConversionTracking();
  const trackedPageView = useRef(false);

  useEffect(() => {
    if (trackedPageView.current) return;
    trackedPageView.current = true;
    trackConversion("portal_page_viewed");
  }, [trackConversion]);

  return (
    <div className="wes bg-cream">
      <SiteHeader destinations={destinations} />

      <main>
        <section id="booking-portal" className="section-pad px-6 pt-36 md:pt-40">
          <div className="mx-auto max-w-4xl">
            <article className="min-w-0 rounded-md border border-border bg-blush p-7 text-center sm:p-10 md:p-14">
              <p className="gl-section-label text-goldenrod-ink">For registered clients</p>
              <h1 className="gl-title mt-5 text-foreground">Booking Portal</h1>
              <p className="gl-subhead mx-auto mt-5 max-w-2xl text-foreground">
                Search live rates and book from a wider selection of hotels.
              </p>
              <p className="gl-body-sm mx-auto mt-5 max-w-2xl text-muted-foreground">
                The portal includes supported hotels beyond the curated Goldilocks List. Hotels
                featured on the List have been specifically researched for family room
                configurations; other properties in the portal have not necessarily received the
                same review.
              </p>

              <div className="mt-9 flex flex-col items-center">
                <a
                  href={PORTAL_REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-cta"
                  onClick={() => trackConversion("portal_register_clicked")}
                >
                  Search hotels in the Client Portal
                </a>
                <div className="mt-3 font-serif text-[15px] leading-relaxed text-muted-foreground">
                  Just your name and email or phone.
                </div>
              </div>

              <a
                href={PORTAL_SIGNIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-cta mt-7"
                onClick={() => trackConversion("portal_signin_clicked")}
              >
                Already registered? Sign in
              </a>

              <div className="mt-6 font-serif text-[14px] leading-relaxed text-muted-foreground">
                Can&apos;t find the property you want? After signing in, use “contact your advisor
                to book” and send one hotel at a time.
              </div>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter destinations={destinations} />
    </div>
  );
}
