// Runs before every build. Makes small copies of each photo so phones download phone-sized files,
// and records width and height so the page never jumps while loading. Add or swap photos in public/img, nothing else to do.
import sharp from 'sharp';
import { readdirSync, mkdirSync, rmSync, writeFileSync } from 'fs';
const src = 'public/img', out = src + '/w', W = [360, 720, 1080], map = {};
rmSync(out, { recursive: true, force: true }); mkdirSync(out + '/ig', { recursive: true }); mkdirSync(out + '/uni', { recursive: true });
for (const dir of ['', 'ig/', 'uni/']) for (const f of readdirSync(`${src}/${dir}`).filter((x) => x.endsWith('.webp'))) {
  const n = dir + f.replace('.webp', ''), { width: w, height: h } = await sharp(`${src}/${dir}${f}`).metadata(), s = [];
  if (dir !== 'uni/') for (const x of W) if (x < w * 0.92) { await sharp(`${src}/${dir}${f}`).resize(x).webp({ quality: x < 500 ? 72 : 70, effort: 6 }).toFile(`${out}/${n}-${x}.webp`); s.push(x); }
  map[n] = [w, h, s];
}
writeFileSync('lib/images.json', JSON.stringify(map));
console.log(Object.keys(map).length, 'photos ready');
