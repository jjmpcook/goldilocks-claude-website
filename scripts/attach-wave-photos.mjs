// Add photo entries to each hotel file in a wave, based on the images dropped into
// imports/hotels/<wave>/media/<hotel-slug>/. Only adds entries for new files; never
// removes or changes entries already in a hotel file.
//
//   npm run photos:attach -- --dir imports/hotels/wave-1          (adds entries)
//   npm run photos:attach -- --dir imports/hotels/wave-1 --check  (lists what it would add)
//
// Name the files so the script knows what each one shows:
//   hotel.jpg, hotel-2.jpg ...          -> hotel photo (the first becomes the listing picture)
//   room.jpg                            -> photo of the hotel's first (largest) room
//   room-<room-slug>.jpg                -> photo of that room (slug as in the hotel file)
//   floorplan.jpg / floorplan-<slug>.pdf -> floor plan
// Supported types: .jpg .jpeg .png .webp (and .pdf for floor plans).
// Optional credit.txt in the folder sets the photo credit for that hotel's new photos.
// Captions (what each photo shows) are written by hand in the hotel file afterwards.

import { readdir, readFile, writeFile } from "node:fs/promises";
import { extname, join, resolve } from "node:path";
import process from "node:process";

const args = process.argv.slice(2);
let dir = "imports/hotels/wave-1";
let check = false;
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === "--dir") dir = args[++i];
  else if (args[i] === "--check") check = true;
  else {
    process.stderr.write(`Unknown argument: ${args[i]}\n`);
    process.exit(1);
  }
}

const IMAGE = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const folder = resolve(dir);
const files = (await readdir(folder))
  .filter((n) => n.endsWith(".json") && !n.startsWith("_"))
  .sort();
const withPhoto = [];
const without = [];

for (const name of files) {
  const path = join(folder, name);
  const data = JSON.parse(await readFile(path, "utf8"));
  const slug = data.hotel.slug;
  const rooms = data.roomOptions ?? [];
  data.media = data.media ?? [];
  const known = new Set(data.media.map((m) => m.storagePath));

  let images = [];
  try {
    images = (await readdir(join(folder, "media", slug)))
      .filter((f) => !f.startsWith(".") && f !== "credit.txt")
      // "hotel.jpg" before "hotel-2.jpg", so the unnumbered photo becomes the listing picture
      .sort((a, b) =>
        a
          .replace(/\.[^.]+$/, "")
          .localeCompare(b.replace(/\.[^.]+$/, ""), undefined, { numeric: true }),
      );
  } catch {
    // no media folder yet
  }

  // Optional media/<hotel-slug>/credit.txt, e.g. "Photo courtesy of Pavillon de la Reine",
  // is saved as the credit on every new photo for that hotel.
  let credit = null;
  try {
    credit = (await readFile(join(folder, "media", slug, "credit.txt"), "utf8")).trim() || null;
  } catch {
    // no credit file
  }

  const added = [];
  for (const file of images) {
    const ext = extname(file).toLowerCase();
    const base = file.slice(0, -ext.length).toLowerCase();
    let kind;
    let roomOptionSlug = null;
    if (base.startsWith("floorplan") || base.startsWith("floor-plan")) {
      if (!IMAGE.has(ext) && ext !== ".pdf") continue;
      kind = "floor_plan";
      const rest = base.replace(/^floor-?plan-?/, "");
      roomOptionSlug = rooms.find((r) => r.slug === rest)?.slug ?? rooms[0]?.slug ?? null;
    } else if (base.startsWith("room")) {
      if (!IMAGE.has(ext)) continue;
      kind = "room_photo";
      const rest = base.replace(/^room-?/, "").replace(/-\d+$/, "");
      roomOptionSlug = rooms.find((r) => r.slug === rest)?.slug ?? rooms[0]?.slug ?? null;
    } else if (base.startsWith("hotel")) {
      if (!IMAGE.has(ext)) continue;
      kind = "hotel_photo";
    } else {
      process.stderr.write(
        `  ${slug}: skipped ${file} (name must start with hotel, room or floorplan)\n`,
      );
      continue;
    }

    const storagePath = `hotels/${slug}/${file.toLowerCase().replace(/[^a-z0-9.-]+/g, "-")}`;
    if (known.has(storagePath)) continue;
    const room = rooms.find((r) => r.slug === roomOptionSlug);
    const what =
      kind === "hotel_photo"
        ? "the hotel"
        : kind === "floor_plan"
          ? `floor plan of the ${room?.roomType}`
          : `the ${room?.roomType}`;
    const order = 10 * (data.media.filter((m) => m.kind === kind).length + 1);
    data.media.push({
      kind,
      file: `media/${slug}/${file}`,
      storagePath,
      altText: `${data.hotel.name}: ${what}`,
      caption: null,
      credit,
      roomOptionSlug: kind === "hotel_photo" ? null : roomOptionSlug,
      sortOrder: order,
      lastVerifiedAt: null,
    });
    known.add(storagePath);
    added.push(
      `${file} -> ${kind}${roomOptionSlug && kind !== "hotel_photo" ? ` (${roomOptionSlug})` : ""}`,
    );
  }

  if (added.length) {
    process.stdout.write(`${name}\n  + ${added.join("\n  + ")}\n`);
    if (!check) await writeFile(path, `${JSON.stringify(data, null, 2)}\n`);
  }
  const hasPhoto = data.media.some((m) => m.kind === "hotel_photo" || m.kind === "room_photo");
  (hasPhoto ? withPhoto : without).push(data.hotel.name);
}

process.stdout.write(
  `\n${check ? "Check only, nothing written. " : ""}Hotels with a photo: ${withPhoto.length}/${files.length}\n` +
    (without.length ? `Still need a photo:\n  - ${without.join("\n  - ")}\n` : ""),
);
