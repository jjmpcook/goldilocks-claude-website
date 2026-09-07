import { readFile } from "node:fs/promises";
import { extname, resolve } from "node:path";

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  throw new Error("SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required.");
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const uploads = [
  ["src/assets/paris-editorial-color.jpg", "destinations/paris/city.jpg"],
  ["src/assets/paris-sketch-plaque.png", "destinations/paris/home.jpg"],
  ["src/assets/paris-architectural-sketch-notext.jpg", "destinations/paris/icon.jpg"],
  ["src/assets/paris-editorial-color.jpg", "destinations/paris/poster.jpg"],
  ["src/assets/city-newyork.jpg", "destinations/new-york/city.jpg"],
  ["src/assets/new-york-sketch-plaque.png", "destinations/new-york/home.png"],
  ["src/assets/icon-new-york-v2.png", "destinations/new-york/icon.png"],
  ["src/assets/new-york-editorial-color.jpg", "destinations/new-york/poster.jpg"],
  ["src/assets/city-london.jpg", "destinations/london/city.jpg"],
  ["src/assets/london-sketch-plaque.png", "destinations/london/home.png"],
  ["src/assets/icon-london-color-notext.png", "destinations/london/icon.png"],
  ["src/assets/london-editorial-color.jpg", "destinations/london/poster.jpg"],
  ["src/assets/city-sanfrancisco.jpg", "destinations/san-francisco/city.jpg"],
  ["src/assets/san-francisco-sketch-plaque.png", "destinations/san-francisco/home.png"],
  ["src/assets/icon-sf-color.jpg", "destinations/san-francisco/icon.jpg"],
  ["src/assets/san-francisco-editorial-color.jpg", "destinations/san-francisco/poster.jpg"],
  ["src/assets/city-tokyo.jpg", "destinations/tokyo/city.jpg"],
  ["src/assets/tokyo-sketch-plaque.png", "destinations/tokyo/home.png"],
  ["src/assets/tokyo-architectural-sketch-notext.jpg", "destinations/tokyo/icon.jpg"],
  ["src/assets/tokyo-editorial-color.jpg", "destinations/tokyo/poster.jpg"],
  ["src/assets/hero-room.jpg", "hotels/1-hotel-san-francisco/hotel/hero-room.jpg"],
  ["src/assets/room-two-queens.jpg", "hotels/1-hotel-san-francisco/rooms/two-queens.jpg"],
  ["src/assets/room-king.jpg", "hotels/1-hotel-san-francisco/rooms/king.jpg"],
  ["src/assets/room-pullback.jpg", "hotels/1-hotel-san-francisco/rooms/pullback.jpg"],
  [
    "src/assets/floorplan-waterfront.png",
    "hotels/1-hotel-san-francisco/floor-plans/waterfront.png",
  ],
];

const contentTypes = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
};

for (const [sourcePath, storagePath] of uploads) {
  const absolutePath = resolve(sourcePath);
  const contentType = contentTypes[extname(sourcePath).toLowerCase()];
  if (!contentType) throw new Error(`Unsupported media type: ${sourcePath}`);
  const contents = await readFile(absolutePath);
  const { error } = await supabase.storage.from("listing-media").upload(storagePath, contents, {
    contentType,
    cacheControl: "3600",
    upsert: true,
  });

  if (error) throw new Error(`Could not upload ${sourcePath}: ${error.message}`);
  process.stdout.write(`Uploaded ${storagePath}\n`);
}
