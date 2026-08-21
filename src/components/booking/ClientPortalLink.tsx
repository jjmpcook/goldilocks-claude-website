import { clientBookingPortalUrl } from "@/data/site";

export function ClientPortalLink({
  label = "Book through the client portal",
  comingSoonLabel = "Client portal coming soon",
}: {
  label?: string;
  comingSoonLabel?: string;
}) {
  if (!clientBookingPortalUrl) {
    return (
      <span className="inline-flex items-center gap-2 text-xs tracking-[0.18em] text-chocolate/70 uppercase">
        {comingSoonLabel}
        <span className="rounded-full bg-chocolate px-2 py-0.5 text-[0.65rem] font-medium text-ivory">
          Coming soon
        </span>
      </span>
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
