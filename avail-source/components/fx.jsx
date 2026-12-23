'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Img } from './img';
import { useProgress, useStill, calm } from './use';
import { asset, wa, WA, track } from '@/lib/site';

// Smooth scrolling plus one observer that reveals anything with data-r
export function Motion() {
  const path = usePathname();
  useEffect(() => {
    if (calm() || !matchMedia('(pointer:fine)').matches) return;
    // Computers only. Phones already scroll smoothly on their own, so they never download this.
    let id, l, off; import('lenis').then(({ default: Lenis }) => { if (off) return; l = new Lenis({ lerp: 0.12, anchors: true }); const f = (t) => { l.raf(t); id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); });
    return () => { off = true; cancelAnimationFrame(id); l?.destroy(); };
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('[data-r]').forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [path]);
  return null;
}

const NAV = [['Services', '/services/'], ['Destinations', '/countries/'], ['Tests', '/exams/'], ['News', '/news/'], ['Education Fair', '/expo-2027/'], ['About', '/about-avail-international-consult/']];
const TOOLS = [['Eligibility checker', '/eligibility/', 'See your likely study routes'], ['Study cost estimator', '/study-cost/', 'Plan tuition and living costs'], ['Document checklist', '/document-checklist/', 'Track what you still need']];
function ToolsMenu({ path }) {
  const [on, setOn] = useState(false); const box = useRef(null);
  useEffect(() => { setOn(false); }, [path]);
  return <div className={'tmenu' + (on ? ' on' : '')} ref={box} onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)} onBlur={(e) => { if (!box.current.contains(e.relatedTarget)) setOn(false); }} onKeyDown={(e) => { if (e.key === 'Escape') { setOn(false); box.current.querySelector('button').focus(); } }}>
    <button type="button" aria-expanded={on} aria-current={TOOLS.some((t) => t[1] === path) ? 'page' : undefined} onClick={(e) => setOn(e.detail ? true : !on)}>Tools</button><div>{TOOLS.map(([t, h, s]) => <Link key={h} href={h}><b>{t}</b><small>{s}</small></Link>)}</div></div>;
}
export function Header() {
  const [open, setOpen] = useState(false); const [solid, setSolid] = useState(false); const path = usePathname();
  const topic = path.includes('/countries/') && path !== '/countries/' ? ` I'm looking at ${path.split('/').filter(Boolean).pop()}.` : '';
  useEffect(() => { const f = () => setSolid(scrollY > 24); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; const k = (e) => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k); return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; }; }, [open]);
  return (
    <header className={'top' + (solid || open ? ' solid' : '')}>
      <div className="wrap bar">
        <Link href="/" aria-label="Avail International Consult, home"><img src={asset('/img/logo-full.svg')} width="152" height="71" alt="Avail International Consult" /></Link>
        <nav className="links" aria-label="Main">{NAV.map(([t, h]) => [<Link key={h} href={h} aria-current={path === h ? 'page' : undefined}>{t}</Link>, h === '/exams/' && <ToolsMenu key="tools" path={path} />])}</nav>
        <div className="cta"><WaLink className="btn sm wa" msg={`Hi Avail, I want to study abroad.${topic}`} from="header">WhatsApp</WaLink><Link className="btn sm" href="/contact-us/">Book free<span>&nbsp;consultation</span></Link></div>
        <button className="burger" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
      {open && (
        <nav className="sheet" aria-label="Mobile">
          {[...NAV, ...TOOLS, ['Our Lagos offices', '/study-abroad-agency-lagos/'], ['Questions', '/faq/']].map(([t, h], i) => <span key={h} style={{ '--i': i }}><Link href={h}>{t}</Link></span>)}
          <Link className="btn" href="/contact-us/">Book a free consultation</Link>
        </nav>)}
    </header>
  );
}
export function WaLink({ msg, n = WA, className = 'btn wa', children = 'Chat on WhatsApp', from = 'page' }) {
  return <a className={className} href={wa(msg, n)} target="_blank" rel="noopener" onClick={() => track('click_whatsapp', { from })}>{children}</a>;
}
const STOPS = [['uk', 'London'], ['canada', 'Toronto'], ['germany', 'Berlin'], ['ireland', 'Dublin'], ['australia', 'Sydney']];
export function HeroWindow() {
  const [i, setI] = useState(0), [go, setGo] = useState(false); const ref = useRef(null), view = useRef(null), pic = useRef(null);
  useProgress(ref, [0, 0], [1, 0], (v) => { if (calm()) return; view.current.style.transform = `translateY(${v * 11}%)`; pic.current.style.transform = `translateY(${v * -36}px)`; });
  // London loads with the page. The other cities wait until everything else is in.
  useEffect(() => { if (calm()) return; let t, a; const f = () => { a = setTimeout(() => { setGo(true); t = setInterval(() => setI((v) => (v + 1) % STOPS.length), 4200); }, 1800); }; document.readyState === 'complete' ? f() : addEventListener('load', f, { once: true }); return () => { clearTimeout(a); clearInterval(t); removeEventListener('load', f); }; }, []);
  // While the first screen shows, phones hide the second WhatsApp button and the floating bubble.
  useEffect(() => { const c = document.documentElement.classList, o = new IntersectionObserver(([e]) => c.toggle('onhero', e.intersectionRatio > 0.3), { threshold: [0, 0.3, 0.6] }); o.observe(ref.current); return () => { o.disconnect(); c.remove('onhero'); }; }, []);
  return (
    <div className="herowin" ref={ref}>
      <div className="window"><div className="view" ref={view}>
        {STOPS.map(([s], k) => (k === 0 || (go && (k === i || k === (i + 1) % STOPS.length || k === (i + STOPS.length - 1) % STOPS.length))) && <Img key={s} n={s} eager sizes="(max-width:760px) 130vw, 420px" alt={k === 0 ? 'London at dusk seen from an airplane window' : ''} data-c={s} className={k === i ? 'on' : ''} />)}
      </div><i className="shade" /></div>
      <Img ref={pic} n="hero-student" eager sizes="(max-width:760px) 330px, 400px" className="student" alt="Nigerian student with a backpack, ready to study abroad" fetchPriority="high" />
      <div className="nextstop" aria-hidden="true"><small>Next stop</small><b key={i}>{STOPS[i][1]}</b></div>
      <div className="hdots" aria-hidden="true">{STOPS.map(([s], k) => <i key={s} className={k === i ? 'on' : ''} />)}</div>
    </div>
  );
}
export const WaIcon = () => <svg className="wai" viewBox="0 0 24 24" aria-hidden="true"><path d={'M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.300-.4.800-1.400.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 3 3 0 0 0-.9 2.200 5.200 5.200 0 0 0 1.100 2.700 11.800 11.800 0 0 0 4.500 4c1.700.700 2.300.800 3.200.600.500-.1 1.500-.6 1.700-1.200.2-.6.200-1.100.2-1.200-.1-.1-.3-.2-.5-.3z'} fill="currentColor" /></svg>;

