import Link from 'next/link';
import { HeroWindow, FlightSteps, WaLink } from '@/components/fx';
import { Checker, CostTool } from '@/components/tools';
import { Dest, Faq, Offices, Closing, Pic, Sample, Ld } from '@/components/ui';
import { COUNTRIES } from '@/lib/countries';
import { HOMEFAQ, STEPS } from '@/lib/copy';
import { meta, faqLd, DOMAIN, PHONES } from '@/lib/site';
export const metadata = meta({ title: 'Study Abroad Agency in Nigeria | Avail International Consult, Lagos', description: 'Study abroad agency in Lagos, Nigeria since 2011. Check your options with WAEC, HND, 2:2 or third class, see costs in naira and book a free consultation.', path: '/' });
const names = ['University of Leicester', 'De Montfort University', 'University of East Anglia', 'Humber College', 'Middlesex University', 'University of Windsor', 'University of Bradford', 'GISMA', 'Dublin City University', 'BPP University', 'Vistula University', 'University of Tasmania', 'Swansea University', 'Seneca Polytechnic'];
export default function Home() {
  return <>
    <Ld data={{ '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: 'Avail International Consult Limited', alternateName: ['AICL', 'Avail'], url: DOMAIN, foundingDate: '2011', telephone: PHONES[0], areaServed: 'Nigeria', address: { '@type': 'PostalAddress', streetAddress: '5 Sadiku Street, Agidingbi', addressLocality: 'Ikeja', addressRegion: 'Lagos', addressCountry: 'NG' } }} />
    <Ld data={faqLd(HOMEFAQ)} />
    <section className="hero"><div className="wrap split"><div>
      <h1 className="rise">Study abroad from Nigeria with the result you have.</h1>
      <p className="lead rise d1">WAEC, HND, 2:2 or third class, there is usually a way in. We are a study abroad agency in Lagos, and we will tell you honestly which way is yours.</p>
      <div className="row rise d2"><Link className="btn" href="/contact-us/">Book a free consultation</Link><WaLink className="arrow" msg="Hi Avail, I want to study abroad." from="hero">Ask on WhatsApp</WaLink></div>
      <p className="proof rise d3"><span><b>4.7</b> on Google</span><span>Since <b>2011</b></span><span><b>1,135+</b> students placed</span></p>
    </div><HeroWindow /></div>
      <div className="wrap passwrap rise d3"><Checker /></div>
      <div className="marq" aria-label="Some of the universities we process applications to"><div>{[...names, ...names].map((n, i) => <span key={i} aria-hidden={i >= names.length}>{n}</span>)}</div></div>
    </section>
    <section><div className="wrap"><div className="head" data-r><h2>What will it cost in naira?</h2><p>Put in the tuition on your offer, or a guess. The tool adds the living costs and fees each government publishes.</p></div><div data-r><CostTool /></div></div></section>
    <section className="panel"><div className="wrap"><div className="head" data-r><h2>Your grade decides the route, not whether you can go.</h2></div>
      <div className="stories">{[['graduate', "HND to master's", 'Through a top-up or pre-master’s year', 'Nigerian graduate in cap and gown on a UK campus'], ['student-snow', "Third class to master's", 'At a school that accepts your grade', 'Nigerian student on a snowy campus in Canada'], ['student-library', "WAEC to bachelor's", 'Starting with a foundation year', 'Nigerian student with books in a university library in Germany']].map(([n, h, t, a], i) => <article className="story" key={n} data-r style={{ '--d': i * 0.1 + 's' }}><Pic n={n} alt={a} /><Sample /><div><h3>{h}</h3><p>{t}</p></div></article>)}</div>
      <div className="row"><Link className="arrow" href="/success-stories/">See student stories</Link></div></div></section>
    <section><div className="wrap"><div className="head" data-r><h2>Where do you want to go?</h2></div><div className="dests">{COUNTRIES.slice(0, 4).map((c, i) => <Dest key={c.slug} c={c} i={i} />)}</div><div className="row"><Link className="arrow" href="/countries/">All study abroad destinations</Link></div></div></section>
    <section className="band"><div className="wrap"><div className="head" data-r><h2>What happens after you message us</h2></div><FlightSteps steps={STEPS} /></div></section>
    <section><div className="wrap split"><div className="team"><figure data-r><Pic n="counsellor-woman" alt="Avail study abroad counsellor in a purple polo shirt" /><Sample /></figure><figure data-r style={{ '--d': '.12s' }}><Pic n="counsellor-man" alt="Avail education consultant at his desk in Lagos" /><Sample /></figure></div>
      <div data-r><h2>Sit with someone who knows the way.</h2><p className="lead">Meet a counsellor in Ikeja, in Alapere or on a video call. Bring your parents or your sponsor, because their questions matter too.</p><div className="row"><Link className="arrow" href="/study-abroad-agency-lagos/">Our Lagos offices</Link></div></div></div></section>
    <section className="expo"><div className="wrap"><Pic n="fair" alt="Students and parents meeting universities at an education fair in Lagos" /><div data-r><h2>Meet the universities in person.</h2><p className="lead">Avail Education Expo 2027. Saturday 20 February, 10am to 4pm, Marriott Hotel, Ikeja GRA.</p><div className="row"><Link className="btn" href="/expo-2027/">Reserve a free spot</Link></div></div></div></section>
    <section><div className="wrap faqs"><div data-r><h2>Quick answers</h2><div className="row"><Link className="arrow" href="/faq/">All questions</Link></div></div><Faq items={HOMEFAQ} /></div></section>
    <Closing />
  </>;
}
