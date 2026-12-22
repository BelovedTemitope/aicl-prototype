import Link from 'next/link';
import { Hero, Faq, Closing, Pic, Ld, Sample } from './ui';
import { WaLink } from './fx';
import { LeadForm } from './tools';
import { crumbs, faqLd, office as ld, tel } from '@/lib/site';
export function Office({ o, area, h1, lead, street, find, areas, services, faqs, other, face, alt }) {
  return <><Ld data={crumbs([['Home', '/'], ['Lagos', '/study-abroad-agency-lagos/'], [area, o.url]])} /><Ld data={faqLd(faqs)} /><Ld data={ld(o, street, area, o.url)} />
    <Hero crumb={[['Lagos', '/study-abroad-agency-lagos/'], [area]]} h1={h1} lead={lead} img="lagos" alt={`Lagos streets near the Avail office in ${area}`} round={false}><a className="btn" href={o.map} target="_blank" rel="noopener">Get directions</a><a className="btn line" href={tel(o.phone)}>Call {o.phone}</a></Hero>
    <section style={{ paddingTop: 0 }}><div className="wrap split"><div data-r><h2>Find us</h2><p className="lead">{o.line}</p><p className="lead" style={{ marginTop: 14 }}>{find}</p><h3 style={{ marginTop: 34 }}>Close to you if you live around</h3><p className="lead" style={{ marginTop: 8 }}>{areas}</p><div className="row"><WaLink msg={`Hi Avail, I'd like to visit your ${area} office.`} from={'office_' + area} /></div></div><LeadForm /></div></section>
    <section className="panel"><div className="wrap"><div className="head" data-r><h2>What you can do at our {area} office</h2></div><div className="three">{services.map(([h, t]) => <div key={h} data-r><h3>{h}</h3><p>{t}</p></div>)}</div></div></section>
    <section><div className="wrap split"><div className="photo" style={{ aspectRatio: '1', position: 'relative' }} data-r><Pic n={face} alt={alt} /><Sample>Sample photo, real office photo to come</Sample></div><div data-r><h2>What to bring</h2><div className="prose"><ul>{['WAEC, NECO, HND or degree result', 'Transcript, if you have it', 'International passport, if you have one', 'Any English test result', 'A rough idea of your budget'].map((x) => <li key={x}>{x}</li>)}</ul></div><p className="note">Missing something? Come anyway. The first visit is a conversation.</p></div></div></section>
    <section className="panel"><div className="wrap faqs"><h2>About the {area} office</h2><Faq items={faqs} /></div></section>
    <section><div className="wrap" data-r><h2>Not close to {area}?</h2><div className="row"><Link className="arrow" href={other[1]}>{other[0]}</Link><Link className="arrow" href="/study-abroad-agency-lagos/">Study abroad agency in Lagos</Link></div></div></section>
    <Closing msg={`Hi Avail, I have a question about your ${area} office.`} /></>;
}
