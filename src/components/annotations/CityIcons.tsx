import { motion, useReducedMotion } from "motion/react";

type CityIconProps = {
  className?: string;
  color?: string;
  delay?: number;
};

const paths: Record<string, string[]> = {
  paris: [
    "M52 96c6-14 12-30 16-46 3-11 5-20 6-28 1 8 3 17 6 28 4 16 10 32 16 46",
    "M60 74h32M64 60h24M74 22V12",
    "M46 96h44",
  ],
  "new-york": [
    "M14 96V52h18v44M36 96V34h20v62M60 96V22h16v74M80 96V44h20v52",
    "M68 22V10M20 62h6M42 46h6M64 40h8M86 56h6",
    "M8 96h100",
  ],
  london: [
    "M44 96V40h24v56",
    "M40 40h32l-4-10H44z",
    "M46 18h20v12H46zM56 18V8",
    "M52 24h8M56 20v6",
    "M30 96h52",
  ],
  "san-francisco": [
    "M8 62c22-16 46-24 96-24s74 8 96 24",
    "M40 96V26M168 96V26",
    "M32 40h16M160 40h16M32 56h16M160 56h16",
    "M8 74h192",
  ],
  tokyo: [
    "M18 30c22-8 62-8 84 0",
    "M14 22c26-10 66-10 92 0",
    "M32 30v66M74 30v66",
    "M24 46h58",
  ],
};

const viewBoxes: Record<string, string> = {
  paris: "0 0 136 104",
  "new-york": "0 0 112 104",
  london: "0 0 112 104",
  "san-francisco": "0 0 208 104",
  tokyo: "0 0 106 104",
};

/** Loose, hand-drawn landmark marks — drawn once when scrolled into view. */
export function CityIcon({
  slug,
  className,
  color = "var(--cobalt)",
  delay = 0,
}: CityIconProps & { slug: string }) {
  const reduced = useReducedMotion() ?? false;
  const d = paths[slug] ?? paths["paris"] ?? [];

  return (
    <svg
      viewBox={viewBoxes[slug] ?? "0 0 136 104"}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {d.map((path, i) => (
        <motion.path
          key={path}
          d={path}
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={
            reduced
              ? { duration: 0 }
              : {
                  pathLength: {
                    duration: 1.1,
                    delay: delay + i * 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  opacity: { duration: 0.2, delay: delay + i * 0.18 },
                }
          }
        />
      ))}
    </svg>
  );
}

/** A quick ember scribble underline for punch under a headline. */
export function SketchUnderline({ className, color = "var(--ember)", delay = 0 }: CityIconProps) {
  const reduced = useReducedMotion() ?? false;
  return (
    <svg viewBox="0 0 300 26" fill="none" className={className} aria-hidden="true">
      <motion.path
        d="M4 16c46-8 96-11 146-8 34 2 70 6 106 12"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        initial={reduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={
          reduced
            ? { duration: 0 }
            : {
                pathLength: { duration: 1, delay, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.2, delay },
              }
        }
      />
      <motion.path
        d="M24 24c44-6 92-8 138-6"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        initial={reduced ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.7 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={
          reduced
            ? { duration: 0 }
            : {
                pathLength: { duration: 0.9, delay: delay + 0.35, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.2, delay: delay + 0.35 },
              }
        }
      />
    </svg>
  );
}