export function FlightSteps({ steps }) {
  const box = useRef(null), line = useRef(null), plane = useRef(null);
  const draw = (v) => {
    const l = line.current; if (!l) return; const n = l.getTotalLength(), d = Math.max(0, Math.min(1, v)) * n;
    const a = l.getPointAtLength(d), b = l.getPointAtLength(Math.min(n, d + 2)), c = l.getPointAtLength(Math.max(0, d - 2));
    plane.current.setAttribute('transform', `translate(${a.x} ${a.y}) rotate(${(Math.atan2(b.y - c.y, b.x - c.x) * 180) / Math.PI})`);
    l.style.strokeDasharray = `${d} ${n}`; box.current.style.setProperty('--p', v);
  };
  useProgress(box, [0, 0.8], [1, 0.6], draw); useEffect(() => { draw(0); }, []);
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
// Services in four tabs. A plane moves to the tab you pick; the photo fades into the list.
export function Services({ items, groups }) {
  const [g, setG] = useState(0), [on, setOn] = useState({}); const tabs = useRef([]), box = useRef(null), tx = useRef(null); const still = useStill(); const [seen, setSeen] = useState(false), [stop, setStop] = useState(false);
  // Phones: the tabs move on their own while on screen. A tap or sideways swipe stops them; scrolling past does not.
  useEffect(() => { const o = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { rootMargin: '-25% 0px -35% 0px' }); o.observe(box.current); return () => o.disconnect(); }, []);
  useEffect(() => { if (!seen || stop || still || !matchMedia('(max-width:760px)').matches) return; const t = setTimeout(() => setG((v) => (v + 1) % groups.length), 5000); return () => clearTimeout(t); }, [seen, stop, still, g, groups.length]);
  const swipe = (e) => { const [x, y] = tx.current || [], q = e.changedTouches[0]; tx.current = null; if (x === undefined) return; const dx = q.clientX - x, dy = Math.abs(q.clientY - y); if (dy > 12 && dy > Math.abs(dx)) return; setStop(true); if (Math.abs(dx) > 50) setG((v) => Math.max(0, Math.min(groups.length - 1, v + (dx < 0 ? 1 : -1)))); };
  useEffect(() => { const f = () => { const k = groups.findIndex((x) => '#' + x[0] === location.hash); if (k > -1) { setG(k); setStop(true); tabs.current[k]?.closest('.svt').scrollIntoView(); } }; f(); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, [groups]);
  const key = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const k = (g + d + groups.length) % groups.length; setG(k); tabs.current[k].focus(); };
  // The plane line sits under the chosen tab and glides to the next one.
  const line = useRef(null); useEffect(() => { const f = () => { const t = tabs.current[g]; line.current.style.cssText = `width:${t.offsetWidth}px;transform:translate(${t.offsetLeft}px,${t.offsetTop + t.offsetHeight - 1}px)`; }; f(); document.fonts?.ready.then(f); addEventListener('resize', f); return () => removeEventListener('resize', f); }, [g]);
  const list = groups.map(([id]) => items.filter((x) => x.group === id)), cur = list[g][on[g] || 0], next = list[(g + 1) % groups.length][0]; const had = useRef(new Set()); had.current.add(cur.slug); if (seen) had.current.add(next.slug);
  return <div className="svt" ref={box} onTouchStart={(e) => { tx.current = [e.touches[0].clientX, e.touches[0].clientY]; }} onTouchEnd={swipe}>
    <div className="svtabs" role="tablist" aria-label="Services" onKeyDown={key}>{groups.map(([id, t], i) => <button key={id} id={'tab-' + id} role="tab" aria-selected={i === g} aria-controls={'panel-' + id} tabIndex={i === g ? 0 : -1} ref={(el) => { tabs.current[i] = el; }} onClick={() => { setG(i); track('service_tab', { tab: id }); }}>{t}</button>)}<i className="svline" ref={line}><svg viewBox="-20 -10 32 20" aria-hidden="true"><path d="M10 0L-6-2L-10-8L-12.500-8L-10.500-1.500L-14-.8L-16-3.500L-17.500-3.500L-16.300 0L-17.500 3.500L-16 3.500L-14 .8L-10.500 1.500L-12.500 8L-10 8L-6 2Z" fill="currentColor" /></svg></i></div>
    <div className="svbody"><div className="svpic" aria-hidden="true">{items.filter((x) => had.current.has(x.slug)).map((x) => <Img key={x.slug} n={x.img} sizes="(max-width:760px) 94vw, 760px" data-n={x.img} className={x === cur ? 'on' : ''} />)}</div>
      <div className="svlists">{groups.map(([id, , line], i) => <div key={id} className="svlist" role="tabpanel" id={'panel-' + id} aria-labelledby={'tab-' + id} hidden={i !== g}><p>{line}</p><ul>{list[i].map((x, k) => <li key={x.slug}><Link href={x.href} onMouseEnter={() => setOn({ ...on, [i]: k })} onFocus={() => setOn({ ...on, [i]: k })} className={k === (on[i] || 0) ? 'on' : ''}><span><b>{x.name}</b><small>{x.line}</small></span><i>Learn more</i></Link></li>)}</ul></div>)}</div></div>
    <div className="svask"><p><b>Not sure which visa fits?</b> Tell us your plans and we will point you to the right one.</p><Link className="btn" href="/contact-us/?for=visa#book">Book a visa consultation</Link></div>
  </div>;
}
