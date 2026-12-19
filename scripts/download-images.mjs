// Downloads the website's images from aureoleproequip.com into public/images,
// so the site no longer depends on the old website being reachable.
//
// Run once from the project folder:   npm run images
// Re-running is safe: images that are already downloaded are skipped.

import { mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const SOURCE = "https://aureoleproequip.com/images";
const DEST = path.join(process.cwd(), "public", "images");

const FILES = [
  "products/verticle-autoclave-swing.jpg",
  "products/horizontal-autoclave-rectanguler.jpg",
  "products/table-top-autoclave.jpg",
  "products/lab-fermenter2.jpg",
  "products/pure-steam-generator.jpg",
  "products/super-heated-water-spray-sterilizer.jpg",
  "products/steam-sterilizer-cum-bung-processor.jpg",
  "products/multicolumn-distillation-plant.jpg",
  "slide01.jpg",
  "slide02.jpg",
  "slide03.jpg",
  "industry.jpeg",
  "director-desk-1.jpg",
  "about2.jpg",
  ...Array.from({ length: 24 }, (_, i) => `client/client-${i + 1}.png`),
];

const exists = async (f) => {
  try {
    return (await stat(f)).size > 0;
  } catch {
    return false;
  }
};

let ok = 0;
let skipped = 0;
const failed = [];

for (const file of FILES) {
  const out = path.join(DEST, file);
  if (await exists(out)) {
    skipped++;
    continue;
  }
  try {
    const res = await fetch(`${SOURCE}/${file}`, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
        Accept: "image/avif,image/webp,image/png,image/jpeg,*/*",
      },
    });
    const type = res.headers.get("content-type") || "";
    if (!res.ok || !type.startsWith("image/")) {
      // A bot-check page comes back as HTML instead of an image.
      throw new Error(`got ${res.status} ${type || "no content-type"}`);
    }
    await mkdir(path.dirname(out), { recursive: true });
    await writeFile(out, Buffer.from(await res.arrayBuffer()));
    ok++;
    console.log(`  ✓ ${file}`);
  } catch (e) {
    failed.push(file);
    console.log(`  ✗ ${file}  (${e.message})`);
  }
}

console.log(`\nDownloaded ${ok}, already had ${skipped}, failed ${failed.length} of ${FILES.length}.`);
if (failed.length) {
  console.log(
    "\nSome images could not be downloaded (the old site may be showing a bot check).\n" +
      "Open each link below in your browser, right-click the image > Save image as...,\n" +
      "and save it at the shown path inside your project:\n"
  );
  for (const f of failed) console.log(`  ${SOURCE}/${f}\n    -> public/images/${f}\n`);
  process.exitCode = 1;
} else {
  console.log("All images are in public/images. You can now commit and push.");
}
