export const base = process.env.NEXT_PUBLIC_BASE || '';
export const asset = (p) => base + p;
// Real production domain. Used for canonicals, schema and the sitemap.
export const DOMAIN = 'https://availinternationalconsult.com';
// Preview builds stay out of Google. Set NEXT_PUBLIC_LIVE=1 for the launch build.
export const LIVE = process.env.NEXT_PUBLIC_LIVE === '1';
// Tracking. Used only by the launch build on the real domain. All other tags (Google Analytics, Google Ads, Meta) live inside this container.
export const GTM = 'GTM-MRBT8L4W', VERIFY = '3FZLDxcbSKN01_lQLTc_aagGMiPlGpPqpic0wyz1fbM';
// Where enquiries are saved. Empty = forms open WhatsApp only. See deploy/lead-form-google-sheet.gs.
export const FORM = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '';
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
export const IKEJA = { name: 'Ikeja head office', line: '5 Sadiku Street (behind Zenith Bank), off Amara Olu, Agidingbi, Ikeja, Lagos', phone: '+234 802 896 7232', url: '/study-abroad-agency-lagos/ikeja/', geo: [6.6261297, 3.3548683], place: 'ChIJ3yA2H6iROxARepRp4LwFlsc', cid: '14381688768831263866', zip: '101233', near: ['Agidingbi', 'Alausa', 'Allen Avenue', 'Opebi', 'Ogba', 'Omole', 'Ojodu Berger', 'Magodo'], photo: '/img/ikeja-team.webp', map: 'https://www.google.com/maps/dir/?api=1&destination=6.6261297,3.3548683&destination_place_id=ChIJ3yA2H6iROxARepRp4LwFlsc' };
export const ALAPERE = { name: 'Alapere office', line: '2nd Floor, 19 Ladejobi Street, Alapere, Ketu, Lagos', phone: '+234 813 348 5382', url: '/study-abroad-agency-lagos/alapere-ketu/', geo: [6.5894381, 3.3991702], place: 'ChIJkRxm5gWTOxARLOwB8Ifsa0Q', cid: '4930294285678537772', zip: '100244', near: ['Alapere', 'Ketu', 'Ojota', 'Mile 12', 'Ikosi', 'Ogudu', 'Maryland', 'Ikorodu Road'], photo: '/img/lagos.webp', map: 'https://www.google.com/maps/dir/?api=1&destination=6.5894381,3.3991702&destination_place_id=ChIJkRxm5gWTOxARLOwB8Ifsa0Q' };
export const meta = ({ title, description, path, image = '/share.jpg' }) => ({
  title, description,
  alternates: { canonical: DOMAIN + path },
  robots: LIVE ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { title, description, url: DOMAIN + path, siteName: 'Avail International Consult', locale: 'en_NG', type: 'website', images: [{ url: DOMAIN + image, width: 1200, height: 630, alt: title }] },
  twitter: { card: 'summary_large_image' },
});
export const crumbs = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: DOMAIN + path })) });
export const faqLd = (faqs) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
export const HOURS = 'Monday to Friday, 8am to 5pm';
const ORG = { '@type': 'EducationalOrganization', '@id': DOMAIN + '/#organization', name: 'Avail International Consult Limited', alternateName: ['Avail', 'AICL'], url: DOMAIN, logo: DOMAIN + '/icon-512.png', foundingDate: '2011', telephone: PHONES[0], email: 'apps@availinternationalconsult.com', areaServed: 'Nigeria', sameAs: ['https://www.instagram.com/avail_intl_consult/', 'https://www.facebook.com/AICLEducationNigeria', 'https://www.linkedin.com/company/avail-international-consult-ltd./'], address: { '@type': 'PostalAddress', streetAddress: '5 Sadiku Street, Agidingbi', addressLocality: 'Ikeja', addressRegion: 'Lagos', postalCode: '101233', addressCountry: 'NG' } };
export const orgLd = { '@context': 'https://schema.org', '@graph': [ORG, { '@type': 'WebSite', '@id': DOMAIN + '/#website', name: 'Avail International Consult', url: DOMAIN, publisher: { '@id': ORG['@id'] }, inLanguage: 'en-NG' }] };
export const office = (o, street, area) => ({ '@context': 'https://schema.org', '@type': 'LocalBusiness', '@id': DOMAIN + o.url + '#office', name: 'Avail International Consult Limited', description: `Study abroad agency in ${area}, Lagos.`, url: DOMAIN + o.url, image: DOMAIN + o.photo, telephone: o.phone, parentOrganization: { '@id': ORG['@id'] }, address: { '@type': 'PostalAddress', streetAddress: street, addressLocality: area, addressRegion: 'Lagos', postalCode: o.zip, addressCountry: 'NG' }, geo: { '@type': 'GeoCoordinates', latitude: o.geo[0], longitude: o.geo[1] }, hasMap: `https://www.google.com/maps?cid=${o.cid}`, openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00' }, areaServed: o.near.map((n) => ({ '@type': 'Place', name: n + ', Lagos' })) });
