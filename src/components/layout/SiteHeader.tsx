import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import londonSketch from "@/assets/destination-icon-london.png";
import newYorkSketch from "@/assets/destination-icon-new-york.png";
import parisSketch from "@/assets/destination-icon-paris.png";
import sanFranciscoSketch from "@/assets/destination-icon-san-francisco.png";
import tokyoSketch from "@/assets/destination-icon-tokyo.png";
import kyotoSketch from "@/assets/kyoto-beyond-tokyo-sketch.png";
import { Logo } from "@/components/brand/Logo";
import { CitySketch } from "@/components/cities/CitySketch";
import type { Destination } from "@/data/listing-types";

const linkClass = "eyebrow text-chocolate transition-colors hover:text-coral";

const destinationSketchBySlug: Record<string, string> = {
  paris: parisSketch,
  "new-york": newYorkSketch,
  london: londonSketch,
  "san-francisco": sanFranciscoSketch,
  tokyo: tokyoSketch,
  "kyoto-beyond-tokyo": kyotoSketch,
};

function destinationSketch(destination: Destination) {
  return destinationSketchBySlug[destination.slug] ?? destination.homeImage ?? destination.icon;
}

export function SiteHeader({
  logo,
  destinations,
}: {
  logo?: ReactNode;
  destinations: Destination[];
}) {
  const [openCities, setOpenCities] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 12);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  useEffect(() => {
    if (!openCities) return;
    const onClick = (event: MouseEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) setOpenCities(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenCities(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [openCities]);

  return (
    <header className="pointer-events-none sticky inset-x-0 top-0 z-[100] h-0">
      <div
        className={[
          "site-header-panel pointer-events-auto w-full overflow-visible border-y backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300",
          scrolled ? "site-header-panel-scrolled" : "",
        ].join(" ")}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-2 md:px-8">
          <Link to="/" aria-label="Goldilocks List home" className="block w-28 md:w-36">
            {logo ?? <Logo />}
          </Link>

          <nav className="hidden items-center gap-5 lg:flex xl:gap-8">
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setOpenCities(true)}
              onMouseLeave={() => setOpenCities(false)}
            >
              <button
                type="button"
                aria-expanded={openCities}
                aria-haspopup="true"
                onClick={() => setOpenCities((v) => !v)}
                className={`${linkClass} inline-flex items-center gap-2`}
              >
                Destinations
                <span aria-hidden className="text-[0.6rem]">
                  ▼
                </span>
              </button>

              {openCities && (
                <div className="site-header-menu absolute left-0 top-full min-w-52 rounded-md border p-1 backdrop-blur-xl">
                  {destinations.map((d) => (
                    <Link
                      key={d.slug}
                      to="/destinations/$city"
                      params={{ city: d.slug }}
                      onClick={() => setOpenCities(false)}
                      className="flex items-center gap-3 rounded-sm px-4 py-2 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:text-ember"
                    >
                      <CitySketch
                        src={destinationSketch(d)}
                        label={`${d.name} line sketch`}
                        className="h-10 w-9 shrink-0"
                      />
                      {d.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/book" className={linkClass}>
              Browse Hotels
            </Link>
            <Link to="/guides" className={linkClass}>
              Guides &amp; Itineraries
            </Link>
            <Link to="/journal" className={linkClass}>
              Journal
            </Link>
            <Link to="/about" className={linkClass}>
              About
            </Link>
            <Link to="/portal" className="secondary-cta !px-5 !py-3">
              Client Portal
            </Link>
          </nav>

          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              aria-expanded={openMenu}
              aria-label="Menu"
              onClick={() => setOpenMenu((v) => !v)}
              className="eyebrow text-chocolate"
            >
              {openMenu ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {openMenu && (
          <nav className="border-t border-chocolate/10 px-2 pb-3 lg:hidden">
            {destinations.map((d) => (
              <Link
                key={d.slug}
                to="/destinations/$city"
                params={{ city: d.slug }}
                onClick={() => setOpenMenu(false)}
                className="flex items-center gap-3 rounded-sm px-4 py-3 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:text-ember"
              >
                <CitySketch
                  src={destinationSketch(d)}
                  label={`${d.name} line sketch`}
                  className="h-10 w-9 shrink-0"
                />
                {d.name}
              </Link>
            ))}
            <Link
              to="/book"
              onClick={() => setOpenMenu(false)}
              className="block rounded-sm border-t border-chocolate/10 px-4 py-3 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:bg-chocolate/5"
            >
              Browse Hotels
            </Link>
            <Link
              to="/guides"
              onClick={() => setOpenMenu(false)}
              className="block rounded-sm border-t border-chocolate/10 px-4 py-3 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:text-ember"
            >
              Guides &amp; Itineraries
            </Link>
            <Link
              to="/journal"
              onClick={() => setOpenMenu(false)}
              className="block rounded-sm border-t border-chocolate/10 px-4 py-3 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:text-ember"
            >
              Journal
            </Link>
            <Link
              to="/about"
              onClick={() => setOpenMenu(false)}
              className="block rounded-sm border-t border-chocolate/10 px-4 py-3 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:text-ember"
            >
              About
            </Link>
            <Link
              to="/portal"
              onClick={() => setOpenMenu(false)}
              className="secondary-cta mx-4 mt-3 !px-4 !py-3"
            >
              Client Portal
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
