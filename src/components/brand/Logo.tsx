import logoUrl from "@/assets/Goldilocks_travel_logo_transparent.png";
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
    <span className={cn("relative block aspect-[2.5/1] w-full overflow-hidden", className)}>
      <img
        src={logoUrl}
        alt="Goldilocks List"
        width={1050}
        height={600}
        className={cn(
          "absolute top-[-8%] left-[-32.7%] h-auto w-[170%] max-w-none",
          tone === "ivory" && "brightness-0 invert opacity-90",
        )}
      />
    </span>
  );
}
