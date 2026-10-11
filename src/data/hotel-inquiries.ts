import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const optionalText = (maximum: number) =>
  z.string().trim().max(maximum).nullable();

const externalHotelSchema = z.object({
  name: z.string().trim().min(1).max(160),
  url: z.string().trim().url().max(500).nullable(),
});

export const hotelInquirySchema = z
  .object({
    fullName: z.string().trim().min(2).max(160),
    email: z.string().trim().email().max(254),
    phone: optionalText(50),
    preferredContact: z.enum(["email", "phone", "text"]),
    checkIn: z.string().date().nullable(),
    checkOut: z.string().date().nullable(),
    datesFlexible: z.boolean(),
    adults: z.number().int().min(1).max(20),
    children: z.number().int().min(0).max(20),
    childrenAges: optionalText(160),
    rooms: z.number().int().min(1).max(10),
    minimumBeds: z.number().int().min(1).max(20).nullable(),
    bedConfiguration: z.string().trim().min(2).max(500),
    connectingPreference: z.enum([
      "required",
      "preferred",
      "not_needed",
      "unsure",
    ]),
    nightlyBudget: optionalText(120),
    notes: optionalText(2_000),
    hotelIds: z.array(z.string().uuid()).max(10),
    externalHotels: z.array(externalHotelSchema).max(10),
    openToSuggestions: z.boolean(),
    sourcePath: optionalText(500),
    website: z.string().max(200),
  })
  .superRefine((value, context) => {
    if (value.checkIn && value.checkOut && value.checkOut <= value.checkIn) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["checkOut"],
        message: "Check-out must be after check-in.",
      });
    }

    if (
      !value.hotelIds.length &&
      !value.externalHotels.length &&
      !value.openToSuggestions
    ) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["hotelIds"],
        message:
          "Choose a hotel, add one not on the list, or ask for recommendations.",
      });
    }
  });

export type HotelInquiryInput = z.infer<typeof hotelInquirySchema>;

type InquiryRpcResult = PromiseLike<{
  data: unknown;
  error: { message: string } | null;
}>;

type InquiryRpcClient = {
  rpc: (name: string, arguments_: Record<string, unknown>) => InquiryRpcResult;
};

export const submitHotelInquiry = createServerFn({ method: "POST" })
  .validator(hotelInquirySchema)
  .handler(async ({ data }) => {
    // A hidden field catches basic form bots without recording their payload.
    if (data.website) {
      return { ok: true as const, reference: "RECEIVED" };
    }

    const { supabase } = await import("@/integrations/supabase/client");
    const client = supabase as unknown as InquiryRpcClient;
    const hotels = [
      ...data.hotelIds.map((hotelId) => ({ hotel_id: hotelId })),
      ...data.externalHotels.map((hotel) => ({
        hotel_name: hotel.name,
        hotel_url: hotel.url,
      })),
    ];
    const payload = {
      full_name: data.fullName,
      email: data.email,
      phone: data.phone,
      preferred_contact: data.preferredContact,
      check_in: data.checkIn,
      check_out: data.checkOut,
      dates_flexible: data.datesFlexible,
      adults: data.adults,
      children: data.children,
      children_ages: data.childrenAges,
      rooms: data.rooms,
      minimum_beds: data.minimumBeds,
      bed_configuration: data.bedConfiguration,
      connecting_preference: data.connectingPreference,
      nightly_budget: data.nightlyBudget,
      notes: data.notes,
      open_to_suggestions: data.openToSuggestions,
      source_path: data.sourcePath,
      hotels,
    };
    const { data: inquiryId, error } = await client.rpc(
      "submit_hotel_inquiry",
      {
        payload,
      },
    );

    if (error || typeof inquiryId !== "string") {
      console.error(
        "[Hotel inquiry] Supabase submission failed:",
        error?.message ?? "No ID",
      );
      throw new Error(
        "Your request could not be sent. Please try again or email Justine.",
      );
    }

    return {
      ok: true as const,
      reference: inquiryId.slice(0, 8).toUpperCase(),
    };
  });
