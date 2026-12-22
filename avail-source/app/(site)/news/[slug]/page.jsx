import Link from 'next/link';
import { Closing, Pic, Sample, Ld } from '@/components/ui';
import { WaLink } from '@/components/fx';
import { POSTS } from '@/lib/news';
import { meta, crumbs } from '@/lib/site';
export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map(({ slug }) => ({ slug }));
const get = async (params) => { const { slug } = await params; return POSTS.find((s) => s.slug === slug); };
export async function generateMetadata({ params }) { const s = await get(params); return meta({ title: `${s.title} | Avail`, description: `${s.ex} From Avail International Consult, a study abroad agency in Lagos.`, path: s.href, image: `/img/${s.img}.webp` }); }
export default async function Post({ params }) {
  const s = await get(params), more = POSTS.filter((x) => x.slug !== s.slug).slice(0, 3);
  return <><Ld data={crumbs([['Home', '/'], ['News', '/news/'], [s.title, s.href]])} /><article className="post"><header className="phero"><div className="wrap"><nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><Link href="/news/">News and guides</Link><span>{s.cat}</span></nav><h1 className="rise">{s.title}</h1><p className="lead rise d1">{s.ex}</p></div></header>
    <div className="wrap pbody"><div className="photo rise d2"><Pic n={s.img} alt={s.alt} eager /><Sample /></div><div>{s.body.map((p) => <p key={p}>{p}</p>)}<div className="row"><Link className="btn" href={s.next[1]}>{s.next[0]}</Link><WaLink msg={`Hi Avail, I read "${s.title}" and I have a question.`} from="post">Ask about this</WaLink></div><p className="note">Placeholder article. Avail's team will add the full story.</p></div></div></article>
    <section className="panel"><div className="wrap"><div className="head" data-r><h2>Read next</h2></div><div className="ngrid">{more.map((x) => <Link key={x.href} href={x.href} className="ncard" data-r><span className="photo"><Pic n={x.img} alt={x.alt} /></span><span className="nt"><small>{x.cat}</small><b>{x.title}</b></span></Link>)}</div></div></section><Closing /></>;
}
