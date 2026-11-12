import { useEffect, useState } from "react";

import { isAnalyticsExcluded, startWebAnalytics } from "@/lib/analytics-client";

export function AnalyticsPreferences() {
  const [excluded, setExcluded] = useState(false);

  useEffect(() => {
    setExcluded(isAnalyticsExcluded());
    void startWebAnalytics(import.meta.env.PROD);
  }, []);

  if (!excluded) return null;

  return (
    <aside
      role="status"
      className="fixed bottom-3 left-3 z-[100] max-w-[calc(100vw-1.5rem)] rounded-lg border border-chocolate/20 bg-cream px-4 py-3 text-xs text-chocolate shadow-lg"
    >
      Your visits are excluded from analytics on this browser.
    </aside>
  );
}
