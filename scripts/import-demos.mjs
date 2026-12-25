// Imports sound demos: copies the MP3s into public/audio/demos and writes
// src/data/demos.json (title, caption, length and waveform for the player).
//
// Usage: node scripts/import-demos.mjs <folder>
//   <folder>/demos.manifest.json: { "vacancy": [ { "src": "tour.mp3", "slug": "vacancy-tour",
//     "title": "...", "caption": "...", "kind": "tour|piece|dry|wet", "pair": "..." } ], ... }
// Requires ffmpeg on your PATH.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const from = process.argv[2];
const BARS = 96;
const manifest = JSON.parse(readFileSync(join(from, 'demos.manifest.json'), 'utf8'));
mkdirSync('public/audio/demos', { recursive: true });
const out = {};
for (const [product, list] of Object.entries(manifest)) {
  out[product] = list.map((d) => {
    const file = `/audio/demos/${d.slug}.mp3`;
    copyFileSync(join(from, d.src), join('public', file));
    const pcm = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', join(from, d.src), '-ac', '1', '-ar', '8000', '-f', 's16le', '-'], { maxBuffer: 1 << 28 });
    const s = new Int16Array(pcm.buffer, pcm.byteOffset, Math.floor(pcm.length / 2));
    const per = Math.floor(s.length / BARS);
    const peaks = Array.from({ length: BARS }, (_, b) => { let m = 0; for (let i = b * per; i < (b + 1) * per; i++) m = Math.max(m, Math.abs(s[i])); return m; });
    const top = Math.max(...peaks, 1);
    return { file, title: d.title, caption: d.caption ?? '', kind: d.kind, ...(d.pair && { pair: d.pair }), duration: Math.round((s.length / 8000) * 10) / 10, peaks: peaks.map((p) => Math.round((p / top) * 100) / 100) };
  });
}
writeFileSync('src/data/demos.json', JSON.stringify(out) + '\n');
console.log(Object.entries(out).map(([k, v]) => `${k}: ${v.length}`).join(', '));
