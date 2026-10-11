import { Link } from "@tanstack/react-router";

import familyPhoto from "@/assets/family-photo.jpg";

export function Planning() {
  return (
    <section className="bg-mint">
      <div className="section-pad mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1fr_1.1fr]">
        <div className="relative">
          <img
            src={familyPhoto}
            alt="Justine Cook with her family of five by a lake in the French Alps"
            loading="lazy"
            width={1456}
            height={1092}
            className="gl-photo w-full object-cover"
          />
          <p className="mt-4 text-xs tracking-[0.18em] text-muted-foreground uppercase">
            The Cooks, Family of Five, Annecy
          </p>
        </div>

        <div>
          <p className="gl-section-label text-coral">Trip planning with Justine</p>
          <h2 className="poster mt-5 text-chocolate">Trips planned around what matters to you.</h2>
          <p className="gl-body mt-6 max-w-md text-muted-foreground">
            Larger families are my specialty, but I also plan travel for couples and families of
            every size—from simple work trips and weekend getaways to milestone vacations and
            multigenerational journeys.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              to="/plan"
              className="gl-caption border-b border-chocolate pb-1 text-chocolate transition-colors hover:border-ember hover:text-ember"
            >
              Plan a trip with Justine →
            </Link>
            <Link
              to="/about"
              className="inline-block border-b border-chocolate/40 pb-1 text-xs tracking-[0.18em] text-chocolate uppercase transition-colors hover:border-ember hover:text-ember"
            >
              Meet Justine →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
