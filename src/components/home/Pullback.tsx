import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";

import type { Hotel } from "@/data/listing-types";

export function Pullback({ hotel }: { hotel: Hotel | null }) {
  const reduced = useReducedMotion() ?? false;
  const floorPlan = hotel?.media.find((item) => item.kind === "floor_plan");
  const roomPhotos = hotel?.media.filter((item) => item.kind === "room_photo").slice(0, 2) ?? [];
  const gallery = [floorPlan, ...roomPhotos].filter((item) => item !== undefined);

  return (
    <section className="relative bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="eyebrow text-coral">The important detail that doesn't make the headlines</p>
        <h2 className="poster mt-5 max-w-2xl text-[clamp(1.9rem,4.6vw,3.4rem)] leading-[1.08] text-chocolate">
          THE DESTINATION IS EASY. A ROOM THAT FITS EVERYONE IS NOT.
        </h2>
        {gallery.length > 0 && (
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduced ? 0 : 1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid gap-6 md:grid-cols-2"
          >
            {gallery.map((item, index) => (
              <figure key={item.id} className={index === 0 ? "md:row-span-2" : undefined}>
                <img
                  src={item.url}
                  alt={item.altText}
                  loading="lazy"
                  className={`w-full border-8 border-chocolate ${item.kind === "floor_plan" ? "bg-ivory object-contain" : "object-cover"}`}
                />
                {item.caption && (
                  <figcaption className="mt-3 text-xs tracking-[0.18em] text-chocolate/60 uppercase">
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
          <p className="poster text-[clamp(1.6rem,3.4vw,2.5rem)] leading-[1.08] text-chocolate">
            Beautiful, well located, and built for your family of 5+.
          </p>
          <p className="max-w-md text-sm leading-relaxed text-chocolate/70">
            Every hotel on the list is measured against the same question: where does the fifth
            person actually sleep? Not a cot wedged by the bathroom door — a real bed, in a room
            you'd be glad to wake up in. Connecting rooms, family suites and true five-sleeper
            layouts, floor plan by floor plan.
          </p>
        </div>
        <Link
          to="/book"
          className="mt-10 inline-block bg-chocolate px-7 py-3 text-xs tracking-[0.22em] text-ivory uppercase transition-colors hover:bg-ember"
        >
          Explore the List
        </Link>
      </div>
    </section>
  );
}
