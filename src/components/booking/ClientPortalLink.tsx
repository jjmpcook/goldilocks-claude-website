import { clientBookingPortalUrl } from "@/data/site";

export function ClientPortalLink({ label = "Book now" }: { label?: string }) {
  if (!clientBookingPortalUrl) {
    return (
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          disabled
          className="inline-flex cursor-not-allowed items-baseline gap-2 bg-chocolate px-7 py-3 text-xs tracking-[0.22em] text-ivory uppercase"
        >
          <span>Book now</span>
          <span className="text-[0.7rem] font-medium tracking-[0.08em] text-ivory/70 normal-case">
            Coming soon
          </span>
        </button>
        <a
          href="https://secure.foratravel.com/intake/goldilocks-travel/288Mcmr5XY"
          className="inline-block border-b border-chocolate pb-1 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:border-ember hover:text-ember"
        >
          Send an inquiry
        </a>
        <a
          href="mailto:justine.cook@fora.travel"
          className="inline-block border-b border-chocolate/40 pb-1 text-xs tracking-[0.22em] text-chocolate/70 uppercase transition-colors hover:border-ember hover:text-ember"
        >
          Email Me
        </a>
      </div>
    );
  }

  return (
    <a
      href={clientBookingPortalUrl}
      className="inline-block bg-chocolate px-7 py-3 text-xs tracking-[0.22em] text-ivory uppercase transition-colors hover:bg-ember"
      target="_blank"
      rel="noreferrer"
    >
      {label}
    </a>
  );
}
