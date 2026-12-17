// Published figures used on the site. Each was checked against the linked page on
// 17 Dec 2026. They describe medicines in Nigeria, not Dosentry's results.

export const URLS = {
  nhw: 'https://nigeriahealthwatch.com/articles/thought-leadership/nigerias-fight-against-malaria-must-address-substandard-and-falsified-medicines/',
  dailytrust: 'https://dailytrust.com/when-treatment-turns-dangerous-nigerians-battle-with-counterfeit-medicines',
  allafrica: 'https://allafrica.com/stories/202603190328.html',
  businessday: 'https://businessday.ng/?p=801350'
};

export const STATS = [
  { figure: '13–15%', text: 'of medicines in circulation in Nigeria are substandard or falsified, according to figures NAFDAC has stated publicly.', source: 'Nigeria Health Watch, May 2026', url: URLS.nhw },
  { figure: '₦3bn+', text: 'of counterfeit medicines seized by NAFDAC earlier in 2026, including 10 million doses of antimalarials.', source: 'Nigeria Health Watch, May 2026', url: URLS.nhw },
  { figure: '50%+', text: 'is how high the real share of fake and substandard medicines could be, the pharmacists\' association ACPN warned in its 2025/2026 report.', source: 'Daily Trust, Apr 2026', url: URLS.dailytrust },
  { figure: '6,432', text: 'registered pharmaceutical products listed in the NAFDAC Greenbook when the database was unveiled in January 2024.', source: 'BusinessDay, Jan 2024', url: URLS.businessday }
];

export const BATCH_ALERT = {
  text: 'In March 2026 NAFDAC named specific counterfeit batches of two cancer medicines, Avastin and Tecentriq, by batch number.',
  source: 'AllAfrica (Vanguard), Mar 2026', url: URLS.allafrica
};

export const LIMIT_NOTE = 'Dosentry checks paperwork, labels and alerts. It cannot test what is inside a pack: a batch that passes every check can still be substandard or falsified.';

export const SOURCE_NOTE = 'These figures describe medicines in Nigeria as reported between 2024 and 2026. They are not results achieved by Dosentry, which has no customers yet.';
