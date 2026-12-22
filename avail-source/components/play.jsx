'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useMotionValueEvent, useReducedMotion } from 'motion/react';
import { asset, wa, WA, WA_EXPO, track } from '@/lib/site';
import { WaLink } from './fx';
import { Stamp } from './art';

const WAI = 'M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.300-.4.800-1.400.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 3 3 0 0 0-.9 2.200 5.200 5.200 0 0 0 1.100 2.700 11.800 11.800 0 0 0 4.500 4c1.700.700 2.300.800 3.200.600.500-.1 1.500-.6 1.700-1.200.2-.6.200-1.100.2-1.200-.1-.1-.3-.2-.5-.3z';
export function Bubble({ expo }) {
  const path = usePathname(), last = path.split('/').filter(Boolean).pop();
  const msg = expo ? 'Hi Avail, I have a question about the Education Expo 2027.' : path.includes('/countries/') && last !== 'countries' ? `Hi Avail, I'm looking at ${last === 'uk' || last === 'usa' ? last.toUpperCase() : last}. Can you help me?` : 'Hi Avail, I want to study abroad.';
  return <a className={'bubble' + (expo ? ' up' : '')} href={wa(msg, expo ? WA_EXPO : WA)} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp" onClick={() => track('click_whatsapp', { from: 'bubble' })}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={WAI} fill="currentColor" /></svg><span>Chat with us on WhatsApp</span></a>;
}
// The free guide: a luggage tag that swings in once a visitor is reading. Never covers the page, never asks for details first.
export function GuideTag() {
  const path = usePathname(); const [on, setOn] = useState(false), [open, setOpen] = useState(false);
  const off = /checklist|contact|privacy/.test(path);
  useEffect(() => { setOpen(false); let gone = false; try { gone = sessionStorage.getItem('tag') === 'x'; } catch {} if (gone || off) { setOn(false); return; }
    const f = () => { const d = document.documentElement, p = scrollY / (d.scrollHeight - innerHeight); setOn(p > 0.18 && p < 0.93); }; f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, [path, off]);
  const close = () => { setOn(false); setOpen(false); try { sessionStorage.setItem('tag', 'x'); } catch {} dispatchEvent(new Event('scroll')); };
  const [dead, setDead] = useState(false);
  return <AnimatePresence>{on && !dead && <motion.aside className={'ltag' + (open ? ' open' : '')} initial={{ x: -260, rotate: -14 }} animate={{ x: 0, rotate: 0 }} exit={{ x: -340 }} transition={{ type: 'spring', stiffness: 120, damping: 11 }} aria-label="Free document checklist">
    <button className="tagx" aria-label="Hide the free guide" onClick={() => { close(); setDead(true); }}>×</button>
    {open ? <><b>Select your study level</b><div>{[["Bachelor's", 'bachelors'], ["Master's", 'masters'], ['PhD', 'phd']].map(([t, k]) => <Link key={k} href={`/document-checklist/?l=${k}`}>{t}</Link>)}</div><small>Free. No sign-up required.</small></> : <button className="tagb" onClick={() => { setOpen(true); track('guide_open', {}); }}><small>Free guide</small><b>Document checklist</b></button>}
  </motion.aside>}</AnimatePresence>;
}

const useP = (offset) => { const ref = useRef(null); const { scrollYProgress } = useScroll({ target: ref, offset }); return [ref, useSpring(scrollYProgress, { stiffness: 90, damping: 24 })]; };
// Expo: the ticket stub tears off as you scroll
export function TearTicket() {
  const still = useReducedMotion(); const [ref, p] = useP(['start 85%', 'center 40%']);
  const x = useTransform(p, [0.45, 1], [0, still ? 0 : 34]), r = useTransform(p, [0.45, 1], [0, still ? 0 : 9]), l = useTransform(p, [0, 0.45], [still ? 0 : -5, 0]);
  return <motion.div className="tear" ref={ref} style={{ rotate: l }}><div className="tmain"><small>Avail Education Expo 2027</small><h3>One ticket.<br />Every university.</h3><dl><div><dt>Date</dt><dd>Sat 20 Feb</dd></div><div><dt>Doors</dt><dd>10am</dd></div><div><dt>Venue</dt><dd>Marriott, Ikeja</dd></div></dl></div>
    <motion.div className="tstub" style={{ x, rotate: r }}><small>Admit one</small><b>FREE</b><svg viewBox="0 0 60 26" preserveAspectRatio="none" aria-hidden="true">{[0, 3, 7, 9, 14, 17, 21, 26, 28, 33, 37, 40, 45, 49, 52, 56].map((q, i) => <rect key={q} x={q} width={i % 3 ? 1 : 2} height="26" />)}</svg></motion.div></motion.div>;
}
// Expo: three steps, each stamped on a card as you reach it
export function StampSteps({ items }) {
  const [ref, p] = useP(['start 75%', 'end 60%']); const [n, setN] = useState(0);
  useMotionValueEvent(p, 'change', (v) => setN((o) => Math.max(o, v > 0.75 ? 3 : v > 0.42 ? 2 : v > 0.1 ? 1 : 0)));
  return <ol className="ssteps" ref={ref}>{items.map(([icon, word, h, t], i) => <li key={h} className={n > i ? 'on' : ''}><span className="slot"><Stamp icon={icon} word={word} i={i} /></span><h3>{h}</h3><p>{t}</p></li>)}</ol>;
}
// Lagos: a danfo drives between the two offices as you scroll
export function DanfoRoad() {
  const [ref, p] = useP(['start 85%', 'end 45%']); const road = useRef(null), bus = useRef(null), done = useRef(null);
  const draw = (v) => { const l = road.current; if (!l) return; const n = l.getTotalLength(), d = Math.max(0.02, Math.min(0.98, v)) * n, a = l.getPointAtLength(d), b = l.getPointAtLength(Math.min(n, d + 3)), c = l.getPointAtLength(Math.max(0, d - 3)); bus.current.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${(Math.atan2(b.y - c.y, b.x - c.x) * 180) / Math.PI})`); done.current.style.strokeDasharray = `${d} ${n}`; };
  useMotionValueEvent(p, 'change', draw); useEffect(() => { draw(p.get()); }, []);
  const d = 'M60 150C200 150 230 70 380 70S600 160 760 150S980 60 1140 80';
  return <div className="road" ref={ref} aria-hidden="true"><svg viewBox="0 0 1200 230"><path d="M0 205h70v-40h34v40h40v-70h46v70h330v-52h40v52h28v-84h38v84h250v-46h50v46h130v-66h44v66h100" className="sky" /><path d={d} className="tar" /><path d={d} className="dash" /><path d={d} ref={road} className="none" /><path d={d} ref={done} className="done" />
    <circle cx="60" cy="150" r="13" /><circle cx="1140" cy="80" r="13" />
    <g ref={bus}><g transform="translate(-48 -58)"><path className="b1" d="M4 8Q4 2 10 2H74Q82 2 87 14L94 28V44H4z" fill="#FFB800" /><path className="b2" d="M4 27H94V34H4z" fill="#1B0F28" /><path className="b3" d="M12 9H28V22H12zM33 9H49V22H33zM54 9H72Q77 9 80 16L83 22H54z" fill="#2a1540" /><circle className="wh" cx="24" cy="46" r="9" fill="#1B0F28" stroke="#F7F2FC" strokeWidth="3" /><circle className="wh" cx="74" cy="46" r="9" fill="#1B0F28" stroke="#F7F2FC" strokeWidth="3" /></g></g></svg></div>;
}
// Typing questions beside every FAQ, with the call to action under it
export function AskCard({ qs, msg, n }) {
  const [k, setK] = useState(0), [c, setC] = useState(0); const still = useReducedMotion(); const q = qs[k];
  useEffect(() => { if (still) { setC(99); return; } const t = setTimeout(() => { if (c < q.length + 34) setC(c + 1); else { setC(0); setK((k + 1) % qs.length); } }, 62); return () => clearTimeout(t); }, [c, k, still]);
  return <div className="askc"><div className="chat" aria-hidden="true"><p className="me">{q.slice(0, c)}<i /></p><p className={'us' + (c > q.length + 4 ? ' on' : '')}><u /><u /><u /></p></div><WaLink msg={msg} n={n} from="faq">Ask on WhatsApp</WaLink></div>;
}
export function SchoolBoard({ schools, name }) {
  const [q, setQ] = useState(''); const hit = schools.filter((s) => s.toLowerCase().includes(q.trim().toLowerCase()));
  return <div className="board"><div className="btop"><h3>{schools.length} schools in {name}</h3><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a school" aria-label={`Find a school in ${name}`} /></div>
    <ul data-lenis-prevent tabIndex={0} aria-label={`Schools in ${name}`}>{schools.map((s) => <li key={s} hidden={!hit.includes(s)}><a href={wa(`Hi Avail, I'm interested in ${s}. Which courses and intakes are open?`)} target="_blank" rel="noopener">{s}<i>Ask</i></a></li>)}{!hit.length && <li className="none"><a href={wa(`Hi Avail, do you process applications to ${q}?`)} target="_blank" rel="noopener">Not on the list. Ask us about it<i>Ask</i></a></li>}</ul></div>;
}
// Home: news and blog slider. Moves on its own, pauses on hover, focus or the button, swipes on phones.
export function NewsSlider({ items }) {
  const [i, setI] = useState(0), [hold, setHold] = useState(false), [stop, setStop] = useState(false); const tr = useRef(null), box = useRef(null); const still = useReducedMotion(); const [seen, setSeen] = useState(false);
  const go = (k) => { const t = tr.current; t.scrollTo({ left: t.children[k].offsetLeft - t.children[0].offsetLeft, behavior: still ? 'auto' : 'smooth' }); };
  useEffect(() => { const o = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 }); o.observe(box.current); return () => o.disconnect(); }, []);
  const run = seen && !hold && !stop && !still;
  const onScroll = () => { const t = tr.current, w = t.children[1].offsetLeft - t.children[0].offsetLeft; const k = Math.round(t.scrollLeft / w); if (k !== i) setI(k); };
  return <div className={'news' + (run ? ' run' : '')} ref={box} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)} role="region" aria-roledescription="carousel" aria-label="Avail news">
    <div className="ntrack" ref={tr} onScroll={onScroll}>{items.map((x, k) => <Link key={x.href} href={x.href} className={'nslide' + (k === i ? ' on' : '')} tabIndex={k === i ? 0 : -1} aria-hidden={k !== i}><img src={asset(`/img/${x.img}.webp`)} alt={x.alt} loading="lazy" /><span className="sample">Sample photo</span><div><small>{x.cat}</small><h3>{x.title}</h3><p>{x.ex}</p><span className="btn">{x.cta || 'Read more'}</span></div></Link>)}</div>
    <div className="nbar">{items.map((x, k) => <button key={x.href} className={k === i ? 'on' : k < i ? 'past' : ''} onClick={() => go(k)} aria-label={`Show: ${x.title}`}><i onAnimationEnd={() => go((i + 1) % items.length)} /><span>{x.short}</span></button>)}<button className="npause" onClick={() => setStop(!stop)} aria-label={stop ? 'Play the news slider' : 'Pause the news slider'}>{stop ? '▶' : '❚❚'}</button></div></div>;
}
const LV = { bachelors: "Bachelor's or foundation", masters: "Master's", phd: 'PhD' };
export function DocChecklist({ data }) {
  const [l, setL] = useState('bachelors'), [on, setOn] = useState({});
  useEffect(() => { const v = new URLSearchParams(location.search).get('l'); if (LV[v]) setL(v); try { setOn(JSON.parse(localStorage.getItem('docs') || '{}')); } catch {} }, []);
  const tick = (t) => { const n = { ...on, [t]: !on[t] }; setOn(n); try { localStorage.setItem('docs', JSON.stringify(n)); } catch {} };
  const groups = data.map(([h, a]) => [h, a.filter(([, w]) => !w || w.includes(l[0]))]), all = groups.flatMap((g) => g[1].map((x) => x[0])), have = all.filter((t) => on[t]).length, need = all.filter((t) => !on[t]);
  return <div className="docs"><div className="opts" role="group" aria-label="Level">{Object.entries(LV).map(([k, t]) => <button key={k} aria-pressed={k === l} onClick={() => setL(k)}>{t}</button>)}</div>
    <div className="dprog" role="status"><span>{have} of {all.length} ready</span><i><u style={{ width: (have / all.length) * 100 + '%' }}><svg viewBox="-20 -10 32 20" aria-hidden="true"><path d="M10 0L-6-2L-10-8L-12.500-8L-10.500-1.500L-14-.8L-16-3.500L-17.500-3.500L-16.300 0L-17.500 3.500L-16 3.500L-14 .8L-10.500 1.500L-12.500 8L-10 8L-6 2Z" fill="currentColor" /></svg></u></i></div>
    <div className="dgrid">{groups.map(([h, a]) => <fieldset key={h}><legend>{h}</legend>{a.map(([t]) => <label key={t} className={on[t] ? 'on' : ''}><input type="checkbox" checked={!!on[t]} onChange={() => tick(t)} /><span>{t}</span></label>)}</fieldset>)}</div>
    <div className="row"><a className="btn wa" href={wa(`Hi Avail, I'm preparing for a ${LV[l]} abroad. I have ${have} of ${all.length} documents.${need.length ? ' Still missing: ' + need.slice(0, 6).join('; ') + '.' : ''} Can you help me?`)} target="_blank" rel="noopener" onClick={() => track('generate_lead', { form: 'checklist' })}>Send my list to a counsellor</a><button className="btn line dark" onClick={() => print()}>Print or save it</button></div>
    <small>Your ticks stay on this device. Schools and countries differ, so a counsellor confirms your final list.</small></div>;
}
// About: a suitcase of stickers. Drag them anywhere; tap one to open it.
export function Suitcase({ items }) {
  const box = useRef(null), moved = useRef(false); const [z, setZ] = useState({}); const top = useRef(1);
  return <div className="case" ref={box}><i className="handle" /><i className="strap a" /><i className="strap b" />
    {items.map(([k, t, s, href, x, y, r], i) => <motion.a key={t} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener" draggable={false} className={'stk ' + k} style={{ left: x + '%', top: y + '%', zIndex: z[i] || 0 }} initial={{ scale: 0, rotate: r * 4 }} whileInView={{ scale: 1, rotate: r }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.1 + i * 0.08 }} drag dragConstraints={box} dragElastic={0.12} dragMomentum whileDrag={{ scale: 1.1 }} whileHover={{ scale: 1.05 }} onPointerDown={() => { moved.current = false; setZ((o) => ({ ...o, [i]: ++top.current })); }} onDragStart={() => { moved.current = true; }} onClick={(e) => { if (moved.current) e.preventDefault(); }}><small>{s}</small><b>{t}</b></motion.a>)}</div>;
}
