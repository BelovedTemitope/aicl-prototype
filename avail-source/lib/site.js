export const base = process.env.NEXT_PUBLIC_BASE || '';
export const asset = (p) => base + p;
// Real production domain. Used for canonicals, schema and the sitemap.
export const DOMAIN = 'https://availinternationalconsult.com';
// Preview builds stay out of Google. Set NEXT_PUBLIC_LIVE=1 for the launch build.
export const LIVE = process.env.NEXT_PUBLIC_LIVE === '1';
export const WA = '2348028967232';
export const WA_EXPO = '2347089129227';
export const wa = (msg, n = WA) => `https://wa.me/${n}?text=${encodeURIComponent(msg)}`;
export const track = (event, data = {}) => {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...data });
};
export const PHONES = ['+234 802 896 7232', '+234 708 912 9227', '+234 813 348 5382', '+234 802 584 7848'];
export const tel = (p) => 'tel:' + p.replace(/\s/g, '');
export const IKEJA = { name: 'Ikeja head office', line: '5 Sadiku Street (behind Zenith Bank), off Amara Olu, Agidingbi, Ikeja, Lagos', phone: '+234 802 896 7232', url: '/study-abroad-agency-lagos/ikeja/', map: 'https://www.google.com/maps/search/?api=1&query=Avail+International+Consult+5+Sadiku+Street+Agidingbi+Ikeja+Lagos' };
export const ALAPERE = { name: 'Alapere office', line: '2nd Floor, 19 Ladejobi Street, Alapere, Ketu, Lagos', phone: '+234 813 348 5382', url: '/study-abroad-agency-lagos/alapere-ketu/', map: 'https://www.google.com/maps/search/?api=1&query=19+Ladejobi+Street+Alapere+Ketu+Lagos' };
export const meta = ({ title, description, path, image = '/img/lagos.webp' }) => ({
  title, description,
  alternates: { canonical: DOMAIN + path },
  robots: LIVE ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { title, description, url: DOMAIN + path, siteName: 'Avail International Consult', locale: 'en_NG', type: 'website', images: [DOMAIN + image] },
});
export const crumbs = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: DOMAIN + path })) });
export const faqLd = (faqs) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
export const office = (o, street, area, path) => ({ '@context': 'https://schema.org', '@type': ['EducationalOrganization', 'LocalBusiness'], name: 'Avail International Consult Limited', url: DOMAIN + path, telephone: o.phone, foundingDate: '2011', address: { '@type': 'PostalAddress', streetAddress: street, addressLocality: area, addressRegion: 'Lagos', addressCountry: 'NG' } });
