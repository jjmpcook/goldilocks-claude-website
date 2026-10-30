import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/brand/Logo";
import type { Destination } from "@/data/listing-types";

const contact = {
  name: "Justine Cook",
  title: "Fora Travel Advisor",
  url: "https://www.foratravel.com/advisor/justine-cook",
  email: "mailto:justine@GoldilocksList.com",
};

export function SiteFooter({ destinations }: { destinations: Destination[] }) {
  return (
    <footer className="site-footer bg-charcoal">
      <div className="section-pad mx-auto max-w-6xl px-6">
        <div className="h-px w-full bg-goldenrod/60" />
        <div className="mt-10 grid gap-10 md:grid-cols-[13rem_minmax(0,1fr)_15rem] md:items-start md:gap-8 xl:grid-cols-[15rem_minmax(0,1fr)_17rem] xl:gap-14">
          <div className="w-full max-w-56 md:shrink-0 xl:max-w-60">
            <Logo tone="ivory" />
          </div>

          <nav className="grid max-w-xl grid-cols-2 gap-x-6 gap-y-3 lg:grid-cols-3">
            {destinations.map((d) => (
              <Link
                key={d.slug}
                to="/destinations/$city"
                params={{ city: d.slug }}
                className="eyebrow whitespace-nowrap transition-colors hover:text-goldenrod"
              >
                {d.name}
              </Link>
            ))}
            <Link
              to="/book"
              className="eyebrow whitespace-nowrap transition-colors hover:text-goldenrod"
            >
              Hotels
            </Link>
            <Link
              to="/journal"
              className="eyebrow whitespace-nowrap transition-colors hover:text-goldenrod"
            >
              Journal
            </Link>
            <Link
              to="/about"
              className="eyebrow whitespace-nowrap transition-colors hover:text-goldenrod"
            >
              About
            </Link>
            <Link
              to="/faq"
              className="eyebrow whitespace-nowrap transition-colors hover:text-goldenrod"
            >
              FAQ
            </Link>
            <Link
              to="/plan"
              className="eyebrow whitespace-nowrap transition-colors hover:text-goldenrod"
            >
              Plan my trip
            </Link>
          </nav>

          <p className="gl-body-sm max-w-sm md:max-w-none md:shrink-0">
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
          <a
            href={contact.url}
            className="justify-self-center text-center transition-colors hover:text-goldenrod"
            target="_blank"
            rel="noreferrer"
          >
            <span className="font-medium text-ivory">{contact.name}</span>
            <span>, {contact.title}</span>
          </a>
          <a
            href={contact.email}
            className="justify-self-end transition-colors hover:text-goldenrod"
          >
            justine@GoldilocksList.com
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
