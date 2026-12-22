import Link from 'next/link';
import { Hero, Faq, Closing, Ld } from '@/components/ui';
import { WaLink } from '@/components/fx';
import { Checker, CostTool } from '@/components/tools';
import { COUNTRIES, byslug } from '@/lib/countries';
import { COSTS } from '@/lib/costs';
import { FREE } from '@/lib/copy';
import { meta, crumbs, faqLd } from '@/lib/site';
export const dynamicParams = false;
export const generateStaticParams = () => COUNTRIES.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) { const c = byslug((await params).slug); return meta({ title: c.title, description: c.desc, path: `/countries/${c.slug}/`, image: `/img/${c.img}.webp` }); }
export default async function Country({ params }) {
  const c = byslug((await params).slug), first = c.schools.slice(0, 24), rest = c.schools.slice(24);
  const faqs = [[`When are the intakes for ${c.name}?`, `The main intakes are ${c.intakes}. Some courses have other start dates, so confirm yours before you plan.`],
    [`Do I need IELTS to study in ${c.name}?`, 'Many universities ask for IELTS or another English test. Some accept your WAEC or NECO English result instead. It depends on the university and course.'],
    [`Can I study in ${c.name} with an HND or third class?`, 'Often there is a route, such as a top-up, a pre-master’s or a school that accepts your grade. Check your options above, then ask a counsellor to confirm.'], FREE];
  return <><Ld data={crumbs([['Home', '/'], ['Destinations', '/countries/'], [c.short, `/countries/${c.slug}/`]])} /><Ld data={faqLd(faqs)} />
    <Hero crumb={[['Destinations', '/countries/'], [c.short]]} h1={`${c.kw} from Nigeria`} lead={c.intro} img={c.img} alt={`${c.city}, ${c.full}, for students who want to ${c.kw.charAt(0).toLowerCase() + c.kw.slice(1)}`}><Link className="btn" href="/contact-us/">Book a free consultation</Link><WaLink className="arrow" msg={`Hi Avail, I'm interested in studying in ${c.name}.`} from="country_hero">Ask about {c.short}</WaLink></Hero>
    <section style={{ paddingBlock: 0 }}><div className="wrap facts"><div><span>Main intakes</span><b>{c.intakes}</b></div><div><span>Typical length</span><b>{c.length}</b></div><div><span>Schools on our list</span><b>{c.schools.length}, and more on request</b></div></div></section>
    <section><div className="wrap"><div className="head" data-r><h2>Why Nigerian students choose {c.name}</h2></div><div className="three">{c.why.map(([h, t]) => <div key={h} data-r><h3>{h}</h3><p>{t}</p></div>)}</div></div></section>
    <section className="panel"><div className="wrap"><div className="head" data-r><h2>Can I get into {c.name} with my result?</h2></div><Checker dest={c.short} /></div></section>
    {COSTS[c.short] && <section><div className="wrap"><div className="head" data-r><h2>Cost of studying in {c.name}, in naira</h2></div><CostTool start={c.short} /></div></section>}
    <section><div className="wrap split" style={{ alignItems: 'start' }}><div className="prose">{(c.deep || []).map(([h, t]) => <div key={h} data-r><h2>{h}</h2><p>{t}</p></div>)}
      <div data-r><h2>What you will usually need</h2><ul>{['WAEC or NECO result', 'Transcript and certificate, for postgraduate study', 'English test result, or a waiver if the school allows it', 'International passport', 'Proof of funds for your student visa'].map((x) => <li key={x}>{x}</li>)}</ul></div></div>
      <div data-r><h2 style={{ fontSize: 'clamp(26px,2.6vw,36px)', marginBottom: 18 }}>Universities and colleges in {c.name}</h2><ul className="schools" style={{ columns: 1 }}>{first.map((s) => <li key={s}>{s}</li>)}</ul>{rest.length > 0 && <details className="more"><summary>Show {rest.length} more</summary><ul className="schools" style={{ columns: 1 }}>{rest.map((s) => <li key={s}>{s}</li>)}</ul></details>}<p className="note">Some places are offered through pathway colleges and partner networks. Ask us which intake is open.</p></div></div></section>
    <section className="panel"><div className="wrap faqs"><h2>Questions about {c.name}</h2><Faq items={faqs} /></div></section>
    <Closing msg={`Hi Avail, I have a question about studying in ${c.name}.`} /></>;
}
