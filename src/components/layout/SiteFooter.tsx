import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/brand/Logo";
import type { Destination } from "@/data/listing-types";

const contact = {
  name: "Justine Cook",
  title: "Travel Advisor",
  url: "https://www.foratravel.com/advisor/justine-cook",
  email: "mailto:justine.cook@fora.travel",
};

export function SiteFooter({ destinations }: { destinations: Destination[] }) {
  return (
    <footer className="site-footer bg-charcoal">
      <div className="section-pad mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-goldenrod/60" />
        <div className="mt-10 flex flex-col gap-10 xl:flex-row xl:items-start xl:justify-between">
          <div className="w-full max-w-sm xl:w-64 xl:shrink-0">
            <Logo tone="ivory" />
            <p className="mt-5 gl-body-sm">
              Hotel selection and complimentary booking help, plus custom trip planning with Justine
              Cook.
            </p>
          </div>

          <nav className="flex max-w-xl flex-wrap gap-x-8 gap-y-3">
            {destinations.map((d) => (
              <Link
                key={d.slug}
                to="/destinations/$city"
                params={{ city: d.slug }}
                className="eyebrow transition-colors hover:text-goldenrod"
              >
                {d.name}
              </Link>
            ))}
            <Link to="/book" className="eyebrow transition-colors hover:text-goldenrod">
              Hotels
            </Link>
            <Link to="/journal" className="eyebrow transition-colors hover:text-goldenrod">
              Journal
            </Link>
            <Link to="/about" className="eyebrow transition-colors hover:text-goldenrod">
              About
            </Link>
            <Link to="/faq" className="eyebrow transition-colors hover:text-goldenrod">
              FAQ
            </Link>
            <Link to="/plan" className="eyebrow transition-colors hover:text-goldenrod">
              Plan my trip
            </Link>
          </nav>

          <p className="gl-body-sm max-w-sm xl:shrink-0">
            Find and book the right hotel, or work with Justine on a custom trip from start to
            finish.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-3 border-t border-ivory/10 pt-8 text-base md:grid-cols-3 md:items-center md:gap-6">
          <a
            href={contact.url}
            className="justify-self-start transition-colors hover:text-goldenrod"
            target="_blank"
            rel="noreferrer"
          >
            {contact.url.replace("https://", "")}
          </a>
          <div className="justify-self-center text-center">
            <span className="font-medium text-ivory">{contact.name}</span>
            <span className="mx-2 text-ivory">·</span>
            <span>{contact.title}</span>
          </div>
          <a
            href={contact.email}
            className="justify-self-end transition-colors hover:text-goldenrod"
          >
            justine.cook@fora.travel
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-base tracking-wide">
          <p>© {new Date().getFullYear()} Goldilocks List</p>
          <Link to="/privacy" className="transition-colors hover:text-goldenrod">
            Privacy Policy
          </Link>
          <Link to="/unsubscribe" className="transition-colors hover:text-goldenrod">
            Email Preferences
          </Link>
        </div>
      </div>
    </footer>
  );
}
