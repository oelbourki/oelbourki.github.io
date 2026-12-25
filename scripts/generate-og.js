#!/usr/bin/env node
/**
 * Generates static/og.png and static/og@2x.png.
 * Run automatically on `npm run build` (prebuild), or manually: `npm run og:generate`
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const root = path.join(__dirname, '..');
const escapeXml = s =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function buildSvg(width, height) {
  const u = width / 1200;
  const font = "'Schibsted Grotesk', Inter, system-ui, sans-serif";
  const text = (y, size, weight, fill, value) =>
    `<text x="${72 * u}" y="${y * u}" fill="${fill}" font-family="${font}" font-size="${
      size * u
    }" font-weight="${weight}" letter-spacing="${-0.02 * size * u}">${escapeXml(value)}</text>`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="#ffffff"/>
  <rect y="${470 * u}" width="${width}" height="${160 * u}" fill="#ffe34d"/>
  ${text(160, 72, 700, '#16181d', 'I build AI that can show')}
  ${text(244, 72, 700, '#16181d', 'where its answers come from')}
  ${text(336, 32, 400, '#565b64', 'Retrieval, agents and inference for LLM systems')}
  ${text(562, 36, 700, '#16181d', 'Otmane El Bourki, AI engineer')}
</svg>`;
}

async function writePng(svg, outPath, width, height) {
  await sharp(Buffer.from(svg)).resize(width, height).png({ compressionLevel: 9 }).toFile(outPath);
  console.log(`Wrote ${path.relative(root, outPath)} (${width}×${height})`);
}

async function main() {
  const outDir = path.join(root, 'static');
  fs.mkdirSync(outDir, { recursive: true });

  const svg1x = buildSvg(1200, 630);
  const svg2x = buildSvg(2400, 1260);

  // Keep SVG source for inspection / design tweaks
  fs.writeFileSync(path.join(outDir, 'og.svg'), svg1x, 'utf8');

  await writePng(svg1x, path.join(outDir, 'og.png'), 1200, 630);
  await writePng(svg2x, path.join(outDir, 'og@2x.png'), 2400, 1260);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
