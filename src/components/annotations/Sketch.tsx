import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type StrokeProps = {
  className?: string;
  delay?: number;
  color?: string;
};

const draw = (delay: number, reduced: boolean) => ({
  initial: { pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport: { once: true, amount: 0.4 },
  transition: reduced
    ? { duration: 0 }
    : {
        pathLength: { duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] as const },
        opacity: { duration: 0.3, delay },
      },
});

/** A loose pencil ellipse, drawn once in view. */
export function SketchCircle({ className, delay = 0, color = "var(--goldenrod)" }: StrokeProps) {
  const reduced = useReducedMotion() ?? false;
  return (
    <svg viewBox="0 0 200 120" fill="none" className={className} aria-hidden="true">
      <motion.path
        d="M104 8c-38-6-78 12-92 36-15 26 4 52 40 62 37 10 88 6 118-14 29-19 26-49-6-64C146 17 124 11 104 8c-13-2-27 0-38 5"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        {...draw(delay, reduced)}
      />
    </svg>
  );
}

/** A softly sketched arrow. */
export function SketchArrow({ className, delay = 0, color = "var(--ember)" }: StrokeProps) {
  const reduced = useReducedMotion() ?? false;
  return (
    <svg viewBox="0 0 160 90" fill="none" className={className} aria-hidden="true">
      <motion.path
        d="M4 8c26 32 62 56 108 66"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        {...draw(delay, reduced)}
      />
      <motion.path
        d="M92 78c9-1 17-1 22-4M112 74c-2-8-5-14-9-20"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        {...draw(delay + 0.5, reduced)}
      />
    </svg>
  );
}

/** A traced line indicating a room feature. */
export function SketchTrace({ className, delay = 0, color = "var(--goldenrod)" }: StrokeProps) {
  const reduced = useReducedMotion() ?? false;
  return (
    <svg viewBox="0 0 240 140" fill="none" className={className} aria-hidden="true">
      <motion.path
        d="M8 118c2-30 1-58 3-88 44-4 90-6 134-3 26 2 52 5 78 11-3 28-2 56-4 84-38 5-78 6-118 4-31-2-62-4-93-8"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeDasharray="1 0"
        {...draw(delay, reduced)}
      />
    </svg>
  );
}

/** A handwritten micro-note in the editorial italic. */
export function SketchNote({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion() ?? false;
  return (
    <motion.p
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : delay }}
      className={`hand text-[0.95rem] leading-snug ${className ?? ""}`}
    >
      {children}
    </motion.p>
  );
}
