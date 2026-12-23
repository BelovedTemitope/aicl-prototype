import Link from 'next/link';
import { Hero, FaqBlock, Closing, Pic, Ld } from './ui';
import { WaLink } from './fx';
import { Stamped, CheckCard, Deco } from './art';
import { LeadForm } from './tools';
import { OfficeMap } from './map';
import { crumbs, faqLd, office as ld, tel, HOURS } from '@/lib/site';
// Office page. Everything passed in is written for one office only. Keep it that way: Google ignores copies that only swap the area name.
export function Office({ o, area, h1, lead, street, hero, heroAlt, find, ways, nearH, nearP, workH, services, links, face, alt, storyH, story, bring, faqs, qs, other }) {
  return <><Ld data={crumbs([['Home', '/'], ['Lagos', '/study-abroad-agency-lagos/'], [area, o.url]])} /><Ld data={faqLd(faqs)} /><Ld data={ld(o, street, area)} />
    <Hero crumb={[['Lagos', '/study-abroad-agency-lagos/'], [area]]} h1={h1} lead={lead} img={hero} alt={heroAlt} round={false}><Link className="btn" href="#book">Book a free consultation</Link><a className="btn line" href={o.map} target="_blank" rel="noopener">Get directions</a></Hero>
    <section className="hasd" style={{ paddingTop: 0 }}><div className="wrap split" style={{ alignItems: 'start' }}><div data-r><h2>Find our {area} office</h2>
      <dl className="ofacts"><div><dt>Address</dt><dd>{o.line}</dd></div><div><dt>Open</dt><dd>{HOURS}</dd></div><div><dt>Phone</dt><dd><a href={tel(o.phone)}>{o.phone}</a></dd></div></dl>
      <p className="lead">{find}</p><OfficeMap cid={o.cid} title={`Map of the Avail office in ${area}`} />
      <ul className="oways">{ways.map(([h, t]) => <li key={h}><b>{h}</b>{t}</li>)}</ul></div><LeadForm /></div></section>
    <section className="panel hasd"><Deco side="r" a={['cap', 'plane', 'passport']} b={['pencil', 'doc', 'book']} /><div className="wrap"><div className="head" data-r><h2>{workH}</h2></div><Stamped items={services} /><div className="also" data-r>{links.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}</div></div></section>
    <section><div className="wrap split"><div data-r><h2>{storyH}</h2>{story.map((p) => <p className="lead" key={p} style={{ marginTop: 14 }}>{p}</p>)}<div className="row"><WaLink msg={`Hi Avail, I'd like to visit your ${area} office.`} from={'office_' + area} /></div></div><div className="photo" data-r><Pic n={face} alt={alt} /></div></div></section>
    <section className="panel hasd"><Deco side="g" a={['pin', 'bus', 'globe']} b={['doc', 'passport', 'pencil']} /><div className="wrap split"><div data-r><h2>{nearH}</h2><p className="lead">{nearP}</p><ul className="chips">{o.near.map((n) => <li key={n}>{n}</li>)}</ul></div><CheckCard title="What to bring" items={bring} note="You can still attend your first consultation if any of these are not ready." /></div></section>
    <FaqBlock title={`Questions about the ${area} office`} items={faqs} msg={`Hi Avail, I have a question about your ${area} office.`} qs={qs} />
    <section style={{ paddingTop: 0 }}><div className="wrap" data-r><h2>Not close to {area}?</h2><div className="row"><Link className="arrow" href={other[1]}>{other[0]}</Link><Link className="arrow" href="/study-abroad-agency-lagos/">Study abroad agency in Lagos</Link><a className="arrow" href={`https://search.google.com/local/writereview?placeid=${o.place}`} target="_blank" rel="noopener">Visited us? Leave a Google review</a></div></div></section>
    <Closing msg={`Hi Avail, I have a question about your ${area} office.`} h={`Speak to a study abroad consultant in ${area}`} p={`Your first consultation at our ${area} office is free. Pick a time that suits you, or walk in during opening hours.`} to="#book" /></>;
}
