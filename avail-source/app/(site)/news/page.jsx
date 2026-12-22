import Link from 'next/link';
import { Hero, Closing, Pic, Sample } from '@/components/ui';
import { EXPO, POSTS } from '@/lib/news';
import { meta } from '@/lib/site';
export const metadata = meta({ title: 'News and Study Abroad Guides | Avail International Consult', description: 'Study abroad guides from Avail counsellors, new partner universities, events and open days in Lagos.', path: '/news/' });
export default () => <><Hero crumb={[['News and guides']]} h1="News and guides" lead="Advice from our counsellors, new partner universities and events in Lagos." art={[['book', 'GUIDES'], ['people', 'EVENTS'], ['cap', 'PARTNERS']]} />
  <section style={{ paddingTop: 0 }}><div className="wrap ngrid">{[EXPO, ...POSTS].map((x, i) => <Link key={x.href} href={x.href} className={i ? 'ncard' : 'ncard big'} data-r style={{ '--d': (i % 3) * 0.08 + 's' }}><span className="photo"><Pic n={x.img} alt={x.alt} /><Sample /></span><span className="nt"><small>{x.cat}</small><b>{x.title}</b><span>{x.ex}</span><i className="arrow">{x.cta || 'Read more'}</i></span></Link>)}</div></section><Closing /></>;
