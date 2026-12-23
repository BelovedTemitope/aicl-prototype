'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { QUAL, DEST, routes } from '@/lib/checker';
import { Stamp } from './art';
import { VISA_TOPICS } from '@/lib/services';
import { COSTS, naira, asOf } from '@/lib/costs';
import { wa, WA_EXPO, FORM, track } from '@/lib/site';

const Barcode = () => <svg className="barcode" viewBox="0 0 120 40" preserveAspectRatio="none" aria-hidden="true">{[0, 4, 7, 13, 16, 22, 25, 30, 36, 39, 45, 51, 54, 58, 64, 70, 73, 79, 82, 88, 94, 97, 102, 108, 111, 116].map((x, i) => <rect key={x} x={x} width={i % 3 ? 1.6 : 3} height="40" />)}</svg>;

export function Checker({ dest = 'UK', full = false }) {
  const [q, setQ] = useState('HND'), [g, setG] = useState(1), [d, setD] = useState(dest), [show, setShow] = useState(false);
  useEffect(() => { const v = new URLSearchParams(location.search).get('q'); if (full && QUAL[v]) { setQ(v); setG(0); } }, []);
  const list = routes(q, g), place = d === 'Not sure yet' ? 'abroad' : `in ${d === 'UK' ? 'the UK' : d}`;
  const msg = `Hi Avail, I have${/^[AH]/.test(q) ? " an" : /^(B|M)/.test(q) ? " a" : ""} ${q} (${QUAL[q][g]}) and I want to study ${place}. The checker suggested: ${list.map((r) => r[0]).join(' or ')}. Can you help me?`;
  const Field = ({ label, id, value, set, opts }) => full
    ? <fieldset><legend>{label}</legend><div className="opts">{opts.map(([v, t]) => <button type="button" key={t} aria-pressed={v === value} onClick={() => set(v)}>{t}</button>)}</div></fieldset>
    : <label htmlFor={id}><span>{label}</span><select id={id} value={value} onChange={(e) => set(id === 'ck-g' ? +e.target.value : e.target.value)}>{opts.map(([v, t]) => <option key={t} value={v}>{t}</option>)}</select></label>;
  const pickQ = (v) => { setQ(v); setG(0); setShow(false); };
  return (
    <div className={'pass' + (full ? ' full' : '')} id="checker">
      <form onSubmit={(e) => { e.preventDefault(); setShow(true); track('calculator_complete', { tool: 'eligibility', qualification: q, destination: d }); }}>
        <div className="passhead"><b>Check my options</b><small>3 questions. No sign-up.</small></div>
        <div className="fields">
          {Field({ label: 'My highest result', id: 'ck-q', value: q, set: pickQ, opts: Object.keys(QUAL).map((k) => [k, k]) })}
          {Field({ label: 'My grade', id: 'ck-g', value: g, set: (v) => { setG(v); setShow(false); }, opts: QUAL[q].map((t, i) => [i, t]) })}
          {Field({ label: 'Where I want to go', id: 'ck-d', value: d, set: (v) => { setD(v); setShow(false); }, opts: DEST.map((k) => [k, k]) })}
        </div>
        <button className="btn">Show my options</button>
      </form>
      <Barcode />
      <div aria-live="polite">{show && (
        <div className="result">
          <div><h3>You have options {place}.</h3>
            <ul>{list.map(([h, t], i) => <li key={h} style={{ '--i': i }}><b>{h}</b><span>{t}</span></li>)}</ul>
            <div className="row"><a className="btn wa" href={wa(msg)} target="_blank" rel="noopener" onClick={() => track('click_whatsapp', { from: 'checker' })}>Send my result to a counsellor</a><Link className="btn line dark" href="/study-cost/">See what it costs</Link></div>
            <small>This is a guide, not an admission decision. Each university sets its own rules and a counsellor confirms your options.</small></div>
        </div>)}</div>
    </div>
  );
}

