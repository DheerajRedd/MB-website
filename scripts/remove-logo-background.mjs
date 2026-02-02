/**
 * Removes solid black background from Microbase logo and saves
 * a transparent PNG to public/logo-transparent.png for use on the website.
 * Run: node scripts/remove-logo-background.mjs
 */

import { readFile, writeFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const inputPath = join(root, "public", "Microbase_Logo.png");
const outputPath = join(root, "public", "logo-transparent.png");

// Pixels darker than this (R,G,B all <= threshold) become transparent
const BLACK_THRESHOLD = 25;

async function main() {
  console.log("Reading logo...");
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
    if (r <= BLACK_THRESHOLD && g <= BLACK_THRESHOLD && b <= BLACK_THRESHOLD) {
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
