// Copy published listing photos from the private "listing-media" bucket into
// the public, cacheable "hotel-photos" bucket (resized, re-encoded, one-year
// cache header, same paths). The originals are never changed.
//
//   npm run photos:sync                        dry run: prints sizes, writes nothing
//   npm run photos:sync -- --commit            upload anything missing from the public bucket
//   npm run photos:sync -- --commit --force    redo every file
//   npm run photos:sync -- --prune             list public files that are no longer published
//   npm run photos:sync -- --commit --prune    ...and remove them from the public bucket
//   npm run photos:sync -- --download          read originals from Supabase, not this computer
//
// Originals are read from the photos beside the import files in imports/hotels
// when they are on this computer, which costs no Supabase egress. Anything not
// found there (destination artwork, older uploads) is downloaded.
//
// Run it after publishing or unpublishing anything in the Supabase dashboard.
// Imports run through scripts/import-hotel.mjs copy their own photos.

import process from "node:process";

import { createClient } from "@supabase/supabase-js";

import {
  DIMENSIONS_FILE,
  PRIVATE_BUCKET,
  PUBLIC_BUCKET,
  findLocalOriginals,
  formatBytes,
  syncPublicPhotos,
} from "./lib/public-photos.mjs";

const flags = new Set(process.argv.slice(2));
for (const flag of flags) {
  if (!["--commit", "--force", "--prune", "--download"].includes(flag)) {
    process.stderr.write(`Unknown argument: ${flag}\n`);
    process.exit(1);
  }
}
const commit = flags.has("--commit");

const supabaseUrl = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!supabaseUrl || !serviceRoleKey) {
  process.stderr.write(
    "SUPABASE_URL (or VITE_SUPABASE_URL) and SUPABASE_SERVICE_ROLE_KEY are required.\n",
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const { data: bucket, error: bucketError } = await supabase.storage.getBucket(PUBLIC_BUCKET);
if (bucketError || !bucket) {
  process.stderr.write(
    `The "${PUBLIC_BUCKET}" bucket does not exist yet. Create it first with ` +
      "supabase/migrations/20261111120000_create_hotel_photos_bucket.sql (SQL Editor).\n",
  );
  process.exit(1);
}
if (!bucket.public) {
  process.stderr.write(`The "${PUBLIC_BUCKET}" bucket exists but is not public. Stopping.\n`);
  process.exit(1);
}

process.stdout.write(
  `${commit ? "Copying" : "Dry run:"} published media from ${PRIVATE_BUCKET} to ${PUBLIC_BUCKET}\n`,
);

try {
  const localOriginals = flags.has("--download")
    ? new Map()
    : await findLocalOriginals("imports/hotels");
  process.stdout.write(`Originals found on this computer: ${localOriginals.size}\n`);

  const result = await syncPublicPhotos(supabase, {
    commit,
    localOriginals,
    force: flags.has("--force"),
    prune: flags.has("--prune"),
  });
  const saved = result.before - result.after;
  const percent = result.before ? Math.round((saved / result.before) * 100) : 0;

  process.stdout.write(
    [
      "",
      "========== Summary ==========",
      `Published files: ${result.published}`,
      `${commit ? "Copied" : "Would copy"}: ${result.copied}`,
      `Already in ${PUBLIC_BUCKET}: ${result.skipped}`,
      `Downloaded from ${PRIVATE_BUCKET} (uses egress): ${result.downloaded}`,
      result.unsupported ? `Not images (skipped): ${result.unsupported}` : "",
      result.failed ? `FAILED: ${result.failed}` : "",
      flags.has("--prune")
        ? `${commit ? "Removed" : "Would remove"} (no longer published): ${result.stale}`
        : "",
      `Size before: ${formatBytes(result.before)}`,
      `Size after:  ${formatBytes(result.after)} (${percent}% smaller)`,
      commit
        ? `Image sizes written to ${DIMENSIONS_FILE}; commit that file with the site.`
        : "Nothing was written. Add --commit to upload.",
    ]
      .filter(Boolean)
      .join("\n") + "\n",
  );
  if (result.failed) process.exitCode = 1;
} catch (error) {
  const message =
    error instanceof Error ? error.message : (error?.message ?? JSON.stringify(error));
  process.stderr.write(`${message}\n`);
  process.exitCode = 1;
}
