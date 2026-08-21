import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/brand/Logo";
import { destinations } from "@/data/site";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/55 via-black/25 to-transparent" />
      <div className="relative">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-6">
        <Link to="/" aria-label="Goldilocks List — home" className="block w-36 md:w-44">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {destinations.slice(0, 3).map((d) => (
            <Link
              key={d.slug}
              to="/destinations/$city"
              params={{ city: d.slug }}
              className="eyebrow text-ivory drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)] transition-colors hover:text-ember"
            >
              {d.name}
            </Link>
          ))}
          <Link to="/plan" className="eyebrow text-ivory drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)] transition-colors hover:text-ember">
            Plan a trip
          </Link>

        </nav>
      </div>
      </div>
    </header>
  );
}
