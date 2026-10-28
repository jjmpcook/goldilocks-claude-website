import { Link } from "@tanstack/react-router";

import type { Hotel } from "@/data/listing-types";

const heroHeading = "Hotels that fit your family, with help booking the right room.";

function HomeServicePaths() {
  return (
    <div
      className="border-x border-b border-border bg-cream px-6 py-10 sm:px-10 md:px-14 md:py-12"
      aria-labelledby="home-service-paths-heading"
    >
      <p className="gl-section-label text-muted-foreground">Two ways to work with me</p>
      <h2 id="home-service-paths-heading" className="gl-heading mt-4 max-w-3xl text-foreground">
        Start with the hotel, or plan the whole trip.
      </h2>
      <p className="gl-body mt-5 max-w-4xl text-muted-foreground">
        Larger families are my specialty, and I also book and plan travel for couples and families
        of every size. Choose the level of help that fits your trip.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <Link
          to="/book"
          className="group border border-border bg-card p-6 transition-colors hover:border-goldenrod focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:p-8"
        >
          <p className="gl-section-label text-goldenrod-ink">Complimentary hotel booking</p>
          <h3 className="gl-heading-sm mt-3 text-foreground">Find and book the right hotel</h3>
          <p className="gl-body-sm mt-4 text-muted-foreground">
            Browse the directory, or ask me to narrow the options, confirm the room setup and handle
            the reservation. This assistance is included when you book through Goldilocks List.
          </p>
          <span className="gl-caption mt-6 inline-block border-b border-current pb-1 text-chocolate transition-colors group-hover:text-ember">
            Find & book my hotel →
          </span>
        </Link>

        <Link
          to="/plan"
          className="group border border-border bg-card p-6 transition-colors hover:border-goldenrod focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:p-8"
        >
          <p className="gl-section-label text-muted-foreground">Custom trip planning</p>
          <h3 className="gl-heading-sm mt-3 text-foreground">Design the whole trip</h3>
          <p className="gl-body-sm mt-4 text-muted-foreground">
            Add itinerary design, transportation, multi-city logistics and broader trip
            coordination. A planning fee applies.
          </p>
          <span className="gl-caption mt-6 inline-block border-b border-current pb-1 text-chocolate transition-colors group-hover:text-ember">
            See trip planning →
          </span>
        </Link>
      </div>
    </div>
  );
}

export function WindowExperience({ hotel }: { hotel: Hotel | null }) {
  const floorPlan = hotel?.media.find((item) => item.kind === "floor_plan");
  const roomPhotos = hotel?.media.filter((item) => item.kind === "room_photo").slice(0, 2) ?? [];
  const heroPhoto = roomPhotos[1] ?? roomPhotos[0];
  const supportingPhoto = roomPhotos.find((photo) => photo.id !== heroPhoto?.id) ?? heroPhoto;

  if (!hotel || !floorPlan || !heroPhoto || !supportingPhoto) {
    return (
      <section className="bg-cream pt-20" aria-label="Goldilocks List">
        <div className="section-pad mx-auto max-w-7xl px-6 md:px-10">
          <p className="gl-section-label text-coral">Hotel research + booking</p>
          <h1 className="gl-title mt-4 max-w-3xl text-chocolate">{heroHeading}</h1>
          <p className="gl-body mt-5 max-w-xl text-foreground">
            Browse researched hotel rooms for families of 5+, then let Justine confirm and book the
            right fit.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link to="/book" className="primary-cta w-fit">
              Browse hotels
            </Link>
            <Link to="/plan" className="gl-caption border-b border-chocolate pb-1 text-chocolate">
              Plan my trip →
            </Link>
          </div>
          <HomeServicePaths />
        </div>
      </section>
    );
  }

  const sleeps = Math.max(5, ...hotel.roomOptions.map((room) => room.maxOccupancy));
  const hotelParams = { city: hotel.city, hotel: hotel.slug };

  return (
    <section className="bg-cream pt-20" aria-label="Goldilocks List">
      <div className="pt-6 pb-16 md:pt-10 md:pb-24">
        <figure className="relative min-h-[50rem] w-full overflow-hidden bg-chocolate sm:min-h-[38rem] md:aspect-[4/3] md:min-h-0 lg:aspect-[16/9]">
          <img
            src={heroPhoto.url}
            alt={heroPhoto.altText}
            className="home-hero-image gl-photo absolute inset-0 h-full w-full object-cover"
          />
          <div className="home-hero-overlay absolute inset-0" aria-hidden="true" />
          <div className="home-hero-copy absolute inset-0 flex flex-col justify-end p-6 sm:p-10 md:justify-start md:p-14">
            <p className="gl-section-label max-w-56 !text-ivory lg:max-w-none">
              Hotel research + booking
            </p>
            <h1 className="home-hero-title gl-title mt-5 max-w-2xl !text-ivory md:mt-24">
              {heroHeading}
            </h1>
            <p className="gl-body mt-5 max-w-md !text-ivory md:mt-auto md:max-w-80 md:translate-y-8 lg:max-w-md lg:translate-y-0">
              Browse researched hotel rooms for families of 5+, then let Justine confirm and book
              the right fit.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5 md:translate-y-8 lg:translate-y-0">
              <Link to="/book" className="primary-cta w-fit">
                Browse hotels
              </Link>
              <Link to="/plan" className="gl-caption border-b border-ivory pb-1 !text-ivory">
                Plan my trip →
              </Link>
            </div>
          </div>
        </figure>

        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <HomeServicePaths />

          <div className="grid md:grid-cols-[0.8fr_1.2fr]">
            <Link
              to="/destinations/$city/$hotel"
              params={hotelParams}
              aria-label={`See the room layout at ${hotel.name}`}
              className="group flex flex-col bg-card p-6 sm:p-10"
            >
              <img
                src={floorPlan.url}
                alt={floorPlan.altText}
                className="gl-floor-plan aspect-square w-full object-contain transition-transform duration-700 group-hover:scale-[1.01]"
              />
              <div className="mt-8 text-center">
                <p className="gl-heading-sm text-foreground">{hotel.name}</p>
                <p className="gl-body-sm text-muted-foreground">
                  Connecting rooms, sleeps {sleeps}
                </p>
              </div>
            </Link>

            <Link
              to="/destinations/$city/$hotel"
              params={hotelParams}
              aria-label={`View the family room at ${hotel.name}`}
              className="group block min-h-80 overflow-hidden bg-chocolate"
            >
              <img
                src={supportingPhoto.url}
                alt={supportingPhoto.altText}
                className="gl-photo h-full min-h-80 w-full object-cover transition-transform duration-700 group-hover:scale-[1.01] md:min-h-full"
              />
            </Link>
          </div>

          <a
            href="#destinations"
            className="gl-caption mt-8 inline-block border-b border-chocolate pb-1 text-chocolate transition-colors hover:border-ember hover:text-ember"
          >
            Browse hotels →
          </a>
        </div>
      </div>
    </section>
  );
}
