import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";

import { featuredStory, stories } from "@/data/site";

export function LatestFinds() {
  const reduced = useReducedMotion() ?? false;

  return (
    <section className="bg-cream">
      {/* featured spread */}
      <div className="border-y-4 border-chocolate bg-cream">
        <div className="section-pad mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2">
          <Link
            to="/stories/$slug"
            params={{ slug: featuredStory.slug }}
            className="group block"
          >
            <div className="overflow-hidden">
              <img
                src={featuredStory.image}
                alt={featuredStory.title}
                loading="lazy"
                width={1920}
                height={1088}
                className="gl-photo h-[46vh] min-h-[320px] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
              />
            </div>
          </Link>
          <div>
            <p className="eyebrow text-coral">Latest finds — featured</p>
            <h2 className="poster mt-5 text-chocolate">
              {featuredStory.title}
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              {featuredStory.excerpt}
            </p>
            <p className="hand mt-6 text-ember">{featuredStory.fitNote}</p>
            <Link
              to="/stories/$slug"
              params={{ slug: featuredStory.slug }}
              className="mt-8 inline-block border-b border-ember pb-1 text-xs tracking-[0.22em] uppercase transition-colors hover:text-ember"
            >
              Read the find
            </Link>
          </div>
        </div>
      </div>

      <div className="section-pad mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between border-b-4 border-chocolate pb-6">
          <h2 className="poster">More recent finds</h2>
          <p className="eyebrow text-muted-foreground">Updated monthly</p>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {stories.map((s, i) => (
            <motion.article
              key={s.slug}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: reduced ? 0 : 0.8,
                delay: reduced ? 0 : i * 0.08,
              }}
              className="group"
            >
              <Link
                to="/stories/$slug"
                params={{ slug: s.slug }}
                className="block"
              >
                <div className="overflow-hidden bg-muted">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    width={1280}
                    height={960}
                    className="gl-photo h-[34vh] min-h-[260px] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <p className="eyebrow mt-5 text-goldenrod-ink">{s.city}</p>
                <h3 className="poster mt-3 text-chocolate">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {s.excerpt}
                </p>
                <p className="hand mt-4 text-steel">{s.fitNote}</p>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link to="/book" className="primary-cta">
            Explore the List
          </Link>
        </div>
      </div>
    </section>
  );
}
