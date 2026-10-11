export const INTAKE_FORM_URL =
  "https://secure.foratravel.com/intake/goldilocks-travel/288Mcmr5XY";

export const HOTEL_PAGE_PRIMARY_LABEL = "Book this hotel with me";

export function emailHref(subject?: string) {
  const base = "mailto:justine.cook@fora.travel";
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}
