// Converts the original photos in assets/original-photos into web-ready
// WebP files in public/images (max 1600px wide). Run: npm run optimize-images
import sharp from 'sharp';
import { readdir, mkdir, copyFile } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'assets/original-photos';
const OUT = 'public/images';
await mkdir(OUT, { recursive: true });

for (const file of await readdir(SRC)) {
  const ext = path.extname(file).toLowerCase();
  const name = path.basename(file, path.extname(file));
  const src = path.join(SRC, file);
  if (ext === '.svg') { await copyFile(src, path.join(OUT, file)); continue; }
  const out = path.join(OUT, `${name}.webp`);
  const info = await sharp(src)
    .rotate()
    .resize({ width: 1600, height: 1400, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(out);
  console.log(`${out}  ${info.width}x${info.height}  ${Math.round(info.size / 1024)}KB`);
}

// Favicons / touch icon from the logo
const logo = path.join(SRC, 'logo.svg');
await sharp(logo, { density: 300 }).resize(180, 180, { fit: 'contain', background: '#0b0d10' }).png().toFile(path.join(OUT, 'apple-touch-icon.png'));
await sharp(logo, { density: 300 }).resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(path.join(OUT, 'favicon.png'));
// Social share image stays JPG (best compatibility with Facebook/iMessage previews)
await sharp(path.join(SRC, 'ym-auto-detailing-social-share.jpg')).jpeg({ quality: 82 }).toFile(path.join(OUT, 'og-image.jpg'));
console.log('icons + og image done');
