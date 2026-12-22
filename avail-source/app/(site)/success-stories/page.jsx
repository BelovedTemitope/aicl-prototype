// Testimonials now live on the home and About pages. This keeps the old address working.
import { asset } from '@/lib/site';
export const metadata = { title: 'Student stories | Avail', robots: { index: false } };
export default () => <section className="phero"><meta httpEquiv="refresh" content={`0;url=${asset('/')}#stories`} /><div className="wrap"><h1>Student stories</h1><p className="lead"><a href={asset('/') + '#stories'}>See what our students say</a></p></div></section>;
