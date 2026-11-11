import { layoutLabels, roomLayout } from "@/data/room-layout";
import { Link } from "@tanstack/react-router";

import { CitySketch } from "@/components/cities/CitySketch";
import { ListingImage } from "@/components/hotels/ListingImage";
import { PriceLevel } from "@/components/hotels/PriceLevel";
import { ResearchBasis } from "@/components/hotels/ResearchBasis";
import type { Destination, Hotel } from "@/data/listing-types";

export function HotelListRow({ hotel, destination }: { hotel: Hotel; destination?: Destination }) {
  const placeholder = destination ? (
    <CitySketch
      src={destination.homeImage ?? destination.icon}
      label={`${destination.name} line sketch`}
      className="h-4/5 w-4/5"
    />
  ) : (
    <span className="gl-caption px-2 text-center text-muted-foreground">Image forthcoming</span>
  );

  return (
    <li className="grid grid-cols-[5rem_1fr] gap-5 py-7 md:grid-cols-[6rem_1fr_auto] md:items-start md:gap-8">
      <Link
        to="/destinations/$city/$hotel"
        params={{ city: hotel.city, hotel: hotel.slug }}
        aria-label={`View ${hotel.name}`}
        className="flex aspect-square items-center justify-center overflow-hidden bg-cream"
      >
        <ListingImage
          sources={[hotel.thumbUrl, hotel.imageUrl]}
          fallback={placeholder}
          alt={`${hotel.name} thumbnail`}
          loading="lazy"
          width={320}
          height={320}
          className="gl-photo h-full w-full object-cover"
        />
      </Link>
      <div>
        <ResearchBasis basis={hotel.researchBasis} link />
        <Link
          to="/destinations/$city/$hotel"
          params={{ city: hotel.city, hotel: hotel.slug }}
          className="gl-heading-sm mt-2 block text-chocolate underline decoration-chocolate/30 underline-offset-4 transition-colors hover:text-ember"
        >
          {hotel.name}
        </Link>
        <p className="gl-body-sm mt-2 text-muted-foreground">
          {hotel.neighborhood}
          {hotel.priceLevel && (
            <>
              <span aria-hidden="true"> · </span>
              <PriceLevel level={hotel.priceLevel} />
            </>
          )}
        </p>
        {hotel.summary && (
          <p className="gl-body-sm mt-3 max-w-2xl text-muted-foreground">{hotel.summary}</p>
        )}
      </div>
      <div className="col-start-2 md:col-start-auto md:max-w-xs md:text-right">
        <p className="gl-body-sm text-chocolate">{hotel.roomType}</p>
        <p className="gl-caption mt-2 text-coral">{hotel.fitNote}</p>
        {hotel.roomOptions[0] && (
          <p className="gl-caption mt-2 text-muted-foreground">
            {layoutLabels[roomLayout(hotel.roomOptions[0])]}
          </p>
        )}
      </div>
    </li>
  );
}
