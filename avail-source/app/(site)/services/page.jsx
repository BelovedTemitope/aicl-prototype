import Link from 'next/link';
import { Hero, Closing, Ld } from '@/components/ui';
import { Services } from '@/components/fx';
import { SERVICES, GROUPS } from '@/lib/services';
import { meta, crumbs } from '@/lib/site';
export const metadata = meta({ title: 'Study Abroad, Work Visa & Relocation Services, Lagos | Avail', description: 'Study, work and relocation services in Lagos: university admission, student, work, dependent and visit visa guidance, test preparation, residency and citizenship.', path: '/services/' });
export default () => <><Ld data={crumbs([['Home', '/'], ['Services', '/services/']])} /><Hero crumb={[['Services']]} h1="Study, work and relocation services in Lagos" lead="Choose what you want to do. Each service shows what we check, who it suits and what to bring." art={[['cap', 'STUDY'], ['bag', 'WORK'], ['home', 'RELOCATE']]}><Link className="btn" href="/contact-us/">Book a free consultation</Link></Hero>
  <section style={{ paddingTop: 0 }}><div className="wrap"><Services items={SERVICES} groups={GROUPS} /><p className="note">We prepare your application and guide you through it. The embassy or authority makes the final decision.</p></div></section><Closing msg="Hi Avail, I'd like to know more about your services." /></>;
