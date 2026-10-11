import { Link, createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { type FormEvent, useState } from "react";
import { z } from "zod";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import {
  submitHotelInquiry,
  type HotelInquiryInput,
} from "@/data/hotel-inquiries";
import { getPublishedListings } from "@/data/listings";
import { siteUrl } from "@/lib/seo";

const title = "Hotel booking request | Goldilocks List";
const description =
  "Request help comparing and booking one or more hotels for a family of five or more.";

export const Route = createFileRoute("/hotel-request")({
  validateSearch: z.object({
    hotels: z.string().optional().catch(undefined),
  }),
  loader: () => getPublishedListings(),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, follow" },
    ],
    links: [{ rel: "canonical", href: siteUrl("/hotel-request") }],
  }),
  component: HotelRequestPage,
});

type ExternalHotel = { key: number; name: string; url: string };

const inputClass =
  "gl-body-sm w-full rounded-sm border border-border bg-card px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-chocolate";
const labelClass = "gl-caption mb-2 block text-muted-foreground";

function textValue(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function nullableText(value: string) {
  return value || null;
}

function HotelRequestPage() {
  const { destinations, hotels } = Route.useLoaderData();
  const search = Route.useSearch();
  const submitInquiry = useServerFn(submitHotelInquiry);
  const initialSlugs = new Set(
    (search.hotels ?? "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean),
  );
  const [selectedHotelIds, setSelectedHotelIds] = useState(() =>
    hotels
      .filter((hotel) => initialSlugs.has(hotel.slug))
      .map((hotel) => hotel.id),
  );
  const [hotelToAdd, setHotelToAdd] = useState("");
  const [externalHotels, setExternalHotels] = useState<ExternalHotel[]>([]);
  const [externalHotelKey, setExternalHotelKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  const selectedHotels = selectedHotelIds.flatMap((id) => {
    const hotel = hotels.find((candidate) => candidate.id === id);
    return hotel ? [hotel] : [];
  });
  const availableHotels = hotels.filter(
    (hotel) => !selectedHotelIds.includes(hotel.id),
  );

  function addListedHotel() {
    if (!hotelToAdd || selectedHotelIds.includes(hotelToAdd)) return;
    setSelectedHotelIds((current) => [...current, hotelToAdd]);
    setHotelToAdd("");
  }

  function addExternalHotel() {
    setExternalHotels((current) => [
      ...current,
      { key: externalHotelKey, name: "", url: "" },
    ]);
    setExternalHotelKey((current) => current + 1);
  }

  function updateExternalHotel(
    key: number,
    field: "name" | "url",
    value: string,
  ) {
    setExternalHotels((current) =>
      current.map((hotel) =>
        hotel.key === key ? { ...hotel, [field]: value } : hotel,
      ),
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const form = new FormData(event.currentTarget);
    const externalChoices = externalHotels
      .map((hotel) => ({
        name: hotel.name.trim(),
        url: nullableText(hotel.url.trim()),
      }))
      .filter((hotel) => hotel.name);
    const minimumBeds = textValue(form, "minimumBeds");
    const payload: HotelInquiryInput = {
      fullName: textValue(form, "fullName"),
      email: textValue(form, "email"),
      phone: nullableText(textValue(form, "phone")),
      preferredContact: textValue(
        form,
        "preferredContact",
      ) as HotelInquiryInput["preferredContact"],
      checkIn: nullableText(textValue(form, "checkIn")),
      checkOut: nullableText(textValue(form, "checkOut")),
      datesFlexible: form.get("datesFlexible") === "on",
      adults: Number(textValue(form, "adults")),
      children: Number(textValue(form, "children")),
      childrenAges: nullableText(textValue(form, "childrenAges")),
      rooms: Number(textValue(form, "rooms")),
      minimumBeds: minimumBeds ? Number(minimumBeds) : null,
      bedConfiguration: textValue(form, "bedConfiguration"),
      connectingPreference: textValue(
        form,
        "connectingPreference",
      ) as HotelInquiryInput["connectingPreference"],
      nightlyBudget: nullableText(textValue(form, "nightlyBudget")),
      notes: nullableText(textValue(form, "notes")),
      hotelIds: selectedHotelIds,
      externalHotels: externalChoices,
      openToSuggestions: form.get("openToSuggestions") === "on",
      sourcePath: nullableText(
        `${window.location.pathname}${window.location.search}`,
      ),
      website: textValue(form, "website"),
    };

    setSubmitting(true);
    try {
      const result = await submitInquiry({ data: payload });
      setReference(result.reference);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Your request could not be sent. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="wes bg-cream">
      <SiteHeader destinations={destinations} planCtaVariant="secondary" />
      <main>
        <section className="section-pad px-6 pt-36 md:pt-40">
          <div className="mx-auto max-w-5xl">
            <p className="gl-section-label text-goldenrod-ink">Hotel request</p>
            <h1 className="gl-title mt-5 max-w-3xl text-foreground">
              Tell me what needs to fit
            </h1>
            <p className="gl-body mt-6 max-w-2xl text-foreground">
              Share your dates, family setup and the hotels you are considering.
              I will confirm the exact room options and booking benefits before
              anything is reserved.
            </p>
          </div>
        </section>

        {reference ? (
          <section className="px-6 pb-24 md:pb-32">
            <div className="mx-auto max-w-3xl rounded-md border border-border bg-card p-8 text-center md:p-12">
              <p className="gl-section-label text-goldenrod-ink">
                Request received
              </p>
              <h2 className="gl-heading mt-4 text-foreground">
                I’ll review the room details next.
              </h2>
              <p className="gl-body mt-5 text-foreground">
                Your reference is <strong>{reference}</strong>. I’ll follow up
                using your preferred contact method.
              </p>
              <Link
                to="/book"
                className="gl-caption mt-7 inline-block border-b border-current text-chocolate transition-colors hover:text-ember"
              >
                Continue browsing hotels →
              </Link>
            </div>
          </section>
        ) : (
          <form onSubmit={handleSubmit} className="px-6 pb-24 md:pb-32">
            <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
              <div className="space-y-10">
                <fieldset className="rounded-md border border-border bg-card p-6 md:p-8">
                  <legend className="gl-heading-sm px-2 text-foreground">
                    Your details
                  </legend>
                  <div className="mt-3 grid gap-6 md:grid-cols-2">
                    <label>
                      <span className={labelClass}>Name *</span>
                      <input
                        name="fullName"
                        autoComplete="name"
                        required
                        className={inputClass}
                      />
                    </label>
                    <label>
                      <span className={labelClass}>Email *</span>
                      <input
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        className={inputClass}
                      />
                    </label>
                    <label>
                      <span className={labelClass}>Phone</span>
                      <input
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        className={inputClass}
                      />
                    </label>
                    <label>
                      <span className={labelClass}>Preferred contact *</span>
                      <select
                        name="preferredContact"
                        defaultValue="email"
                        className={inputClass}
                      >
                        <option value="email">Email</option>
                        <option value="text">Text message</option>
                        <option value="phone">Phone call</option>
                      </select>
                    </label>
                  </div>
                </fieldset>

                <fieldset className="rounded-md border border-border bg-card p-6 md:p-8">
                  <legend className="gl-heading-sm px-2 text-foreground">
                    The stay
                  </legend>
                  <div className="mt-3 grid gap-6 md:grid-cols-2">
                    <label>
                      <span className={labelClass}>Check-in</span>
                      <input
                        name="checkIn"
                        type="date"
                        className={inputClass}
                      />
                    </label>
                    <label>
                      <span className={labelClass}>Check-out</span>
                      <input
                        name="checkOut"
                        type="date"
                        className={inputClass}
                      />
                    </label>
                    <label className="md:col-span-2 flex items-center gap-3">
                      <input
                        name="datesFlexible"
                        type="checkbox"
                        className="h-4 w-4"
                      />
                      <span className="gl-body-sm text-foreground">
                        My dates are flexible or not decided yet
                      </span>
                    </label>
                    <label>
                      <span className={labelClass}>Adults *</span>
                      <input
                        name="adults"
                        type="number"
                        min="1"
                        max="20"
                        defaultValue="2"
                        required
                        className={inputClass}
                      />
                    </label>
                    <label>
                      <span className={labelClass}>Children *</span>
                      <input
                        name="children"
                        type="number"
                        min="0"
                        max="20"
                        defaultValue="3"
                        required
                        className={inputClass}
                      />
                    </label>
                    <label className="md:col-span-2">
                      <span className={labelClass}>
                        Children’s ages at travel
                      </span>
                      <input
                        name="childrenAges"
                        placeholder="For example: 12, 9 and 6"
                        className={inputClass}
                      />
                    </label>
                  </div>
                </fieldset>

                <fieldset className="rounded-md border border-border bg-card p-6 md:p-8">
                  <legend className="gl-heading-sm px-2 text-foreground">
                    Hotels to compare
                  </legend>
                  <div className="mt-3 space-y-4">
                    {selectedHotels.map((hotel) => (
                      <div
                        key={hotel.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-border bg-cream px-4 py-3"
                      >
                        <div>
                          <p className="gl-body-sm text-foreground">
                            {hotel.name}
                          </p>
                          <p className="gl-caption mt-1 text-muted-foreground">
                            {hotel.destinationName} · {hotel.neighborhood}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedHotelIds((current) =>
                              current.filter((id) => id !== hotel.id),
                            )
                          }
                          className="gl-caption border-b border-current text-chocolate hover:text-ember"
                        >
                          Remove
                        </button>
                      </div>
                    ))}

                    {availableHotels.length > 0 && (
                      <div className="flex flex-col gap-3 sm:flex-row">
                        <label className="min-w-0 flex-1">
                          <span className={labelClass}>
                            Add a hotel from the list
                          </span>
                          <select
                            value={hotelToAdd}
                            onChange={(event) =>
                              setHotelToAdd(event.target.value)
                            }
                            className={inputClass}
                          >
                            <option value="">Choose a hotel</option>
                            {availableHotels.map((hotel) => (
                              <option key={hotel.id} value={hotel.id}>
                                {hotel.name} — {hotel.destinationName}
                              </option>
                            ))}
                          </select>
                        </label>
                        <button
                          type="button"
                          onClick={addListedHotel}
                          disabled={!hotelToAdd}
                          className="secondary-cta self-end disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          Add hotel
                        </button>
                      </div>
                    )}

                    {externalHotels.map((hotel, index) => (
                      <div
                        key={hotel.key}
                        className="rounded-sm border border-border p-4"
                      >
                        <div className="grid gap-4 md:grid-cols-2">
                          <label>
                            <span className={labelClass}>
                              Other hotel {index + 1}
                            </span>
                            <input
                              value={hotel.name}
                              onChange={(event) =>
                                updateExternalHotel(
                                  hotel.key,
                                  "name",
                                  event.target.value,
                                )
                              }
                              placeholder="Hotel name"
                              className={inputClass}
                            />
                          </label>
                          <label>
                            <span className={labelClass}>
                              Hotel link, if available
                            </span>
                            <input
                              value={hotel.url}
                              onChange={(event) =>
                                updateExternalHotel(
                                  hotel.key,
                                  "url",
                                  event.target.value,
                                )
                              }
                              type="url"
                              placeholder="https://"
                              className={inputClass}
                            />
                          </label>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setExternalHotels((current) =>
                              current.filter(
                                (entry) => entry.key !== hotel.key,
                              ),
                            )
                          }
                          className="gl-caption mt-3 border-b border-current text-chocolate hover:text-ember"
                        >
                          Remove
                        </button>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={addExternalHotel}
                      className="gl-caption border-b border-current text-chocolate hover:text-ember"
                    >
                      Add a hotel not on the list →
                    </button>
                    <label className="flex items-start gap-3">
                      <input
                        name="openToSuggestions"
                        type="checkbox"
                        className="mt-1 h-4 w-4"
                      />
                      <span className="gl-body-sm text-foreground">
                        I’m open to other hotel recommendations
                      </span>
                    </label>
                  </div>
                </fieldset>

                <fieldset className="rounded-md border border-border bg-card p-6 md:p-8">
                  <legend className="gl-heading-sm px-2 text-foreground">
                    Room fit
                  </legend>
                  <div className="mt-3 grid gap-6 md:grid-cols-2">
                    <label>
                      <span className={labelClass}>Rooms needed *</span>
                      <input
                        name="rooms"
                        type="number"
                        min="1"
                        max="10"
                        defaultValue="1"
                        required
                        className={inputClass}
                      />
                    </label>
                    <label>
                      <span className={labelClass}>Minimum number of beds</span>
                      <input
                        name="minimumBeds"
                        type="number"
                        min="1"
                        max="20"
                        className={inputClass}
                      />
                    </label>
                    <label className="md:col-span-2">
                      <span className={labelClass}>Bed setup needed *</span>
                      <input
                        name="bedConfiguration"
                        required
                        placeholder="For example: one king, two queens and no sofa bed"
                        className={inputClass}
                      />
                    </label>
                    <label>
                      <span className={labelClass}>Connecting rooms</span>
                      <select
                        name="connectingPreference"
                        defaultValue="preferred"
                        className={inputClass}
                      >
                        <option value="required">Required</option>
                        <option value="preferred">Preferred</option>
                        <option value="not_needed">Not needed</option>
                        <option value="unsure">Not sure</option>
                      </select>
                    </label>
                    <label>
                      <span className={labelClass}>
                        Approximate nightly budget
                      </span>
                      <input
                        name="nightlyBudget"
                        placeholder="For example: $900–$1,200"
                        className={inputClass}
                      />
                    </label>
                    <label className="md:col-span-2">
                      <span className={labelClass}>
                        Anything else I should know?
                      </span>
                      <textarea name="notes" rows={5} className={inputClass} />
                    </label>
                  </div>
                </fieldset>

                <div className="hidden" aria-hidden="true">
                  <label>
                    Website
                    <input name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="gl-body-sm rounded-sm border border-orange bg-card p-4 text-foreground"
                  >
                    {error}{" "}
                    <a
                      href="mailto:justine.cook@fora.travel?subject=Hotel%20request"
                      className="border-b border-current text-chocolate"
                    >
                      Email Justine instead →
                    </a>
                  </p>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="primary-cta disabled:opacity-60"
                  >
                    {submitting ? "Sending…" : "Send my hotel request"}
                  </button>
                  <p className="gl-body-sm mt-3 max-w-xl text-muted-foreground">
                    By submitting, you agree that Justine may contact you about
                    this request.
                  </p>
                </div>
              </div>

              <aside className="h-fit rounded-md border border-border bg-blush p-6 lg:sticky lg:top-28">
                <p className="gl-section-label text-goldenrod-ink">
                  What happens next
                </p>
                <ol className="gl-body-sm mt-5 list-decimal space-y-4 pl-5 text-foreground">
                  <li>
                    I review every hotel and room configuration in one request.
                  </li>
                  <li>
                    I confirm availability, exact occupancy and where everyone
                    sleeps.
                  </li>
                  <li>
                    You receive the best-fit choices and any preferred-partner
                    benefits.
                  </li>
                </ol>
                <p className="gl-body-sm mt-6 border-t border-border pt-5 text-muted-foreground">
                  Nothing is booked until you approve it.
                </p>
              </aside>
            </div>
          </form>
        )}
      </main>
      <SiteFooter destinations={destinations} />
    </div>
  );
}
