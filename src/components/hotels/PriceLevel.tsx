import { INTAKE_FORM_URL } from "@/components/booking/service-links";
import { cn } from "@/lib/utils";

// Nightly rate for the family setup (the most affordable room or connecting rooms
// that sleep five or more), refundable rate before tax, in USD.
// The dollar ranges are only spelled out in the FAQ ("price-levels"); on cards and
// in the key we use relative wording so lower-budget families aren't put off.
export const PRICE_BANDS = [
  "Under $1,000 a night",
  "$1,000–2,000 a night",
  "$2,000–3,500 a night",
  "$3,500–6,000 a night",
  "Over $6,000 a night",
];

// Relative wording shown on hover and to screen readers.
export const PRICE_WORDS = [
  "the lightest on the wallet on our list",
  "lighter on the wallet",
  "mid-range for our list",
  "higher end",
  "top-end suites",
];

/** Shows a hotel's price level as $–$$$$$, with the unused signs faded. */
export function PriceLevel({ level, className }: { level: number | null; className?: string }) {
  if (!level || level < 1 || level > 5) return null;
  const label = `Price level ${level} of 5 for the family setup: ${PRICE_WORDS[level - 1]}`;
  return (
    <span
      className={cn("whitespace-nowrap tracking-wide", className)}
      title={label}
      aria-label={label}
      role="img"
    >
      <span aria-hidden="true" className="text-chocolate">
        {"$".repeat(level)}
      </span>
      <span aria-hidden="true" className="text-chocolate/25">
        {"$".repeat(5 - level)}
      </span>
    </span>
  );
}

/** A short key explaining the $ levels, plus a budget invitation, for under hotel lists. */
export function PriceLevelKey({ className }: { className?: string }) {
  return (
    <div className={cn("gl-caption text-muted-foreground", className)}>
      <p>
        Price guide for the family setup: <span className="text-chocolate">$</span> is the lightest
        on the wallet, <span className="text-chocolate">$$$$$</span> is top-end suites.
      </p>
      <p className="mt-2">
        Have a budget in mind? Tell me what you'd like to spend and I'll find the best family setup
        within it.{" "}
        <a
          href={INTAKE_FORM_URL}
          target="_blank"
          rel="noreferrer"
          className="whitespace-nowrap border-b border-chocolate pb-0.5 text-chocolate transition-colors hover:border-ember hover:text-ember"
        >
          Share your budget →
        </a>
      </p>
    </div>
  );
}
