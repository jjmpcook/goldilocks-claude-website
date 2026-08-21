import { clientBookingPortalUrl } from "@/data/site";

export function ClientPortalLink({
  label = "Book through me",
  comingSoonLabel = "Book through me",
}: {
  label?: string;
  comingSoonLabel?: string;
}) {
  if (!clientBookingPortalUrl) {
    return (
      <div className="flex flex-wrap items-center gap-4">
        <span className="inline-flex items-center gap-2 text-xs tracking-[0.18em] text-chocolate/70 uppercase">
          {comingSoonLabel}
          <span className="rounded-full bg-chocolate px-2 py-0.5 text-[0.65rem] font-medium text-ivory">
            Coming soon
          </span>
        </span>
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
      className="inline-block border-b border-chocolate pb-1 text-xs tracking-[0.22em] text-chocolate uppercase transition-colors hover:border-ember hover:text-ember"
      target="_blank"
      rel="noreferrer"
    >
      {label}
    </a>
  );

}
