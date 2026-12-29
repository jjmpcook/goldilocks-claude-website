import { Link, useHydrated, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";

import londonMap from "@/assets/london-neighborhoods.svg";
import { cityMaps, type Area } from "@/content/city-maps";
import type { Destination, Hotel } from "@/data/listing-types";
import { landmark, mapGroups, streetPlan } from "./map-data";
import { HotelMap, MapCredits } from "./LondonHotelMap";
import "./london-map.css";

const neighborhoodLink = (city: string, id: string) => ({
  to: "/destinations/$city/neighborhoods/$neighborhood" as const,
  params: { city, neighborhood: id },
});

// Center the chosen landmark as far as the edges of the illustration allow.
function zoomTransform(layer: HTMLElement, pin: HTMLElement) {
  const scale = 2.45;
  const pan = (position: number, size: number, center: number) =>
    Math.max(size * (1 - scale), Math.min(0, center - position * scale));
  // On a partially scrolled page, aim for the visible part of the map.
  const { top, bottom } = layer.getBoundingClientRect();
  const visibleCenter = (Math.max(0, top) + Math.min(window.innerHeight, bottom)) / 2 - top;
  const x = pan(pin.offsetLeft, layer.clientWidth, layer.clientWidth / 2);
  const y = pan(pin.offsetTop, layer.clientHeight, visibleCenter);
  return `translate(${x}px, ${y}px) scale(${scale})`;
}

export function DestinationMap({
  destination,
  neighborhoods,
  hotels,
}: {
  destination: Destination;
  neighborhoods: Area[];
  hotels: Hotel[];
}) {
  const city = destination.slug;
  // Keep the close-up in the URL so Back from a listing restores the same map.
  const hash = useLocation({ select: (location) => location.hash });
  const hydrated = useHydrated();
  const areas = mapGroups(destination, hotels);
  const area = hydrated
    ? areas.find((a) => hash === `map-${a.id}` && streetPlan(city, a.id))
    : undefined;
  const areaId = area?.id;
  const neighborhood = neighborhoods.find((entry) => entry.id === areaId);
  const region = useRef<HTMLElement>(null);
  const lastArea = useRef<string | undefined>(undefined);
  const navigate = useNavigate();
  const layer = useRef<HTMLDivElement>(null);
  const zoom = useRef<Animation | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const map = region.current;
    if (!map) return;
    const previous = lastArea.current;
    lastArea.current = areaId;
    if (areaId) {
      map.querySelector<HTMLElement>(".london-all-areas")?.focus({ preventScroll: true });
      const { top, bottom } = map.getBoundingClientRect();
      if (top < 74 || bottom > window.innerHeight) {
        map.scrollIntoView({ block: "start", behavior: "instant" });
      }
    } else if (previous && (!hash || hash === "neighborhoods")) {
      map.querySelector<HTMLElement>(`[data-area="${previous}"]`)?.focus({ preventScroll: true });
    }
  }, [areaId, hash]);

  useEffect(() => {
    const cancel = () => zoom.current?.cancel();
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (zoom.current) cancel();
      else if (region.current?.contains(document.activeElement))
        region.current.querySelector<HTMLElement>(".london-all-areas")?.click();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("popstate", cancel);
    return () => {
      cancel();
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", cancel);
    };
  }, []);

  async function openNeighborhood(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const map = layer.current;
    if (
      !map ||
      !streetPlan(city, id) ||
      !areas.some((a) => a.id === id) ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    )
      return;

    event.preventDefault();
    zoom.current?.cancel();
    const showHotels = () =>
      navigate({
        to: "/destinations/$city",
        params: { city },
        hash: `map-${id}`,
        hashScrollIntoView: false,
        resetScroll: false,
      });
    if (!map.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      await showHotels();
      return;
    }
    const image = new Image();
    image.src = streetPlan(city, id)!;
    const transform = zoomTransform(map, event.currentTarget);
    const animation = map.animate(
      [{ transform: "translate(0, 0) scale(1)" }, { transform, offset: 0.9 }, { transform }],
      { duration: 610, easing: "cubic-bezier(.35, 0, .2, 1)", fill: "forwards" },
    );
    zoom.current = animation;
    setSelected(id);
    try {
      await animation.finished;
      if (zoom.current === animation) await showHotels();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) throw error;
    } finally {
      animation.cancel();
      if (zoom.current === animation) {
        zoom.current = null;
        setSelected(null);
      }
    }
  }

  return (
    <section
      id="neighborhoods"
      aria-labelledby="london-map-title"
      className="scroll-mt-20 py-10 md:py-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 px-5 xl:px-0">
          <div>
            <p className="eyebrow">Where to stay with kids</p>
            <h2 id="london-map-title" className="mt-3">
              {destination.name} by neighborhood
            </h2>
            <p className="gl-body mt-3">Choose a neighborhood to zoom in and find a hotel.</p>
          </div>
          <a href="#hotel-list" className="gl-caption border-b border-current pb-1">
            Browse all {destination.name} hotels ↓
          </a>
        </div>
        <nav
          ref={region}
          className="london-map"
          aria-label={area ? `Hotels in ${area.name}` : `${destination.name} neighborhood map`}
        >
          {area ? (
            <HotelMap
              key={area.id}
              destination={destination}
              area={area}
              intro={neighborhood?.intro}
            />
          ) : (
            <div className="london-map-art" data-city={city} ref={layer}>
              <img
                src={city === "london" ? londonMap : streetPlan(city, "overview")}
                width={1200}
                height={675}
                className="london-map-paper"
                alt=""
              />
              {city === "london" ? (
                <div aria-hidden="true" className="london-map-notes">
                  <span className="london-hyde">Hyde Park</span>
                  <span className="london-regent">Regent’s Park</span>
                  <span className="london-river">River Thames</span>
                  <span className="london-oxford">Oxford St.</span>
                </div>
              ) : (
                <CityDetails city={city} />
              )}
              {neighborhoods.map(({ id, name, map }) => (
                <Link
                  key={id}
                  {...neighborhoodLink(city, id)}
                  data-area={id}
                  preload={false}
                  data-selected={selected ? id === selected : undefined}
                  className="london-map-pin"
                  style={
                    {
                      "--x": map.x + "%",
                      "--y": map.y + "%",
                      "--phone-x": map.phoneX + "%",
                      "--phone-y": map.phoneY + "%",
                      "--tilt": map.tilt + "deg",
                    } as CSSProperties
                  }
                  onClick={(event) => openNeighborhood(event, id)}
                >
                  <svg viewBox="0 0 180 110" aria-hidden="true">
                    <use href={landmark(city, id)} />
                  </svg>
                  <span>{name}</span>
                </Link>
              ))}
            </div>
          )}
        </nav>
        {!area && city !== "london" && <MapCredits />}
        <p className="gl-body-sm mt-2 px-5 text-right text-muted-foreground italic xl:px-0">
          {area ? "Hotel locations are approximate" : "Map not to scale"}
        </p>
      </div>
    </section>
  );
}

