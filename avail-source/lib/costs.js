// Checked 22 Dec 2026. Update "asOf", rates and figures together.
export const asOf = '22 December 2026';
export const COSTS = {
  UK: { sym: '£', code: 'GBP', rate: 1794, rateNote: 'CBN rate, 15 Dec 2026', tuition: 15000, max: 40000, step: 500,
    living: [['Outside London', 10827], ['London', 14130]], livingNote: '9 months at the student rate from 30 Nov 2026',
    fees: 1334, feesNote: 'Visa fee £558 plus one year of health surcharge £776. Longer courses pay more surcharge.',
    tuitionNote: "International fees run from about £9,000 to £30,000 for a master's and £11,400 to £38,000 for a bachelor's.",
    source: ['GOV.UK student visa: money you need', 'https://www.gov.uk/student-visa/money'] },
  Canada: { sym: 'C$', code: 'CAD', rate: 1000, rateNote: 'approximate market rate, please check today’s', tuition: 20000, max: 50000, step: 500,
    living: [['Outside Quebec', 23448], ['Quebec', 24617]], livingNote: 'One year for a single student. The Quebec figure is the 2026 amount.',
    fees: 235, feesNote: 'Study permit C$150 plus biometrics C$85.',
    tuitionNote: 'Fees vary widely by college, province and course. Use the figure on your offer.',
    source: ['Canada.ca: proof of financial support', 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit/get-documents/financial-support.html'] },
  Germany: { sym: '€', code: 'EUR', rate: 1501, rateNote: 'CBN rate, 15 Dec 2026', tuition: 0, max: 25000, step: 500,
    living: [['Blocked account', 11904]], livingNote: '€992 a month for 12 months, published standard amount',
    fees: 75, feesNote: 'National visa fee. A residence permit is paid for after you arrive.',
    tuitionNote: 'Many public universities charge little or no tuition. Private universities do charge.',
    source: ['German Federal Foreign Office: blocked account', 'https://www.auswaertiges-amt.de/en/sperrkonto/388600'] },
};
export const naira = (n) => '₦' + (n >= 1e6 ? (n / 1e6).toFixed(1) + 'm' : Math.round(n).toLocaleString('en-NG'));
