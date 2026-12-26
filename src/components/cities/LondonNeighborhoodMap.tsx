import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";

import londonMap from "@/assets/london-neighborhoods.svg";
import landmarks from "@/assets/london-landmarks.svg?no-inline";
import { londonNeighborhoods } from "@/content/london-neighborhoods";
import "./london-map.css";

const neighborhoodLink = (id: string) => ({
  to: "/destinations/$city/neighborhoods/$neighborhood" as const,
  params: { city: "london", neighborhood: id },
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

export function LondonNeighborhoodMap() {
  const navigate = useNavigate();
  const layer = useRef<HTMLDivElement>(null);
  const zoom = useRef<Animation | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const cancel = () => zoom.current?.cancel();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") cancel();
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
      !map?.animate ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    event.preventDefault();
    zoom.current?.cancel();
    const transform = zoomTransform(map, event.currentTarget);
    const animation = map.animate(
      [{ transform: "translate(0, 0) scale(1)" }, { transform, offset: 0.9 }, { transform }],
      { duration: 740, easing: "cubic-bezier(.35, 0, .2, 1)", fill: "forwards" },
    );
    zoom.current = animation;
    setSelected(id);
    try {
      await animation.finished;
      if (zoom.current === animation) await navigate(neighborhoodLink(id));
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
              London by neighborhood
            </h2>
            <p className="gl-body mt-3">Choose a neighborhood to explore its family hotels.</p>
          </div>
          <a href="#hotel-list" className="gl-caption border-b border-current pb-1">
            Browse all London hotels ↓
          </a>
        </div>
        <nav className="london-map" aria-label="London neighborhood map">
          <div className="london-map-art" ref={layer}>
            <img src={londonMap} width={1200} height={675} className="london-map-paper" alt="" />
            <div aria-hidden="true" className="london-map-notes">
              <span className="london-hyde">Hyde Park</span>
              <span className="london-regent">Regent’s Park</span>
              <span className="london-river">River Thames</span>
              <span className="london-oxford">Oxford St.</span>
            </div>
            {londonNeighborhoods.map(({ id, name, map }) => (
              <Link
                key={id}
                {...neighborhoodLink(id)}
                preload="intent"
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
                  <use href={`${landmarks}#${id}`} />
                </svg>
                <span>{name}</span>
              </Link>
            ))}
          </div>
        </nav>
        <p className="gl-body-sm mt-2 px-5 text-right text-muted-foreground italic xl:px-0">
          Map not to scale
        </p>
      </div>
    </section>
  );
}