export function CostTool({ start = 'UK' }) {
  const [c, setC] = useState(start), x = COSTS[c]; const [tu, setTu] = useState(x.tuition), [lv, setLv] = useState(0), [rate, setRate] = useState(x.rate), [show, setShow] = useState(false);
  const pick = (k) => { setC(k); setTu(COSTS[k].tuition); setLv(0); setRate(COSTS[k].rate); track('calculator_start', { tool: 'cost', country: k }); };
  useEffect(() => { const v = new URLSearchParams(location.search).get('c'); if (COSTS[v] && v !== c) pick(v); }, []);
  const r = Number(rate) || 0, live = x.living[lv][1], rows = [['Tuition, first year', tu], ['Living costs to show', live], ['Application fees', x.fees]], total = tu + live + x.fees;
  return (
    <div className="cost">
      <div className="costin">
        <div className="tabs" role="group" aria-label="Country">{Object.keys(COSTS).map((k) => <button key={k} aria-pressed={k === c} onClick={() => pick(k)}>{k}{k === c && <i />}</button>)}</div>
        <label htmlFor="tu"><span>Yearly tuition <b>{x.sym}{tu.toLocaleString()}</b></span><input id="tu" type="range" min="0" max={x.max} step={x.step} value={tu} onChange={(e) => setTu(+e.target.value)} style={{ '--v': (tu / x.max) * 100 + '%' }} /></label>
        <p className="hint">{x.tuitionNote}</p>
        {x.living.length > 1 && <div className="opts" role="group" aria-label="Where you will live">{x.living.map(([t], i) => <button key={t} aria-pressed={i === lv} onClick={() => setLv(i)}>{t}</button>)}</div>}
        <label htmlFor="rate" className="rate"><span>Naira for {x.sym}1</span><input id="rate" inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value.replace(/[^\d.]/g, ''))} /></label>
        <p className="hint">Starting rate: {x.rateNote}. Change it to the rate you see today.</p>
      </div>
      {!show ? <div className="costout wait"><h3>Your first year, broken down</h3><p>Set your tuition and today's rate, then see tuition, living costs and fees side by side.</p><ul><li>Many universities accept instalments</li><li>Living costs are lower outside major cities</li><li>A counsellor can review your budget free of charge</li></ul><button className="btn" onClick={() => { setShow(true); track('calculator_complete', { tool: 'cost', country: c }); }}>Show my budget</button></div> : <div className="costout">
        <p>Plan for about</p><strong key={naira(total * r)}>{naira(total * r)}</strong><p>{x.sym}{total.toLocaleString()} for the first year</p>
        <div className="bars">{rows.map(([t, v]) => <div key={t}><span>{t}<b>{naira(v * r)}</b></span><i><u style={{ width: Math.max(1, (v / total) * 100) + '%' }} /></i></div>)}</div>
        <small>{x.livingNote}. {x.feesNote} Flights, housing deposit and tests are extra. Figures checked {asOf}. Source: <a href={x.source[1]} target="_blank" rel="noopener">{x.source[0]}</a>.</small>
        <a className="btn" href={wa(`Hi Avail, I'm planning for ${c}. The cost tool showed about ${naira(total * r)} for the first year. Can you give me an exact breakdown?`)} target="_blank" rel="noopener" onClick={() => track('click_whatsapp', { from: 'cost_tool' })}>Get my exact breakdown</a>
      </div>}
    </div>
  );
}

