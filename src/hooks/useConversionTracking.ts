import { useServerFn } from "@tanstack/react-start";
import { useCallback } from "react";

import { recordConversionEvent, type ConversionEventName } from "@/data/conversion-events";
import { shouldTrackAnalytics } from "@/lib/analytics-client";

type ConversionContext = {
  hotelSlug?: string | null;
  destinationSlug?: string | null;
};

export function useConversionTracking() {
  const recordEvent = useServerFn(recordConversionEvent);

  return useCallback(
    (eventName: ConversionEventName, context: ConversionContext = {}) => {
      if (!shouldTrackAnalytics(import.meta.env.PROD)) return;

      void recordEvent({
        data: {
          eventName,
          sourcePath: `${window.location.pathname}${window.location.search}`,
          hotelSlug: context.hotelSlug ?? null,
          destinationSlug: context.destinationSlug ?? null,
        },
      }).catch(() => {
        // Conversion tracking is deliberately best-effort.
      });
    },
    [recordEvent],
  );
}
