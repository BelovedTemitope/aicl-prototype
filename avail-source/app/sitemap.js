import { DOMAIN } from '@/lib/site';
import { COUNTRIES } from '@/lib/countries';
import { SERVICES } from '@/lib/services';
import { POSTS } from '@/lib/news';
export const dynamic = 'force-static';
export default () => ['/', '/countries/', ...COUNTRIES.map((c) => `/countries/${c.slug}/`), '/study-abroad-agency-lagos/', '/study-abroad-agency-lagos/ikeja/', '/study-abroad-agency-lagos/alapere-ketu/', '/expo-2027/', '/eligibility/', '/study-cost/', '/services/', ...SERVICES.filter((x) => x.does).map((x) => x.href), '/news/', ...POSTS.map((x) => x.href), '/document-checklist/', '/exams/', '/exams/ielts/', '/about-avail-international-consult/', '/contact-us/', '/faq/'].map((p) => ({ url: DOMAIN + p }));
