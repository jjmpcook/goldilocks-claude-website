export const ANALYTICS_EXCLUSION_KEY = "gl_analytics_excluded";

export function isAnalyticsHostname(hostname: string): boolean {
  return hostname === "goldilockslist.com" || hostname === "www.goldilockslist.com";
}

export function hasAnalyticsExclusion(cookie: string): boolean {
  return cookie.split(";").some((part) => part.trim() === `${ANALYTICS_EXCLUSION_KEY}=1`);
}

// Preserve the existing Cloudflare setting: do not collect EU visitor RUM data.
const EU_COUNTRIES = new Set([
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
]);

export function allowsWebAnalyticsCountry(country: string | undefined): boolean {
  // Missing geolocation (including local previews) must not bypass the EU exclusion.
  return !!country && country !== "XX" && country !== "T1" && !EU_COUNTRIES.has(country);
}

export function allowsAnalyticsRequest(request: Request): boolean {
  const url = new URL(request.url);
  return (
    isAnalyticsHostname(url.hostname) &&
    url.searchParams.get("analytics") !== "off" &&
    !hasAnalyticsExclusion(request.headers.get("cookie") ?? "")
  );
}
