import Link from 'next/link';
import { HeroWindow, FlightSteps, Services, WaLink } from '@/components/fx';
import { NewsSlider } from '@/components/play';
import { Voices, Stamp } from '@/components/art';
import { ToolCards, LeadForm } from '@/components/tools';
import { Dest, FaqBlock, Offices, Ld } from '@/components/ui';
import { COUNTRIES } from '@/lib/countries';
import { SERVICES } from '@/lib/services';
import { EXPO, POSTS } from '@/lib/news';
import { HOMEFAQ, STEPS, UNIS } from '@/lib/copy';
import { meta, faqLd, DOMAIN, PHONES, asset } from '@/lib/site';
export const metadata = meta({ title: 'Study Abroad Agency in Nigeria | Avail International Consult, Lagos', description: 'Study abroad agency in Lagos since 2011. University admission, student visa guidance and test preparation for the UK, Canada, Germany and more. Free consultation.', path: '/' });
export default function Home() {
  return <>
    <Ld data={{ '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: 'Avail International Consult Limited', alternateName: ['AICL', 'Avail'], url: DOMAIN, foundingDate: '2011', telephone: PHONES[0], areaServed: 'Nigeria', address: { '@type': 'PostalAddress', streetAddress: '5 Sadiku Street, Agidingbi', addressLocality: 'Ikeja', addressRegion: 'Lagos', addressCountry: 'NG' } }} />
    <Ld data={faqLd(HOMEFAQ)} />
    <section className="hero"><div className="wrap split"><div>
      <h1 className="rise">Your journey to study abroad starts with Avail International</h1>
      <p className="lead rise d1">Avail International Consult is a study abroad agency in Lagos. We guide students through university admission, student visa preparation, English tests and career choices for the UK, Canada, the USA, Germany and any other country.</p>
      <div className="row rise d2"><Link className="btn" href="/contact-us/">Book a free consultation</Link><WaLink msg="Hi Avail, I want to study abroad." from="hero" /></div>
      <ul className="does rise d3" aria-label="What we do">{[['University admission', '/services/university-admission/'], ['Student visa guidance', '/services/student-visa/'], ['IELTS and tests', '/exams/'], ['Career guidance', '/services/career-guidance/']].map(([t, h]) => <li key={h}><Link href={h}>{t}</Link></li>)}</ul>
    </div><HeroWindow /></div></section>
    <section className="unis" aria-label="Universities"><div className="wrap trust"><p><b>Since 2011</b>placing Nigerian students</p><p><b>1,135+</b>students helped abroad</p><p><b>4.7 on Google</b>from 71 reviews in Ikeja</p><p><b>Best Performing Agent</b>Oxford International, 2023</p></div><div className="marq"><div>{[...UNIS, ...UNIS].map(([n, t], i) => <img key={i} src={asset(`/img/uni/${n}.webp`)} alt={i < UNIS.length ? t : ''} />)}</div></div></section>
    <section id="what-we-do"><div className="wrap"><div className="head" data-r><h2>Study abroad services, from choosing a course to landing abroad</h2></div><Services items={SERVICES} /></div></section>
    <section className="panel"><div className="wrap"><div className="head" data-r><h2>Where do you want to study?</h2></div><div className="dests">{COUNTRIES.slice(0, 4).map((c, i) => <Dest key={c.slug} c={c} i={i} />)}</div>
      <div className="also" data-r>{COUNTRIES.slice(4).map((c) => <Link key={c.slug} href={`/countries/${c.slug}/`}>{c.short}</Link>)}<Link className="all" href="/countries/">See all destinations</Link></div></div></section>
    <section id="stories"><div className="wrap"><div className="head" data-r><h2>What our students say</h2></div><Voices link={<Link className="btn" href="/contact-us/">Book a free consultation</Link>} /></div></section>
    <section className="band"><div className="wrap"><div className="head" data-r><h2>Four steps from Lagos to your first lecture</h2></div><FlightSteps steps={STEPS} /><div className="row bandcta"><Link className="btn" href="/contact-us/">Start with a free consultation</Link></div></div></section>
    <section><div className="wrap"><div className="head side" data-r><h2>News and events</h2><Link className="arrow" href="/news/">All news and guides</Link></div><NewsSlider items={[EXPO, ...POSTS]} /></div></section>
    <FaqBlock panel title="Frequently asked questions" items={HOMEFAQ} more />
    <section id="check"><div className="wrap"><div className="head" data-r><h2>Check your chances and your budget in two minutes</h2></div><ToolCards /></div></section>
    <section className="ask"><div className="wrap split"><div data-r><h2>Talk to a counsellor today</h2><p className="lead">Tell us your preferred destination and study level. A counsellor will respond with your options, and the first consultation is free.</p><Offices /></div><div data-r style={{ '--d': '.1s' }}><LeadForm /></div></div></section>
  </>;
}
