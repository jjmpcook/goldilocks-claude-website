import { Link } from "@tanstack/react-router";

import type { Hotel } from "@/data/listing-types";

const heroHeading = "Hotels that fit your family. Trips planned around what matters to you.";

function HomeServicePaths() {
  return (
    <div
      className="border-x border-b border-border bg-cream px-6 py-10 sm:px-10 md:px-14 md:py-12"
      aria-labelledby="home-service-paths-heading"
    >
      <p className="gl-section-label text-muted-foreground">Two ways to use Goldilocks List</p>
      <h2 id="home-service-paths-heading" className="gl-heading mt-4 max-w-3xl text-foreground">
        Research on your own, or plan it together.
      </h2>
      <p className="gl-body mt-5 max-w-4xl text-muted-foreground">
        Goldilocks List helps families find hotel rooms that work for their group and plan trips
        with confidence. I&apos;m Justine, a Fora travel advisor who specializes in travel for
        larger families. I also plan travel for couples and families of every size, from simple work
        trips and weekend getaways to milestone vacations and multigenerational journeys.
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <Link
          to="/book"
          className="group border border-border bg-card p-6 transition-colors hover:border-goldenrod focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:p-8"
        >
          <p className="gl-section-label text-muted-foreground">Hotel directory</p>
          <h3 className="gl-heading-sm mt-3 text-foreground">Browse the hotel directory</h3>
          <p className="gl-body-sm mt-4 text-muted-foreground">
            Explore researched room layouts, occupancy, sleeping arrangements and connection details
            for published hotels.
          </p>
          <span className="gl-caption mt-6 inline-block border-b border-current pb-1 text-chocolate transition-colors group-hover:text-ember">
            Browse hotels →
          </span>
        </Link>

        <Link
          to="/plan"
          className="group border border-border bg-card p-6 transition-colors hover:border-goldenrod focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:p-8"
        >
          <p className="gl-section-label text-muted-foreground">Travel planning</p>
          <h3 className="gl-heading-sm mt-3 text-foreground">Plan a trip with Justine</h3>
          <p className="gl-body-sm mt-4 text-muted-foreground">
            Work with a Fora travel advisor on the hotels, logistics and itinerary details that
            matter to you.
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
          <p className="gl-section-label text-coral">Hotel research + trip planning</p>
          <h1 className="gl-title mt-4 max-w-3xl text-chocolate">{heroHeading}</h1>
          <p className="gl-body mt-5 max-w-xl text-foreground">
            Browse researched hotel rooms for families of 5+, or work with Justine to plan the whole
            trip.
          </p>
          <HomeServicePaths />
        </div>
      </section>
    );
  }

  const sleeps = Math.max(5, ...hotel.roomOptions.map((room) => room.maxOccupancy));
  const hotelParams = { city: hotel.city, hotel: hotel.slug };

  return (
    <section className="bg-cream pt-20" aria-label="Goldilocks List">
      <div className="mx-auto max-w-7xl px-6 pt-6 pb-16 md:px-10 md:pt-10 md:pb-24">
        <figure className="relative min-h-[50rem] overflow-hidden bg-chocolate sm:min-h-[38rem] md:aspect-[4/3] md:min-h-0">
          <img
            src={heroPhoto.url}
            alt={heroPhoto.altText}
            className="home-hero-image gl-photo absolute inset-0 h-full w-full object-cover"
          />
          <div className="home-hero-overlay absolute inset-0" aria-hidden="true" />
          <div className="home-hero-copy absolute inset-0 flex flex-col justify-end p-6 sm:p-10 md:justify-start md:p-14">
            <p className="gl-section-label max-w-56 !text-ivory lg:max-w-none">
              Hotel research + trip planning
            </p>
            <h1 className="home-hero-title gl-title mt-5 max-w-2xl !text-ivory md:mt-24">
              {heroHeading}
            </h1>
            <p className="gl-body mt-5 max-w-md !text-ivory md:mt-auto md:max-w-80 md:translate-y-8 lg:max-w-md lg:translate-y-0">
              Browse researched hotel rooms for families of 5+, or work with Justine to plan the
              whole trip.
            </p>
          </div>
        </figure>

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
              <p className="gl-body-sm text-muted-foreground">Connecting rooms, sleeps {sleeps}</p>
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
    </section>
  );
}
