// Run the hotel importer over every hotel file in a folder (a "wave").
//
//   npm run supabase:check-wave  -- --dir imports/hotels/wave-1             (dry run, writes nothing)
//   npm run supabase:import-wave -- --dir imports/hotels/wave-1             (import as drafts)
//   npm run supabase:import-wave -- --dir imports/hotels/wave-1 --publish   (publish hotels that have photos)
//
// Each file goes through scripts/import-hotel.mjs exactly as if it were run on its own,
// so every safety rule there still applies. One failing hotel does not stop the rest.
// With --publish, hotels without a photo are skipped (left as drafts) instead of failing.
// Files with a top-level "onHold" note are always skipped.
// Files with a top-level "keepDraft" note are imported or updated as drafts, even with --publish.

import { spawnSync } from "node:child_process";
import { readdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import process from "node:process";

const args = process.argv.slice(2);
let dir = "imports/hotels/wave-1";
const passThrough = [];
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === "--dir") dir = args[++i];
  else if (["--commit", "--publish", "--draft"].includes(args[i])) passThrough.push(args[i]);
  else {
    process.stderr.write(`Unknown argument: ${args[i]}\n`);
    process.exit(1);
  }
}
const publishing = passThrough.includes("--publish");

const folder = resolve(dir);
const files = (await readdir(folder))
  .filter((name) => name.endsWith(".json") && !name.startsWith("_"))
  .sort();
if (!files.length) {
  process.stderr.write(`No hotel files found in ${folder}\n`);
  process.exit(1);
}

const results = { ok: [], failed: [], skipped: [] };
for (const name of files) {
  const file = join(folder, name);
  const raw = JSON.parse(await readFile(file, "utf8"));
  // A hotel file with "onHold" at the top is skipped until the note is removed.
  if (raw.onHold) {
    results.skipped.push(`${name} (on hold: ${raw.onHold})`);
    continue;
  }
  if (raw.keepDraft) {
    process.stdout.write(`\n=== ${name} (kept as draft: ${raw.keepDraft}) ===\n`);
    const flags = passThrough.filter((flag) => flag !== "--publish");
    const draftRun = spawnSync(process.execPath, ["scripts/import-hotel.mjs", "--file", file, ...flags, "--draft"], {
      stdio: "inherit",
    });
    (draftRun.status === 0 ? results.ok : results.failed).push(`${name} (draft)`);
    continue;
  }
  if (publishing) {
    const data = raw;
    const photo = (data.media ?? []).some(
      (m) => m.kind === "hotel_photo" || m.kind === "room_photo",
    );
    if (!photo) {
      results.skipped.push(`${name} (no photo yet)`);
      continue;
    }
  }
  process.stdout.write(`\n=== ${name} ===\n`);
  const run = spawnSync(
    process.execPath,
    ["scripts/import-hotel.mjs", "--file", file, ...passThrough],
    {
      stdio: "inherit",
    },
  );
  (run.status === 0 ? results.ok : results.failed).push(name);
}

process.stdout.write(
  [
    "",
    "========== Summary ==========",
    `Folder: ${dir}`,
    `Passed: ${results.ok.length}`,
    `Failed: ${results.failed.length}${results.failed.length ? `\n  - ${results.failed.join("\n  - ")}` : ""}`,
    results.skipped.length
      ? `Skipped: ${results.skipped.length}\n  - ${results.skipped.join("\n  - ")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n") + "\n",
);
process.exitCode = results.failed.length ? 1 : 0;
