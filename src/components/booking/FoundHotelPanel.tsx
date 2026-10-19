import { Link } from "@tanstack/react-router";

import { BOOKING_PORTAL_URL } from "@/config/links";

export function FoundHotelPanel({ hotelName }: { hotelName?: string }) {
  return (
    <section
      className="section-pad border-t border-border bg-cream px-6"
      aria-labelledby="found-hotel-heading"
    >
      <div className="mx-auto max-w-4xl">
        <article className="min-w-0 rounded-md border border-border bg-card p-6 text-center md:p-10">
          <h2 id="found-hotel-heading" className="gl-heading text-chocolate">
            Found a hotel you like?
          </h2>
          <p className="gl-subhead mx-auto mt-4 max-w-2xl text-foreground">
            {hotelName
              ? `Open the Client Portal and search for ${hotelName} to see live rates and book supported inventory.`
              : "Use the Client Portal to search live rates and book supported inventory."}
          </p>

          <div className="mt-7 flex flex-col items-center">
            <Link
              to={BOOKING_PORTAL_URL}
              className="primary-cta"
              aria-label={
                hotelName ? `Open the Client Portal to search for ${hotelName}` : undefined
              }
            >
              Open the Client Portal
            </Link>
            <div className="mt-3 max-w-xl font-serif text-[15px] leading-relaxed text-muted-foreground">
              Online-bookable inventory is limited and growing. Hotel-specific links are not yet
              available, so sign in and search by hotel or destination.
            </div>
          </div>

          <div className="mt-5 font-serif text-[14px] leading-relaxed text-muted-foreground">
            If a property cannot be booked online, use “contact your advisor to book” in the portal.
            Requests are sent one hotel at a time.
          </div>
        </article>
      </div>
    </section>
  );
}
