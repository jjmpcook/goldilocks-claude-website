import * as React from "react";

import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ListingImage } from "@/components/hotels/ListingImage";
import type { HotelMedia } from "@/data/listing-types";
import { cn } from "@/lib/utils";

type PhotoCarouselProps = {
  photos: HotelMedia[];
  className?: string;
  aspect?: string;
  priority?: boolean;
};

function PhotoCredit({ credit }: { credit: string | null }) {
  if (!credit) return null;

  return (
    <span className="pointer-events-none absolute right-0 bottom-0 z-10 max-w-[85%] bg-gradient-to-l from-chocolate/80 to-transparent px-3 py-2 text-right font-sans text-[10px] leading-tight font-medium tracking-[0.08em] text-white/80">
      {credit}
    </span>
  );
}

function PhotoCaption({ caption }: { caption: string | null }) {
  if (!caption) return null;

  return <p className="gl-caption bg-cream px-3 py-2 !text-muted-foreground">{caption}</p>;
}

export function PhotoCarousel({
  photos,
  className,
  aspect = "4/3",
  priority = false,
}: PhotoCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(1);

  React.useEffect(() => {
    if (!api) return;

    const updateCurrent = () => setCurrent(api.selectedScrollSnap() + 1);
    updateCurrent();
    api.on("select", updateCurrent);
    api.on("reInit", updateCurrent);

    return () => {
      api.off("select", updateCurrent);
      api.off("reInit", updateCurrent);
    };
  }, [api]);

  const [firstPhoto] = photos;

  if (!firstPhoto) return null;

  if (photos.length === 1) {
    const photo = firstPhoto;

    return (
      <figure className={cn("flex w-full flex-col bg-cream", className)}>
        <div
          className="relative min-h-0 w-full flex-1 overflow-hidden"
          style={{ aspectRatio: aspect }}
        >
          <ListingImage
            sources={[photo.url]}
            alt={photo.altText}
            loading={priority ? "eager" : "lazy"}
            width={photo.width ?? undefined}
            height={photo.height ?? undefined}
            className={cn(
              "h-full w-full",
              photo.kind === "floor_plan"
                ? "gl-floor-plan object-contain"
                : "gl-photo object-cover",
            )}
          />
          <PhotoCredit credit={photo.credit} />
        </div>
        <PhotoCaption caption={photo.caption} />
      </figure>
    );
  }

  const activePhoto = photos[current - 1] ?? firstPhoto;

  return (
    <div className={cn("flex w-full flex-col bg-cream", className)}>
      <Carousel
        opts={{ loop: true }}
        setApi={setApi}
        aria-label="Photo gallery"
        className="min-h-0 w-full flex-1 overflow-hidden bg-cream [&>div]:h-full"
        style={{ aspectRatio: aspect }}
      >
        <CarouselContent className="h-full">
          {photos.map((photo, index) => (
            <CarouselItem
              key={photo.id}
              className="h-full"
              aria-label={`Photo ${index + 1} of ${photos.length}`}
            >
              <figure className="relative h-full w-full">
                <ListingImage
                  sources={[photo.url]}
                  alt={photo.altText}
                  loading={priority && index === 0 ? "eager" : "lazy"}
                  width={photo.width ?? undefined}
                  height={photo.height ?? undefined}
                  className={cn(
                    "h-full w-full",
                    photo.kind === "floor_plan"
                      ? "gl-floor-plan object-contain"
                      : "gl-photo object-cover",
                  )}
                />
                <PhotoCredit credit={photo.credit} />
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>

        <span
          aria-live="polite"
          className="gl-caption pointer-events-none absolute bottom-3 left-3 z-20 bg-cream px-2 py-1 !text-chocolate"
        >
          {current} / {photos.length}
        </span>

        <CarouselPrevious
          aria-label="Previous photo"
          className="left-4 z-20 hidden border-chocolate bg-cream text-chocolate hover:bg-chocolate hover:text-ivory md:flex"
        />
        <CarouselNext
          aria-label="Next photo"
          className="right-4 z-20 hidden border-chocolate bg-cream text-chocolate hover:text-ivory md:flex"
        />
      </Carousel>
      <div aria-live="polite">
        <PhotoCaption caption={activePhoto.caption} />
      </div>
    </div>
  );
}
