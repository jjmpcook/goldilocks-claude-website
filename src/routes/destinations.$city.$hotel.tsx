import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import waterfrontFloorPlanImage from "@/assets/floorplan-waterfront.png";
import waterfrontKidsImage from "@/assets/room-two-queens.jpg";
import { ListingImage } from "@/components/hotels/ListingImage";
import { PhotoCarousel } from "@/components/hotels/PhotoCarousel";
import { PriceLevel } from "@/components/hotels/PriceLevel";
import { ResearchBasis } from "@/components/hotels/ResearchBasis";
import { RoomCard } from "@/components/rooms/RoomCard";
import { CitySketch } from "@/components/cities/CitySketch";
import { FoundHotelPanel } from "@/components/booking/FoundHotelPanel";
import { BOOKING_PORTAL_URL } from "@/config/links";
import { FaqSection } from "@/components/faq/FaqSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getFaqsForPage } from "@/content/faq";
import type { HotelMedia } from "@/data/listing-types";
import { getPublishedHotel } from "@/data/listings";
import { getGuideIndex } from "@/data/guides";
import { RelatedGuides } from "@/components/guides/RelatedGuides";
import { heroSummary } from "@/data/room-layout";
import { faqPageJsonLd } from "@/lib/faq";
import { HOME_SOCIAL_IMAGE, SITE_ORIGIN, siteUrl, socialImageMeta } from "@/lib/seo";

const hotelFaqs = getFaqsForPage("hotel");
const hotelFaqJsonLd = faqPageJsonLd(hotelFaqs);
const ONE_HOTEL_PHOTO_CREDIT = "Photo courtesy of 1 Hotel San Francisco";

export const Route = createFileRoute("/destinations/$city/$hotel")({
  loader: async ({ params }) => {
    const result = await getPublishedHotel({
      data: { citySlug: params.city, hotelSlug: params.hotel },
    });
    if (!result) throw notFound();
    const guides = await getGuideIndex();
    const relatedGuides = guides.filter((guide) =>
      guide.hotels.some(
        (reference) => reference.destination === params.city && reference.hotel === params.hotel,
      ),
    );
    return { ...result, relatedGuides };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Hotel not found" }, { name: "robots", content: "noindex" }],
      };
    }

    const { destination, hotel } = loaderData;
    const title = `${hotel.name}, ${destination.name} | Goldilocks List`;
    const description =
      hotel.summary ??
      `Research notes for ${hotel.roomType} at ${hotel.name} in ${destination.name}, with room-fit details for families of five or more.`;
    const url = siteUrl(
      `/destinations/${encodeURIComponent(destination.slug)}/${encodeURIComponent(hotel.slug)}`,
    );

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        ...socialImageMeta(HOME_SOCIAL_IMAGE),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": `${url}#webpage`,
                url,
                name: title,
                description,
                isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
                mainEntity: { "@id": `${url}#hotel` },
              },
              {
                "@type": "Hotel",
                "@id": `${url}#hotel`,
                name: hotel.name,
                url,
                address: {
                  "@type": "PostalAddress",
                  addressLocality: destination.name,
                  addressCountry: destination.country,
                },
              },
              {
                "@type": "BreadcrumbList",
                "@id": `${url}#breadcrumb`,
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Hotels",
                    item: siteUrl("/book"),
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: destination.name,
                    item: siteUrl(`/destinations/${encodeURIComponent(destination.slug)}`),
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: hotel.name,
                    item: url,
                  },
                ],
              },
            ],
          }),
        },
        ...(hotelFaqJsonLd
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify(hotelFaqJsonLd),
              },
            ]
          : []),
      ],
    };
  },
  component: HotelPage,
});

const blockClasses: Record<string, string> = {
  "bg-mint": "bg-cream",
  "bg-mustard": "bg-cream",
  "bg-sky-pastel": "bg-cream",
  "bg-blush": "bg-cream",
  "bg-cream": "bg-cream",
};

