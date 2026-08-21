import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { Logo } from "@/components/brand/Logo";
import { destinations } from "@/data/site";

const linkClass = "eyebrow text-chocolate transition-colors hover:text-ember";

export function SiteHeader({ logo }: { logo?: ReactNode }) {
  const [openCities, setOpenCities] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-6">
        <Link to="/" aria-label="Goldilocks List — home" className="block w-36 md:w-44">
          {logo ?? <Logo />}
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
              <div className="absolute left-0 top-full min-w-52 border-2 border-chocolate bg-cream pt-1">
                {destinations.map((d) => (
                  <Link
                    key={d.slug}
                    to="/destinations/$city"
                    params={{ city: d.slug }}
                    onClick={() => setOpenCities(false)}
                    className="block px-5 py-3 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:bg-chocolate hover:text-ivory"
                  >
                    {d.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/book" className={linkClass}>
            Book the List
          </Link>
          <Link to="/plan" className={linkClass}>
            Plan a Trip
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
        <div className="mx-6 border-2 border-chocolate bg-cream md:hidden">
          {destinations.map((d) => (
            <Link
              key={d.slug}
              to="/destinations/$city"
              params={{ city: d.slug }}
              onClick={() => setOpenMenu(false)}
              className="block px-5 py-3 text-xs tracking-[0.22em] text-chocolate uppercase"
            >
              {d.name}
            </Link>
          ))}
          <Link
            to="/book"
            onClick={() => setOpenMenu(false)}
            className="block border-t-2 border-chocolate px-5 py-3 text-xs tracking-[0.22em] text-chocolate uppercase"
          >
            Book the List
          </Link>
          <Link
            to="/plan"
            onClick={() => setOpenMenu(false)}
            className="block border-t-2 border-chocolate px-5 py-3 text-xs tracking-[0.22em] text-chocolate uppercase"
          >
            Plan a Trip
          </Link>
        </div>
      )}
    </header>
  );
}
