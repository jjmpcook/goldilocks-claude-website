import { z } from "zod";

const text = z.string().trim().min(1);

// One place people sleep. Fill only from the hotel's own wording, floor plan or brochure.
export const sleepingSpaceSchema = z.object({
  name: text,
  note: text.nullable().optional(),
  beds: z.array(text).default([]),
  bedsAlt: z.array(text).optional(),
  extraBeds: z.array(text).optional(),
  bathroom: text.nullable().optional(),
  detail: text.nullable().optional(),
  connectsToNext: z.boolean().optional(),
});

// Shared by the existing import interface and its focused tests. Omitted values
// preserve existing DB classifications; explicit null clears an unverified count.
export const roomLayoutSchema = z.object({
  enclosedBedrooms: z.number().int().min(0).max(50).nullable().optional(),
  additionalSleepingSpaces: z.number().int().min(0).max(50).nullable().optional(),
  connectionGuarantee: z.enum(["guaranteed", "request_only", "unknown"]).optional(),
  sleepingArrangement: z.string().trim().min(1).nullable().optional(),
  bathroomSummary: text.nullable().optional(),
  sleepingSpaces: z.array(sleepingSpaceSchema).min(1).nullable().optional(),
});

export function roomLayoutColumns(room) {
  return Object.fromEntries(
    [
      ["enclosed_bedrooms", room.enclosedBedrooms],
      ["additional_sleeping_spaces", room.additionalSleepingSpaces],
      ["connection_guarantee", room.connectionGuarantee],
      ["sleeping_arrangement", room.sleepingArrangement],
      ["bathroom_summary", room.bathroomSummary],
      ["sleeping_spaces", room.sleepingSpaces],
    ].filter(([, value]) => value !== undefined),
  );
}
