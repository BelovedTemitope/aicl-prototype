import Link from 'next/link';
import { Hero, Closing, Ld } from '@/components/ui';
import { WaLink } from '@/components/fx';
import { LeadForm } from '@/components/tools';
import { Stamped, CheckCard } from '@/components/art';
import { SERVICES, GROUPS } from '@/lib/services';
import { meta, crumbs } from '@/lib/site';
const L = SERVICES.filter((s) => s.does);
export const dynamicParams = false;
export const generateStaticParams = () => L.map(({ slug }) => ({ slug }));
const get = async (params) => { const { slug } = await params; return L.find((s) => s.slug === slug); };
export async function generateMetadata({ params }) { const s = await get(params); return meta({ title: s.title, description: s.desc, path: s.href, image: `/img/${s.img}.webp` }); }
export default async function Service({ params }) {
  const s = await get(params), g = GROUPS.find((x) => x[0] === s.group);
  return <><Ld data={crumbs([['Home', '/'], ['Services', '/services/'], [s.name, s.href]])} /><Hero crumb={[['Services', '/services/'], [s.name]]} h1={s.h1} lead={s.lead} img={s.img} alt={s.alt}><Link className="btn" href="#book">{s.book}</Link><WaLink msg={`Hi Avail, I need help with: ${s.name}.`} from="service" /></Hero>
    <section style={{ paddingTop: 0 }}><div className="wrap"><div className="head" data-r><h2>{s.visa ? 'What we check with you' : 'What we do for you'}</h2></div><Stamped items={s.does} />
      <div className="fit" data-r><div><small>Who it is for</small><p>{s.fit}</p></div><div><small>{s.other[0]}</small><Link className="arrow" href={s.other[2]}>{s.other[1]}</Link></div>{s.visa && <div><small>The decision</small><p>{s.decider || 'We prepare and guide you. The embassy makes the final decision.'}</p></div>}</div></div></section>
    <section className="panel"><div className="wrap split" style={{ alignItems: 'start' }}><CheckCard title="What to bring" items={s.bring} note="You can still attend your first consultation if any of these are not ready." /><LeadForm kind={s.group === 'study' ? 'consult' : 'visa'} /></div></section>
    <section><div className="wrap" data-r><h2>Other {{ study: 'study', work: 'work', relocate: 'relocation' }[s.group]} services</h2><div className="also" style={{ marginTop: 28 }}>{SERVICES.filter((x) => x.slug !== s.slug && x.group === s.group).map((x) => <Link key={x.slug} href={x.href}>{x.name}</Link>)}<Link className="all" href="/services/">See all services</Link></div></div></section>
    <Closing msg={`Hi Avail, I have a question about: ${s.name}.`} {...(s.group === 'study' ? {} : { h: 'Speak to a visa consultant', p: 'Tell us your plans at our Ikeja or Alapere office, or online. We will review your situation and explain the options open to you.', cta: s.book, to: '#book' })} /></>;
}