// Use the same geographic points for both layouts. The illustrated labels
// move on small screens, with a fine line back to the neighborhood center.
function CityDetails({ city }: { city: string }) {
  const details = cityMaps[city];
  if (!details) return null;
  const { areas, notes } = details;
  return (
    <>
      <svg
        className="map-leaders"
        aria-hidden="true"
        viewBox="0 0 1000 840"
        preserveAspectRatio="none"
      >
        {areas.map(({ id, center: [x, y], map }) => (
          <g key={id}>
            <line className="wide" x1={x} y1={y} x2={map.x * 10} y2={map.y * 8.4} />
            <line className="narrow" x1={x} y1={y} x2={map.phoneX * 10} y2={map.phoneY * 8.4} />
            <circle cx={x} cy={y} r={5} />
          </g>
        ))}
      </svg>
      <div aria-hidden="true" className="london-map-notes city-notes">
        {notes.map(([label, x, y, angle]) => (
          <span
            key={label}
            style={{
              left: x / 10 + "%",
              top: y / 8.4 + "%",
              transform: `translate(-50%,-50%) rotate(${angle}deg)`,
            }}
          >
            {label}
          </span>
        ))}
        <svg viewBox="0 0 1200 675">
          <use href={`${londonMap}#north`} transform="translate(1140 609) rotate(6) scale(1.12)" />
          <use href={`${londonMap}#swifts`} x="62" y="65" />
          <use href={`${londonMap}#swifts`} x="987" y="99" />
          {details.sketches.map(([symbol, x, y]) => (
            <use key={symbol} href={`${londonMap}#${symbol}`} x={x} y={y} />
          ))}
        </svg>
      </div>
    </>
  );
}
