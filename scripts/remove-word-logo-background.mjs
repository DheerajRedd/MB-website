/**
 * Removes black background from word_logo.png so only white text shows.
 * Saves to public/word-logo-transparent.png – matches dark header bar.
 * Run: node scripts/remove-word-logo-background.mjs
 */

import { readFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const inputPath = join(root, "public", "word_logo.png");
const outputPath = join(root, "public", "word-logo-transparent.png");

const BLACK_THRESHOLD = 30;

async function main() {
  console.log("Reading word logo...");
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