const F = ({ id, label, type = 'text', auto, req = true, opts }) => <label htmlFor={id}><span>{label}</span>{opts ? <select id={id} name={id} required={req} defaultValue=""><option value="" disabled>Choose one</option>{opts.map((o) => <option key={o}>{o}</option>)}</select> : <input id={id} name={id} type={type} autoComplete={auto} required={req} />}</label>;
export function LeadForm({ kind = 'consult' }) {
  const [done, setDone] = useState(null), [busy, setBusy] = useState(false); const expo = kind === 'expo', ielts = kind === 'ielts'; const [visa, setVisa] = useState(kind === 'visa');
  useEffect(() => { if (kind === 'consult' && new URLSearchParams(location.search).get('for') === 'visa') setVisa(true); }, [kind]);
  const submit = (e) => {
    e.preventDefault(); const v = Object.fromEntries(new FormData(e.target));
    const m = expo ? `Hi Avail, please reserve my free spot at the Avail Education Fair 2027.\nName: ${v.name}\nEmail: ${v.email}\nLevel: ${v.level}\nCountry: ${v.country}`
      : ielts ? `Hi Avail, I want to register for a test.\nName: ${v.name}\nTest: ${v.test}\nWhen: ${v.when}` : visa ? `Hi Avail, I'd like a visa consultation.\nName: ${v.name}\nWhere: ${v.where}\nI need help with: ${v.topic}\nCountry: ${v.country}` : `Hi Avail, I'd like a free consultation.\nName: ${v.name}\nWhere: ${v.where}\nCountry: ${v.country}\nLevel: ${v.level}`;
    const form = visa ? 'visa' : kind, first = v.name.trim().split(' ')[0], href = wa(m, expo ? WA_EXPO : undefined);
    track('form_complete', { form });
    // With a saving address set, the enquiry is stored first and WhatsApp is optional. If saving fails, the visitor is sent to WhatsApp as before.
    if (!FORM) { setDone({ first, href, form }); return; }
    if (v.company) return; delete v.company; setBusy(true);
    let from = ''; try { from = sessionStorage.from || ''; } catch {}
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 12000);
    fetch(FORM, { method: 'POST', signal: stop.signal, body: JSON.stringify({ ...v, form, page: location.pathname, from }) }).then((r) => r.json()).then((r) => { if (!r.ok) throw 0; track('generate_lead', { form }); setDone({ first, href, form, saved: true }); }).catch(() => setDone({ first, href, form })).finally(() => { clearTimeout(t); setBusy(false); });
  };
  // Without saving, an enquiry counts only when the visitor sends it, not when the form is filled.
  const send = () => { track('click_whatsapp', { from: 'form' }); if (!done.saved && !done.sent) { track('generate_lead', { form: done.form }); setDone({ ...done, sent: true }); } };
  if (done) return <div className="form done" role="status"><h3>{done.saved ? `Thank you, ${done.first}. We have your details.` : `Thank you, ${done.first}. One more step.`}</h3><p>{done.saved ? `A counsellor will contact you to confirm${expo ? ' your spot' : ''}. For a faster reply, message us on WhatsApp.` : `Send your details to us on WhatsApp and a counsellor will confirm${expo ? ' your spot' : ''}.`}</p><a className="btn wa" href={done.href} target="_blank" rel="noopener" onClick={send}>{done.saved ? 'Chat on WhatsApp' : 'Send on WhatsApp'}</a><button className="textbtn" onClick={() => setDone(null)}>Change my details</button></div>;
  const levels = ["Bachelor's", "Master's", 'Foundation or pathway', 'PhD', 'Not sure yet'];
  return (
    <form className="form" onSubmit={submit} id={expo ? 'register' : 'book'}>
      <h2>{expo ? 'Reserve your free spot' : ielts ? 'Register for a test' : visa ? 'Book a visa consultation' : 'Book your free consultation'}</h2>
      <F id="name" label="Full name" auto="name" />
      {FORM && <><F id="phone" label="WhatsApp number" type="tel" auto="tel" /><input name="company" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" /></>}
      {expo && <F id="email" label="Email" type="email" auto="email" />}
      {ielts ? <><F id="test" label="Which test?" opts={['IELTS', 'TOEFL', 'PTE', 'SAT', 'GRE', 'GMAT', 'ACT', 'Not sure yet']} /><F id="when" label="When do you want to write it?" opts={['Within 1 month', '1 to 3 months', 'After 3 months', 'Not sure yet']} /></> : <>
        {!expo && <F id="where" label="Where should we meet?" opts={['Ikeja office', 'Alapere office', 'Online']} />}
        {visa && <F key="topic" id="topic" label="What do you need help with?" opts={VISA_TOPICS} />}
        <div className={visa ? '' : 'two'}><F id="country" label="Country" opts={expo ? ['UK', 'Canada', 'Europe', 'Australia or New Zealand', 'Asia', 'Ghana', 'Not sure yet'] : DEST} />{!visa && <F id="level" label="Level" opts={levels} />}</div></>}
      <button className="btn" disabled={busy}>{busy ? 'Sending' : expo ? 'Reserve my free spot' : ielts ? 'Ask about dates' : visa ? 'Book my visa consultation' : 'Book my free consultation'}</button>
      <small>We use your details only to reply to you. <Link href="/privacy-policy/">Privacy policy</Link></small>
    </form>
  );
}

// Home page introduction to the free tools. No naira figure here on purpose.
export function ToolCards() {
  return <div className="tcards">{[['/eligibility/', 'Free tool', 'Eligibility Checker', 'Enter your result and see your likely routes in under a minute.', 'Check my chances', 'cap', 'READY'], ['/study-cost/', 'Free tool', 'Study Cost Estimator', 'Pick a country and plan tuition and living costs in naira.', 'Plan my budget', 'coin', 'BUDGET'], ['/document-checklist/', 'Free guide', 'Document Checklist', 'See the documents you need for your study level and track what is outstanding.', 'Open the checklist', 'doc', 'PAPERS']].map(([h, k, q, t, c, ic, w], i) => <Link key={h} href={h} className={'tc t' + i} data-r style={{ '--d': i * 0.1 + 's' }}><Stamp icon={ic} word={w} i={i} /><small>{k}</small><h3>{q}</h3><p>{t}</p><span className="arrow">{c}</span></Link>)}</div>;
}
