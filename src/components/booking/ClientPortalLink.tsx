import { Link } from "@tanstack/react-router";

import { clientBookingPortalUrl } from "@/data/site";

export function ClientPortalLink({
  label = "Book now",
  inquiryLabel = "Have me book it",
  showUnavailablePortal = true,
}: {
  label?: string;
  inquiryLabel?: string;
  showUnavailablePortal?: boolean;
}) {
  if (!clientBookingPortalUrl) {
    return (
      <div className="flex flex-wrap items-center gap-4">
        {showUnavailablePortal && (
          <button
            type="button"
            disabled
            className="secondary-cta cursor-not-allowed gap-2"
          >
            <span>{label}</span>
            <span className="text-base font-medium tracking-normal normal-case">
              Coming soon
            </span>
          </button>
        )}
        <span className="inline-flex flex-col items-start gap-2">
          <Link
            to="/hotel-request"
            search={{}}
            className={
              showUnavailablePortal
                ? "inline-block border-b border-chocolate pb-1 font-sans text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:border-ember hover:text-ember"
                : "primary-cta"
            }
          >
            {inquiryLabel}
          </Link>
          <span className="gl-caption text-muted-foreground">
            Opens a short form
          </span>
        </span>
        <a
          href="mailto:justine.cook@fora.travel"
          className="inline-block border-b border-chocolate pb-1 font-sans text-xs tracking-[0.22em] text-muted-foreground uppercase transition-colors hover:border-ember hover:text-ember"
        >
          Email Me
        </a>
      </div>
    );
  }

  return (
    <a
      href={clientBookingPortalUrl}
      className="primary-cta"
      target="_blank"
      rel="noreferrer"
    >
      {label}
    </a>
  );
}
