import {
  ANALYTICS_EXCLUSION_KEY,
  hasAnalyticsExclusion,
  isAnalyticsHostname,
} from "./analytics-policy";

let sessionExcluded = false;

export function setAnalyticsExcluded(excluded: boolean): void {
  sessionExcluded = excluded;
  try {
    if (excluded) window.localStorage.setItem(ANALYTICS_EXCLUSION_KEY, "1");
    else window.localStorage.removeItem(ANALYTICS_EXCLUSION_KEY);
  } catch {
    // Cookies provide a fallback when local storage is unavailable.
  }
  document.cookie = `${ANALYTICS_EXCLUSION_KEY}=${excluded ? "1" : ""}; Path=/; Max-Age=${excluded ? 31536000 : 0}; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
}

export function isAnalyticsExcluded(): boolean {
  if (typeof window === "undefined") return true;
  const preference = new URLSearchParams(window.location.search).get("analytics");
  if (preference === "off") {
    setAnalyticsExcluded(true);
    return true;
  }
  if (preference === "on") {
    setAnalyticsExcluded(false);
    return false;
  }
  if (sessionExcluded || hasAnalyticsExclusion(document.cookie)) return true;
  try {
    return window.localStorage.getItem(ANALYTICS_EXCLUSION_KEY) === "1";
  } catch {
    return false;
  }
}

export function shouldTrackAnalytics(production: boolean): boolean {
  return (
    typeof window !== "undefined" &&
    production &&
    isAnalyticsHostname(window.location.hostname) &&
    !window.navigator.webdriver &&
    !isAnalyticsExcluded()
  );
}

let beaconStarted = false;

export async function startWebAnalytics(production: boolean): Promise<void> {
  if (beaconStarted || !shouldTrackAnalytics(production)) return;
  beaconStarted = true;
  try {
    const response = await fetch("/api/analytics-config", { cache: "no-store" });
    if (!response.ok) return;
    const config = (await response.json()) as { token?: string };
    // Recheck in case the preference changed while the configuration was loading.
    if (!config.token || !shouldTrackAnalytics(production)) return;
    const script = document.createElement("script");
    script.src = "https://static.cloudflareinsights.com/beacon.min.js";
    script.defer = true;
    script.dataset["cfBeacon"] = JSON.stringify({ token: config.token });
    document.head.appendChild(script);
  } catch {
    // Analytics must never interfere with the website.
  }
}
