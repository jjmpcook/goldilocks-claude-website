import { Link } from "@tanstack/react-router";

import waterfrontFloorPlanImage from "@/assets/floorplan-waterfront.png";
import homeHeroImage from "@/assets/room-king.jpg";
import waterfrontKidsImage from "@/assets/room-two-queens.jpg";
import { PhotoCarousel } from "@/components/hotels/PhotoCarousel";
import type { Hotel, HotelMedia } from "@/data/listing-types";

const heroHeading = "Hotels that fit your family of 5+, with help booking the right room.";
const heroSupport =
  "Browse researched hotels and floorplans, then let Justine confirm and book the right fit.";
const oneHotelCredit = "Photo courtesy of 1 Hotel San Francisco";

const homepageSupportingMedia: HotelMedia[] = [
  {
    id: "homepage-waterfront-kids",
    kind: "room_photo",
    url: waterfrontKidsImage,
    altText: "Two queen beds in the Waterfront Two Queen room at 1 Hotel San Francisco",
    caption: "Kids’ side",
    credit: oneHotelCredit,
    roomOptionId: null,
    sortOrder: 1,
  },
  {
    id: "homepage-waterfront-floor-plan",
    kind: "floor_plan",
    url: waterfrontFloorPlanImage,
    altText:
      "Floor plan of the connecting Waterfront King and Two Queen rooms at 1 Hotel San Francisco",
    caption: "Waterfront King + Two Queen floor plan",
    credit: oneHotelCredit,
    roomOptionId: null,
    sortOrder: 2,
  },
];

function HomeServicePaths() {
  return (
    <div
      className="bg-cream px-6 py-10 sm:px-10 md:px-14 md:py-12"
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
  if (!hotel) {
    return (
      <section className="bg-cream pt-20" aria-label="Goldilocks List">
        <div className="section-pad mx-auto max-w-7xl px-6 md:px-10">
          <p className="gl-section-label text-coral">Hotel research + booking</p>
          <h1 className="gl-title mt-4 max-w-3xl text-chocolate">{heroHeading}</h1>
          <p className="gl-body mt-5 max-w-xl text-foreground">{heroSupport}</p>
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

  const hotelParams = { city: hotel.city, hotel: hotel.slug };

  return (
    <section className="bg-cream pt-16 md:pt-20" aria-label="Goldilocks List">
      <div className="pb-16 md:pb-24">
        <figure className="w-full bg-cream">
          <div className="relative min-h-[50rem] w-full overflow-hidden bg-chocolate sm:min-h-[38rem] md:aspect-[4/3] md:min-h-0 lg:aspect-[16/9]">
            <img
              src={homeHeroImage}
              alt="1 Hotel San Francisco king room with waterfront and Bay Bridge views"
              className="home-hero-image gl-photo absolute inset-0 h-full w-full object-cover"
            />
            <div className="home-hero-overlay absolute inset-0" aria-hidden="true" />
            <div className="home-hero-copy absolute inset-0 flex flex-col justify-end p-6 sm:p-10 md:justify-start md:p-14">
              <p className="home-hero-eyebrow gl-section-label max-w-56 !text-ivory lg:max-w-none">
                Hotel research + booking
              </p>
              <h1 className="home-hero-title gl-title mt-5 max-w-2xl !text-ivory md:mt-24">
                {heroHeading}
              </h1>
              <p className="home-hero-support gl-body mt-5 max-w-md !text-ivory md:mt-auto md:max-w-80 md:translate-y-8 lg:max-w-md lg:translate-y-0">
                {heroSupport}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5 md:translate-y-8 lg:translate-y-0">
                <Link to="/book" className="home-hero-action primary-cta w-fit">
                  Browse hotels
                </Link>
                <Link
                  to="/plan"
                  className="home-hero-action gl-caption border-b border-ivory pb-1 !text-ivory"
                >
                  Plan my trip →
                </Link>
              </div>
            </div>
            <span className="pointer-events-none absolute right-0 bottom-0 z-20 max-w-[85%] bg-gradient-to-l from-chocolate/80 to-transparent px-3 py-2 text-right font-sans text-[10px] leading-tight font-medium tracking-[0.08em] text-white/80">
              {oneHotelCredit}
            </span>
          </div>
          <figcaption
            className="gl-caption bg-cream px-3 py-2 !text-muted-foreground"
            style={{ fontSize: "12px", lineHeight: 1.4 }}
          >
            Parents’ side
          </figcaption>
        </figure>

        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-8 py-10 md:grid-cols-2 md:py-14">
            {homepageSupportingMedia.map((media) => (
              <Link
                key={media.id}
                to="/destinations/$city/$hotel"
                params={hotelParams}
                aria-label={`View ${media.caption} at ${hotel.name}`}
                className="block min-w-0"
              >
                <PhotoCarousel photos={[media]} aspect="4/3" />
              </Link>
            ))}
          </div>

          <HomeServicePaths />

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
