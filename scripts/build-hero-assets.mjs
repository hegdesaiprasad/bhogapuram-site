/**
 * Derives the responsive hero assets from the master render.
 *
 * The hero is the LCP element, so every output here is tuned for first paint:
 * AVIF first with a WebP fallback, a landscape crop for wide viewports and a
 * portrait crop so phones get the aircraft rather than empty tarmac, plus a
 * tiny blurred placeholder that is inlined into the markup.
 *
 *   node scripts/build-hero-assets.mjs
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = process.argv[2] ?? "/opt/cursor/artifacts/assets/hero-takeoff-a.png";
const OUT = path.resolve("public/hero");

/** Landscape keeps the full scene; portrait pushes into the aircraft and terminal. */
const VARIANTS = [
  { name: "hero-wide", width: 2048, height: 1152, widths: [2048, 1600, 1200], position: "attention" },
  { name: "hero-portrait", width: 1200, height: 1600, widths: [1000, 750], position: "attention" },
];

const AVIF = { quality: 52, effort: 6, chromaSubsampling: "4:2:0" };
const WEBP = { quality: 72, effort: 6 };

async function main() {
  await mkdir(OUT, { recursive: true });

  const master = sharp(SRC).rotate();
  const meta = await master.metadata();
  console.log(`source ${meta.width}x${meta.height}`);

  const manifest = {};

  for (const variant of VARIANTS) {
    // Crop once at high resolution, then step down, so every width shares framing.
    const cropped = await sharp(SRC)
      .resize(variant.width, variant.height, {
        fit: "cover",
        position: variant.position,
        kernel: sharp.kernel.lanczos3,
      })
      .toBuffer();

    const sources = [];
    for (const w of variant.widths) {
      for (const [ext, opts] of [
        ["avif", AVIF],
        ["webp", WEBP],
      ]) {
        const file = `${variant.name}-${w}.${ext}`;
        const buf = await sharp(cropped)
          .resize(w, null, { kernel: sharp.kernel.lanczos3 })
          [ext](opts)
          .toBuffer();
        await writeFile(path.join(OUT, file), buf);
        sources.push({ file, width: w, ext, kb: +(buf.length / 1024).toFixed(1) });
        console.log(`  ${file.padEnd(28)} ${(buf.length / 1024).toFixed(1)} KB`);
      }
    }

    // 24px blur, inlined as a data URI so the hero never flashes empty.
    const lqip = await sharp(cropped)
      .resize(24)
      .blur(1.4)
      .webp({ quality: 32 })
      .toBuffer();

    manifest[variant.name] = {
      aspectRatio: +(variant.width / variant.height).toFixed(4),
      sources,
      lqip: `data:image/webp;base64,${lqip.toString("base64")}`,
    };
    console.log(`  ${variant.name} lqip ${(lqip.length / 1024).toFixed(2)} KB`);
  }

  await writeFile(
    path.resolve("lib/hero-assets.json"),
    `${JSON.stringify(manifest, null, 2)}\n`,
  );

  const total = Object.values(manifest)
    .flatMap((v) => v.sources)
    .reduce((sum, s) => sum + s.kb, 0);
  console.log(`\ntotal ${total.toFixed(1)} KB across all variants and formats`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
