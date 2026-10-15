import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { type FormEvent, useState } from "react";
import { z } from "zod";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getPublishedDestinations } from "@/data/listings";
import { siteUrl } from "@/lib/seo";

const unsubscribeInput = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(320),
  website: z.string().max(0).optional(),
});

const unsubscribeSearch = z.object({
  email: z.string().optional().catch(undefined),
});

const submitUnsubscribe = createServerFn({ method: "POST" })
  .validator(unsubscribeInput)
  .handler(async ({ data }) => {
    if (data.website) return { ok: true };

    const supabaseUrl =
      process.env["SUPABASE_URL"] ?? process.env["VITE_SUPABASE_URL"];
    const serviceRoleKey = process.env["SUPABASE_SERVICE_ROLE_KEY"];
    const publishableKey =
      process.env["SUPABASE_PUBLISHABLE_KEY"] ??
      process.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
    const supabaseKey = serviceRoleKey ?? publishableKey;

    if (!supabaseUrl || !supabaseKey) {
      throw new Error("Email preferences are temporarily unavailable.");
    }

    const headers: Record<string, string> = {
      apikey: supabaseKey,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    };

    if (
      !supabaseKey.startsWith("sb_publishable_") &&
      !supabaseKey.startsWith("sb_secret_")
    ) {
      headers["Authorization"] = `Bearer ${supabaseKey}`;
    }

    const response = await fetch(`${supabaseUrl}/rest/v1/email_opt_outs`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        email: data.email.trim().toLowerCase(),
        source: "website-unsubscribe",
        requested_at: new Date().toISOString(),
      }),
    });

    // A duplicate means this address is already opted out, which is success
    // from the visitor's perspective.
    if (!response.ok && response.status !== 409) {
      console.error(
        "[unsubscribe] Supabase rejected the opt-out request",
        response.status,
      );
      throw new Error("Email preferences are temporarily unavailable.");
    }

    return { ok: true };
  });

const title = "Unsubscribe | Goldilocks List";
const description = "Opt out of Goldilocks List marketing and journal emails.";
const pageUrl = siteUrl("/unsubscribe");

export const Route = createFileRoute("/unsubscribe")({
  validateSearch: unsubscribeSearch,
  loader: () => getPublishedDestinations(),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, follow" },
    ],
    links: [{ rel: "canonical", href: pageUrl }],
  }),
  component: UnsubscribePage,
});

function UnsubscribePage() {
  const destinations = Route.useLoaderData();
  const search = Route.useSearch();
  const [email, setEmail] = useState(search.email ?? "");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const form = new FormData(event.currentTarget);

    try {
      await submitUnsubscribe({
        data: {
          email,
          website: String(form.get("website") ?? ""),
        },
      });
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error && error.message.includes("valid email")
          ? error.message
          : "We couldn't update your email preferences just now. Please try again or email Justine directly.",
      );
    }
  }

  return (
    <div className="wes min-h-screen bg-cream">
      <SiteHeader destinations={destinations} planCtaVariant="secondary" />

      <main className="px-6 pt-36 pb-24 md:pt-40 md:pb-32">
        <section className="mx-auto max-w-[760px] border border-border bg-card px-6 py-12 md:px-14 md:py-16">
          {status === "success" ? (
            <div aria-live="polite" className="mx-auto max-w-xl text-center">
              <p className="gl-section-label text-muted-foreground">
                Email preferences updated
              </p>
              <h1 className="gl-title mt-5 text-foreground">
                You&apos;re opted out.
              </h1>
              <p className="gl-body mt-6 text-muted-foreground">
                Goldilocks List will no longer send marketing or journal emails
                to{" "}
                <strong className="font-medium text-foreground">
                  {email.trim().toLowerCase()}
                </strong>
                . It may take a short time for every email system to update.
              </p>
              <p className="gl-body-sm mt-4 text-muted-foreground">
                Necessary messages about a trip you requested or already booked
                are not affected.
              </p>
              <Link
                to="/"
                className="gl-caption mt-9 inline-block border-b border-chocolate pb-1 text-chocolate transition-colors hover:border-ember hover:text-ember"
              >
                Return to Goldilocks List →
              </Link>
            </div>
          ) : (
            <div className="mx-auto max-w-xl">
              <p className="gl-section-label text-muted-foreground">
                Email preferences
              </p>
              <h1 className="gl-title mt-5 text-foreground">
                Unsubscribe from Goldilocks List emails
              </h1>
              <p className="gl-body mt-6 text-muted-foreground">
                Enter the address that receives Goldilocks List updates. We&apos;ll
                stop sending marketing and journal emails to that address.
              </p>

              <form onSubmit={handleSubmit} className="mt-10" noValidate>
                <label
                  htmlFor="unsubscribe-email"
                  className="gl-caption block text-foreground"
                >
                  Email address
                </label>
                <input
                  id="unsubscribe-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-describedby="unsubscribe-note"
                  aria-invalid={status === "error"}
                  className="mt-3 w-full border border-border bg-cream px-4 py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ember"
                  placeholder="you@example.com"
                />

                <div
                  className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
                  aria-hidden="true"
                >
                  <label htmlFor="unsubscribe-website">Website</label>
                  <input
                    id="unsubscribe-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {status === "error" && (
                  <p
                    id="unsubscribe-error"
                    role="alert"
                    className="gl-body-sm mt-3 text-ember"
                  >
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="primary-cta mt-6 disabled:cursor-wait disabled:opacity-60"
                >
                  {status === "submitting" ? "Updating…" : "Unsubscribe"}
                </button>

                <p
                  id="unsubscribe-note"
                  className="gl-body-sm mt-6 text-muted-foreground"
                >
                  Your address is kept on a suppression list only so this
                  request can continue to be honored. Necessary messages about
                  an active travel inquiry or booking may still be sent.
                </p>
                <p className="gl-body-sm mt-4 text-muted-foreground">
                  Need help?{" "}
                  <a
                    href="mailto:justine.cook@fora.travel?subject=Email%20opt-out%20help"
                    className="text-gold-deep underline decoration-current underline-offset-4 transition-colors hover:text-ember"
                  >
                    Email Justine
                  </a>
                  .
                </p>
              </form>
            </div>
          )}
        </section>
      </main>

      <SiteFooter destinations={destinations} />
    </div>
  );
}
