import Link from 'next/link';
import { Hero, Closing, Faq, Ld, Pic } from '@/components/ui';
import { WaLink } from '@/components/fx';
import { LeadForm } from '@/components/tools';

import { SERVICES, GROUPS, PAGES } from '@/lib/services';
import { meta, crumbs, faqLd, DOMAIN } from '@/lib/site';
export const dynamicParams = false;
export const generateStaticParams = () => GROUPS.map(([group]) => ({ group }));
export async function generateMetadata({ params }) { const { group } = await params, p = PAGES[group]; return meta({ title: p.title, description: p.desc, path: `/services/${group}/`, image: `/img/${p.img}.webp` }); }
export default async function Group({ params }) {
  const { group } = await params, p = PAGES[group], name = GROUPS.find((x) => x[0] === group)[1], all = SERVICES.filter((s) => s.group === group), list = all.filter((s) => s.checks), study = group === 'study', cta = study ? 'Book a free consultation' : 'Book a visa consultation';
  return <><Ld data={crumbs([['Home', '/'], ['Services', '/services/'], [name, `/services/${group}/`]])} /><Ld data={faqLd(p.faq)} />
    <Ld data={{ '@context': 'https://schema.org', '@graph': list.map((s) => ({ '@type': 'Service', name: s.h2, description: s.lead, url: DOMAIN + s.href, areaServed: 'Nigeria', provider: { '@type': 'EducationalOrganization', name: 'Avail International Consult Limited', url: DOMAIN } })) }} />
    <Hero crumb={[['Services', '/services/'], [name]]} h1={p.h1} lead={p.lead} img={p.img} alt={p.alt} round={false}><Link className="btn" href="#book">{cta}</Link><WaLink msg={p.msg} from={'service_' + group} /></Hero>
    <nav className="wrap also jump" aria-label={`${name} services`}>{all.map((s) => <Link key={s.slug} href={s.checks ? '#' + s.slug : s.href}>{s.name}</Link>)}</nav>
    <div className="wrap svrows">{list.map((s, i) => <section key={s.slug} id={s.slug} className="svrow"><div className="photo" data-r><Pic n={s.img} alt={s.alt} /></div><div data-r style={{ '--d': '.08s' }}><h2>{s.h2}</h2><p className="lead">{s.lead}</p>
      <ul className="chk">{s.checks.map(([h, t]) => <li key={h}><b>{h}</b><span>{t}</span></li>)}</ul><p className="bring"><b>Best for</b> {s.fit}</p><p className="bring"><b>Bring</b> {s.bring}.</p>
      <div className="row"><Link className="btn" href="#book">{cta}</Link><WaLink className="arrow" msg={`Hi Avail, I need help with: ${s.name}.`} from="service_section">Ask a question</WaLink></div></div></section>)}
      {study && <section className="svrow" id="tests"><div className="photo" data-r><Pic n="tests" alt="Student writing an IELTS practice test" /></div><div data-r><h2>IELTS registration and test preparation</h2><p className="lead">Register for IELTS, PTE, TOEFL, SAT, GRE or GMAT and join a four-week tutorial at our Ikeja office.</p><div className="row"><Link className="btn" href="/exams/">See tests and fees</Link></div></div></section>}</div>
    <section className="panel"><div className="wrap split" style={{ alignItems: 'start' }}><div data-r><h2>{name} questions</h2><div style={{ marginTop: 24 }}><Faq items={p.faq} /></div>{!study && <p className="note">Avail prepares and guides your application. The embassy or responsible authority makes the final decision.</p>}</div><LeadForm kind={study ? 'consult' : 'visa'} /></div></section>
    <section><div className="wrap" data-r><h2>More ways we can help</h2><div className="also" style={{ marginTop: 28 }}>{GROUPS.filter((g) => g[0] !== group).map(([id, t]) => <Link key={id} href={`/services/${id}/`}>{t} services</Link>)}<Link className="all" href="/services/">See all services</Link></div></div></section>
    <Closing msg={p.msg} {...(study ? {} : { h: 'Speak to a visa consultant in Lagos', p: 'Visit our Ikeja or Alapere office, or meet us online. We will review your situation and explain the options open to you.', cta, to: '#book' })} /></>;
}
