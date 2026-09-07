import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { Logo } from "@/components/brand/Logo";
import type { Destination } from "@/data/listing-types";

const linkClass = "eyebrow text-chocolate transition-colors hover:text-ember";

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
          "pointer-events-auto w-full overflow-visible border-y border-white/45 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300",
          scrolled
            ? "bg-[rgba(255,244,235,0.7)] shadow-[0_14px_34px_rgba(71,46,31,0.11)]"
            : "bg-[rgba(255,244,235,0.56)] shadow-[0_10px_30px_rgba(71,46,31,0.07)]",
        ].join(" ")}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-2 md:px-8">
          <Link
            to="/"
            aria-label="Goldilocks List — home"
            className="relative block h-10 w-32 overflow-hidden md:h-12 md:w-40"
          >
            {logo ?? (
              <Logo className="absolute left-0 top-1/2 w-full -translate-y-[43%] transform" />
            )}
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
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
                <div className="absolute left-0 top-full min-w-52 rounded-md border border-white/70 bg-[rgba(255,247,237,0.95)] p-1 shadow-[0_14px_30px_rgba(71,46,31,0.14)] backdrop-blur-xl">
                  {destinations.map((d) => (
                    <Link
                      key={d.slug}
                      to="/destinations/$city"
                      params={{ city: d.slug }}
                      onClick={() => setOpenCities(false)}
                      className="block rounded-sm px-5 py-3 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:bg-chocolate hover:text-ivory"
                    >
                      {d.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/book" className={linkClass}>
              Search
            </Link>
            <Link to="/plan" className={linkClass}>
              Plan Your Trip
            </Link>
          </nav>

          <button
            type="button"
            aria-expanded={openMenu}
            aria-label="Menu"
            onClick={() => setOpenMenu((v) => !v)}
            className="eyebrow text-chocolate md:hidden"
          >
            {openMenu ? "Close" : "Menu"}
          </button>
        </div>

        {openMenu && (
          <nav className="border-t border-chocolate/10 px-2 pb-2 md:hidden">
            {destinations.map((d) => (
              <Link
                key={d.slug}
                to="/destinations/$city"
                params={{ city: d.slug }}
                onClick={() => setOpenMenu(false)}
                className="block rounded-sm px-4 py-3 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:bg-chocolate/5"
              >
                {d.name}
              </Link>
            ))}
            <Link
              to="/book"
              onClick={() => setOpenMenu(false)}
              className="block rounded-sm border-t border-chocolate/10 px-4 py-3 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:bg-chocolate/5"
            >
              Search
            </Link>
            <Link
              to="/plan"
              onClick={() => setOpenMenu(false)}
              className="block rounded-sm border-t border-chocolate/10 px-4 py-3 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:bg-chocolate/5"
            >
              Plan Your Trip
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
