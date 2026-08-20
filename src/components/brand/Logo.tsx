import logoAsset from "@/assets/goldilocks-logo.png.asset.json";
import { cn } from "@/lib/utils";

/**
 * Single source of truth for the brand mark.
 * Swap `logoAsset` to refine the logo everywhere at once.
 */
export function Logo({
  className,
  tone = "color",
}: {
  className?: string;
  /** "ivory" renders a light-tinted mark for dark editorial bands. */
  tone?: "color" | "ivory";
}) {
  return (
    <img
      src={logoAsset.url}
      alt="Goldilocks List"
      width={1000}
      height={1000}
      className={cn(
        "h-auto w-full object-contain",
        tone === "ivory" && "brightness-0 invert opacity-90",
        className,
      )}
    />
  );
}
