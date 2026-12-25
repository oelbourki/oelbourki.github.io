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
  const font = 'Geist, Inter, system-ui, sans-serif';
  const text = (y, size, weight, fill, value) =>
    `<text x="${72 * u}" y="${y * u}" fill="${fill}" font-family="${font}" font-size="${
      size * u
    }" font-weight="${weight}" letter-spacing="${-0.02 * size * u}">${escapeXml(value)}</text>`;

  const scale = ['#3b1c6b', '#6a2180', '#9b2e7f', '#cc3f71', '#f1605d', '#fd9567', '#fec98d'];
  const cells = [0, 1, 2, 3, 4]
    .flatMap(row =>
      Array.from({ length: 71 }, (_, col) => {
        const age = (col + [3, 17, 9, 25, 13][row]) % [23, 31, 19, 37, 27][row];
        const fill = scale[Math.min(Math.floor(age / 4.5), scale.length - 1)];
        return `<rect x="${col * 17 * u}" y="${(545 + row * 17) * u}" width="${14 * u}" height="${
          14 * u
        }" fill="${fill}"/>`;
      }),
    )
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="#150e26"/>
  ${cells}
  ${text(150, 80, 600, '#f8f3f5', 'I make language models')}
  ${text(242, 80, 600, '#f8f3f5', 'fast, grounded and useful')}
  ${text(344, 34, 500, '#fe9f7d', 'Otmane El Bourki, AI engineer')}
  ${text(394, 28, 400, '#b9aec6', 'Retrieval, agents and inference')}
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
