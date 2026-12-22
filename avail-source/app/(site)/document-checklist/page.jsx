import { Hero, Closing } from '@/components/ui';
import { DocChecklist } from '@/components/play';
import { DOCS } from '@/lib/copy';
import { meta } from '@/lib/site';
export const metadata = meta({ title: 'Document Checklist to Study Abroad from Nigeria | Free | Avail', description: "Free study abroad document checklist for Nigerian students. Pick bachelor's, master's or PhD, tick what you have and see what is still missing.", path: '/document-checklist/' });
export default () => <><Hero crumb={[['Document checklist']]} h1="Your study abroad document checklist" lead="Pick your level, tick what you already have and see what is left. Free, with no sign-up." art={[['doc', 'PAPERS'], ['shield', 'CHECKED'], ['plane', 'READY']]} />
  <section style={{ paddingTop: 0 }}><div className="wrap"><DocChecklist data={DOCS} /></div></section><Closing msg="Hi Avail, can you check my documents?" /></>;
