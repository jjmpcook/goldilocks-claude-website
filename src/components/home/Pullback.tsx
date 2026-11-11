import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";

import { ListingImage } from "@/components/hotels/ListingImage";
import type { Hotel } from "@/data/listing-types";

export function Pullback({ hotel }: { hotel: Hotel | null }) {
  const reduced = useReducedMotion() ?? false;
  const floorPlan = hotel?.media.find((item) => item.kind === "floor_plan");
  const roomPhotos = hotel?.media.filter((item) => item.kind === "room_photo").slice(0, 2) ?? [];
  const gallery = [floorPlan, ...roomPhotos].filter((item) => item !== undefined);

  return (
    <section className="section-pad relative bg-cream">
      <div className="mx-auto max-w-6xl px-6">
        <p className="eyebrow text-coral">Because five changes the search</p>
        <h2 className="poster mt-5 max-w-2xl text-chocolate">
          A beautiful hotel is easy to find. A room for everyone is not.
        </h2>
        {gallery.length > 0 && (
          <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduced ? 0 : 1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid gap-6 md:grid-cols-2"
          >
            {gallery.map((item, index) => (
              <figure key={item.id} className={index === 0 ? "md:row-span-2" : undefined}>
                <ListingImage
                  sources={[item.url]}
                  alt={item.altText}
                  loading="lazy"
                  width={item.width ?? undefined}
                  height={item.height ?? undefined}
                  className={`w-full ${item.kind === "floor_plan" ? "gl-floor-plan object-contain" : "gl-photo object-cover"}`}
                />
                {item.caption && (
                  <figcaption className="gl-caption mt-3 text-muted-foreground">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </motion.div>
        )}
        {hotel && (
          <p className="mt-6 text-right text-sm">
            <Link
              to="/destinations/$city/$hotel"
              params={{ city: hotel.city, hotel: hotel.slug }}
              className="border-b border-chocolate/40 pb-0.5 font-medium text-chocolate transition-colors hover:border-ember hover:text-ember"
            >
              {hotel.name}
            </Link>
          </p>
        )}

        <div className="mt-14 grid gap-10 border-t-4 border-chocolate pt-10 md:grid-cols-[1.2fr_1fr]">
          <h3 className="poster text-chocolate">
            Beautiful, well located, and built for your family of 5+.
          </h3>
          <p className="max-w-md text-muted-foreground">
            Every hotel on the list is measured against the same question: where does the fifth
            person actually sleep? Not a cot wedged by the bathroom door — a real bed, in a room
            you'd be glad to wake up in. Connecting rooms, family suites and true five-sleeper
            layouts, floor plan by floor plan.
          </p>
        </div>
        <Link to="/book" className="primary-cta mt-10">
          Explore the List
        </Link>
      </div>
    </section>
  );
}
