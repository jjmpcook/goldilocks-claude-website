import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

import { destinations } from "@/data/site";
import heroRoom from "@/assets/hero-room.jpg";

function CityLayer({
  progress,
  index,
  total,
  image,
  name,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  image: string;
  name: string;
}) {
  // Cities occupy the middle of the scroll, cross-fading one into the next.
  const start = 0.1;
  const end = 0.9;
  const span = (end - start) / total;
  const a = start + span * index;
  const b = a + span;
  const fade = span * 0.45;

  const opacity = useTransform(
    progress,
    [a - fade, a + fade * 0.35, b - fade * 0.35, b + fade],
    index === 0 ? [1, 1, 1, 0] : [0, 1, 1, 0],
  );
  const scale = useTransform(progress, [a - fade, b + fade], [1.12, 1.0]);
  // keep off-screen layers out of the compositor entirely
  const visibility = useTransform(opacity, (v) => (v <= 0.001 ? "hidden" : "visible"));

  return (
    <motion.img
      src={image}
      alt={`View over ${name}`}
      loading={index === 0 ? "eager" : "lazy"}
      decoding="async"
      width={1024}
      height={1536}
      style={{ opacity, scale, visibility, willChange: "opacity, transform", backfaceVisibility: "hidden" }}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

function StaticWindow() {
  const first = destinations[0]!;
  return (
    <section className="relative isolate min-h-[88vh] overflow-hidden bg-chocolate">
      <img
        src={first.image}
        alt={`View over ${first.name}`}
        width={1024}
        height={1536}
        className="absolute inset-0 h-full w-full object-cover opacity-90"
      />
      <div className="absolute inset-0 bg-chocolate/45" />
      <div className="relative mx-auto flex min-h-[88vh] max-w-5xl flex-col justify-end px-6 pb-24 pt-40">
        <p className="eyebrow text-goldenrod">A curated list for families of five</p>
        <h1 className="display mt-6 max-w-3xl text-[clamp(2.75rem,8vw,6rem)] text-ivory">
          Beautiful hotels. Rooms that actually fit.
        </h1>
        <a
          href="#destinations"
          className="mt-10 w-fit border-b border-goldenrod pb-1 text-xs tracking-[0.22em] text-ivory uppercase"
        >
          Explore the List
        </a>
      </div>
    </section>
  );
}

export function WindowExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Hero copy sits over the glass, then clears the frame.
  const heroOpacity = useTransform(scrollYProgress, [0, 0.06, 0.11], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.11], [0, -40]);

  // The window itself: full-bleed at first, easing back into the room.
  const frameScale = useTransform(scrollYProgress, [0, 0.12, 0.9, 1], [1.06, 1, 0.98, 0.82]);
  const wallOpacity = useTransform(scrollYProgress, [0, 0.14, 0.9, 1], [0, 0.55, 0.55, 1]);
  const roomOpacity = useTransform(scrollYProgress, [0.86, 1], [0, 0.55]);
  const closingOpacity = useTransform(scrollYProgress, [0.9, 0.97], [0, 1]);

  if (reduced) return <StaticWindow />;

  return (
    <div ref={ref} className="relative h-[520vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-chocolate">
        {/* the room we are standing in, revealed on pullback */}
        <motion.img
          src={heroRoom}
          alt=""
          aria-hidden="true"
          width={1920}
          height={1088}
          loading="lazy"
          decoding="async"
          style={{ opacity: roomOpacity, willChange: "opacity" }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <motion.div style={{ opacity: wallOpacity }} className="absolute inset-0 bg-chocolate" />

        {/* the window */}
        <motion.div
          style={{ scale: frameScale, willChange: "transform" }}
          className="absolute inset-x-[4vw] inset-y-[6vh] overflow-hidden md:inset-x-[8vw] md:inset-y-[7vh]"
        >
          <div className="absolute inset-0 overflow-hidden">
            {destinations.map((d, i) => (
              <CityLayer
                key={d.slug}
                progress={scrollYProgress}
                index={i}
                total={destinations.length}
                image={d.image}
                name={d.name}
              />
            ))}
          </div>

          {/* glass: light falling across the pane */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-ivory/14 via-transparent to-chocolate/10" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_115%,transparent_45%,rgba(51,43,31,0.28))]" />

          {/* mullions */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 bg-chocolate/85" />
            <div className="absolute left-0 top-[58%] h-[3px] w-full bg-chocolate/85" />
            <div className="absolute inset-0 border-[10px] border-chocolate/90 md:border-[14px]" />
          </div>

          {/* destination captions */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 md:p-10">
            {destinations.map((d, i) => (
              <CityCaption
                key={d.slug}
                progress={scrollYProgress}
                index={i}
                total={destinations.length}
                name={d.name}
                note={d.windowNote}
              />
            ))}
          </div>
        </motion.div>

        {/* curtain light at the edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[10vw] bg-gradient-to-r from-chocolate/90 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[10vw] bg-gradient-to-l from-chocolate/90 to-transparent" />

        {/* hero copy */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY, willChange: "opacity, transform" }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_50%_50%,rgba(47,41,42,0.34),transparent_62%)] px-6 text-center"
        >
          <p className="eyebrow text-goldenrod">A curated list for families of five</p>
          <h1 className="display mt-6 max-w-4xl text-[clamp(2.75rem,7.5vw,6.5rem)] text-ivory [text-shadow:0_2px_24px_rgba(47,41,42,0.55)]">
            Beautiful hotels.
            <br />
            Rooms that actually fit.
          </h1>
          <a
            href="#destinations"
            className="pointer-events-auto mt-12 border-b border-goldenrod pb-1 text-xs tracking-[0.22em] text-ivory uppercase transition-colors hover:text-goldenrod"
          >
            Explore the List
          </a>
        </motion.div>

        {/* the reveal line */}
        <motion.div
          style={{ opacity: closingOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-16 flex justify-center px-6 text-center"
        >
          <p className="display max-w-2xl text-[clamp(1.5rem,3.4vw,2.6rem)] text-ivory">
            And then you turn around.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function CityCaption({
  progress,
  index,
  total,
  name,
  note,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  name: string;
  note: string;
}) {
  const start = 0.1;
  const end = 0.9;
  const span = (end - start) / total;
  const a = start + span * index;
  const b = a + span;
  const fade = span * 0.35;

  const opacity = useTransform(progress, [a - fade, a + fade, b - fade, b + fade], [0, 1, 1, 0]);
  const y = useTransform(progress, [a - fade, b + fade], [18, -18]);

  return (
    <motion.div style={{ opacity, y }} className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
      <p className="eyebrow text-goldenrod">{note}</p>
      <p className="display mt-2 text-[clamp(1.75rem,4vw,3rem)] text-ivory">{name}</p>
    </motion.div>
  );
}
