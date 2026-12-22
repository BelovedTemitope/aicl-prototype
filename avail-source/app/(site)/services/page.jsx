import Link from 'next/link';
import { Hero, Closing, Ld } from '@/components/ui';
import { Services, FlightSteps } from '@/components/fx';
import { SERVICES } from '@/lib/services';
import { meta, crumbs } from '@/lib/site';
export const metadata = meta({ title: 'Study Abroad Services in Lagos | Admission, Visa, Tests | Avail', description: 'Study abroad services for Nigerian students: education counselling, university admission, student and family visas, test preparation and support after you arrive.', path: '/services/' });
export default () => <><Ld data={crumbs([['Home', '/'], ['Services', '/services/']])} /><Hero crumb={[['Services']]} h1="Study abroad services for Nigerian students" lead="Counselling, admission, visas, test preparation and pastoral care, from our Ikeja and Alapere offices or online." art={[['cap', 'ADMIT'], ['shield', 'VISA'], ['plane', 'TRAVEL']]}><Link className="btn" href="/contact-us/">Book a free consultation</Link></Hero>
  <section style={{ paddingTop: 0 }}><div className="wrap"><Services items={SERVICES} /></div></section><Closing msg="Hi Avail, I'd like to know more about your services." /></>;
