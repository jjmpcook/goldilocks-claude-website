import { Link } from "@tanstack/react-router";

import { emailHref, INTAKE_FORM_URL } from "@/components/booking/service-links";

export function NextStepPanel({
  hotelName,
  hotelSlug,
  hotelSlugs = [],
  primaryAction = "book",
  bookLabel = "Yes! I want perks!",
  secondaryPrompt = "Not sure?",
}: {
  hotelName?: string;
  hotelSlug?: string;
  hotelSlugs?: string[];
  primaryAction?: "book" | "plan";
  bookLabel?: string;
  secondaryPrompt?: string;
}) {
  const isPlanning = primaryAction === "plan";
  const heading = isPlanning
    ? "Explore my trip options"
    : hotelName
      ? `Book ${hotelName} with me`
      : "Have me book it";
  const emailSubject = hotelName
    ? `Booking: ${hotelName}`
    : isPlanning
      ? "Trip planning"
      : undefined;
  const requestHotels = hotelSlug ? [hotelSlug] : hotelSlugs;
  const requestSearch = requestHotels.length
    ? { hotels: requestHotels.join(",") }
    : {};

  return (
    <section
      className="section-pad border-t border-border bg-cream"
      aria-label="Choose your next step"
    >
      <div className="mx-auto max-w-4xl px-6">
        <article className="rounded-md border border-border bg-card p-6 text-center md:p-10">
          <p className="gl-section-label text-muted-foreground">
            {isPlanning
              ? "Planning the whole trip?"
              : "Found a hotel you like?"}
          </p>
          <h2 className="gl-heading mt-4 text-chocolate">{heading}</h2>
          <p className="gl-body-sm mx-auto mt-4 max-w-3xl text-foreground">
            {isPlanning
              ? "Tell me where you want to go and I will shape the hotels, logistics and itinerary around your family."
              : "I book it for you, confirm the exact room for your family and add preferred-partner perks when available."}
          </p>
          <div className="mt-6 inline-flex flex-col items-center gap-2">
            {isPlanning ? (
              <Link to="/plan" className="primary-cta">
                Explore my trip options
              </Link>
            ) : (
              <>
                <Link
                  to="/hotel-request"
                  search={requestSearch}
                  className="primary-cta"
                >
                  {bookLabel}
                </Link>
                <span className="gl-caption text-muted-foreground">
                  Opens a short form
                </span>
              </>
            )}
          </div>

          <p className="gl-body-sm mt-7 text-muted-foreground">
            {isPlanning ? "Found a hotel already?" : secondaryPrompt}{" "}
            {isPlanning ? (
              <Link
                to="/hotel-request"
                search={{}}
                className="gl-caption border-b border-current text-chocolate transition-colors hover:text-ember"
              >
                Have me book it →
              </Link>
            ) : (
              <a
                href={INTAKE_FORM_URL}
                target="_blank"
                rel="noreferrer"
                className="gl-caption border-b border-current text-chocolate transition-colors hover:text-ember"
              >
                Explore my trip options →
              </a>
            )}
          </p>
          <p className="gl-body-sm mt-3 text-muted-foreground">
            Prefer email?{" "}
            <a
              href={emailHref(emailSubject)}
              className="border-b border-current transition-colors hover:text-ember"
            >
              justine.cook@fora.travel
            </a>
          </p>
        </article>
      </div>
    </section>
  );
}
