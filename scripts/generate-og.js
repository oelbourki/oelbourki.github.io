#!/usr/bin/env node
/**
 * Draws the images shown when the site is shared (LinkedIn, WhatsApp, Slack...).
 * Run by hand after a change, on a machine with the Inter font: `npm run og:generate`
 * The results are committed, so the build server's fonts never change them.
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const root = path.join(__dirname, '..');
const W = 1200;
const H = 630;

const versions = {
  en: {
    role: 'AI Engineer',
    focus: 'RAG, agents and inference',
    results: [
      ['3×', 'LLM throughput'],
      ['−47%', 'serving cost'],
      ['30 min', 'per report, was half a day'],
    ],
  },
  fr: {
    role: 'Ingénieur IA',
    focus: 'RAG, agents et inférence',
    results: [
      ['3×', 'débit des LLM'],
      ['−47 %', 'coût d’inférence'],
      ['30 min', 'par rapport, contre une demi-journée'],
    ],
  },
};
const columns = [72, 352, 672];

const text = (x, y, size, weight, color, value) =>
  `<text x="${x}" y="${y}" font-family="Inter, sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}">${value}</text>`;

const draw = ({ role, focus, results }, photo) => `
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}">
  <defs><clipPath id="round"><circle cx="972" cy="212" r="146"/></clipPath></defs>
  <rect width="${W}" height="${H}" fill="#02070a"/>
  <rect y="424" width="${W}" height="${H - 424}" fill="#0b1116"/>
  <rect y="423" width="${W}" height="1" fill="#26323b"/>
  <rect width="10" height="${H}" fill="#0297de"/>
  <rect x="10" width="4" height="${H}" fill="#fc734d"/>
  <image x="826" y="66" width="292" height="292" clip-path="url(#round)" xlink:href="data:image/jpeg;base64,${photo}"/>
  <circle cx="972" cy="212" r="150" fill="none" stroke="#0297de" stroke-width="5"/>
  ${text(72, 112, 28, 500, '#a3adb5', 'oelbourki.com')}
  ${text(68, 212, 80, 600, '#f0f0f0', 'Otmane El Bourki')}
  ${text(72, 284, 48, 600, '#3db4f0', role)}
  ${text(72, 346, 36, 400, '#c9d1d6', focus)}
  ${results
    .map(
      ([value, label], i) =>
        text(columns[i], 524, 64, 600, '#3db4f0', value) +
        text(columns[i], 572, 26, 400, '#c9d1d6', label),
    )
    .join('\n  ')}
</svg>`;

const main = async () => {
  const photo = (
    await sharp(path.join(root, 'src/images/me-headshot.jpg'))
      .rotate()
      .resize(584, 584)
      .jpeg({ quality: 92 })
      .toBuffer()
  ).toString('base64');

  for (const [lang, copy] of Object.entries(versions)) {
    const file = path.join(root, 'static', `share-${lang}.jpg`);
    await sharp(Buffer.from(draw(copy, photo)))
      .jpeg({ quality: 90, chromaSubsampling: '4:4:4' })
      .toFile(file);
    console.log(path.relative(root, file), `${Math.round(fs.statSync(file).size / 1024)} KB`);
  }
};

main().catch(err => {
  console.error(err);
  process.exit(1);
});
