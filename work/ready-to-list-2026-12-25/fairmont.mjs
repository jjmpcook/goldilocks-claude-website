// One-off verification for the approved 12-hotel batch. Read-only unless --draft-retired
// is supplied. Run after a successful import from the root of goldilocks-rooms-found.
import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createClient } from "@supabase/supabase-js";

const dir = resolve("imports/hotels/ready-to-list-approved-2026-12-25");
const retired = new Map([
  ["fairmont-san-francisco", ["one-bedroom-balcony-suite"]],
  ["omni-san-francisco", ["california-suite-and-premier-two-doubles"]],
  [
    "1-hotel-brooklyn-bridge",
    ["connecting-skyline-suite-and-king", "neighboring-bridge-suite-and-king"],
  ],
  ["the-shelburne-sonesta-new-york", ["2-bedroom-terrace-apartment"]],
]);
const manifest = {
  "fairmont-san-francisco": ["san-francisco", 5, 17, 1],
  "omni-san-francisco": ["san-francisco", 2, 10, 2],
  "1-hotel-brooklyn-bridge": ["new-york", 1, 6, 2],
  "the-shelburne-sonesta-new-york": ["new-york", 2, 8, 1],
  "the-towers-at-lotte-new-york-palace": ["new-york", 6, 43, 3],
  "four-seasons-hotel-new-york": ["new-york", 3, 14, 5],
  "the-wall-street-hotel-new-york-city": ["new-york", 2, 12, 3],
  "hotel-riu-plaza-manhattan-times-square": ["new-york", 1, 1, 1],
  "1-75-paris-la-treve": ["paris", 3, 17, 2],
  "hotel-odeon-saint-germain": ["paris", 2, 11, 1],
  "hotel-square-louvois": ["paris", 1, 7, 1],
  "residence-charles-floquet": ["paris", 6, 24, 1],
};
const inputs = Object.entries(manifest).map(([slug, info]) => {
  const file = slug === "1-75-paris-la-treve"
    ? resolve("imports/hotels/la-treve-update-2026-12-25", slug + ".json")
    : resolve(dir, slug + ".json");
  const d = JSON.parse(readFileSync(file, "utf8"));
  assert.equal(d.hotel.slug, slug);
  assert(!d.onHold && !d.keepDraft);
  assert.deepEqual(
    [
      d.hotel.destinationSlug,
      d.roomOptions.length,
      d.media.length,
      d.hotel.priceLevel,
    ],
    info,
  );
  const hidden = retired.get(slug) ?? [];
  assert(!d.roomOptions.some((r) => hidden.includes(r.slug)));
  if (slug === "fairmont-san-francisco") {
    const king = d.roomOptions.find(
      (r) => r.slug === "one-bedroom-suite-king-sofa-bed",
    );
    assert.equal(king.maxOccupancy, 5);
    assert.match(king.fifthBedDetails, /rollaway/i);
  }
  if (slug === "the-towers-at-lotte-new-york-palace") {
    assert(!d.hotel.placeId);
    assert.equal(
      d.roomOptions.find((r) => r.slug === "towers-two-bedroom-corner-suite")
        .maxOccupancy,
      7,
    );
  }
  return d;
});
async function rows(q) {
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return data;
}
export async function verifyBatch(db, apply = false) {
  async function inspect() {
    const hotels = await rows(
      db
        .from("hotels")
        .select("id,destination_slug,slug,status,price_level")
        .in("slug", [...Object.keys(manifest), "argonaut-hotel"]),
    );
    assert(
      !hotels.some(
        (h) =>
          h.destination_slug === "san-francisco" &&
          h.slug === "argonaut-hotel" &&
          h.status === "published",
      ),
      "Argonaut is unexpectedly public. Review the hotel and all attached records before deployment.",
    );
    const selected = inputs.map((d) => {
      const matches = hotels.filter(
        (h) =>
          h.slug === d.hotel.slug &&
          h.destination_slug === d.hotel.destinationSlug,
      );
      assert.equal(
        matches.length,
        1,
        "Missing or duplicated listing: " + d.hotel.slug,
      );
      const h = matches[0];
      assert.equal(h.status, "published", h.slug);
      assert.equal(h.price_level, d.hotel.priceLevel, h.slug);
      return h;
    });
    const ids = selected.map((h) => h.id);
    const [rooms, media] = await Promise.all([
      rows(
        db
          .from("room_options")
          .select("id,hotel_id,slug,status,max_occupancy,fifth_bed_details")
          .in("hotel_id", ids),
      ),
      rows(
        db
          .from("hotel_media")
          .select("id,hotel_id,room_option_id,storage_path,status")
          .in("hotel_id", ids),
      ),
    ]);
    return selected.map((h, i) => {
      const d = inputs[i];
      const own = rooms.filter((r) => r.hotel_id === h.id);
      const images = media.filter((m) => m.hotel_id === h.id);
      const slugs = retired.get(h.slug) ?? [];
      const old = own.filter((r) => slugs.includes(r.slug));
      const oldPhotos = images.filter((m) =>
        old.some((r) => r.id === m.room_option_id),
      );
      const kept = own.filter(
        (r) => r.status === "published" && !slugs.includes(r.slug),
      );
      assert.deepEqual(
        kept.map((r) => r.slug).sort(),
        d.roomOptions.map((r) => r.slug).sort(),
        "Unexpected room set: " + h.slug,
      );
      for (const r of d.roomOptions) {
        const saved = kept.find((x) => x.slug === r.slug);
        assert.equal(
          saved.max_occupancy,
          r.maxOccupancy,
          h.slug + "/" + r.slug,
        );
        if (
          h.slug === "fairmont-san-francisco" &&
          r.slug === "one-bedroom-suite-king-sofa-bed"
        )
          assert.match(saved.fifth_bed_details, /rollaway/i);
      }
      for (const asset of d.media) {
        const id = asset.roomOptionSlug
          ? kept.find((r) => r.slug === asset.roomOptionSlug).id
          : null;
        assert(
          images.some(
            (m) =>
              m.storage_path === asset.storagePath &&
              m.room_option_id === id &&
              m.status === "published",
          ),
          "Missing current image: " + asset.storagePath,
        );
      }
      return {
        h,
        old,
        oldPhotos,
        live: own.filter((r) => r.status === "published").length,
      };
    });
  }
  // Validate all 12 hotels before touching the first obsolete record. Never delete storage objects.
  const before = await inspect();
  if (apply) {
    for (const { h, old, oldPhotos } of before) {
      if (!old.length) continue;
      const photos = oldPhotos.filter((m) => m.status !== "draft");
      if (photos.length) {
        const updated = await rows(
          db
            .from("hotel_media")
            .update({ status: "draft" })
            .eq("hotel_id", h.id)
            .in(
              "room_option_id",
              old.map((r) => r.id),
            )
            .in(
              "id",
              photos.map((m) => m.id),
            )
            .select("id"),
        );
        assert.equal(updated.length, photos.length);
      }
      const toHide = old.filter((r) => r.status !== "draft");
      if (toHide.length) {
        const updated = await rows(
          db
            .from("room_options")
            .update({ status: "draft" })
            .eq("hotel_id", h.id)
            .in("slug", retired.get(h.slug))
            .in(
              "id",
              toHide.map((r) => r.id),
            )
            .select("id"),
        );
        assert.equal(updated.length, toHide.length);
      }
    }
  }
  const after = apply ? await inspect() : before;
  return after.map(({ h, old, oldPhotos, live }, i) => {
    if (apply) {
      assert.equal(live, manifest[h.slug][1]);
      assert([...old, ...oldPhotos].every((r) => r.status === "draft"));
      for (const k of ["old", "oldPhotos"])
        assert.deepEqual(
          after[i][k].map((x) => x.id).sort(),
          before[i][k].map((x) => x.id).sort(),
        );
    }
    return {
      hotel: h.slug,
      live,
      retiredRooms: old.length,
      retiredMedia: oldPhotos.length,
      pending: [...old, ...oldPhotos].filter((r) => r.status !== "draft")
        .length,
    };
  });
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  assert(
    process.argv.length === 2 ||
      (process.argv.length === 3 && process.argv[2] === "--draft-retired"),
  );
  const db = createClient(
    process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
  console.table(await verifyBatch(db, process.argv[2] === "--draft-retired"));
}
