import { Fragment } from "react";

import { ListingImage } from "@/components/hotels/ListingImage";
import { PhotoCarousel } from "@/components/hotels/PhotoCarousel";
import type { HotelMedia, RoomOption, SleepingSpace } from "@/data/listing-types";
import { bathroomText, setupAndConnection, sleepingDescription } from "@/data/room-layout";

const labelClass =
  "font-sans text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.12em] text-[var(--gold-deep)]";
const bedBase =
  "rounded-[4px] px-2.5 py-[5px] font-sans text-xs font-semibold uppercase leading-[1.4] tracking-[0.06em] text-chocolate";

function hasRealValue(value: string | null | undefined) {
  if (!value?.trim()) return false;
  return !/^(tbd|not yet confirmed|unknown|n\/?a|confirm with hotel)$/i.test(value.trim());
}

function Or() {
  return (
    <span aria-hidden="true" className="px-1 py-[5px] font-sans text-xs text-muted-foreground">
      or
    </span>
  );
}

function BedTags({ space }: { space: SleepingSpace }) {
  const main = space.beds;
  const alt = space.bedsAlt ?? [];
  const extra = space.extraBeds ?? [];
  const mainTags = [...main, ...alt];
  if (mainTags.length === 0 && extra.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {main.map((bed, index) => (
        <Fragment key={`main-${bed}`}>
          {index > 0 && <Or />}
          <span className={`${bedBase} border border-[var(--line)] bg-[var(--surface)]`}>
            {bed}
          </span>
        </Fragment>
      ))}
      {alt.map((bed, index) => (
        <Fragment key={`alt-${bed}`}>
          {(main.length > 0 || index > 0) && <Or />}
          <span className={`${bedBase} border border-[var(--line)] bg-[var(--surface)]`}>
            {bed}
          </span>
        </Fragment>
      ))}
      {extra.map((bed, index) => (
        <Fragment key={`extra-${bed}`}>
          {index === 0 && mainTags.length > 0 && (
            <span aria-hidden="true" className="px-1 py-[5px] text-muted-foreground">
              +
            </span>
          )}
          <span className={`${bedBase} bg-blush`}>{bed}</span>
        </Fragment>
      ))}
    </div>
  );
}

function SleepingSpaceRow({ space, first }: { space: SleepingSpace; first: boolean }) {
  return (
    <div
      className={`grid gap-x-4 gap-y-2 border-b border-[var(--line)] py-4 sm:grid-cols-[minmax(120px,180px)_minmax(0,1fr)] ${
        first ? "border-t" : ""
      }`}
    >
      <div className="flex flex-col gap-0.5">
        <span className="font-display text-xl leading-tight text-chocolate">{space.name}</span>
        {space.note && <span className="text-[15px] text-muted-foreground">{space.note}</span>}
      </div>
      <div className="flex min-w-0 flex-col gap-2">
        <BedTags space={space} />
        {space.bathroom && (
          <p className="text-sm leading-[1.45] text-chocolate">
            <span className={labelClass}>Bathroom</span>
            <span className="ml-3">{space.bathroom}</span>
          </p>
        )}
        {space.detail && <p className="text-sm text-muted-foreground">{space.detail}</p>}
      </div>
    </div>
  );
}

function ConnectingDoor() {
  return (
    <div className={`${labelClass} flex items-center gap-3 py-1`}>
      <span aria-hidden="true" className="h-px w-7 shrink-0 bg-[var(--gold-deep)]" />
      Interior connecting door
      <span aria-hidden="true" className="h-px flex-1 bg-[var(--gold-deep)]" />
    </div>
  );
}

/**
 * One outlined card per room option: the "at a glance" facts on the left, and the photo, the
 * hotel's own description, who sleeps where, and any floor plan on the right. Words only; the
 * layout is never drawn.
 */
export function RoomCard({
  room,
  media,
  floorPlans,
}: {
  room: RoomOption;
  media: HotelMedia[];
  floorPlans: HotelMedia[];
}) {
  const setup = setupAndConnection(room);
  const bathrooms = bathroomText(room);
  const spaces = room.sleepingSpaces ?? [];
  const glance = [
    `Sleeps ${room.maxOccupancy}`,
    setup,
    bathrooms,
    room.sizeSqFt !== null ? `${room.sizeSqFt.toLocaleString("en-US")} sq ft` : null,
  ].filter((item): item is string => Boolean(item));

  return (
    <article className="flex flex-wrap items-start gap-10 border-[1.5px] border-chocolate bg-[var(--surface-raised)] p-6 md:p-9">
      <div className="flex flex-[1_1_260px] flex-col gap-3.5">
        <h3 className="font-display text-[34px] leading-[1.1] font-normal text-chocolate">
          {room.roomType}
        </h3>
        <p className="eyebrow">At a glance</p>
        <ul className="flex list-disc flex-col gap-1.5 pl-[22px] text-[18px] leading-[1.4] text-chocolate">
          {glance.map((item) => (
            <li key={item} className="pl-1">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
        {media.length > 0 && <PhotoCarousel photos={media} aspect="3/2" />}

        {room.description && (
          <p className="text-sm leading-relaxed text-muted-foreground">{room.description}</p>
        )}

        <section>
          <p className="eyebrow mb-3">Where everyone sleeps</p>
          {spaces.length > 0 ? (
            spaces.map((space, index) => (
              <Fragment key={`${space.name}-${index}`}>
                <SleepingSpaceRow space={space} first={index === 0} />
                {space.connectsToNext && index < spaces.length - 1 && <ConnectingDoor />}
              </Fragment>
            ))
          ) : (
            <div className="grid gap-2 border-y border-[var(--line)] py-4">
              {hasRealValue(room.beds) && <p className="text-chocolate">{room.beds}</p>}
              <p className="text-sm text-muted-foreground">{sleepingDescription(room)}</p>
            </div>
          )}
        </section>

        {floorPlans.length > 0 && (
          <div>
            <p className="eyebrow">{floorPlans.length > 1 ? "Floor plans" : "Floor plan"}</p>
            <div className="mt-4 grid gap-6">
              {floorPlans.map((plan) => (
                <figure key={plan.id}>
                  <ListingImage
                    sources={[plan.url]}
                    alt={plan.altText}
                    loading="lazy"
                    width={plan.width ?? undefined}
                    height={plan.height ?? undefined}
                    className="gl-floor-plan max-h-[40rem] w-full object-contain"
                  />
                  {plan.caption && (
                    <figcaption className="gl-caption mt-3 text-muted-foreground">
                      {plan.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
