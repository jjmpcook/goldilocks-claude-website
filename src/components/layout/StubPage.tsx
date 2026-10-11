import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { NextStepPanel } from "@/components/booking/NextStepPanel";
import type { Destination } from "@/data/listing-types";

export function StubPage({
  eyebrow,
  title,
  image,
  lede,
  body,
  destinations,
  logo,
  contact,
  action,
}: {
  eyebrow: string;
  title: string;
  image: string;
  lede: string;
  body: string;
  destinations: Destination[];
  logo?: ReactNode;
  contact?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="wes">
      <SiteHeader logo={logo} destinations={destinations} />

      <main>
        <section className="relative isolate min-h-[70vh] overflow-hidden bg-chocolate">
          <img
            src={image}
            alt={title}
            width={1280}
            height={960}
            className="gl-photo absolute inset-0 h-full w-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-chocolate via-chocolate/50 to-chocolate/30" />
          <div className="relative mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-end px-6 pb-16 pt-40">
            <p className="eyebrow text-goldenrod">{eyebrow}</p>
            <h1 className="display mt-5 max-w-3xl text-ivory">{title}</h1>
          </div>
        </section>

        <section className="section-pad mx-auto max-w-3xl px-6">
          <p className="display text-[clamp(1.5rem,3vw,2.25rem)]">{lede}</p>
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
            {body}
          </p>
          {action && <div className="mt-10">{action}</div>}
          <div className="mt-10 h-px w-24 bg-goldenrod" />
          {contact ? (
            <div className="mt-10">{contact}</div>
          ) : (
            <Link
              to="/book"
              className="mt-10 inline-block border-b border-chocolate pb-1 text-xs tracking-[0.22em] uppercase transition-colors hover:border-ember hover:text-ember"
            >
              Back to the list →
            </Link>
          )}
        </section>
        <NextStepPanel />
      </main>

      <SiteFooter destinations={destinations} />
    </div>
  );
}
