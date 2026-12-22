import Link from 'next/link';
import { asset, IKEJA, ALAPERE, PHONES, tel } from '@/lib/site';
import { WaLink } from './fx';
export const Ld = ({ data }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
export const Pic = ({ n, alt, className, eager }) => <img className={className} src={asset(`/img/${n}.webp`)} alt={alt} loading={eager ? 'eager' : 'lazy'} />;
export const Sample = ({ children = 'Sample photo' }) => <em className="sample">{children}</em>;
export function Dest({ c, i = 0 }) {
  return <Link className="dest" href={`/countries/${c.slug}/`} data-r style={{ '--d': (i % 4) * 0.08 + 's' }}><span className="window"><Pic n={c.img} alt={`${c.city}, for students who want to ${c.kw.toLowerCase().replace('uk', 'UK').replace('usa', 'USA')}`} /><i className="shade" /></span><b>{c.short}</b><small>{c.intakes}</small></Link>;
}
export const Faq = ({ items }) => <div className="faq">{items.map(([q, a]) => <details key={q} name="faq"><summary>{q}</summary><p>{a}</p></details>)}</div>;
export function Hero({ crumb, h1, lead, img, alt, children, round = true }) {
  return <section className="phero"><div className="wrap split"><div>{crumb && <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link>{crumb.map(([t, h]) => h ? <Link key={t} href={h}>{t}</Link> : <span key={t}>{t}</span>)}</nav>}<h1 className="rise">{h1}</h1><p className="lead rise d1">{lead}</p><div className="row rise d2">{children}</div></div>{img && <div className={(round ? 'window open' : 'photo') + ' rise d1'}><Pic n={img} alt={alt} eager /></div>}</div></section>;
}
export function Offices() {
  return <div className="offices">{[IKEJA, ALAPERE].map((o) => <article key={o.name} data-r><h3>{o.name}</h3><p>{o.line}</p><p><a href={tel(o.phone)}>{o.phone}</a></p><div className="row"><Link className="arrow" href={o.url}>Visit this office</Link><a className="arrow" href={o.map} target="_blank" rel="noopener">Get directions</a></div></article>)}</div>;
}
export const Closing = ({ msg = 'Hi Avail, I want to study abroad and I have a question.' }) => <section className="closing"><div className="wrap" data-r><h2>Not sure yet? Just ask.</h2><p>Tell a counsellor your result and your budget. You will get an honest answer.</p><div className="row"><WaLink msg={msg} from="closing" /><Link className="btn line" href="/contact-us/">Book a free consultation</Link></div></div></section>;
export function Footer() {
  const col = (h, l) => <div><h4>{h}</h4>{l.map(([t, u]) => <Link key={u} href={u}>{t}</Link>)}</div>;
  return <footer><div className="wrap foot"><div><img src={asset('/img/logo-white.png')} width="180" height="49" alt="AICL Education" /><p>Study abroad agency in Lagos, Nigeria. Helping students since 2011.</p><p className="soc"><a href="https://www.instagram.com/avail_intl_consult/">Instagram</a><a href="https://www.facebook.com/AICLEducationNigeria">Facebook</a></p></div>
    {col('Study in', [['UK', '/countries/uk/'], ['Canada', '/countries/canada/'], ['Germany', '/countries/germany/'], ['USA', '/countries/usa/'], ['All destinations', '/countries/']])}
    {col('Plan', [['Eligibility checker', '/eligibility/'], ['Study costs in naira', '/study-cost/'], ['Tests and tutorials', '/exams/'], ['IELTS registration', '/exams/ielts/'], ['Questions', '/faq/']])}
    {col('Avail', [['About us', '/about-avail-international-consult/'], ['Student stories', '/success-stories/'], ['Education Expo 2027', '/expo-2027/'], ['Lagos offices', '/study-abroad-agency-lagos/'], ['Contact', '/contact-us/']])}
    <div><h4>Call us</h4>{PHONES.map((p) => <a key={p} href={tel(p)}>{p}</a>)}<a href="mailto:apps@availinternationalconsult.com">apps@availinternationalconsult.com</a></div></div>
    <div className="wrap legal"><span>© 2026 Avail International Consult Limited</span><span>An independent education consultancy, not a government body.</span><Link href="/privacy-policy/">Privacy policy</Link></div></footer>;
}
