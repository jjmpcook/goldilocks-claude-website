import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

import { destinations, type Destination } from "@/data/site";
import heroRoom from "@/assets/hero-room.jpg";

// Hero window order: Tokyo opens, then the sequence moves through the cities,
// ending on Paris so Paris appears out the window as the camera pulls back.
const windowSequence: Destination[] = [
  destinations[4]!,
  destinations[1]!,
  destinations[2]!,
  destinations[3]!,
  destinations[0]!,
];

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

function WindowFrame({
  children,
  showMullions = true,
  className = "",
}: {
  children: React.ReactNode;
  showMullions?: boolean;
  className?: string;
}) {
  return (
    <div
      className={[
        "relative h-full w-full overflow-hidden rounded-t-[999px_120px]",
        "border-[10px] border-chocolate md:border-[14px]",
        "shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]",
        "ring-1 ring-inset ring-ivory/20",
        className,
      ].join(" ")}
    >
      {/* inner depth step — makes the frame feel molded, not a flat border */}
      <div className="pointer-events-none absolute inset-[6px] z-10 rounded-t-[980px_110px] border border-chocolate/40 md:inset-[8px]" />

      {/* glass reflection / atmospheric sheen */}
      <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-ivory/5 via-transparent to-ivory/10" />
      <div className="pointer-events-none absolute inset-0 z-20 shadow-[inset_0_0_90px_rgba(0,0,0,0.35)]" />

      {children}

      {/* mullions — thin vertical bars that divide the view into real window panes */}
      {showMullions && (
        <div className="pointer-events-none absolute inset-0 z-30 flex justify-between px-[18%] md:px-[20%]">
          <div className="h-full w-[2px] bg-chocolate/70 md:w-[3px]" />
          <div className="h-full w-[2px] bg-chocolate/70 md:w-[3px]" />
        </div>
      )}

      {/* window sill / ledge */}
      <div className="pointer-events-none absolute -bottom-3 -left-5 -right-5 z-30 h-6 rounded-sm bg-chocolate shadow-[0_8px_20px_rgba(0,0,0,0.35)] md:-bottom-4 md:-left-8 md:-right-8 md:h-8" />
      <div className="pointer-events-none absolute -bottom-3 -left-5 -right-5 z-30 h-[2px] rounded-sm bg-ivory/15 md:-bottom-4 md:-left-8 md:-right-8" />
    </div>
  );
}

function HeroCopy() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 px-6 pt-40 pb-16 text-center md:pt-52">
      <p className="eyebrow text-ivory [text-shadow:0_1px_8px_rgba(0,0,0,0.85)]">A curated list of trips for families of 5</p>
      <h1 className="poster mx-auto mt-5 max-w-4xl text-[clamp(2.4rem,8vw,5.5rem)] leading-[1.08] text-ember">
        Beautiful hotels.
        <br />
        Everyone fits.
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ivory [text-shadow:0_1px_8px_rgba(0,0,0,0.85)]">
        Connecting rooms, family suites, and real floor plans — in the cities families love{"\u00a0"}most.
      </p>
      <a
        href="#destinations"
        className="pointer-events-auto mt-8 inline-block bg-ivory px-7 py-3 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:bg-ember hover:text-ivory"
      >
        Explore the List
      </a>
    </div>
  );
}

function StaticWindow() {
  const first = windowSequence[0]!;
  return (
    <section className="relative h-screen overflow-hidden bg-mint">
      <div className="absolute inset-x-4 top-28 bottom-10 md:inset-x-16 md:top-36 md:bottom-16">
        <WindowFrame>
          <img
            src={first.image}
            alt={`View over ${first.name}`}
            width={1024}
            height={1536}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </WindowFrame>
      </div>
      <HeroCopy />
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

  // The window itself: full-bleed at first, easing back into the room.
  const frameScale = useTransform(scrollYProgress, [0, 0.12, 0.8, 1], [1.06, 1, 0.98, 0.72]);
  const wallOpacity = useTransform(scrollYProgress, [0, 0.14, 0.55, 0.75], [0, 0.5, 0.2, 0]);
  // camera pulls back: the room we are standing in closes over the window
  const roomOpacity = useTransform(scrollYProgress, [0.78, 0.92, 1], [0, 1, 1]);
  const roomScale = useTransform(scrollYProgress, [0.78, 1], [1.12, 1]);
  const roomVisibility = useTransform(roomOpacity, (v) => (v <= 0.001 ? "hidden" : "visible"));

  if (reduced) return <StaticWindow />;

  return (
    <>
      <div ref={ref} className="relative h-[520vh] bg-mint">
        <div className="sticky top-0 h-screen overflow-hidden bg-mint">
          <div className="h-full">
            <div className="relative h-full overflow-hidden bg-mint">
              <motion.div
                style={{ opacity: wallOpacity }}
                className="absolute inset-0 bg-mint"
              />


              {/* the window we are looking out of */}
              <motion.div
                style={{ scale: frameScale, willChange: "transform" }}
                className="absolute inset-x-4 top-28 bottom-10 md:inset-x-16 md:top-36 md:bottom-16"
              >
                <div className="relative h-full w-full overflow-hidden rounded-t-[999px_120px] border-[10px] border-chocolate shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] md:border-[14px]">
                  <div className="absolute inset-0 overflow-hidden">
                    {windowSequence.map((d, i) => (
                      <CityLayer
                        key={d.slug}
                        progress={scrollYProgress}
                        index={i}
                        total={windowSequence.length}
                        image={d.image}
                        name={d.name}
                      />
                    ))}
                  </div>

                  {/* soft light falling in from the glass */}
                  <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_90px_rgba(0,0,0,0.35)]" />

                  {/* destination captions */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 md:p-10">
                    {windowSequence.map((d, i) => (
                      <CityCaption
                        key={d.slug}
                        progress={scrollYProgress}
                        index={i}
                        total={windowSequence.length}
                        name={d.name}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* the room we are standing in, revealed as the camera pulls back */}
              <motion.img
                src={heroRoom}
                alt=""
                aria-hidden="true"
                width={1920}
                height={1088}
                loading="lazy"
                decoding="async"
                style={{
                  opacity: roomOpacity,
                  scale: roomScale,
                  visibility: roomVisibility,
                  willChange: "opacity, transform",
                }}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <HeroCopy />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function CityCaption({
  progress,
  index,
  total,
  name,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
  name: string;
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
      <p className="poster mt-2 text-[clamp(1.6rem,3.6vw,2.6rem)] text-ivory">{name}</p>
    </motion.div>
  );
}
