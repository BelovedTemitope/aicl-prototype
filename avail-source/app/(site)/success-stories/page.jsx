import { Hero, Closing, Pic, Sample } from '@/components/ui';
import { Filter } from '@/components/fx';
import { PLACED } from '@/lib/copy';
import { meta } from '@/lib/site';
export const metadata = meta({ title: 'Student Stories | Nigerians Studying Abroad with Avail', description: 'Nigerian students Avail has placed abroad, and the routes that work for HND, third class and WAEC holders.', path: '/success-stories/' });
const S = [['HND', 'graduate', "HND to master's", 'UK'], ['Third class', 'student-snow', "Third class to master's", 'Canada'], ['WAEC', 'student-library', "WAEC to bachelor's", 'Germany']];
export default () => <><Hero crumb={[['Student stories']]} h1="Find someone who started where you are" lead="Pick your result. See the route it can lead to." />
  <section style={{ paddingTop: 0 }}><div className="wrap"><Filter tags={['HND', 'Third class', 'WAEC']}>{S.map(([tag, n, h, c]) => <article className="story" key={n} tag={tag}><Pic n={n} alt={`Sample photo of a Nigerian student in ${c}`} eager /><Sample>Sample photo, real story to come</Sample><div><h3>{h}</h3><p>{c}</p></div></article>)}</Filter></div></section>
  <section className="panel"><div className="wrap"><div className="head" data-r><h2>Some of the students we have placed</h2></div><ul className="names" style={{ marginTop: 0 }}>{PLACED.map(([n, t]) => <li key={n} data-r><b>{n}</b><span>{t}</span></li>)}</ul></div></section><Closing msg="Hi Avail, I want to be your next student abroad." /></>;
