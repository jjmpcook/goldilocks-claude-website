import { Link } from "@tanstack/react-router";

import familyPhoto from "@/assets/family-photo.png.asset.json";

export function Planning() {
  return (
    <section className="bg-teal">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[1fr_1.1fr] md:py-28">
        <div className="relative">
          <img
            src={familyPhoto.url}
            alt="Justine Cook with her family of five by a lake in the French Alps"
            loading="lazy"
            width={1456}
            height={1092}
            className="w-full border-8 border-chocolate object-cover"
          />
          <p className="mt-4 text-xs tracking-[0.18em] text-chocolate/60 uppercase">
            The Cooks, Family of Five, Annecy
          </p>
        </div>


        <div>
          <p className="eyebrow text-ember">Travel planning</p>
          <h2 className="poster mt-5 text-[clamp(1.8rem,4vw,3rem)] leading-[1.08] text-chocolate">
            When you value the research, but your time is better spent elsewhere.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-chocolate/80">
            I plan a small number of trips for families of 5 each season — the list applied to your
            own dates, your own kids and your own tolerance for early flights. Hotels first, then
            the shape of the days around them.
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-chocolate/80">
            It's consultative rather than concierge — and where a hotel is a preferred partner, the
            same room comes with daily breakfast, a hotel or food and beverage credit, and a
            category upgrade when it's available.
          </p>

          <Link
            to="/plan"
            className="mt-8 inline-block bg-chocolate px-7 py-3 text-xs tracking-[0.22em] text-ivory uppercase transition-colors hover:bg-ember"
          >
            Work with me
          </Link>
        </div>
      </div>
    </section>
  );
}
