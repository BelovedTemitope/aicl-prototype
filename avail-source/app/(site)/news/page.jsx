import Link from 'next/link';
import { Hero, Closing, Pic } from '@/components/ui';
import { EXPO, POSTS } from '@/lib/news';
import { meta } from '@/lib/site';
export const metadata = meta({ title: 'Study Abroad News, Visa Guides and Events | Avail', description: 'Study abroad news and guides for Nigerians: proof of funds, visa fees, IELTS, Canada PR, new partner universities and open days in Lagos.', path: '/news/' });
export default () => <><Hero crumb={[['News and guides']]} h1="News and guides" lead="Advice from our counsellors, new partner universities and events in Lagos." art={[['book', 'GUIDES'], ['people', 'EVENTS'], ['cap', 'PARTNERS']]} />
  <section style={{ paddingTop: 0 }}><div className="wrap ngrid">{[EXPO, ...POSTS].map((x, i) => <Link key={x.href} href={x.href} className={i ? 'ncard' : 'ncard big'} data-r style={{ '--d': (i % 3) * 0.08 + 's' }}><span className="photo"><Pic n={x.img} alt={x.alt} /></span><span className="nt"><small>{x.cat}</small><b>{x.title}</b><span>{x.ex}</span><i className="arrow">{x.cta || 'Read more'}</i></span></Link>)}</div></section><Closing /></>;
