import { Link } from "@tanstack/react-router";

export function TripPlanningPanel() {
  return (
    <section
      className="section-pad border-t border-border bg-cream px-6"
      aria-label="Whole-trip planning"
    >
      <div className="mx-auto max-w-4xl">
        <article className="rounded-md border border-border bg-card p-6 text-center md:p-10">
          <p className="gl-section-label text-muted-foreground">Planning the whole trip?</p>
          <h2 className="gl-heading mt-4 text-chocolate">Explore my trip options</h2>
          <p className="gl-body-sm mx-auto mt-4 max-w-3xl text-foreground">
            Tell me where you want to go and I will shape the hotels, logistics and itinerary around
            your family.
          </p>
          <Link to="/plan" className="primary-cta mt-7">
            Plan my trip
          </Link>
        </article>
      </div>
    </section>
  );
}
