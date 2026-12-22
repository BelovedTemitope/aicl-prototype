import Link from 'next/link';
import { Hero, FaqBlock, Closing, Pic, Ld, Sample } from './ui';
import { WaLink } from './fx';
import { Stamped, CheckCard } from './art';
import { LeadForm } from './tools';
import { crumbs, faqLd, office as ld, tel } from '@/lib/site';
export function Office({ o, area, h1, lead, street, find, areas, services, faqs, other, face, alt }) {
  return <><Ld data={crumbs([['Home', '/'], ['Lagos', '/study-abroad-agency-lagos/'], [area, o.url]])} /><Ld data={faqLd(faqs)} /><Ld data={ld(o, street, area, o.url)} />
    <Hero crumb={[['Lagos', '/study-abroad-agency-lagos/'], [area]]} h1={h1} lead={lead} img="lagos" alt={`Lagos streets near the Avail office in ${area}`} round={false}><a className="btn" href={o.map} target="_blank" rel="noopener">Get directions</a><a className="btn line" href={tel(o.phone)}>Call {o.phone}</a></Hero>
    <section style={{ paddingTop: 0 }}><div className="wrap split"><div data-r><h2>Find us</h2><p className="lead">{o.line}</p><p className="lead" style={{ marginTop: 14 }}>{find}</p><h3 style={{ marginTop: 34 }}>Close to you if you live around</h3><p className="lead" style={{ marginTop: 8 }}>{areas}</p><div className="row"><WaLink msg={`Hi Avail, I'd like to visit your ${area} office.`} from={'office_' + area} /></div></div><LeadForm /></div></section>
    <section className="panel"><div className="wrap"><div className="head" data-r><h2>What you can do at our {area} office</h2></div><Stamped items={services.map(([h, t], i) => [['chat', 'doc', 'ear', 'pen', 'shield', 'book'][i], ['MEET', 'CHECK', 'IELTS', 'APPLY', 'VISA', 'LEARN'][i], h, t])} /></div></section>
    <section><div className="wrap split"><div className="photo" style={{ aspectRatio: '1', position: 'relative' }} data-r><Pic n={face} alt={alt} /><Sample>Sample photo, real office photo to come</Sample></div><CheckCard title="What to bring" items={['WAEC, NECO, HND or degree result', 'Transcript, if you have it', 'International passport, if you have one', 'Any English test result', 'A rough idea of your budget']} note="You can still attend your first consultation if any of these are not ready." /></div></section>
    <FaqBlock panel title={`About the ${area} office`} items={faqs} msg={`Hi Avail, I have a question about your ${area} office.`} qs={["Do I need an appointment?", "What should I bring?", "What are your opening hours?"]} />
    <section><div className="wrap" data-r><h2>Not close to {area}?</h2><div className="row"><Link className="arrow" href={other[1]}>{other[0]}</Link><Link className="arrow" href="/study-abroad-agency-lagos/">Study abroad agency in Lagos</Link></div></div></section>
    <Closing msg={`Hi Avail, I have a question about your ${area} office.`} /></>;
}
