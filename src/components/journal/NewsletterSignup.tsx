import { useEffect, useRef } from "react";

import { useConversionTracking } from "@/hooks/useConversionTracking";

export function NewsletterSignup({ compact = false }: { compact?: boolean }) {
  const trackConversion = useConversionTracking();
  const trackedView = useRef(false);

  useEffect(() => {
    if (trackedView.current) return;
    trackedView.current = true;
    trackConversion("newsletter_signup_viewed");
  }, [trackConversion]);

  return (
    <section
      className={`${compact ? "border-t border-border" : "section-pad"} bg-blush px-6 ${compact ? "py-14 md:py-18" : ""}`}
      aria-labelledby="journal-newsletter-heading"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_480px]">
        <div className="max-w-xl">
          <p className="gl-section-label text-gold-deep">The Check-In</p>
          <h2 id="journal-newsletter-heading" className="gl-heading mt-4 text-foreground">
            Hotel notes, delivered to your inbox
          </h2>
          <p className="gl-body mt-5 text-muted-foreground">
            Subscribe for new room research, thoughtful hotel finds and the practical details that
            make family travel work.
          </p>
        </div>

        <iframe
          src="https://goldilockslist.substack.com/embed"
          title="Subscribe to the Goldilocks List on Substack"
          width="480"
          height="320"
          frameBorder="0"
          scrolling="no"
          loading="lazy"
          className="h-80 w-full bg-card"
          style={{
            border: "1px solid var(--line)",
            background: "var(--surface-raised)",
          }}
        />
      </div>
    </section>
  );
}
