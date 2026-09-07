import homepageCart from "@/assets/homepage-cart-drive.png";
import homepageWordmark from "@/assets/goldilocks-wordmark-hero.png";

function HeroCopy() {
  return (
    <div className="hero-drive-copy mx-auto w-full max-w-3xl px-6 py-5 text-center md:px-10 md:py-6">
      <p className="mx-auto max-w-2xl text-base leading-relaxed text-chocolate">
        Connecting rooms, family suites, and real floor plans for families with 5+
      </p>
      <a
        href="#destinations"
        className="mt-6 inline-block bg-ivory px-7 py-3 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:bg-ember hover:text-ivory"
      >
        Explore the List
      </a>
    </div>
  );
}

/** Homepage hero with a precise, artifact-free vehicle approach animation. */
export function WindowExperience() {
  return (
    <section className="hero-drive-stage bg-mint" aria-label="Goldilocks Travel">
      <div className="relative mx-auto flex min-h-[100svh] max-w-[120rem] items-end justify-center px-4 pt-24 pb-8 md:px-16 md:pt-28 md:pb-12">
        <img
          src={homepageWordmark}
          alt="Goldilocks"
          width={3840}
          height={1175}
          className="hero-drive-wordmark"
        />
        <img
          src={homepageCart}
          alt="Pink vintage luggage cart carrying two travelers"
          width={3575}
          height={2016}
          fetchPriority="high"
          className="hero-drive-vehicle"
        />
        <div className="relative z-10 w-full">
          <HeroCopy />
        </div>
      </div>
    </section>
  );
}
