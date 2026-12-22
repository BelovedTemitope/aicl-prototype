# Avail International Consult website

Next.js (React) site, exported as static files. Animations use Motion and Lenis.

- `npm install`, then `npm run dev` to work on it, `npm run build` to export to `out/`.
- Preview on GitHub Pages: `NEXT_PUBLIC_BASE=/aicl-prototype/avail npm run build`, then copy `out/` to `/avail`.
- Launch build: `NEXT_PUBLIC_LIVE=1 npm run build`. Without it every page is set to noindex, so the preview never competes with the live site in Google.

## Where things are
- `lib/countries.js` country copy and school lists (from Avail's list, Dec 2026)
- `lib/checker.js` eligibility rules (needs counsellor sign-off)
- `lib/costs.js` cost figures, rates and the date they were checked
- `lib/site.js` phone numbers, offices, WhatsApp
- `public/img` photos. People in them are AI-generated placeholders.

## Rules
- `/expo-2027/` is an ad landing page. Do not add wording about government documents or permits there: Google disapproved an earlier ad for it.
- Keep the existing URLs. Germany and Lagos already rank.

## Main keyword per page
| Page | Keyword |
|---|---|
| `/` | study abroad agency in Nigeria |
| `/countries/` | study abroad |
| `/countries/uk/` | study in UK, masters in UK, UK student visa |
| `/countries/canada/` | study in Canada, masters in Canada, study permit |
| `/countries/germany/` | study in Germany, Germany student visa |
| other countries | study in [country] |
| `/study-abroad-agency-lagos/` | study abroad agency in Lagos, education consultants in Lagos |
| `.../ikeja/` | study abroad agency in Ikeja, visa agent Ikeja, IELTS registration in Ikeja |
| `.../alapere-ketu/` | study abroad agency in Alapere, study abroad agent Ketu |
| `/expo-2027/` | study abroad fair in Lagos, Avail Education Expo |
| `/exams/ielts/` | IELTS registration in Lagos, IELTS exam fee |
| `/eligibility/` | study abroad with HND, third class |
| `/study-cost/` | cost of studying in UK in naira |

## Added 22 Dec 2026 (second round)
- `components/art.jsx` stamps, route map, checklist card, testimonials. `components/play.jsx` WhatsApp bubble, guide tag, tearing ticket, danfo road, sticker suitcase, news slider, school board, document checklist.
- `lib/services.js` one page per service. `lib/news.js` news and guides (placeholder bodies and photos).
- `/success-stories/` now forwards to the testimonials on the home page.
- The home page shows no naira totals on purpose. The cost tool shows a total only after "Show my budget".

## Added 22 Dec 2026 (third round)
- Services are grouped Study, Work, Relocate in `lib/services.js`, matching the new logo. Each entry builds its own page. Work and Relocate text is general guidance: management to confirm scope, fees and countries.
- Wording rule: we prepare and guide. No promise of a visa, no mention of finding jobs. The embassy decides.
- `/contact-us/?for=visa` switches the form to a visa consultation.
- The USA was removed from the whole site at Temitope's request. New logo in `public/img/logo.svg` (header, no tagline) and `logo-full.svg`.
- At launch, redirect `/countries/usa/`, `/services/pastoral-care/` and `/services/family-and-visit-visas/` if they were ever live.
