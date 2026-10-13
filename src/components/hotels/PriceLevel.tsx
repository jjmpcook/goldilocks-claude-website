import { cn } from "@/lib/utils";

// Nightly rate for the family setup (the most affordable room or connecting rooms
// that sleep five or more), refundable rate before tax, in USD.
export const PRICE_BANDS = [
  "Under $1,000 a night",
  "$1,000–2,000 a night",
  "$2,000–3,500 a night",
  "$3,500–6,000 a night",
  "Over $6,000 a night",
];
const BANDS = PRICE_BANDS;

/** Shows a hotel's price level as $–$$$$$, with the unused signs faded. */
export function PriceLevel({
  level,
  className,
}: {
  level: number | null;
  className?: string;
}) {
  if (!level || level < 1 || level > 5) return null;
  const label = `Price level ${level} of 5: family setup ${BANDS[level - 1].toLowerCase()}`;
  return (
    <span
      className={cn("whitespace-nowrap tracking-wide", className)}
      title={`Family setup: ${BANDS[level - 1]}`}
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

/** A one-line key explaining the $ levels, for under hotel lists. */
export function PriceLevelKey({ className }: { className?: string }) {
  return (
    <p className={cn("gl-caption text-muted-foreground", className)}>
      Price guide, per night for the family setup (before tax):{" "}
      {PRICE_BANDS.map((band, i) => (
        <span key={band} className="whitespace-nowrap">
          <span className="text-chocolate">{"$".repeat(i + 1)}</span>{" "}
          {band.replace(" a night", "").toLowerCase()}
          {i < PRICE_BANDS.length - 1 ? " · " : ""}
        </span>
      ))}
    </p>
  );
}
