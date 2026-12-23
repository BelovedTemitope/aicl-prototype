import Link from 'next/link';
import { asset, IKEJA, ALAPERE, PHONES, tel } from '@/lib/site';
import { WaLink } from './fx';
import { Img } from './img';
import { ThemePicker } from './theme';
import { AskCard } from './play';
import { HeroStamps, Routes, Deco } from './art';
import { ASK } from '@/lib/copy';
export const Ld = ({ data }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
export const Pic = Img;
export function Dest({ c, i = 0 }) {
  return <Link className="dest" href={`/countries/${c.slug}/`} data-r style={{ '--d': (i % 4) * 0.08 + 's' }}><span className="window"><Pic n={c.img} sizes="(max-width:760px) 46vw, 290px" alt={`${c.city}, for students who want to ${c.kw.toLowerCase().replace('uk', 'UK')}`} /><i className="shade" /></span><b>{c.short}</b><small>{c.intakes}</small></Link>;
}
export const Faq = ({ items }) => <div className="faq">{items.map(([q, a]) => <details key={q} name="faq"><summary>{q}</summary><p>{a}</p></details>)}</div>;
export function Hero({ crumb, h1, lead, img, alt, children, round = true, art }) {
  return <section className="phero"><div className="wrap split"><div>{crumb && <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link>{crumb.map(([t, h]) => h ? <Link key={t} href={h}>{t}</Link> : <span key={t}>{t}</span>)}</nav>}<h1 className="rise">{h1}</h1><p className="lead rise d1">{lead}</p><div className="row rise d2">{children}</div></div>{img && <div className={(round ? 'window open' : 'photo') + ' rise d1'}><Pic n={img} alt={alt} eager fetchPriority="high" sizes={round ? '(max-width:760px) 62vw, 380px' : undefined} /></div>}{art && <HeroStamps items={art} />}</div></section>;
}
export function Offices() {
  return <div className="offices">{[IKEJA, ALAPERE].map((o) => <article key={o.name} data-r><h3>{o.name}</h3><p>{o.line}</p><p><a href={tel(o.phone)}>{o.phone}</a></p><div className="row"><Link className="arrow" href={o.url}>Visit this office</Link><a className="arrow" href={o.map} target="_blank" rel="noopener">Get directions</a></div></article>)}</div>;
}
export const FaqBlock = ({ title, items, msg = 'Hi Avail, I have a question about studying abroad.', qs = ASK, n, panel, more, style }) => <section className={panel ? 'panel hasd' : 'hasd'} style={style}><Deco side="g" a={['ask', 'bulb', 'book']} b={['chat', 'bulb', 'ask']} move="bulb" /><div className="wrap faqs"><div data-r><h2>{title}</h2><AskCard qs={qs} msg={msg} n={n} />{more && <div className="row"><Link className="arrow" href="/faq/">All questions</Link></div>}</div><Faq items={items} /></div></section>;
export const Closing = ({ msg = 'Hi Avail, I want to study abroad and I have a question.', h = 'Speak to a study abroad counsellor today', p = 'Book a free consultation at our Ikeja or Alapere office, or online. We will review your qualifications and advise you on your options.', cta = 'Book a free consultation', to = '/contact-us/' }) => <section className="closing hasd"><Deco side="r" a={['plane', 'passport', 'cap']} b={['phone', 'chat', 'pin']} /><div className="wrap split"><div data-r><h2>{h}</h2><p className="lead">{p}</p><div className="row"><Link className="btn" href={to}>{cta}</Link><WaLink msg={msg} from="closing" /></div></div><div data-r className="rwrap"><Routes /></div></div></section>;
export function Footer({ ad }) {
  const col = (h, l) => <div><h2>{h}</h2>{l.map(([t, u]) => <Link key={u} href={u}>{t}</Link>)}</div>;
  return <footer><div className="wrap foot"><div><img src={asset('/img/logo-full.svg')} width="210" height="98" alt="Avail" /><p>{ad ? 'Study abroad agency in Lagos, Nigeria.' : 'Study, work and relocation guidance in Lagos, Nigeria.'} Helping students since 2011.</p><p className="soc"><a href="https://www.instagram.com/avail_intl_consult/">Instagram</a><a href="https://www.facebook.com/AICLEducationNigeria">Facebook</a><a href="https://www.linkedin.com/company/avail-international-consult-ltd./">LinkedIn</a></p><ThemePicker /></div>
    {col('Study in', [['UK', '/countries/uk/'], ['Canada', '/countries/canada/'], ['Germany', '/countries/germany/'], ['Ireland', '/countries/ireland/'], ['All destinations', '/countries/']])}
    {col('Plan', [['Check my chances', '/eligibility/'], ['Plan my budget', '/study-cost/'], ['Document checklist', '/document-checklist/'], ['Tests and tutorials', '/exams/'], ['Questions', '/faq/']])}
    {col('Avail', [['About us', '/about-avail-international-consult/'], ['Services', '/services/'], ['News and guides', '/news/'], ['Education Fair 2027', '/expo-2027/'], ['Lagos offices', '/study-abroad-agency-lagos/'], ['Ikeja office', '/study-abroad-agency-lagos/ikeja/'], ['Alapere office', '/study-abroad-agency-lagos/alapere-ketu/'], ['Contact', '/contact-us/']])}
    <div><h2>Call us</h2>{PHONES.map((p) => <a key={p} href={tel(p)}>{p}</a>)}<a href="mailto:apps@availinternationalconsult.com">apps@availinternationalconsult.com</a></div></div>
    <div className="wrap legal"><span>© 2026 Avail International Consult Limited</span>{ad ? <span>An independent education consultancy.</span> : <span>An independent education consultancy, not a government body.</span>}<Link href="/privacy-policy/">Privacy policy</Link></div></footer>;
}
