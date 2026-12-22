import Link from 'next/link';
import { Hero, Closing } from '@/components/ui';
import { LeadForm } from '@/components/tools';
import { meta } from '@/lib/site';
export const metadata = meta({ title: 'IELTS, TOEFL, SAT, GRE & GMAT Registration in Lagos | Avail Tutorials', description: 'Register for IELTS, TOEFL, PTE, SAT, GRE, GMAT or ACT in Lagos and join a four-week tutorial at Avail in Ikeja. See registration and tutorial fees.', path: '/exams/' });
// Source: Avail "tests and tutorials" sheet, Dec 2026. Blank = not listed on the sheet.
const T = [['IELTS', '₦330,000', '₦100,000'], ['TOEFL', '₦300,000', '₦100,000'], ['GRE', '₦330,000', 'Ask us'], ['GMAT', '₦420,000', '₦180,000'], ['SAT', '₦200,000', '₦150,000'], ['ACT', '₦70,000', 'Ask us'], ['PTE', 'Ask us', '₦100,000']];
export default () => <><Hero crumb={[['Tests']]} h1="Test registration and tutorials in Lagos" lead="Register for your test with us and prepare for it in the same place. Tutorials run as four-week modules, with online practice tests."><Link className="btn" href="#book">Ask about dates</Link><Link className="arrow" href="/exams/ielts/">IELTS in detail</Link></Hero>
  <section style={{ paddingTop: 0 }}><div className="wrap split" style={{ alignItems: 'start' }}><div data-r><h2>Current fees</h2><div className="scroll"><table className="fees" style={{ marginTop: 24 }}><thead><tr><th>Test</th><th>Registration</th><th>Four-week tutorial</th></tr></thead><tbody>{T.map((r) => <tr key={r[0]}>{r.map((x) => <td key={x}>{x}</td>)}</tr>)}</tbody></table></div><p className="note">Fees change with the exchange rate. Confirm with us before you pay. Study materials are included with registration.</p></div><LeadForm kind="ielts" /></div></section><Closing msg="Hi Avail, I want to register for a test." /></>;
