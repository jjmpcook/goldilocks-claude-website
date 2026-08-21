import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";

import { featuredStory, stories } from "@/data/site";

export function LatestFinds() {
  const reduced = useReducedMotion() ?? false;

  return (
    <section className="bg-cream pb-24 md:pb-32">
      {/* featured spread */}
      <div className="border-y-4 border-chocolate bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
          <Link to="/stories/$slug" params={{ slug: featuredStory.slug }} className="group block">
            <div className="overflow-hidden border-8 border-chocolate">
              <img
                src={featuredStory.image}
                alt={featuredStory.title}
                loading="lazy"
                width={1920}
                height={1088}
                className="h-[46vh] min-h-[320px] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
              />
            </div>
          </Link>
          <div>
            <p className="eyebrow text-ember">Latest finds — featured</p>
            <h2 className="poster mt-5 text-[clamp(1.8rem,4vw,3rem)] leading-[1.08] text-chocolate">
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

      <div className="mx-auto max-w-6xl px-6 pt-16 md:pt-24">
        <div className="flex items-end justify-between border-b-4 border-chocolate pb-6">
          <h2 className="poster text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.08] text-chocolate">More recent finds</h2>
          <p className="eyebrow text-muted-foreground">Updated monthly</p>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {stories.map((s, i) => (
            <motion.article
              key={s.slug}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : i * 0.08 }}
              className="group"
            >
              <Link to="/stories/$slug" params={{ slug: s.slug }} className="block">
                <div className="overflow-hidden border-4 border-chocolate bg-muted">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    width={1280}
                    height={960}
                    className="h-[34vh] min-h-[260px] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <p className="eyebrow mt-5 text-goldenrod">{s.city}</p>
                <h3 className="poster mt-3 text-[clamp(1.25rem,2.2vw,1.6rem)] leading-[1.08] text-chocolate">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.excerpt}</p>
                <p className="hand mt-4 text-steel">{s.fitNote}</p>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/book"
            className="inline-block bg-chocolate px-7 py-3 text-xs tracking-[0.22em] text-ivory uppercase transition-colors hover:bg-ember"
          >
            Explore the List
          </Link>
        </div>
      </div>
    </section>
  );
}
