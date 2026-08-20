import { Link } from "@tanstack/react-router";

import planningImg from "@/assets/planning.jpg";
import { SketchCircle } from "@/components/annotations/Sketch";

export function Planning() {
  return (
    <section className="bg-blush">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1fr_1.1fr] md:py-28">
        <div className="relative">
          <img
            src={planningImg}
            alt="A travel notebook, pen and folded map on a linen surface"
            loading="lazy"
            width={1280}
            height={1280}
            className="w-full object-cover"
          />
          <SketchCircle
            className="absolute -right-4 -top-6 w-28 text-goldenrod"
            color="var(--chocolate)"
          />
        </div>

        <div>
          <p className="eyebrow text-chocolate/70">Travel planning</p>
          <h2 className="display mt-5 text-[clamp(1.9rem,4vw,3.1rem)] text-chocolate">
            When you'd rather not do the reading.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-chocolate/80">
            I plan a small number of trips each season for families who want the list applied to
            their own dates, their own kids and their own tolerance for early flights. Hotels first,
            then the shape of the days around them.
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-chocolate/80">
            It's consultative rather than concierge — you'll get opinions, floor plans and a plan
            you can actually follow.
          </p>
          <Link
            to="/plan"
            className="mt-8 inline-block border-b border-chocolate pb-1 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:border-ember hover:text-ember"
          >
            Work with me
          </Link>
        </div>
      </div>
    </section>
  );
}
