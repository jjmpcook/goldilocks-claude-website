import { useEffect, useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PORTAL_REGISTER_URL } from "@/config/links";
import { useConversionTracking } from "@/hooks/useConversionTracking";

const seenKey = "goldilocks-booking-access-popup-seen";
let seenInPage = false;

export function BookingAccessPopup() {
  const [open, setOpen] = useState(false);
  const trackConversion = useConversionTracking();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (seenInPage) return;

      try {
        if (window.sessionStorage.getItem(seenKey)) return;
        window.sessionStorage.setItem(seenKey, "1");
      } catch {
        // The in-memory flag still works when browser storage is unavailable.
      }

      seenInPage = true;
      setOpen(true);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="wes z-[111] w-[calc(100%-2rem)] rounded-md border-border bg-cream px-6 py-10 text-center sm:p-10"
        overlayClassName="z-[110]"
      >
        <DialogTitle className="gl-heading text-foreground">
          Want to search live hotel rates?
        </DialogTitle>
        <DialogDescription className="gl-body-sm">
          Register through Fora to search and book hotels in the client portal.
        </DialogDescription>
        <a
          href={PORTAL_REGISTER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="primary-cta mx-auto mt-2"
          onClick={() => {
            trackConversion("portal_register_clicked");
            setOpen(false);
          }}
        >
          Register for booking access
        </a>
      </DialogContent>
    </Dialog>
  );
}
