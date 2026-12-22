import Link from 'next/link';
export const metadata = { title: 'Page not found | Avail' };
export default () => <main><section className="phero"><div className="wrap"><h1>This page has taken off.</h1><p className="lead">The link may be old. Start again from the homepage or pick a destination.</p><div className="row"><Link className="btn" href="/">Go home</Link><Link className="btn line" href="/countries/">See destinations</Link></div></div></section></main>;
