// Read-only. Uses the same public access as the website; never imports or migrates.
// node --env-file=.env scripts/review-room-layouts.mjs [output.json]
import { writeFile } from "node:fs/promises";
import { createClient } from "@supabase/supabase-js";

const url = process.env.VITE_SUPABASE_URL ?? process.env.SUPABASE_URL;
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? process.env.SUPABASE_PUBLISHABLE_KEY;
if (!url || !key) throw new Error("Supabase URL and publishable key required");
const client = createClient(url, key, { auth: { persistSession: false } });
const rooms = [];
for (let offset = 0; ; offset += 1000) {
  const { data, error } = await client
    .from("room_options")
    .select("*,hotels!inner(name,slug,status)")
    .eq("status", "published")
    .eq("hotels.status", "published")
    .order("id")
    .range(offset, offset + 999);
  if (error) throw error;
  rooms.push(...data);
  if (data.length < 1000) break;
}
const review = rooms.flatMap((room) => {
  const reasons = [];
  if (room.enclosed_bedrooms == null) reasons.push("Enclosed bedroom count not verified");
  if (room.enclosed_bedrooms === 1 && room.additional_sleeping_spaces == null)
    reasons.push("Additional sleeping spaces not verified");
  if (room.connecting_status === "unknown") reasons.push("Physical connection not verified");
  if (
    room.connecting_status === "connecting" &&
    (!room.connection_guarantee || room.connection_guarantee === "unknown")
  )
    reasons.push("Booking guarantee not verified");
  return reasons.length
    ? [
        {
          hotel: room.hotels.name,
          hotelSlug: room.hotels.slug,
          room: room.room_type,
          roomSlug: room.slug,
          maxOccupancy: room.max_occupancy,
          connectingStatus: room.connecting_status,
          reasons,
        },
      ]
    : [];
});
const result =
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      note: "Read-only snapshot of published data. The pending migration resolves the Science Family Suite; all other missing facts require source review.",
      totalRooms: rooms.length,
      needsReview: review.length,
      rooms: review,
    },
    null,
    2,
  ) + "\n";
if (process.argv[2]) {
  await writeFile(process.argv[2], result);
  console.log(
    `${review.length} of ${rooms.length} published room options need review. Saved ${process.argv[2]}`,
  );
} else process.stdout.write(result);
