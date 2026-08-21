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

function PosterHero() {
  return (
    <section className="relative isolate overflow-hidden bg-mint">
      <div className="mx-auto max-w-5xl px-6 pt-40 pb-16 text-center md:pt-44 md:pb-20">
        <p className="eyebrow text-chocolate/70">A curated list of trips for families of 5</p>
        <h1 className="poster mx-auto mt-6 max-w-4xl text-[clamp(2.6rem,9vw,6rem)] text-ember">
          Beautiful hotels.
          <br />
          Everyone fits.
        </h1>
        <p className="mx-auto mt-7 max-w-xl text-sm leading-relaxed text-chocolate/80">
          Hotels I have checked against a family of five — connecting rooms, family suites and real
          floor plans in Paris, New York, London, San Francisco and Tokyo.
        </p>
        <a
          href="#destinations"
          className="mt-9 inline-block bg-chocolate px-7 py-3 text-xs tracking-[0.22em] text-ivory uppercase transition-colors hover:bg-ember"
        >
          Explore the List
        </a>
      </div>
    </section>
  );
}

function StaticWindow() {
  const first = destinations[0]!;
  return (
    <>
      <PosterHero />
      <section className="bg-mint">
        <div className="mx-auto max-w-5xl px-6 pb-16 md:pb-20">
          <div className="border-8 border-chocolate">
            <img
              src={first.image}
              alt={`View over ${first.name}`}
              width={1024}
              height={1536}
              className="h-[46vh] w-full object-cover md:h-[62vh]"
            />
          </div>
        </div>
      </section>
    </>
  );
}

export function WindowExperience() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Hero copy stays pinned and readable for the whole window sequence.
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 1]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 0]);

  // The window itself: full-bleed at first, easing back into the room.
  const frameScale = useTransform(scrollYProgress, [0, 0.12, 0.9, 1], [1.06, 1, 0.98, 0.82]);
  const wallOpacity = useTransform(scrollYProgress, [0, 0.14, 0.55, 0.75], [0, 0.5, 0.2, 0]);
  const roomOpacity = useTransform(scrollYProgress, [0.45, 0.7, 1], [0, 0.92, 0.92]);
  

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

        {/* hero copy */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY, willChange: "opacity, transform" }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_50%_50%,rgba(47,41,42,0.34),transparent_62%)] px-6 text-center"
        >
          <p className="eyebrow text-goldenrod">A curated list of trips for families of 5</p>
          <h1 className="poster mt-6 max-w-4xl text-[clamp(2.5rem,7vw,6rem)] text-ivory [text-shadow:0_2px_24px_rgba(47,41,42,0.55)]">
            Beautiful hotels.
            <br />
            Everyone fits.
          </h1>
          <a
            href="#destinations"
            className="pointer-events-auto mt-12 border-b border-goldenrod pb-1 text-xs tracking-[0.22em] text-ivory uppercase transition-colors hover:text-goldenrod"
          >
            Explore the List
          </a>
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
      <p className="poster mt-2 text-[clamp(1.6rem,3.6vw,2.6rem)] text-ivory">{name}</p>
    </motion.div>
  );
}
