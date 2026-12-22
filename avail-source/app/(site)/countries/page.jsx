import { Hero, Dest, Closing, Ld } from '@/components/ui';
import { COUNTRIES, MORE } from '@/lib/countries';
import { meta, crumbs } from '@/lib/site';
import Link from 'next/link';
import { Stamp } from '@/components/art';
export const metadata = meta({ title: 'Study Abroad Destinations from Nigeria | Any Country | Avail', description: 'Study in the UK, Canada, Germany, USA, Ireland, Australia, Poland and more. Compare intakes and schools, then apply to any country with a Lagos agency.', path: '/countries/' });
export default () => <><Ld data={crumbs([['Home', '/'], ['Destinations', '/countries/']])} />
  <Hero crumb={[['Destinations']]} h1="Study abroad destinations for Nigerian students" art={[["plane", "LONDON"], ["plane", "TORONTO"], ["plane", "BERLIN"]]} lead="We process applications to any country. Start with the ones our students ask for most, and compare intakes before you decide."><Link className="btn" href="/eligibility/">Check my chances</Link></Hero>
  <section style={{ paddingTop: 20 }}><div className="wrap dests">{COUNTRIES.map((c, i) => <Dest key={c.slug} c={c} i={i} />)}</div></section>
  <section className="panel"><div className="wrap"><div className="head" data-r><h2>Can't see your country?</h2><p>We still process it. These are more schools on our list.</p></div><div className="three stamped">{MORE.map(([n, s], i) => <div key={n} data-r><Stamp icon="globe" word={n.length < 12 ? n.toUpperCase() : "MORE"} i={i} /><h3>{n}</h3><p>{s.join(', ')}</p></div>)}</div></div></section>
  <Closing msg="Hi Avail, which country is best for my result and budget?" /></>;
