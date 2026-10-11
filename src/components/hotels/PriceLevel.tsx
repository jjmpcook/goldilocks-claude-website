import { cn } from "@/lib/utils";

// Nightly rate for the hotel's standard room, in USD.
const BANDS = [
  "Under $400 a night",
  "$400–700 a night",
  "$700–1,200 a night",
  "$1,200–2,000 a night",
  "Over $2,000 a night",
];

/** Shows a hotel's price level as $–$$$$$, with the unused signs faded. */
export function PriceLevel({
  level,
  className,
}: {
  level: number | null;
  className?: string;
}) {
  if (!level || level < 1 || level > 5) return null;
  const label = `Price level ${level} of 5: standard rooms ${BANDS[level - 1].toLowerCase()}`;
  return (
    <span
      className={cn("whitespace-nowrap tracking-wide", className)}
      title={`Standard rooms: ${BANDS[level - 1]}`}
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
