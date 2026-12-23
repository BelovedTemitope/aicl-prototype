import Link from 'next/link';
import { HeroWindow, WaIcon, FlightSteps, Services, WaLink } from '@/components/fx';
import { NewsSlider } from '@/components/play';
import { Voices, Stamp, Deco } from '@/components/art';
import { ToolCards, LeadForm } from '@/components/tools';
import { Dest, FaqBlock, Offices, Ld } from '@/components/ui';
import { COUNTRIES } from '@/lib/countries';
import { SERVICES, GROUPS } from '@/lib/services';
import { EXPO, POSTS } from '@/lib/news';
import { HOMEFAQ, STEPS, UNIS } from '@/lib/copy';
import { meta, faqLd, DOMAIN, PHONES, asset } from '@/lib/site';
export const metadata = meta({ title: 'Study Abroad Agency in Nigeria | Avail International Consult', description: 'Study abroad agency in Nigeria since 2011. University admission, student, visit and work visa guidance, relocation and IELTS in Lagos. Free consultation.', path: '/' });
export default function Home() {
  return <>
    <Ld data={{ '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: 'Avail International Consult Limited', alternateName: ['AICL', 'Avail'], url: DOMAIN, foundingDate: '2011', telephone: PHONES[0], areaServed: 'Nigeria', address: { '@type': 'PostalAddress', streetAddress: '5 Sadiku Street, Agidingbi', addressLocality: 'Ikeja', addressRegion: 'Lagos', addressCountry: 'NG' } }} />
    <Ld data={faqLd(HOMEFAQ)} />
    <section className="hero"><div className="wrap split"><div>
      <h1 className="rise">Study, work and relocate abroad <span className="wa-l">with Avail</span></h1>
      <p className="lead rise d1">Avail International Consult is a study abroad agency in Lagos. We guide you through university admission, student, visit and work visas, relocation and English tests for the UK, Canada, Germany and more.</p>
      <div className="row rise d2"><Link className="btn" href="/contact-us/">Book a free consultation</Link><WaLink msg="Hi Avail, I'd like to speak to a counsellor." from="hero"><WaIcon /><span>Chat on WhatsApp</span></WaLink></div>
      <p className="mlead rise d3">Admission, visa guidance and English tests</p>
      <ul className="does rise d3" aria-label="What we do">{[['University admission', '/services/study/#university-admission'], ['Student visas', '/services/study/#student-visa'], ['Visit visas', '/services/visit/'], ['Work visas', '/services/work/'], ['Relocation', '/services/relocate/'], ['IELTS and tests', '/exams/']].map(([t, h]) => <li key={h}><Link href={h}>{t}</Link></li>)}</ul>
    </div><HeroWindow /></div></section>
    <section className="unis" aria-label="Universities"><div className="wrap trust"><p><b>Since 2011</b>placing Nigerian students</p><p><b>1,135+</b>students helped abroad</p><p><b>4.7 on Google</b>from 71 reviews in Ikeja</p><p><b>Best Performing Agent</b>Oxford International, 2023</p></div><div className="marq"><div>{[...UNIS, ...UNIS].map(([n, t], i) => <img key={i} src={asset(`/img/uni/${n}.webp`)} alt={i < UNIS.length ? t : ''} />)}</div></div></section>
    <section className="hasd" id="what-we-do"><Deco side="r" a={['cap', 'plane', 'passport']} b={['suitcase', 'house', 'globe']} move="plane" /><div className="wrap"><div className="head" data-r><h2>How we help you study, visit, work or relocate abroad</h2></div><Services items={SERVICES} groups={GROUPS} /></div></section>
    <section className="panel hasd"><Deco side="g" a={['globe', 'pin', 'bus']} b={['school', 'plane', 'pin']} /><div className="wrap"><div className="head" data-r><h2>Where do you want to study?</h2></div><div className="dests">{COUNTRIES.slice(0, 4).map((c, i) => <Dest key={c.slug} c={c} i={i} />)}</div>
      <div className="also" data-r>{COUNTRIES.slice(4).map((c) => <Link key={c.slug} href={`/countries/${c.slug}/`}>{c.short}</Link>)}<Link className="all" href="/countries/">See all destinations</Link></div></div></section>
    <section id="stories"><div className="wrap"><div className="head" data-r><h2>What our students say</h2></div><Voices link={<Link className="btn" href="/contact-us/">Book a free consultation</Link>} /></div></section>
    <section className="band hasd"><Deco side="g" a={['calendar', 'chat', 'doc']} b={['cap', 'pencil', 'book']} move="cap" /><div className="wrap"><div className="head" data-r><h2>Four steps from Lagos to your first lecture</h2></div><FlightSteps steps={STEPS} /><div className="row bandcta"><Link className="btn" href="/contact-us/">Start with a free consultation</Link></div></div></section>
    <section className="hasd"><Deco side="r" a={['horn', 'calendar', 'star']} b={['paper', 'chat', 'horn']} move="horn" /><div className="wrap"><div className="head side" data-r><h2>News and events</h2><Link className="arrow" href="/news/">All news and guides</Link></div><NewsSlider items={[EXPO, ...POSTS.filter((p) => p.home)]} /></div></section>
    <FaqBlock panel title="Frequently asked questions" items={HOMEFAQ} more />
    <section className="hasd" id="check"><Deco side="r" a={['calc', 'ruler', 'naira']} b={['doc', 'pencil', 'triangle']} /><div className="wrap"><div className="head" data-r><h2>Check your chances and your budget in two minutes</h2></div><ToolCards /></div></section>
    <section className="ask hasd"><Deco side="g" a={['phone', 'mail', 'chat']} b={['pin', 'clock', 'phone']} move="phone" /><div className="wrap split"><div data-r><h2>Talk to a counsellor today</h2><p className="lead">Tell us your preferred destination and study level. A counsellor will respond with your options, and the first consultation is free.</p><Offices /></div><div data-r style={{ '--d': '.1s' }}><LeadForm /></div></div></section>
  </>;
}
