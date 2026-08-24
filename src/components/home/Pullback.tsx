import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";

import floorplan from "@/assets/floorplan-waterfront.png.asset.json";
import roomTwoQueens from "@/assets/room-two-queens.png.asset.json";
import roomKing from "@/assets/room-king.png.asset.json";

export function Pullback() {
  const reduced = useReducedMotion() ?? false;

  return (
    <section className="relative bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="eyebrow text-ember">The detail no one puts in the brochure</p>
        <h2 className="poster mt-5 max-w-2xl text-[clamp(1.9rem,4.6vw,3.4rem)] leading-[1.08] text-chocolate">
          A beautiful view is easy. A room that fits everyone is not.
        </h2>

        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduced ? 0 : 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid gap-6 md:grid-cols-2"
        >
          <figure className="md:row-span-2">
            <img
              src={floorplan.url}
              alt="Floor plan of connecting waterfront rooms: a king room and a two-queen room"
              loading="lazy"
              className="w-full border-8 border-chocolate bg-ivory object-contain"
            />
            <figcaption className="mt-3 text-xs tracking-[0.18em] text-chocolate/60 uppercase">
              Connecting: king + two queens
            </figcaption>
          </figure>

          <figure>
            <img
              src={roomTwoQueens.url}
              alt="Hotel room with two queen beds and a bay view window"
              loading="lazy"
              className="w-full border-8 border-chocolate object-cover"
            />
            <figcaption className="mt-3 text-xs tracking-[0.18em] text-chocolate/60 uppercase">
              Two queens — the kids' side
            </figcaption>
          </figure>

          <figure>
            <img
              src={roomKing.url}
              alt="Hotel room with a king bed and a window sofa"
              loading="lazy"
              className="w-full border-8 border-chocolate object-cover"
            />
            <figcaption className="mt-3 text-xs tracking-[0.18em] text-chocolate/60 uppercase">
              King, with a full-length window sofa
            </figcaption>
          </figure>
        </motion.div>

        <div className="mt-14 grid gap-10 border-t-4 border-chocolate pt-10 md:grid-cols-[1.2fr_1fr]">
          <p className="poster text-[clamp(1.6rem,3.4vw,2.5rem)] leading-[1.08] text-chocolate">
            Beautiful, well located, and built for your family of 5+.
          </p>
          <p className="max-w-md text-sm leading-relaxed text-chocolate/70">
            Every hotel on the list is measured against the same quiet question: where does the
            fifth person actually sleep? Not a cot wedged by the bathroom door — a real bed, in a
            room you'd be glad to wake up in. Connecting rooms, family suites and true five-sleeper
            layouts, floor plan by floor plan.
          </p>
        </div>
        <Link
          to="/book"
          className="mt-10 inline-block bg-chocolate px-7 py-3 text-xs tracking-[0.22em] text-ivory uppercase transition-colors hover:bg-ember"
        >
          Explore the List
        </Link>
      </div>
    </section>
  );
}
