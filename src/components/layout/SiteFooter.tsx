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
    <footer className="bg-charcoal">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="h-px w-full bg-goldenrod/60" />
        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="w-40">
            <Logo tone="ivory" />
            <p className="mt-5 text-xs leading-relaxed text-ivory/50">
              Hotels that are beautiful, well located, and big enough.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3">
            {destinations.map((d) => (
              <Link
                key={d.slug}
                to="/destinations/$city"
                params={{ city: d.slug }}
                className="eyebrow text-ivory/60 transition-colors hover:text-goldenrod"
              >
                {d.name}
              </Link>
            ))}
            <Link
              to="/plan"
              className="eyebrow text-ivory/60 transition-colors hover:text-goldenrod"
            >
              Plan a trip
            </Link>
          </nav>

          <p className="max-w-xs text-xs leading-relaxed text-ivory/50">
            A letter goes out when something new joins the list. No round-ups, no sponsored stays.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-3 border-t border-ivory/10 pt-8 text-sm text-ivory/70 md:grid-cols-3 md:items-center md:gap-6">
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
            <span className="mx-2 text-ivory/40">·</span>
            <span>{contact.title}</span>
          </div>
          <a
            href={contact.email}
            className="justify-self-end transition-colors hover:text-goldenrod"
          >
            justine.cook@fora.travel
          </a>
        </div>

        <p className="mt-8 text-[0.7rem] tracking-wide text-ivory/35">
          © {new Date().getFullYear()} Goldilocks List
        </p>
      </div>
    </footer>
  );
}
