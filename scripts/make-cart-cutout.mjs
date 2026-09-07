import { join } from "node:path";
import { pathToFileURL } from "node:url";

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch (error) {
  const dependencyRoot = process.env.CODEX_NODE_MODULES;
  if (!dependencyRoot) throw error;
  sharp = (await import(pathToFileURL(join(dependencyRoot, "sharp", "dist", "index.cjs")).href))
    .default;
}

const [inputPath, outputPath] = process.argv.slice(2);

if (!inputPath || !outputPath) {
  console.error("Usage: node scripts/make-cart-cutout.mjs <input> <output>");
  process.exit(2);
}

const { data, info } = await sharp(inputPath)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const pixelCount = width * height;
const visited = new Uint8Array(pixelCount);
const queue = new Uint32Array(pixelCount);
let head = 0;
let tail = 0;

function isBackground(pixel) {
  const offset = pixel * channels;
  const red = data[offset];
  const green = data[offset + 1];
  const blue = data[offset + 2];
  const darkest = Math.min(red, green, blue);
  const lightest = Math.max(red, green, blue);

  // Only flood through light, nearly neutral pixels connected to the canvas edge.
  // This removes the studio-white field and retains whites enclosed by the subjects.
  return darkest > 165 && lightest - darkest < 38;
}

function enqueue(pixel) {
  if (visited[pixel] || !isBackground(pixel)) return;
  visited[pixel] = 1;
  queue[tail++] = pixel;
}

for (let x = 0; x < width; x += 1) {
  enqueue(x);
  enqueue((height - 1) * width + x);
}
for (let y = 0; y < height; y += 1) {
  enqueue(y * width);
  enqueue(y * width + width - 1);
}

while (head < tail) {
  const pixel = queue[head++];
  const x = pixel % width;
  const y = Math.floor(pixel / width);
  if (x > 0) enqueue(pixel - 1);
  if (x + 1 < width) enqueue(pixel + 1);
  if (y > 0) enqueue(pixel - width);
  if (y + 1 < height) enqueue(pixel + width);
}

for (let pixel = 0; pixel < pixelCount; pixel += 1) {
  if (!visited[pixel]) continue;

  const offset = pixel * channels;
  const brightness = (data[offset] + data[offset + 1] + data[offset + 2]) / 3;
  const distanceFromWhite = 255 - brightness;
  const linear = Math.max(0, Math.min(1, (distanceFromWhite - 1) / 68));
  const alpha = linear * linear * (3 - 2 * linear);

  if (alpha < 0.015) {
    data[offset + 3] = 0;
    continue;
  }

  // Unblend the retained shadow from white so it sits naturally on the mint hero.
  for (let channel = 0; channel < 3; channel += 1) {
    data[offset + channel] = Math.max(
      0,
      Math.min(255, Math.round((data[offset + channel] - 255 * (1 - alpha)) / alpha)),
    );
  }
  data[offset + 3] = Math.round(alpha * 255);
}

await sharp(data, { raw: { width, height, channels } })
  .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 2 })
  .resize({ width: 2200, withoutEnlargement: true })
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toFile(outputPath);

console.log(outputPath);