function formatReviewedDate(value: string | null) {
  if (!value) return null;
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

function HotelPage() {
  const { destination, hotel, navigationDestinations, relatedGuides } = Route.useLoaderData();
  const reviewedDate = formatReviewedDate(hotel.lastVerifiedAt);
  const heroLine = heroSummary(hotel.roomOptions) ?? hotel.fitNote;
  const hotelPhotos = hotel.media.filter((item) => item.kind === "hotel_photo");
  const roomPhotos = hotel.media.filter((item) => item.kind === "room_photo");
  const heroPhotos = hotelPhotos.length > 0 ? hotelPhotos : roomPhotos;
  const isOneHotelSanFrancisco = hotel.slug === "1-hotel-san-francisco";
  const heroPhotosForDisplay = isOneHotelSanFrancisco
    ? heroPhotos.map((photo, index) => ({
        ...photo,
        caption: index === 0 ? "Parents’ side" : photo.caption,
        credit: ONE_HOTEL_PHOTO_CREDIT,
      }))
    : heroPhotos;
  const floorPlans = hotel.media.filter((item) => item.kind === "floor_plan");
  const waterfrontRoom = hotel.roomOptions.find(
    (room) => room.slug === "connecting-king-two-queens",
  );
  const waterfrontKidsPhoto: HotelMedia | null =
    isOneHotelSanFrancisco && waterfrontRoom
      ? {
          id: "one-hotel-waterfront-kids",
          roomOptionId: waterfrontRoom.id,
          kind: "room_photo",
          url: waterfrontKidsImage,
          altText: "Two queen beds in the Waterfront Two Queen room at 1 Hotel San Francisco",
          caption: "Kids’ side",
          credit: ONE_HOTEL_PHOTO_CREDIT,
        }
      : null;
  const waterfrontFloorPlan: HotelMedia | null =
    isOneHotelSanFrancisco && waterfrontRoom
      ? {
          id: "one-hotel-waterfront-floor-plan",
          roomOptionId: waterfrontRoom.id,
          kind: "floor_plan",
          url: waterfrontFloorPlanImage,
          altText:
            "Floor plan of the connecting Waterfront King and Two Queen rooms at 1 Hotel San Francisco",
          caption: "Waterfront King + Two Queen floor plan",
          credit: ONE_HOTEL_PHOTO_CREDIT,
        }
      : null;
  const roomIds = new Set(hotel.roomOptions.map((room) => room.id));
  // Floor plans tied to a room show inside that room's card; only plans with no
  // matching room fall back to the standalone "Room layout" section.
  const unassignedFloorPlans = floorPlans.filter(
    (item) => !item.roomOptionId || !roomIds.has(item.roomOptionId),
  );

  return (
    <div className="wes bg-cream">
      <SiteHeader destinations={navigationDestinations} />

      <main>
        <section
          className={`${blockClasses[destination.block] ?? "bg-cream"} grid min-h-[70vh] pt-24 md:grid-cols-2 md:pt-0`}
        >
          <div className="flex flex-col justify-end px-6 py-14 md:px-12 md:py-20">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <ResearchBasis basis={hotel.researchBasis} link />
              {reviewedDate && (
                <span className="text-sm text-muted-foreground">
                  <span aria-hidden="true">· </span>Room details reviewed {reviewedDate}
                </span>
              )}
            </div>
            <p className="eyebrow text-muted-foreground">
              {destination.name} · {hotel.neighborhood}
              {hotel.priceLevel && (
                <>
                  <span aria-hidden="true"> · </span>
                  <PriceLevel level={hotel.priceLevel} />
                </>
              )}
            </p>
            <h1 className="poster mt-6 max-w-2xl text-chocolate">{hotel.name}</h1>
            <p className="display mt-8 max-w-xl text-[clamp(1.25rem,2.7vw,1.8rem)] leading-[1.15] text-muted-foreground">
              {heroLine}
            </p>
            {hotel.summary && (
              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
                {hotel.summary}
              </p>
            )}
            <div className="mt-10 flex flex-wrap items-start gap-6">
              <div className="inline-flex flex-col items-start gap-2">
                <Link to={BOOKING_PORTAL_URL} className="primary-cta">
                  Open Client Portal
                </Link>
                <span className="max-w-xs font-serif text-[15px] leading-relaxed text-muted-foreground">
                  Sign in and search for {hotel.name}. If it is not available to book online, use
                  “contact your advisor to book.”
                </span>
              </div>
              <Link
                to="/plan"
                className="gl-caption mt-4 border-b border-chocolate pb-1 text-chocolate transition-colors hover:border-ember hover:text-ember"
              >
                Or plan the whole trip →
              </Link>
              <Link
                to="/destinations/$city"
                params={{ city: destination.slug }}
                className="gl-caption mt-4 border-b border-chocolate pb-1 text-chocolate transition-colors hover:border-ember hover:text-ember"
              >
                Back to {destination.name} →
              </Link>
            </div>
          </div>

          <div className="relative min-h-[48vh] bg-cream md:min-h-[70vh]">
            {heroPhotos.length > 0 ? (
              <PhotoCarousel
                photos={heroPhotosForDisplay}
                priority
                className="absolute inset-0 h-full"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 bg-cream p-10 text-center">
                <CitySketch
                  src={destination.homeImage ?? destination.icon}
                  label={`${destination.name} line sketch`}
                  className="h-64 w-52 max-w-full"
                />
                <span className="gl-caption text-muted-foreground">Photos coming soon</span>
              </div>
            )}
          </div>
        </section>

        {unassignedFloorPlans.length > 0 && (
          <section className="border-t border-chocolate bg-cream">
            <div className="section-pad mx-auto max-w-6xl px-6">
              <p className="gl-section-label text-coral">Room layout</p>
              <h2 className="gl-heading mt-4 text-chocolate">See how the rooms work</h2>
              <div className="mt-10 grid gap-8">
                {unassignedFloorPlans.map((item) => (
                  <figure key={item.id}>
                    <ListingImage
                      sources={[item.url]}
                      alt={item.altText}
                      loading="lazy"
                      width={item.width ?? undefined}
                      height={item.height ?? undefined}
                      className="gl-floor-plan max-h-[48rem] w-full object-contain"
                    />
                    {item.caption && (
                      <figcaption className="gl-caption mt-3 text-muted-foreground">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="border-t-4 border-chocolate bg-ivory">
          <div className="section-pad mx-auto max-w-6xl px-6">
            <div className="space-y-8">
              {hotel.roomOptions.map((room) => {
                const rawPhotosForRoom = roomPhotos.filter(
                  (photo) => photo.roomOptionId === room.id,
                );
                const photosForRoom =
                  isOneHotelSanFrancisco && room.slug === "connecting-king-two-queens"
                    ? rawPhotosForRoom.filter(
                        (photo) =>
                          ![
                            "1 Hotel San Francisco: A king bed facing windows over the bay",
                            "1 Hotel San Francisco: Two queen beds overlooking the waterfront",
                          ].includes(photo.altText),
                      )
                    : rawPhotosForRoom;
                const floorPlansForRoom = floorPlans.filter(
                  (plan) => plan.roomOptionId === room.id,
                );
                const roomCarouselMedia = isOneHotelSanFrancisco
                  ? [
                      ...photosForRoom.map((photo) => ({
                        ...photo,
                        caption:
                          room.slug === "connecting-king-two-queens" &&
                          photo.altText === "Hotel room with a king bed and a window sofa"
                            ? "Parents’ side"
                            : room.slug === "connecting-king-two-queens" &&
                                photo.altText ===
                                  "Hotel room with two queen beds and a bay view window"
                              ? "Kids’ side"
                              : photo.caption,
                        credit: ONE_HOTEL_PHOTO_CREDIT,
                      })),
                      ...(floorPlansForRoom.length > 0
                        ? floorPlansForRoom.map((plan) => ({
                            ...plan,
                            credit: ONE_HOTEL_PHOTO_CREDIT,
                          }))
                        : room.slug === "connecting-king-two-queens" && waterfrontFloorPlan
                          ? [waterfrontFloorPlan]
                          : []),
                    ]
                  : photosForRoom;

                return (
                  <RoomCard
                    key={room.id}
                    room={room}
                    media={roomCarouselMedia}
                    floorPlans={isOneHotelSanFrancisco ? [] : floorPlansForRoom}
                  />
                );
              })}
            </div>
            <div className="mt-12 border-t border-chocolate/20 pt-8 text-sm leading-relaxed text-muted-foreground">
              <p className="max-w-3xl">
                Room names, occupancy rules, bed setup, and connecting-room policies can change.
                Reconfirm the exact category for your dates, guest ages, and party size before
                booking.
              </p>
            </div>
          </div>
        </section>

        {hotel.familyHighlights.length > 0 && (
          <section className="border-t border-chocolate bg-cream">
            <div className="section-pad mx-auto max-w-6xl px-6">
              <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr]">
                <div>
                  <p className="eyebrow text-coral">For the kids</p>
                  <h2 className="gl-heading mt-4 text-chocolate">Family-friendly touches</h2>
                </div>
                <div>
                  <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
                    {hotel.familyHighlights.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-base leading-relaxed text-chocolate"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-coral"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
                    Some of these are on request or depend on your children's ages. Ask when you
                    book so the hotel has them ready.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        <RelatedGuides guides={relatedGuides} />
        <FoundHotelPanel hotelName={hotel.name} />
        <FaqSection page="hotel" />
      </main>

      <SiteFooter destinations={navigationDestinations} />
    </div>
  );
}
