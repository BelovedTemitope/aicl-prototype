'use client';
import { useEffect, useRef, useState } from 'react';
import { Img } from './img';
import { asset, track } from '@/lib/site';
import { IG, IGPOSTS } from '@/lib/insta';
// Newest Instagram posts as light picture cards. A tap opens the post on Instagram; nothing from Instagram loads on this page.
export function InstaStrip() {
  const tr = useRef(null), box = useRef(null); const [seen, setSeen] = useState(false), [hold, setHold] = useState(false);
  useEffect(() => { const o = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 }); o.observe(box.current); return () => o.disconnect(); }, []);
  useEffect(() => { if (!seen || hold || matchMedia('(prefers-reduced-motion:reduce)').matches) return; const t = setInterval(() => { const el = tr.current, w = el.children[1].offsetLeft - el.children[0].offsetLeft; el.scrollLeft + el.clientWidth > el.scrollWidth - 20 ? el.scrollTo({ left: 0, behavior: 'smooth' }) : el.scrollBy({ left: w, behavior: 'smooth' }); }, 2600); return () => clearInterval(t); }, [seen, hold]);
  return <div className="ig" ref={box} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onTouchStart={() => setHold(true)}>
    <div className="ighead" data-r><a className="igring" href={IG} target="_blank" rel="noopener" aria-label="Avail on Instagram"><img src={asset('/img/icon.svg')} alt="" width="68" height="68" loading="lazy" /></a><div><h2>Latest at Avail</h2><p>News and moments from our Instagram, <a href={IG} target="_blank" rel="noopener">@avail_intl_consult</a></p></div><a className="btn line" href={IG} target="_blank" rel="noopener">Follow us</a></div>
    <div className="igtrack" data-r ref={tr}>{IGPOSTS.map(([id, img, t, d, k = ''], i) => <a key={id} className={'igc ' + k} href={`https://www.instagram.com/avail_intl_consult/${id}/`} target="_blank" rel="noopener" onClick={() => track('instagram_post', { id })}><Img n={'ig/' + img} sizes="(max-width:760px) 64vw, 300px" alt={t} />{!k.includes('photo') && <i className="igp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.600L19 12z" fill="currentColor" /></svg></i>}<span><small>{d}</small><b>{t}</b></span></a>)}</div>
    <a className="btn line igm" href={IG} target="_blank" rel="noopener">Follow us on Instagram</a>
  </div>;
}
