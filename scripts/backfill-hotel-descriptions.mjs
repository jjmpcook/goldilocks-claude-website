// Narrow description update, independent of hotel/room/media import scripts.
// Dry run: node --env-file=.env scripts/backfill-hotel-descriptions.mjs
// Apply:   node --env-file=.env scripts/backfill-hotel-descriptions.mjs --apply
import { readFile } from "node:fs/promises";
import { createClient } from "@supabase/supabase-js";

const entries = JSON.parse(
  await readFile(new URL("../imports/hotel-descriptions-2026-12-03.json", import.meta.url), "utf8"),
);
const apply = process.argv.includes("--apply");
const client = createClient(
  process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL,
  apply ? process.env.SUPABASE_SERVICE_ROLE_KEY : process.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } },
);

// Check the complete batch before any writes. Never replace a new description
// another editor has added since the audit, or change a hotel's publication state.
const pending = [];
for (const entry of entries) {
  if (!entry.description?.trim() || !entry.sourceUrl?.startsWith("https://")) {
    throw new Error(`Missing description or official source: ${entry.slug}`);
  }
  const { data, error } = await client
    .from("hotels")
    .select("id,slug,status,description")
    .eq("slug", entry.slug)
    .single();
  if (error) throw error;
  if (data.status !== "published") throw new Error(`Hotel no longer published: ${entry.slug}`);
  if (data.description === entry.description) {
    console.log(`Already updated: ${entry.slug}`);
    continue;
  }
  if (data.description !== entry.previousDescription) {
    throw new Error(`Description changed since audit: ${entry.slug}`);
  }
  pending.push({ entry, hotel: data });
}

for (const { entry, hotel } of pending) {
  if (!apply) {
    console.log(`Would update: ${entry.slug}`);
    continue;
  }
  let query = client.from("hotels").update({ description: entry.description }).eq("id", hotel.id);
  query = query.eq("status", "published");
  query =
    hotel.description === null
      ? query.is("description", null)
      : query.eq("description", hotel.description);
  const { data, error } = await query.select("slug,description").single();
  if (error) throw error;
  if (data.description !== entry.description) throw new Error(`Verification failed: ${entry.slug}`);
  console.log(`Updated and verified: ${data.slug}`);
}
console.log(`${apply ? "Applied" : "Dry run"}: ${pending.length} description(s).`);
