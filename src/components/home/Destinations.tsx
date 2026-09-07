import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";

import type { Destination } from "@/data/listing-types";

export function Destinations({ destinations }: { destinations: Destination[] }) {
  const reduced = useReducedMotion() ?? false;

  return (
    <section id="destinations" className="scroll-mt-24 bg-sky-pastel py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b-4 border-chocolate pb-6">
          <div>
            <p className="eyebrow text-coral">Browse trips for families of 5 by destination</p>
            <h2 className="poster mt-4 text-[clamp(1.9rem,4.6vw,3.4rem)] leading-[1.08] text-chocolate">
              A growing list of cities.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-chocolate/70">
            Each city visited, measured and argued over — with the family-of-five rooms noted hotel
            by hotel. Added slowly, and only when a hotel earns its place.
          </p>
        </div>

        <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-6 md:gap-6 md:overflow-visible md:pb-0">
          {destinations.map((d, i) => (
            <motion.article
              key={d.slug}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : i * 0.07 }}
              className={[
                "group w-[78vw] shrink-0 snap-start sm:w-[52vw] md:w-auto",
                [
                  "md:col-span-4",
                  "md:col-span-2",
                  "md:col-span-3",
                  "md:col-span-3",
                  "md:col-span-6",
                ][i],
              ].join(" ")}
            >
              <Link to="/destinations/$city" params={{ city: d.slug }} className="block">
                <div
                  className={[
                    "relative overflow-hidden border-4 border-chocolate",
                    d.homeImage ? (d.homeBlock ?? d.block) : "bg-muted",
                  ].join(" ")}
                >
                  {d.homeImage || d.image ? (
                    <img
                      src={(d.homeImage ?? d.image)!}
                      alt={`${d.name}, ${d.country}`}
                      loading="lazy"
                      width={1024}
                      height={1536}
                      className={[
                        "w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]",
                        d.homeImage ? "object-contain p-6 md:p-8" : "object-cover",
                        i === 0
                          ? "h-[58vh] min-h-[380px]"
                          : i === 4
                            ? "h-[46vh] min-h-[320px]"
                            : "h-[42vh] min-h-[300px]",
                      ].join(" ")}
                    />
                  ) : (
                    <div className="flex h-[42vh] min-h-[300px] items-center justify-center p-8 text-center">
                      <h3 className="poster text-4xl text-chocolate">{d.name}</h3>
                    </div>
                  )}
                  {!d.homeImage && d.image && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-t from-chocolate/70 via-transparent to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-5">
                        <h3 className="poster text-2xl text-ivory">{d.name}</h3>
                        <p className="eyebrow mt-1 text-ivory/80">{d.hotels} hotels</p>
                      </div>
                    </>
                  )}
                </div>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-chocolate/70 transition-colors group-hover:text-chocolate">
                  {d.note}
                </p>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="mt-12">
          <Link
            to="/book"
            className="inline-block bg-chocolate px-7 py-3 text-xs tracking-[0.22em] text-ivory uppercase transition-colors hover:bg-ember"
          >
            Explore the List
          </Link>
        </div>
      </div>
    </section>
  );
}
