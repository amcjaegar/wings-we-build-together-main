// Generates PWA/Android/IOS icons from public/favicon.svg into public/icons/.
// Run: node scripts/gen-icons.mjs
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const SRC = 'public/favicon.svg';
const OUT = 'public/icons';
mkdirSync(OUT, { recursive: true });

// Maskable icon needs safe padding (content within the inner 80% circle).
const maskable = await sharp(SRC)
  .resize(512, 512, { fit: 'contain', background: '#0f0d2b' })
  .png()
  .toFile(`${OUT}/icon-maskable-512.png`);

// Standard app icons.
await sharp(SRC).resize(192, 192, { fit: 'contain', background: '#0f0d2b' }).png()
  .toFile(`${OUT}/icon-192.png`);
await sharp(SRC).resize(512, 512, { fit: 'contain', background: '#0f0d2b' }).png()
  .toFile(`${OUT}/icon-512.png`);
// iOS home-screen icon (Apple touches up to 180px; provide 180).
await sharp(SRC).resize(180, 180, { fit: 'contain', background: '#0f0d2b' }).png()
  .toFile(`${OUT}/apple-touch-icon-180.png`);

console.log('icons written to', OUT);
