import { asset } from '@/lib/site';
import MAP from '@/lib/images.json';
// One photo, with phone-sized copies and its real width and height. `sizes` tells the browser how wide it is shown.
export const srcSet = (n) => { const [w, , s] = MAP[n]; return s.length ? [...s.map((x) => `${asset(`/img/w/${n}-${x}.webp`)} ${x}w`), `${asset(`/img/${n}.webp`)} ${w}w`].join(', ') : undefined; };
export function Img({ n, alt = '', eager, sizes = '(max-width:760px) 92vw, 620px', ...p }) {
  const [w, h] = MAP[n], set = srcSet(n);
  return <img sizes={set && sizes} srcSet={set} src={asset(`/img/${n}.webp`)} width={w} height={h} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" {...p} />;
}
