import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { Logo } from "@/components/brand/Logo";
import { CitySketch } from "@/components/cities/CitySketch";
import type { Destination } from "@/data/listing-types";

const linkClass = "eyebrow text-chocolate transition-colors hover:text-coral";

export function SiteHeader({
  logo,
  destinations,
  planCtaVariant = "primary",
}: {
  logo?: ReactNode;
  destinations: Destination[];
  planCtaVariant?: "primary" | "secondary";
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
      if (!dropdownRef.current?.contains(event.target as Node))
        setOpenCities(false);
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
          <Link
            to="/"
            aria-label="Goldilocks List home"
            className="block w-28 md:w-36"
          >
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
                        src={d.homeImage ?? d.icon}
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
            <Link to="/journal" className={linkClass}>
              Journal
            </Link>
            <Link to="/about" className={linkClass}>
              About
            </Link>
            <Link
              to="/plan"
              className={`${planCtaVariant === "secondary" ? "secondary-cta" : "primary-cta"} !px-5 !py-3`}
            >
              Plan my trip
            </Link>
          </nav>

          <div className="flex items-center gap-3 md:hidden">
            <Link
              to="/plan"
              className={`${planCtaVariant === "secondary" ? "secondary-cta" : "primary-cta"} !px-3 !py-2`}
            >
              Plan my trip
            </Link>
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
          <nav className="border-t border-chocolate/10 px-2 pb-2 md:hidden">
            {destinations.map((d) => (
              <Link
                key={d.slug}
                to="/destinations/$city"
                params={{ city: d.slug }}
                onClick={() => setOpenMenu(false)}
                className="flex items-center gap-3 rounded-sm px-4 py-3 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:text-ember"
              >
                <CitySketch
                  src={d.homeImage ?? d.icon}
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
              to="/plan"
              onClick={() => setOpenMenu(false)}
              className={`${planCtaVariant === "secondary" ? "secondary-cta" : "primary-cta"} mx-4 my-3 !px-4 !py-3`}
            >
              Plan my trip
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
