import { z } from "zod";

// Shared by the existing import interface and its focused tests. Omitted values
// preserve existing DB classifications; explicit null clears an unverified count.
export const roomLayoutSchema = z.object({
  enclosedBedrooms: z.number().int().min(0).max(50).nullable().optional(),
  additionalSleepingSpaces: z.number().int().min(0).max(50).nullable().optional(),
  connectionGuarantee: z.enum(["guaranteed", "request_only", "unknown"]).optional(),
  sleepingArrangement: z.string().trim().min(1).nullable().optional(),
});

export function roomLayoutColumns(room) {
  return Object.fromEntries(
    [
      ["enclosed_bedrooms", room.enclosedBedrooms],
      ["additional_sleeping_spaces", room.additionalSleepingSpaces],
      ["connection_guarantee", room.connectionGuarantee],
      ["sleeping_arrangement", room.sleepingArrangement],
    ].filter(([, value]) => value !== undefined),
  );
}
