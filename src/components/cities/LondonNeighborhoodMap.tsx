import { Link } from "@tanstack/react-router";
import { Pause, Play } from "lucide-react";
import { useState } from "react";

import londonMap from "@/assets/london-neighborhoods.svg";
import { londonNeighborhoods } from "@/content/london-neighborhoods";
import "./london-map.css";

const bases = londonNeighborhoods.flatMap(({ map, ...area }) => (map ? [{ ...area, map }] : []));
const otherAreas = londonNeighborhoods.filter(({ map }) => !map);

export function LondonNeighborhoodMap() {
  const [active, setActive] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);

  function linkProps(id: string) {
    return {
      to: "/destinations/$city/neighborhoods/$neighborhood" as const,
      params: { city: "london", neighborhood: id },
      onMouseEnter: () => setActive(id),
      onMouseLeave: () => setActive(null),
      onFocus: () => setActive(id),
      onBlur: () => setActive(null),
      "data-active": active === id,
    };
  }

  return (
    <section
      id="neighborhoods"
      aria-labelledby="london-map-title"
      className="scroll-mt-20 border-t border-border px-5 py-12 md:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Where to stay with kids</p>
            <h2 id="london-map-title" className="mt-3">
              London by neighborhood
            </h2>
          </div>
          <a href="#hotel-list" className="gl-caption border-b border-current pb-1">
            Browse all London hotels ↓
          </a>
        </div>
        <div className="grid items-center gap-6 lg:grid-cols-[1.65fr_1fr] lg:gap-12">
          <div>
            <nav className="london-map" aria-label="London neighborhood map" data-paused={paused}>
              <img src={londonMap} width={800} height={580} alt="" className="w-full" />
              <LondonTraffic />
              {bases.map(({ id, name, map }, index) => (
                <Link
                  key={id}
                  {...linkProps(id)}
                  aria-label={name}
                  className="london-map-pin"
                  style={{ left: map.x + "%", top: map.y + "%" }}
                >
                  <span className="london-map-number">{index + 1}</span>
                  {map.label}
                </Link>
              ))}
            </nav>
            <div className="mt-1 flex min-h-11 items-center justify-between gap-2 text-muted-foreground">
              <span className="gl-body-sm italic">Map not to scale</span>
              <button
                type="button"
                onClick={() => setPaused(!paused)}
                className="flex min-h-11 cursor-pointer items-center gap-1.5 text-sm hover:text-chocolate motion-reduce:hidden"
              >
                {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
                {paused ? "Play animation" : "Pause animation"}
              </button>
            </div>
          </div>
          <div>
            <p className="gl-body mb-3">
              Choose a neighborhood to see family rooms near the places you’ll visit most.
            </p>
            <ol className="divide-y divide-chocolate/20 border-y border-chocolate/20">
              {bases.map(({ id, name, blurb }, index) => (
                <li key={id}>
                  <Link {...linkProps(id)} className="london-map-entry">
                    <span className="london-map-number" aria-hidden>
                      {index + 1}
                    </span>
                    <span>
                      <span className="font-display text-xl leading-tight">{name}</span>
                      <span className="gl-body-sm mt-1 block text-muted-foreground">{blurb}</span>
                    </span>
                    <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <nav aria-label="More London neighborhoods" className="mt-6">
          <p className="eyebrow">More London neighborhoods</p>
          <ul className="mt-2 flex flex-wrap gap-x-6">
            {otherAreas.map(({ id, name }) => (
              <li key={id}>
                <Link
                  to="/destinations/$city/neighborhoods/$neighborhood"
                  params={{ city: "london", neighborhood: id }}
                  className="inline-block py-2 underline decoration-chocolate/40 underline-offset-4 hover:text-ember"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

// Animated details share the artwork’s coordinate system so they stay on the
// road and river at every width. The link labels above remain real HTML.
function LondonTraffic() {
  return (
    <svg
      className="pointer-events-none absolute inset-0"
      viewBox="0 0 800 580"
      aria-hidden="true"
      stroke="var(--espresso)"
      strokeWidth="1.7"
      fill="var(--surface)"
    >
      <g transform="translate(599 458)">
        <path d="M-17 63L0 0 18 63M-24 63H24" strokeWidth="4" fill="none" />
        <g className="london-eye">
          <circle r="51" fill="none" strokeWidth="3" />
          <circle r="46" fill="none" />
          {Array.from({ length: 18 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 20})`}>
              <path d="M0 0L0 -46" strokeWidth="1.2" />
              <rect x="-6" y="-58" width="12" height="7" rx="3" fill="var(--blush)" />
            </g>
          ))}
          <circle r="5" fill="var(--gold)" />
        </g>
      </g>
      <g transform="translate(165 281) rotate(-6)">
        <g className="london-bus">
          <rect x="-31" y="-33" width="61" height="34" rx="5" fill="var(--orange)" />
          <path d="M-30 -16H29M-26 -14V-2H-19V-14" fill="var(--espresso)" />
          <path d="M-26 -28H25V-20H-26ZM-15 -13H26V-6H-15Z" />
          <path d="M-16 -28V-20M-6 -28V-20M4 -28V-20M14 -28V-20M-5 -13V-6M5 -13V-6M15 -13V-6" />
          <circle cx="-17" cy="1" r="4" strokeWidth="3" />
          <circle cx="16" cy="1" r="4" strokeWidth="3" />
        </g>
      </g>
      <g transform="translate(607 353) rotate(-14)">
        <g className="london-boat">
          <path d="M-25 0H26L15 9H-15Z" fill="var(--orange)" />
          <path d="M-17 0V-10H14L20 0M-8 -10V-16H5V-10M-10 -9V0M-2 -9V0M6 -9V0" />
          <path d="M-41 6H-28M-35 10H-23" stroke="var(--surface)" />
        </g>
      </g>
    </svg>
  );
}
