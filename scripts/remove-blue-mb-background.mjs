/**
 * Removes background from Blue MB logo so only the letters show.
 * Saves to public/blue-mb-logo-transparent.png
 * Run: node scripts/remove-blue-mb-background.mjs
 */

import { readFile, writeFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const inputPath = join(root, "public", "Blue MB logo.png");
const outputPath = join(root, "public", "blue-mb-logo-transparent.png");

// Pixels lighter than this (R,G,B all >= threshold) become transparent (background)
const WHITE_THRESHOLD = 235;

async function main() {
  console.log("Reading Blue MB logo...");
  const inputBuffer = await readFile(inputPath);

  const { data, info } = await sharp(inputBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const len = data.length;

  for (let i = 0; i < len; i += channels) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (r >= WHITE_THRESHOLD && g >= WHITE_THRESHOLD && b >= WHITE_THRESHOLD) {
      data[i + 3] = 0;
    }
  }

  await sharp(data, { raw: { width, height, channels } })
    .png()
    .toFile(outputPath);

  console.log("Saved:", outputPath);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
