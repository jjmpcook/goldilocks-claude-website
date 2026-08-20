import { motion, useReducedMotion } from "motion/react";

import roomPullback from "@/assets/room-pullback.jpg";
import { SketchArrow, SketchCircle, SketchNote, SketchTrace } from "@/components/annotations/Sketch";

export function Pullback() {
  const reduced = useReducedMotion() ?? false;

  return (
    <section className="relative bg-chocolate py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="eyebrow text-goldenrod">The part nobody photographs</p>
        <h2 className="display mt-5 max-w-2xl text-[clamp(2rem,4.6vw,3.5rem)] text-ivory">
          The view was never the hard part.
        </h2>

        <motion.figure
          initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduced ? 0 : 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 overflow-hidden"
        >
          <img
            src={roomPullback}
            alt="A hotel suite with a king bed, a daybed and a sofa bed"
            loading="lazy"
            width={1920}
            height={1088}
            className="h-full w-full object-cover"
          />

          {/* restrained annotations over the room */}
          <SketchCircle className="absolute left-[38%] top-[38%] w-[26%] opacity-90" delay={0.5} />
          <SketchNote className="absolute left-[38%] top-[30%] w-40 text-goldenrod" delay={1.4}>
            sofa bed, properly full-length
          </SketchNote>

          <SketchArrow className="absolute right-[16%] top-[42%] w-[14%] opacity-90" delay={1.1} />
          <SketchNote className="absolute right-[10%] top-[33%] w-32 text-ember" delay={1.9}>
            the fifth sleeps here
          </SketchNote>

          <SketchTrace className="absolute bottom-[8%] left-[4%] w-[26%] opacity-70" delay={1.5} />
          <SketchNote className="absolute bottom-[4%] left-[6%] w-44 text-ivory/85" delay={2.2}>
            king, with room to walk past it
          </SketchNote>
        </motion.figure>

        <div className="mt-14 grid gap-10 border-t border-ivory/15 pt-10 md:grid-cols-[1.2fr_1fr]">
          <p className="display text-[clamp(1.75rem,3.6vw,2.75rem)] text-ivory">
            Beautiful. Well located. And everyone fits.
          </p>
          <p className="max-w-md text-sm leading-relaxed text-ivory/70">
            Every hotel on the list is measured against the same quiet question: where does the
            fifth person actually sleep? Not a cot wedged by the bathroom door — a real bed, in a
            room you'd be glad to wake up in.
          </p>
        </div>
      </div>
    </section>
  );
}
