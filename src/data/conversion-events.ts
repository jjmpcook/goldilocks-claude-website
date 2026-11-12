import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";

import { allowsAnalyticsRequest } from "@/lib/analytics-policy";

export const conversionEventNames = [
  "portal_page_viewed",
  "planning_intake_clicked",
  "portal_register_clicked",
  "portal_signin_clicked",
  "newsletter_signup_viewed",
] as const;

const conversionEventSchema = z.object({
  eventName: z.enum(conversionEventNames),
  sourcePath: z.string().trim().min(1).max(500),
  hotelSlug: z.string().trim().max(160).nullable(),
  destinationSlug: z.string().trim().max(160).nullable(),
});

export type ConversionEventName = (typeof conversionEventNames)[number];

export const recordConversionEvent = createServerFn({ method: "POST" })
  .validator(conversionEventSchema)
  .handler(async ({ data }) => {
    if (!import.meta.env.PROD || !allowsAnalyticsRequest(getRequest())) {
      return { ok: false as const };
    }
    const supabaseUrl = process.env["SUPABASE_URL"] ?? process.env["VITE_SUPABASE_URL"];
    const serviceRoleKey = process.env["SUPABASE_SERVICE_ROLE_KEY"];

    // Analytics must never interrupt a visitor's booking or planning path.
    if (!supabaseUrl || !serviceRoleKey) return { ok: false as const };

    const response = await fetch(`${supabaseUrl}/rest/v1/conversion_events`, {
      method: "POST",
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        event_name: data.eventName,
        source_path: data.sourcePath,
        hotel_slug: data.hotelSlug,
        destination_slug: data.destinationSlug,
      }),
    });

    return { ok: response.ok as boolean };
  });
