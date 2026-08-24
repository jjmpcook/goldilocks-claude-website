import type { ReactNode } from "react";

import { destinations } from "@/data/site";

function WindowFrame({ children }: { children: ReactNode }) {
  return <div className="relative h-full w-full overflow-hidden">{children}</div>;
}

function HeroCopy() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 px-6 pt-40 pb-16 text-center md:pt-52">
      <p className="eyebrow text-ivory [text-shadow:0_1px_8px_rgba(0,0,0,0.85)]">A curated list of trips for families of 5</p>
      <h1 className="poster mx-auto mt-5 max-w-4xl text-[clamp(2.4rem,8vw,5.5rem)] leading-[1.08] text-ember">
        Beautiful hotels.
        <br />
        Everyone fits.
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ivory [text-shadow:0_1px_8px_rgba(0,0,0,0.85)]">
        Connecting rooms, family suites, and real floor plans — in the cities families love{" "}most.
      </p>
      <a
        href="#destinations"
        className="pointer-events-auto mt-8 inline-block bg-ivory px-7 py-3 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:bg-ember hover:text-ivory"
      >
        Explore the List
      </a>
    </div>
  );
}

/** Static hero window — a single destination photo framed under the headline, no scroll-driven reveal. */
export function WindowExperience() {
  const first = destinations[4]!; // Tokyo, matching the previous sequence's opening city
  return (
    <section className="relative h-screen overflow-hidden bg-mint">
      <div className="absolute inset-x-4 top-28 bottom-10 md:inset-x-16 md:top-36 md:bottom-16">
        <WindowFrame>
          <img
            src={first.image}
            alt={`View over ${first.name}`}
            width={1024}
            height={1536}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </WindowFrame>
      </div>
      <HeroCopy />
    </section>
  );
}
