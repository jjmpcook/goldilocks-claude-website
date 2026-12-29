import { Link } from "@tanstack/react-router";
import { useState } from "react";

import type { StreetPlan } from "@/content/london-streets";
import type { Destination } from "@/data/listing-types";
import sketches from "@/assets/london-neighborhoods.svg";
import { areaDetails, landmark, streetPlan } from "./map-data";
import type { HotelAreaGroup } from "@/data/city-areas";

function StreetIllustration({ city, id }: { city: string; id: string }) {
  const plan = areaDetails(city, id)?.plan;
  if (!plan) return null;
  return (
    <svg className="london-streets" viewBox="0 0 1000 840" aria-hidden="true">
      <image width="1000" height="840" href={streetPlan(city, id)} />
      <StreetArtwork plan={plan} icon={landmark(city, id)} />
    </svg>
  );
}

export function StreetArtwork({ plan, icon }: { plan: StreetPlan; icon: string }) {
  const [x, y, name] = plan.landmark;
  return (
    <>
      {plan.sketches.map(([symbol, x, y]) => (
        <use key={`${x}-${y}`} href={`${sketches}#${symbol}`} x={x} y={y} />
      ))}
      <use href={`${sketches}#north`} transform="translate(941 767) rotate(6) scale(1.28)" />
      {plan.labels.map(([label, x, y, angle]) => (
        <text key={label} transform={`translate(${x} ${y}) rotate(${angle})`}>
          {label}
        </text>
      ))}
      <g transform={`translate(${x} ${y})`}>
        <use
          href={icon}
          x={-90}
          y={-109}
          fill="none"
          stroke="var(--ink)"
          strokeWidth={2.2}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <text className="london-landmark-label" y={28}>
          {name}
        </text>
      </g>
      {plan.stations?.map(([station, x, y, dx, dy = 53]) => (
        <g key={station} transform={`translate(${x} ${y})`}>
          <circle r="16" fill="white" stroke="#da4817" strokeWidth="9" />
          <path d="M-25 -5L25 -6 24 5-24 6Z" fill="#B3BDC2" />
          <text x={dx} y={dy}>
            {station}
          </text>
        </g>
      ))}
    </>
  );
}

export function HotelMap({
  destination,
  area,
  intro,
  onGuide = false,
}: {
  area: HotelAreaGroup;
  destination: Destination;
  intro?: string;
  onGuide?: boolean;
}) {
  const city = destination.slug;
  const positions = areaDetails(city, area.id)?.pins;
  const [highlight, setHighlight] = useState<string | null>(null);
  const entries = area.hotels.map(({ slug, name }, index) => ({
    slug,
    name,
    number: index + 1,
    pin: positions?.[slug],
    link: {
      to: "/destinations/$city/$hotel" as const,
      params: { city, hotel: slug },
      onMouseEnter: () => setHighlight(slug),
      onMouseLeave: () => setHighlight(null),
      onFocus: () => setHighlight(slug),
      onBlur: () => setHighlight(null),
      "data-highlight": highlight === slug || undefined,
    },
  }));
  return (
    <div className="london-closeup" id={`map-${area.id}`}>
      <div className="london-key-title">
        {onGuide ? (
          <h2>Hotel map</h2>
        ) : (
          <>
            <Link
              className="london-all-areas"
              to="/destinations/$city"
              params={{ city }}
              hash="neighborhoods"
              replace
              resetScroll={false}
              hashScrollIntoView={false}
            >
              ← All {destination.name}
            </Link>
            <h3>{area.name}</h3>
            {intro && <p className="london-intro gl-body-sm">{intro}</p>}
          </>
        )}
      </div>
      <div className="london-street-map">
        <StreetIllustration city={city} id={area.id} />
        {entries.map(
          ({ slug, name, link, pin, number }) =>
            pin && (
              <Link
                key={slug}
                {...link}
                className="london-hotel-pin"
                aria-label={`${number}. ${name}, ${pin.street}`}
                style={{ left: `${pin.x / 10}%`, top: `${pin.y / 8.4}%` }}
              >
                <HotelMarker number={number} label={pin.label} side={pin.side} />
              </Link>
            ),
        )}
      </div>
      <div className="london-key">
        <p className="gl-body-sm">Select a pin or hotel name to see rooms.</p>
        <ol>
          {entries.map(({ slug, name, link, pin, number }) => (
            <li key={slug}>
              <Link {...link}>
                <span className="london-key-number" aria-hidden="true">
                  {pin ? number : "→"}
                </span>
                <span>
                  {name}
                  {pin && <small>{pin.street}</small>}
                </span>
              </Link>
            </li>
          ))}
        </ol>
        {onGuide ? (
          <p className="gl-body-sm text-muted-foreground italic">Hotel locations are approximate</p>
        ) : (
          <Link
            className="gl-caption underline underline-offset-4"
            to="/destinations/$city/neighborhoods/$neighborhood"
            params={{ city, neighborhood: area.id }}
          >
            See family rooms in {area.name} →
          </Link>
        )}
      </div>
      <MapCredits />
    </div>
  );
}

export function MapCredits() {
  return (
    <p className="london-credits">
      <a href="https://openfreemap.org/">OpenFreeMap</a> ·{" "}
      <a href="https://openmaptiles.org/">© OpenMapTiles</a> ·{" "}
      <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>
    </p>
  );
}

export function HotelMarker({
  number,
  label,
  side,
}: {
  number: number;
  label: string;
  side: string;
}) {
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 90 114">
        <path
          d="M45 111C37 96 4 67 4 43 3 18 22 3 45 3 69 2 88 19 86 45 85 67 56 96 45 111Z"
          fill="currentColor"
          stroke="var(--ink)"
          strokeWidth="4"
        />
        <circle cx="45" cy="44" r="30" fill="#fffaf0" stroke="var(--ink)" strokeWidth="2" />
        <text x="45" y="59" textAnchor="middle" fill="var(--ink)">
          {number}
        </text>
      </svg>
      <span data-side={side}>{label}</span>
    </>
  );
}
