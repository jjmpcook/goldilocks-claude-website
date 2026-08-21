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
      <span className="inline-flex items-center gap-2 text-xs tracking-[0.18em] text-ivory/50 uppercase">
        {comingSoonLabel}
        <span className="rounded-full bg-goldenrod/20 px-2 py-0.5 text-[0.65rem] font-medium text-goldenrod">
          Coming soon
        </span>
      </span>
    );
  }

  return (
    <a
      href={clientBookingPortalUrl}
      className="inline-block border-b border-goldenrod pb-1 text-xs tracking-[0.22em] text-ivory uppercase transition-colors hover:border-ivory hover:text-goldenrod"
      target="_blank"
      rel="noreferrer"
    >
      {label}
    </a>
  );
}
