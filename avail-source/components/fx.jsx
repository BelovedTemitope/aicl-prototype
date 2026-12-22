'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent, AnimatePresence, useReducedMotion } from 'motion/react';
import { asset, wa, WA, track } from '@/lib/site';

// Smooth scrolling plus one observer that reveals anything with data-r
export function Motion() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const l = new Lenis({ lerp: 0.12, anchors: true });
    let id; const f = (t) => { l.raf(t); id = requestAnimationFrame(f); }; id = requestAnimationFrame(f);
    return () => { cancelAnimationFrame(id); l.destroy(); };
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('[data-r]').forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [path]);
  return null;
}

const NAV = [['Services', '/services/'], ['Destinations', '/countries/'], ['Tests', '/exams/'], ['News', '/news/'], ['Expo 2027', '/expo-2027/'], ['About', '/about-avail-international-consult/']];
export function Header() {
  const [open, setOpen] = useState(false); const [solid, setSolid] = useState(false); const path = usePathname();
  const topic = path.includes('/countries/') && path !== '/countries/' ? ` I'm looking at ${path.split('/').filter(Boolean).pop()}.` : '';
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > 24));
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; const k = (e) => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k); return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; }; }, [open]);
  return (
    <header className={'top' + (solid || open ? ' solid' : '')}>
      <div className="wrap bar">
        <Link href="/" aria-label="Avail International Consult, home"><img src={asset('/img/logo-white.png')} width="156" height="42" alt="AICL Education, Avail International Consult Limited" /></Link>
        <nav className="links" aria-label="Main">{NAV.map(([t, h]) => <Link key={h} href={h} aria-current={path === h ? 'page' : undefined}>{t}</Link>)}</nav>
        <div className="cta"><WaLink className="btn sm wa" msg={`Hi Avail, I want to study abroad.${topic}`} from="header">WhatsApp</WaLink><Link className="btn sm" href="/contact-us/">Book free<span>&nbsp;consultation</span></Link></div>
        <button className="burger" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
      <AnimatePresence>{open && (
        <motion.nav className="sheet" aria-label="Mobile" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.25 }}>
          {[...NAV, ['Check my chances', '/eligibility/'], ['Plan my budget', '/study-cost/'], ['Our Lagos offices', '/study-abroad-agency-lagos/'], ['Questions', '/faq/']].map(([t, h], i) => <motion.span key={h} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}><Link href={h}>{t}</Link></motion.span>)}
          <Link className="btn" href="/contact-us/">Book a free consultation</Link>
        </motion.nav>)}</AnimatePresence>
    </header>
  );
}
export function WaLink({ msg, n = WA, className = 'btn wa', children = 'Chat on WhatsApp', from = 'page' }) {
  return <a className={className} href={wa(msg, n)} target="_blank" rel="noopener" onClick={() => track('click_whatsapp', { from })}>{children}</a>;
}
const STOPS = [['uk', 'London'], ['canada', 'Toronto'], ['germany', 'Berlin'], ['usa', 'New York'], ['australia', 'Sydney']];
export function HeroWindow() {
  const [i, setI] = useState(0); const ref = useRef(null); const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', still ? '0%' : '11%']); const ys = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : -36]);
  useEffect(() => { if (still) return; const t = setInterval(() => setI((v) => (v + 1) % STOPS.length), 4200); return () => clearInterval(t); }, [still]);
  return (
    <div className="herowin" ref={ref}>
      <div className="window"><motion.div style={{ y }} className="view">
        {STOPS.map(([s, c], k) => (k === 0 || k === i || k === (i + 1) % STOPS.length || k === (i + STOPS.length - 1) % STOPS.length) && <img key={s} src={asset(`/img/${s}.webp`)} alt={k === 0 ? 'London at dusk seen from an airplane window' : ''} className={k === i ? 'on' : ''} />)}
      </motion.div><i className="shade" /></div>
      <motion.img style={{ y: ys }} className="student" src={asset('/img/hero-student.webp')} width="973" height="1300" alt="Nigerian student with a backpack, ready to study abroad" fetchPriority="high" />
      <div className="nextstop" aria-hidden="true"><small>Next stop</small><AnimatePresence mode="wait"><motion.b key={i} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={{ duration: 0.3 }}>{STOPS[i][1]}</motion.b></AnimatePresence></div>
    </div>
  );
}

export function FlightSteps({ steps }) {
  const box = useRef(null), line = useRef(null), plane = useRef(null);
  const { scrollYProgress } = useScroll({ target: box, offset: ['start 80%', 'end 60%'] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const draw = (v) => {
    const l = line.current; if (!l) return; const n = l.getTotalLength(), d = Math.max(0, Math.min(1, v)) * n;
    const a = l.getPointAtLength(d), b = l.getPointAtLength(Math.min(n, d + 2)), c = l.getPointAtLength(Math.max(0, d - 2));
    plane.current.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${(Math.atan2(b.y - c.y, b.x - c.x) * 180) / Math.PI})`);
    l.style.strokeDasharray = `${d} ${n}`; box.current.style.setProperty('--p', v);
  };
  useMotionValueEvent(p, 'change', draw);
  useEffect(() => { draw(p.get()); }, []);
  const d = 'M10 120 C 180 10, 260 10, 380 80 S 640 150, 760 70 S 1000 0, 1190 60';
  return (
    <div className="flight" ref={box}>
      <svg viewBox="0 0 1200 160" aria-hidden="true"><path d={d} className="ghost" /><path d={d} ref={line} className="trail" /><g ref={plane}><path d="M16 0 L-8 -3 L-14 -10 L-17 -10 L-14 -2 L-20 -1 L-23 -5 L-25 -5 L-23 0 L-25 5 L-23 5 L-20 1 L-14 2 L-17 10 L-14 10 L-8 3 Z" fill="#FFB800" /></g></svg>
      <ol>{steps.map(([h, t], i) => <li key={h} data-r style={{ '--d': i * 0.09 + 's' }}><h3>{h}</h3><p>{t}</p></li>)}</ol>
    </div>
  );
}
export function Countdown() {
  const [n, setN] = useState(null);
  useEffect(() => { const f = () => setN(Math.max(0, new Date('2027-02-20T10:00:00+01:00') - Date.now())); f(); const t = setInterval(f, 1000); return () => clearInterval(t); }, []);
  if (!n) return <div className="flip" />;
  const v = [[Math.floor(n / 864e5), 'days'], [Math.floor(n / 36e5) % 24, 'hours'], [Math.floor(n / 6e4) % 60, 'minutes'], [Math.floor(n / 1e3) % 60, 'seconds']];
  return <div className="flip" role="timer" aria-label={`${v[0][0]} days to go`}>{v.map(([x, t]) => <span key={t} aria-hidden="true"><b key={x}>{String(x).padStart(2, '0')}</b><small>{t}</small></span>)}</div>;
}
export function Services({ items }) {
  const [on, setOn] = useState(0);
  return <div className="svc">
    <div className="svcpic" aria-hidden="true">{items.map((x, i) => <img key={x.slug} src={asset(`/img/${x.img}.webp`)} alt="" loading="lazy" data-n={x.img} className={i === on ? 'on' : ''} />)}<em className="sample">Sample photo</em></div>
    <ul>{items.map((x, i) => <li key={x.slug} data-r style={{ '--d': i * 0.05 + 's' }}><Link href={x.href} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} className={i === on ? 'on' : ''}><span><b>{x.name}</b><small>{x.line}</small></span><i>Learn more</i></Link></li>)}</ul>
  </div>;
}
