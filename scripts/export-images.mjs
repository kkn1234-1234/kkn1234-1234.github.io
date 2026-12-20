/**
 * Runs after a GitHub Pages build. Finds every resized image the exported
 * pages ask for and creates it, because a static host can't resize on request.
 */
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const out = path.resolve("out");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const pattern = /\/[^\s"'\\,]+?\.(?:png|jpe?g|webp|avif)\.w\d+q\d+\.webp/g;

const pages = (await readdir(out, { recursive: true })).filter((file) => file.endsWith(".html"));
const wanted = new Set();
for (const page of pages) {
  for (const [url] of (await readFile(path.join(out, page), "utf8")).matchAll(pattern)) wanted.add(url);
}
if (!wanted.size) throw new Error("No resized images found. Has the image loader changed?");

let bytes = 0;
for (const url of wanted) {
  if (!url.startsWith(`${basePath}/`)) throw new Error(`Image is missing the base path: ${url}`);
  const [, original, width, quality] = url.slice(basePath.length).match(/^(.*)\.w(\d+)q(\d+)\.webp$/);
  const target = path.join(out, `${original}.w${width}q${quality}.webp`);
  await sharp(path.join(out, original))
    .resize({ width: Number(width), withoutEnlargement: true })
    .webp({ quality: Number(quality) })
    .toFile(target);
  bytes += (await stat(target)).size;
}
console.log(`Created ${wanted.size} resized images (${Math.round(bytes / 1024)} KB)`);
