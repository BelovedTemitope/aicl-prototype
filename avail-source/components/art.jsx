import { asset } from '@/lib/site';
// Travel-themed artwork shared across pages. All SVG and CSS, no image downloads.
const I = {
  cap: 'M2 9 12 4l10 5-10 5zM6 11.5V16c3 2.6 9 2.6 12 0v-4.5M22 9v6', chat: 'M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12.500h5', pen: 'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4',
  plane: 'M21 3 10 14M21 3l-7 18-4-7-7-4z', globe: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18', coin: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M9 16V8l6 8V8M7 11h10M7 13.500h10',
  home: 'M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6', book: 'M12 6C9 4 6 4 3 5v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v13', shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5',
  clock: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M12 7v5l3.500 2', people: 'M5 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0M14 9a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0M2.500 19c0-7 11-7 11 0M14.500 14.500c4-1.500 7 .5 7 4.500', calendar: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  ear: 'M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z', doc: 'M6 3h8l4 4v14H6zM9 12h6M9 16h6', bag: 'M5 8h14v12H5zM9 8V5h6v3M9 8v12M15 8v12', steps: 'M3 20h5v-5h5v-5h5V5h3', star: 'M12 3l2.700 6 6.300.600-4.800 4.200 1.500 6.200-5.700-3.400L6.300 20l1.500-6.200L3 9.600 9.300 9z', bulb: 'M9 18h6M10 21h4M8 15c-6-5-1-12 4-12s10 7 4 12z',
};
const TONE = ['var(--acct)', 'var(--tone2,#C08CF2)', 'var(--ink)'];
export function Stamp({ icon = 'plane', word = 'AVAIL', i = 0, big }) {
  const s = i % 3, r = [-9, 6, -4, 8, -7, 5][i % 6];
  return <span className={'stamp' + (big ? ' big' : '')} style={{ color: TONE[s], '--r': r + 'deg', '--d': (i % 3) * 0.14 + 0.1 + 's' }} aria-hidden="true"><svg viewBox="0 0 140 140" fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round">
    {s === 0 && <><circle cx="70" cy="70" r="64" /><circle cx="70" cy="70" r="57" strokeWidth="1.200" /></>}
    {s === 1 && <><rect x="8" y="18" width="124" height="104" rx="14" /><rect x="15" y="25" width="110" height="90" rx="9" strokeWidth="1.200" strokeDasharray="5 5" /></>}
    {s === 2 && <><path d="M42 8h56l34 34v56l-34 34H42L8 98V42z" /><path d="M45 16h50l29 29v50l-29 29H45L16 95V45z" strokeWidth="1.200" /></>}
    <g transform="translate(43 26) scale(2.250)" strokeWidth="1.300"><path d={I[icon]} /></g>
    <text x="70" y="102" textAnchor="middle" fill="currentColor" stroke="none">{word}</text></svg></span>;
}
// Three or six points, each stamped onto the page as it scrolls in
export const Stamped = ({ items }) => <div className="three stamped">{items.map(([icon, word, h, t], i) => <div key={h} data-r><Stamp icon={icon} word={word} i={i} /><h3>{h}</h3><p>{t}</p></div>)}</div>;
export const HeroStamps = ({ items }) => <div className="hstamps" aria-hidden="true">{items.map(([icon, word], i) => <Stamp key={word} icon={icon} word={word} i={i} big />)}</div>;
export const CheckCard = ({ title, items, note }) => <div className="clip" data-r><i className="clipper" /><h2>{title}</h2><ul>{items.map((x, i) => <li key={x} style={{ '--d': 0.25 + i * 0.16 + 's' }}><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M7 12.500l3.500 3.500L17.500 8" pathLength="1" /></svg>{x}</li>)}</ul>{note && <p>{note}</p>}</div>;
const P = 'M10 0L-6-2L-10-8L-12.500-8L-10.500-1.500L-14-.8L-16-3.500L-17.500-3.500L-16.300 0L-17.500 3.500L-16 3.500L-14 .8L-10.500 1.500L-12.500 8L-10 8L-6 2Z';
const R = [['London', 215, 92, 'M285 262Q215 190 215 92'], ['Berlin', 345, 78, 'M285 262Q355 175 345 78'], ['Toronto', 62, 150, 'M285 262Q160 135 62 150'], ['Dubai', 480, 178, 'M285 262Q385 165 480 178'], ['Sydney', 520, 352, 'M285 262Q430 262 520 352']];
export const Routes = () => <svg className="routes" viewBox="0 0 580 430" aria-hidden="true"><g className="grid">{[60, 120, 180, 240].map((x) => <ellipse key={x} cx="285" cy="230" rx={x} ry="190" />)}<path d="M100 185Q285 150 470 185M95 235H475M100 285Q285 320 470 285M145 120Q285 90 425 120M145 345Q285 375 425 345" /></g>
  {R.map(([n, x, y, d], i) => <g key={n}><path d={d} className="ln" /><path d={d} className="go" pathLength="1" style={{ '--d': i * 0.25 + 's' }} /><circle cx={x} cy={y} r="5" /><text x={x} y={n === 'Sydney' ? y + 26 : y - 14} textAnchor="middle">{n}</text><path d={P} className="pl"><animateMotion dur={6 + i * 1.3 + 's'} begin={i * 0.9 + 's'} repeatCount="indefinite" rotate="auto" path={d} keyPoints="0;1;1" keyTimes="0;.85;1" calcMode="linear" /></path></g>)}
  <circle cx="285" cy="262" r="9" className="home" /><circle cx="285" cy="262" r="9" className="ping" /><text x="285" y="296" textAnchor="middle" className="hm">Lagos</text></svg>;
export const Passes = ({ items }) => <div className="passes">{items.map(([n, c, u, to, code], i) => <article key={n} className="bpass" data-r style={{ '--d': (i % 3) * 0.1 + 's' }}><header><span>Lagos<b>LOS</b></span><svg viewBox="-20 -10 32 20" aria-hidden="true"><path d={P} fill="currentColor" /></svg><span>{to}<b>{code}</b></span></header><div><small>Student</small><h3>{n}</h3><p>{c}</p></div><footer><small>Admitted to</small><b>{u}</b></footer></article>)}</div>;
// Testimonials published on availinternationalconsult.com. One quoted, the others summarised from the same page.
export const Voices = ({ link }) => <div className="voices"><figure data-r><Deco side="r" a={['star', 'chat', 'pencil']} b={['cap', 'book', 'star']} /><Stamp icon="shield" word="REVIEW" i={0} big /><blockquote>“The support you provided me during my visa application was above and beyond.”</blockquote><figcaption><b>Akintunde Akinmade</b>Bournemouth University</figcaption>{link}</figure>
  <ul>{[['Olorunsola Olatokunbo', 'MSc Finance, University of Hertfordshire', 'Received conditional offers from three UK universities within about three weeks of submitting documents.', 'plane'], ['Bamsen Daze', 'University of East Anglia', 'Commends a knowledgeable counsellor who was available to answer questions at any time.', 'chat'], ['Omoleye Moyosoluwa', 'ACCA, BPP University', 'Had consulted several counsellors before Avail, and commends the team’s focus on the goal.', 'star']].map(([n, u, t, ic], i) => <li key={n} data-r style={{ '--d': i * 0.1 + 's' }}><header><span>LOS</span><svg viewBox="-20 -10 32 20" aria-hidden="true"><path d={P} fill="currentColor" /></svg><span>UK</span></header><p>{t}</p><b>{n}</b><small>{u}</small></li>)}</ul></div>;

// Doodles in the style of the Avail logo, in two opposite corners. side "r": top left + bottom right. side "g": top right + bottom left.
// Sections alternate r, g, r, g down the page. `move` lets one doodle drift gently.
const SLOTS = [[16, 14, 190, -7], [226, 30, 112, 12], [36, 232, 112, 9], [196, 178, 46, 8], [364, 40, 38, -10]];
export const Deco = ({ side = 'r', a, b, move }) => <div className="deco" aria-hidden="true">{[a, b].map((set, k) => { const left = side === 'r' ? k === 0 : k === 1; return [...set, 'plus', 'plus'].map((n, i) => { const [x, y, s, r] = SLOTS[i]; return <i key={k + '-' + i} className={'s' + i + (move === n ? ' mv' : '')} style={{ [left ? 'left' : 'right']: `calc(var(--u)*${x})`, [k ? 'bottom' : 'top']: `calc(var(--u)*${y})`, width: `calc(var(--u)*${s})`, '--r': (left ? r : -r) + 'deg', '--m': `url(${asset(`/img/d/${n}.svg`)})` }} />; }); })}</div>;
