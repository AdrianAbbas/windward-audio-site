// Generates the social share images (1200×630) in public/og/:
//   home.jpg             the three plug-ins side by side, with the logo
//   vacancy.jpg, light-seeker.jpg, dungeon-crawler.jpg
//                        each plug-in's own art, its name and its status
//   default.jpg          the stacked logo on brand ink (every other page)
//
// Usage: npm run og
// Text is converted to outlines with opentype.js (Cinzel), so no font has to
// be installed for sharp (librsvg) to draw it. The status line ("Coming soon ·
// Mac and Windows") is passed in below: re-run this script when a product
// goes on sale (src/config/store.ts).
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import sharp from 'sharp';
import opentype from 'opentype.js';

const require = createRequire(import.meta.url);
const W = 1200;
const H = 630;
const INK = '#120E24'; // --brand-ink
const ART = 'src/assets/products/';
const font = opentype.parse(readFileSync(require.resolve('@fontsource/cinzel/files/cinzel-latin-600-normal.woff')).buffer);

/** Text as outlined SVG paths. align: 'left' | 'center'. Returns { svg, width }. */
function text(str, { x, y, size, tracking = 0.08, fill = '#fff', align = 'left', opacity = 1 }) {
  const glyphs = font.stringToGlyphs(str);
  const scale = size / font.unitsPerEm;
  const t = tracking * size;
  const adv = glyphs.map((g, i) => g.advanceWidth * scale + (i < glyphs.length - 1 ? t : 0));
  const width = adv.reduce((a, b) => a + b, 0);
  let cx = align === 'center' ? x - width / 2 : x;
  const d = glyphs.map((g, i) => { const p = g.getPath(cx, y, size).toPathData(2); cx += adv[i]; return p; }).join('');
  return { svg: `<path d="${d}" fill="${fill}" fill-opacity="${opacity}"/>`, width };
}
const svg = (body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${body}</svg>`);
const logo = async (file, height) => sharp(readFileSync(file), { density: 300 }).resize({ height }).png().toBuffer();
// region: the part of the art to use (the painted scenes carry the plug-in's
// breadcrumb along the top and its place list on the right: crop them off).
const cover = (file, w, h, region) => {
  let img = sharp(file);
  if (region) img = img.extract(region);
  return img.resize(w, h, { fit: 'cover', position: 'centre' }).toBuffer();
};
const SCENE = { left: 0, top: 70, width: 1560, height: 692 };

const STATUS = 'Coming soon · Mac and Windows';

// ── Product pages ────────────────────────────────────────────────────
const products = [
  { slug: 'vacancy', name: 'VACANCY', line: 'Unsettling instruments inside empty places', art: 'vacancy-hospital.webp', ink: '#121816', paper: '#e6ece8', accent: '#c8463c', dark: false },
  { slug: 'light-seeker', name: 'LIGHT SEEKER', line: 'A sunlit realm of sky castles', art: 'light-gates-of-dawn.webp', region: SCENE, ink: '#1f1a10', paper: '#f6f1e4', accent: '#7a5a12', dark: false },
  { slug: 'dungeon-crawler', name: 'DUNGEON CRAWLER', line: 'A dark realm under a red moon', art: 'dungeon-great-hall.webp', region: SCENE, ink: '#ece3dc', paper: '#0b0909', accent: '#ee6a5c', dark: true },
];
for (const p of products) {
  const art = await cover(ART + p.art, W, H, p.region);
  // A band of the realm's ground at the bottom for the words.
  const band = `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.35" stop-color="${p.paper}" stop-opacity="0"/><stop offset="0.72" stop-color="${p.paper}" stop-opacity="0.92"/><stop offset="1" stop-color="${p.paper}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>`;
  const nameSize = p.name.length > 12 ? 76 : 92;
  const name = text(p.name, { x: 64, y: 520, size: nameSize, tracking: 0.04, fill: p.ink });
  const line = text(p.line.toUpperCase(), { x: 66, y: 566, size: 22, tracking: 0.12, fill: p.ink, opacity: 0.8 });
  const status = text(STATUS.toUpperCase(), { x: 66, y: 600, size: 18, tracking: 0.16, fill: p.accent });
  const mark = await logo(`public/brand/lockup/windward-horizontal-for-${p.dark ? 'dark' : 'light'}.svg`, 44);
  const { width: mw } = await sharp(mark).metadata();
  await sharp(art)
    .composite([
      { input: svg(band + name.svg + line.svg + status.svg), top: 0, left: 0 },
      { input: mark, top: H - 44 - 30, left: W - mw - 48 },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(`public/og/${p.slug}.jpg`);
  console.log(`wrote public/og/${p.slug}.jpg`);
}

// ── Home: three doors ────────────────────────────────────────────────
{
  const colW = W / 3;
  const panels = await Promise.all(products.map((p) => cover(ART + p.art, Math.round(colW), H, p.region)));
  const shade = `<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0.2" stop-color="${INK}" stop-opacity="0"/><stop offset="0.7" stop-color="${INK}" stop-opacity="0.88"/><stop offset="1" stop-color="${INK}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#s)"/>`
    + `<rect width="${W}" height="150" fill="${INK}" fill-opacity="0.78"/>`
    + `<rect x="${colW - 1}" y="0" width="2" height="${H}" fill="${INK}"/><rect x="${2 * colW - 1}" y="0" width="2" height="${H}" fill="${INK}"/>`;
  const names = products.map((p, i) => text(p.name, { x: colW * i + colW / 2, y: 520, size: p.name.length > 12 ? 30 : 36, tracking: 0.06, fill: '#F2ECDF', align: 'center' }).svg).join('');
  const status = text(STATUS.toUpperCase(), { x: W / 2, y: 590, size: 20, tracking: 0.18, fill: '#E6BD74', align: 'center' });
  const mark = await logo('public/brand/lockup/windward-horizontal-for-dark.svg', 70);
  const { width: mw } = await sharp(mark).metadata();
  await sharp({ create: { width: W, height: H, channels: 3, background: INK } })
    .composite([
      ...panels.map((input, i) => ({ input, top: 0, left: Math.round(colW * i) })),
      { input: svg(shade + names + status.svg), top: 0, left: 0 },
      { input: mark, top: 40, left: Math.round((W - mw) / 2) },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile('public/og/home.jpg');
  console.log('wrote public/og/home.jpg');
}

// ── Default: the stacked logo with the tagline ───────────────────────
{
  const LOGO_HEIGHT = 380;
  const TEXT_GAP = 20;
  const groupHeight = LOGO_HEIGHT * 0.96 + TEXT_GAP;
  const LOGO_TOP = Math.round((H - groupHeight) / 2 - LOGO_HEIGHT * 0.04);
  const mark = await logo('public/brand/lockup/windward-stacked-for-dark.svg', LOGO_HEIGHT);
  const { width: mw } = await sharp(mark).metadata();
  const tag = text('Instruments for places that don’t exist', { x: W / 2, y: LOGO_TOP + LOGO_HEIGHT + TEXT_GAP, size: 30, fill: '#A79FC4', align: 'center' });
  await sharp({ create: { width: W, height: H, channels: 3, background: INK } })
    .composite([{ input: mark, top: LOGO_TOP, left: Math.round((W - mw) / 2) }, { input: svg(tag.svg), top: 0, left: 0 }])
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile('public/og/default.jpg');
  console.log('wrote public/og/default.jpg');
}
