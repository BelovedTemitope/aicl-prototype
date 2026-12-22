import { DOMAIN } from '@/lib/site';
import { COUNTRIES } from '@/lib/countries';
export const dynamic = 'force-static';
export default () => ['/', '/countries/', ...COUNTRIES.map((c) => `/countries/${c.slug}/`), '/study-abroad-agency-lagos/', '/study-abroad-agency-lagos/ikeja/', '/study-abroad-agency-lagos/alapere-ketu/', '/expo-2027/', '/eligibility/', '/study-cost/', '/success-stories/', '/exams/', '/exams/ielts/', '/about-avail-international-consult/', '/contact-us/', '/faq/'].map((p) => ({ url: DOMAIN + p }));
