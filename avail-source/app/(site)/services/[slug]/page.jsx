import Link from 'next/link';
import { Hero, Closing, Ld } from '@/components/ui';
import { WaLink } from '@/components/fx';
import { LeadForm } from '@/components/tools';
import { Stamped, CheckCard } from '@/components/art';
import { SERVICES } from '@/lib/services';
import { meta, crumbs } from '@/lib/site';
const L = SERVICES.filter((s) => s.does);
export const dynamicParams = false;
export const generateStaticParams = () => L.map(({ slug }) => ({ slug }));
const get = async (params) => { const { slug } = await params; return L.find((s) => s.slug === slug); };
export async function generateMetadata({ params }) { const s = await get(params); return meta({ title: s.title, description: s.desc, path: s.href, image: `/img/${s.img}.webp` }); }
export default async function Service({ params }) {
  const s = await get(params);
  return <><Ld data={crumbs([['Home', '/'], ['Services', '/services/'], [s.name, s.href]])} /><Hero crumb={[['Services', '/services/'], [s.name]]} h1={s.h1} lead={s.lead} img={s.img} alt={s.alt}><Link className="btn" href="#book">Book a free consultation</Link><WaLink msg={`Hi Avail, I need help with: ${s.name}.`} from="service" /></Hero>
    <section style={{ paddingTop: 0 }}><div className="wrap"><Stamped items={s.does} /></div></section>
    <section className="panel"><div className="wrap split" style={{ alignItems: 'start' }}><CheckCard title="Bring if you have them" items={s.bring} note="Missing something? Come anyway. The first visit is a conversation." /><LeadForm /></div></section>
    <section><div className="wrap" data-r><h2>We also help with</h2><div className="also" style={{ marginTop: 28 }}>{SERVICES.filter((x) => x.slug !== s.slug).map((x) => <Link key={x.slug} href={x.href}>{x.name}</Link>)}</div></div></section>
    <Closing msg={`Hi Avail, I have a question about: ${s.name}.`} /></>;
}
