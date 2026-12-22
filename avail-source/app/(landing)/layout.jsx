import Link from 'next/link';
import { asset } from '@/lib/site';
import { Footer } from '@/components/ui';
import { Bubble } from '@/components/play';
export default ({ children }) => <div className="lp"><header className="top solid"><div className="wrap bar"><Link href="/" aria-label="Avail home"><img src={asset('/img/logo-white.png')} width="156" height="42" alt="AICL Education, Avail International Consult Limited" /></Link><a className="btn sm" href="#register">Reserve my spot</a></div></header><main>{children}</main><Footer ad /><div className="mobar one"><a className="btn" href="#register">Reserve my free spot</a></div><Bubble expo /></div>;
