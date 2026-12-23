import Link from 'next/link';
import { Closing, Pic, Ld } from '@/components/ui';
import { WaLink } from '@/components/fx';
import { POSTS } from '@/lib/news';
import { meta, crumbs, DOMAIN } from '@/lib/site';
export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map(({ slug }) => ({ slug }));
const get = async (params) => { const { slug } = await params; return POSTS.find((s) => s.slug === slug); };
export async function generateMetadata({ params }) { const s = await get(params); return meta({ title: s.seo, description: `${s.ex} Guidance from Avail, a study abroad agency in Lagos.`, path: s.href, image: `/img/${s.img}.webp` }); }
export default async function Post({ params }) {
  const s = await get(params), more = POSTS.filter((x) => x.slug !== s.slug).sort((a, b) => (b.cat === s.cat) - (a.cat === s.cat)).slice(0, 3);
  return <><Ld data={crumbs([['Home', '/'], ['News', '/news/'], [s.title, s.href]])} /><Ld data={{ '@context': 'https://schema.org', '@type': 'Article', headline: s.title, description: s.ex, image: `${DOMAIN}/img/${s.img}.webp`, datePublished: '2026-12-23', author: { '@type': 'Organization', name: 'Avail International Consult Limited', url: DOMAIN }, publisher: { '@type': 'Organization', name: 'Avail International Consult Limited' }, mainEntityOfPage: DOMAIN + s.href }} /><article className="post"><header className="phero"><div className="wrap"><nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><Link href="/news/">News and guides</Link><span>{s.cat}</span></nav><h1 className="rise">{s.title}</h1><p className="lead rise d1">{s.ex}</p></div></header>
    <div className="wrap pbody"><div className="photo rise d2"><Pic n={s.img} alt={s.alt} eager /></div><div>{s.body.map((p, i) => typeof p === 'string' ? <p key={i}>{p}</p> : p[0] === 'h' ? <h2 key={i}>{p[1]}</h2> : p[0] === 'l' ? <ul key={i}>{p[1].map((x) => <li key={x}>{x}</li>)}</ul> : <p key={i}>{p[1]} <Link href={p[2]}>{p[3]}</Link>.</p>)}<div className="row"><Link className="btn" href={s.next[1]}>{s.next[0]}</Link><WaLink msg={`Hi Avail, I read "${s.title}" and I have a question.`} from="post">Ask about this</WaLink></div><p className="note">Checked December 2026. Fees and rules can change, so confirm with a counsellor before you apply.</p></div></div></article>
    <section className="panel"><div className="wrap"><div className="head" data-r><h2>Read next</h2></div><div className="ngrid">{more.map((x) => <Link key={x.href} href={x.href} className="ncard" data-r><span className="photo"><Pic n={x.img} alt={x.alt} /></span><span className="nt"><small>{x.cat}</small><b>{x.title}</b></span></Link>)}</div></div></section><Closing /></>;
}
