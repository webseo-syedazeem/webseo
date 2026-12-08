// Creates the smaller copies of the static page images used by
// components/ui/responsive-image.tsx (name-640.webp, name-960.webp, …).
//
//   npm run images
//
// Run it after adding or replacing an image in public/images/home or
// public/images/pages, then commit the new files. Originals are never changed.
import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const widths = [640, 960, 1280];
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "images");
const folders = ["home", "pages"];

for (const folder of folders) {
  const dir = path.join(root, folder);
  for (const file of await readdir(dir)) {
    if (!file.endsWith(".webp") || /-d+.webp$/.test(file)) continue;
    const source = path.join(dir, file);
    const { width } = await sharp(source).metadata();
    const made = [];
    for (const size of widths) {
      if (!width || size >= width) continue;
      const target = path.join(dir, file.replace(/.webp$/, `-${size}.webp`));
      await sharp(source).resize({ width: size }).webp({ quality: 78, effort: 6 }).toFile(target);
      made.push(`${size}w ${Math.round((await stat(target)).size / 1024)}KB`);
    }
    console.log(`${folder}/${file} (${width}px, ${Math.round((await stat(source)).size / 1024)}KB) -> ${made.join(", ")}`);
  }
}
