// Dosentry sample data and checks, shared by the build (page visuals) and the in-browser demo.
// Everything here is fictional: the pharmacy, suppliers, products, brand names, registration
// numbers (all start "SMP-", a format NAFDAC does not use), batches, prices, invoices and the
// NAFDAC-style alerts. Nothing is photographed, read, looked up or sent, and no AI runs.

export const PHARMACY = 'Oakleaf Pharmacy, Yaba';
export const TODAY = '15 December 2026';
const NOW = Date.UTC(2026, 11, 15);
export const DEFAULTS = { window: 90, price: 30, cover: 3 };

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- Suppliers ---------------- */
export const SUPPLIERS = [
  { id: 'crestmoor', name: 'Crestmoor Distributors', town: 'Ikeja', kind: 'Licensed wholesaler', since: '2023' },
  { id: 'bluegate', name: 'Bluegate Medical Supplies', town: 'Surulere', kind: 'Licensed wholesaler', since: '2024' },
  { id: 'pinecrest', name: 'Pinecrest Wholesale', town: 'Ikeja', kind: 'Licensed wholesaler', since: '2022' },
  { id: 'ridgeway', name: 'Ridgeway Traders', town: 'Idumota', kind: 'Open-market trader', since: 'August 2026' }
];
export const supplierById = (id) => SUPPLIERS.find((s) => s.id === id);

/* ---------------- Sample register (stands in for the NAFDAC Greenbook) ---------------- */
// reg -> [product as registered, strength, form]
export const REGISTER = {
  'SMP-0101': ['Feverlin', 'Paracetamol 500 mg', 'Tablets'],
  'SMP-0214': ['Lumacure', 'Artemether/Lumefantrine 20/120 mg', 'Tablets'],
  'SMP-0233': ['Amoxa', 'Amoxicillin 500 mg', 'Capsules'],
  'SMP-0348': ['Glucorin', 'Metformin 500 mg', 'Tablets'],
  'SMP-0462': ['Amlovas', 'Amlodipine 10 mg', 'Tablets'],
  'SMP-0519': ['Rehydra', 'Oral rehydration salts', 'Sachets'],
  'SMP-0603': ['Ascoryl', 'Vitamin C 100 mg', 'Tablets'],
  'SMP-0688': ['Painex', 'Ibuprofen 400 mg', 'Tablets'],
  'SMP-0741': ['Lisotens', 'Lisinopril 10 mg', 'Tablets']
};

/* ---------------- Sample alerts (stand in for NAFDAC public alerts) ---------------- */
export const ALERTS = [
  { id: 'AL-1', date: '9 December 2026', kind: 'Falsified product', product: 'Lumacure (Artemether/Lumefantrine 20/120 mg) tablets', batches: ['LC2409A', 'LC2409B'], text: 'Falsified packs of this antimalarial were found in circulation. The packs carry a genuine registration number but the batch numbers were never manufactured.' },
  { id: 'AL-2', date: '2 December 2026', kind: 'Recall', product: 'Amoxa (Amoxicillin 500 mg) capsules', batches: ['AX-311', 'AX-312'], text: 'The manufacturer is recalling these batches after a dissolution test failure.' },
  { id: 'AL-3', date: '25 November 2026', kind: 'Falsified product', product: 'Dermaclear cream 30 g', batches: ['DC0526'], text: 'Falsified packs were found in two states. The product is not stocked by this pharmacy.' }
];

/* ---------------- Batches on the shelf ---------------- */
// price and usual are per pack, ₦. weekly = packs sold a week.
export const BATCHES = [
  { id: 'B01', brand: 'Feverlin', name: 'Paracetamol 500 mg', form: 'Tablets', reg: 'SMP-0101', batch: 'PF2611', exp: '2028-03-31', supplier: 'crestmoor', received: '28 November 2026', qty: 60, weekly: 22, price: 850, usual: 900 },
  { id: 'B02', brand: 'Lumacure', name: 'Artemether/Lumefantrine 20/120 mg', form: 'Tablets', reg: 'SMP-0214', batch: 'LC2409A', exp: '2027-09-30', supplier: 'ridgeway', received: '3 December 2026', qty: 40, weekly: 14, price: 1450, usual: 2600 },
  { id: 'B03', brand: 'Amoxa', name: 'Amoxicillin 500 mg', form: 'Capsules', reg: 'SMP-0233', batch: 'AX-312', exp: '2027-06-30', supplier: 'crestmoor', received: '20 November 2026', qty: 25, weekly: 9, price: 1900, usual: 1950 },
  { id: 'B04', brand: 'Glucorin', name: 'Metformin 500 mg', form: 'Tablets', reg: 'SMP-0348', batch: 'GM2503', exp: '2027-01-31', supplier: 'pinecrest', received: '14 October 2026', qty: 30, weekly: 6, price: 1200, usual: 1250 },
  { id: 'B05', brand: 'Ciproxa', name: 'Ciprofloxacin 500 mg', form: 'Tablets', reg: 'SMP-0577', batch: 'CX1108', exp: '2027-11-30', supplier: 'ridgeway', received: '3 December 2026', qty: 20, weekly: 5, price: 1100, usual: 1800 },
  { id: 'B06', brand: 'Amlovas', name: 'Amlodipine 5 mg', form: 'Tablets', reg: 'SMP-0462', batch: 'AV5521', exp: '2028-01-31', supplier: 'bluegate', received: '1 December 2026', qty: 35, weekly: 8, price: 950, usual: 1000 },
  { id: 'B07', brand: 'Rehydra', name: 'Oral rehydration salts', form: 'Sachets', reg: 'SMP-0519', batch: 'RH0925', exp: '2026-11-30', supplier: 'bluegate', received: '2 June 2026', qty: 18, weekly: 10, price: 250, usual: 250 },
  { id: 'B08', brand: 'Ascoryl', name: 'Vitamin C 100 mg', form: 'Tablets', reg: 'SMP-0603', batch: 'VC2602', exp: '2028-06-30', supplier: 'pinecrest', received: '5 December 2026', qty: 12, weekly: 11, price: 500, usual: 500 },
  { id: 'B09', brand: 'Painex', name: 'Ibuprofen 400 mg', form: 'Tablets', reg: 'SMP-0688', batch: 'PN2610', exp: '2028-09-30', supplier: 'crestmoor', received: '28 November 2026', qty: 45, weekly: 12, price: 700, usual: 720 },
  { id: 'B10', brand: 'Lisotens', name: 'Lisinopril 10 mg', form: 'Tablets', reg: 'SMP-0741', batch: 'LS1907', exp: '2027-12-31', supplier: 'ridgeway', received: '3 December 2026', qty: 16, weekly: 4, price: 1300, usual: 1400, noInvoiceBatch: true }
];
export const batchById = (id) => BATCHES.find((b) => b.id === id);

const fmtDate = (iso) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const expText = (b) => fmtDate(b.exp);
export const daysLeft = (b) => Math.round((Date.parse(b.exp + 'T00:00:00Z') - NOW) / 86400000);
export const weeksCover = (b) => Math.round((b.qty / b.weekly) * 10) / 10;
export const pctBelow = (b) => Math.round((1 - b.price / b.usual) * 100);

/* ---------------- Checks ---------------- */
export const STATUS = {
  ok: ['s-ok', 'No issues'],
  review: ['s-watch', 'Check'],
  issue: ['s-under', 'Remove from sale'],
  urgent: ['s-urgent', 'Quarantine now'],
  quarantined: ['s-gap', 'Quarantined'],
  checked: ['s-ok', 'Checked']
};
const RANK = { ok: 0, review: 1, issue: 2, urgent: 3 };
export const statusChip = (k) => `<span class="verdict ${STATUS[k][0]}">${STATUS[k][1]}</span>`;
const REG = 'Sample register lookup';

export function flags(b, s) {
  const out = [], reg = REGISTER[b.reg], sup = supplierById(b.supplier);
  for (const a of ALERTS) if (a.batches.includes(b.batch) && a.product.startsWith(b.brand)) out.push({ key: 'alert', kind: a.kind, level: 'urgent', check: 'NAFDAC alert match', basis: `Sample alert ${a.id}, ${a.date}`,
    title: `${a.kind}: this batch is named in an alert`, text: `Alert ${a.id} (${a.date}) names batch ${b.batch} of ${a.product}. ${a.text}`,
    action: 'Take every pack of this batch off the shelf, keep it apart, and do not sell or return it until you have reported it.' });
  if (!reg) out.push({ key: 'register', level: 'issue', check: 'Registration', basis: REG,
    title: 'Registration number not found', text: `The pack shows ${b.reg}, which is not in the register. The product may be unregistered or falsified, or the number may have been misread from the photo.`,
    action: 'Check the number on the pack by eye. If it is right, take the batch off sale and ask the supplier for proof of registration.' });
  else if (reg[1] !== b.name || reg[0] !== b.brand) out.push({ key: 'mismatch', level: 'review', check: 'Registration', basis: REG,
    title: 'Pack does not match the register', text: `${b.reg} is registered as ${reg[0]} ${reg[1]} ${reg[2].toLowerCase()}. The pack reads ${b.brand} ${b.name}.`,
    action: 'Compare the pack with the registered product. A different strength under the same number is a warning sign.' });
  const dl = daysLeft(b);
  if (dl < 0) out.push({ key: 'expired', level: 'issue', check: 'Expiry', basis: 'Expiry date on the pack',
    title: `Expired on ${expText(b)}`, text: `This batch expired ${-dl} days ago and ${b.qty} packs are still on the shelf.`,
    action: 'Take it off sale now and return it to the supplier or dispose of it as the rules require.' });
  else if (dl <= s.window) out.push({ key: 'expiry', level: 'review', check: 'Expiry', basis: `Your ${s.window}-day window`,
    title: `Expires in ${dl} days`, text: `This batch expires on ${expText(b)}. At about ${b.weekly} packs a week, ${b.qty} packs will take ${weeksCover(b)} weeks to sell.`,
    action: dl < weeksCover(b) * 7 ? 'Some packs may not sell in time. Ask the supplier about a return, or sell these first.' : 'Sell these first and do not reorder this batch.' });
  const below = pctBelow(b);
  if (below >= s.price) out.push({ key: 'price', level: 'review', check: 'Price', basis: 'Your usual cost for this product',
    title: `Bought ${below}% below the usual price`, text: `${ngnFull(b.price)} a pack from ${sup.name}, against a usual ${ngnFull(b.usual)}. Falsified medicines are often sold cheap.`,
    action: 'Ask the supplier where the stock came from before selling it.' });
  if (b.noInvoiceBatch) out.push({ key: 'invoice', level: 'review', check: 'Invoice', basis: 'Invoice photo',
    title: 'Batch number missing from the invoice', text: `The invoice from ${sup.name} lists the product but not the batch, so this batch can't be traced back to the sale. The batch ${b.batch} was read from the pack photo only.`,
    action: 'Ask the supplier for an invoice that shows batch numbers.' });
  return out;
}
export const level = (b, s) => flags(b, s).reduce((w, f) => (RANK[f.level] > RANK[w] ? f.level : w), 'ok');

/* ---------------- Suppliers' risk ---------------- */
const WEIGHT = { alert: 35, register: 25, mismatch: 10, expired: 5, expiry: 0, price: 15, invoice: 10 };
export function supplierScore(sup, s) {
  const bs = BATCHES.filter((b) => b.supplier === sup.id);
  const fs = bs.flatMap((b) => flags(b, s).map((f) => ({ b, f })));
  const w = (f) => (f.key === 'alert' && f.kind === 'Recall' ? 5 : WEIGHT[f.key]);
  let score = 100 - fs.reduce((t, x) => t + w(x.f), 0);
  if (sup.kind !== 'Licensed wholesaler') score -= 10;
  score = Math.max(0, score);
  const band = score >= 80 ? ['s-ok', 'Low risk'] : score >= 50 ? ['s-watch', 'Watch'] : ['s-under', 'High risk'];
  return { score, band, batches: bs.length, issues: fs.filter((x) => w(x.f) > 0) };
}

/* ---------------- Reports ---------------- */
export function reportFor(b) {
  const sup = supplierById(b.supplier), a = ALERTS.find((x) => x.batches.includes(b.batch));
  const docs = [
    ['Pack photo', `${b.brand} ${b.name}, batch ${b.batch}, expiry ${expText(b)}, ${b.reg}`],
    ['Invoice photo', `${sup.name}, received ${b.received}${b.noInvoiceBatch ? ' (no batch number on the invoice)' : ''}`],
    ['Register lookup', REGISTER[b.reg] ? `${b.reg}: ${REGISTER[b.reg].join(', ')}` : `${b.reg}: not found`],
    ['Quarantine record', `${b.qty} packs taken off the shelf and kept apart`]
  ];
  if (a) docs.splice(3, 0, ['Alert', `Sample alert ${a.id}, ${a.date}: ${a.kind.toLowerCase()}`]);
  return { b, sup, alert: a, docs };
}
export function supplierLetter(r) {
  const { b, sup, alert } = r;
  return `To: ${sup.name}, ${sup.town}
Re: ${b.brand} ${b.name}, batch ${b.batch}

Dear ${sup.name},

On ${r.date || TODAY} we quarantined ${b.qty} packs of ${b.brand} ${b.name}, batch ${b.batch} (expiry ${expText(b)}), received from you on ${b.received}.
${alert ? `\nThis batch is named in alert ${alert.id} of ${alert.date} (${alert.kind.toLowerCase()}).\n` : ''}
Please confirm where this batch came from, and arrange its collection and a credit for ${ngnFull(b.qty * b.price)}.

This letter is a draft prepared for the pharmacist's review.

${PHARMACY}`;
}
export function nafdacNote(r) {
  const { b, sup, alert } = r;
  return `Product: ${b.brand} ${b.name} ${b.form.toLowerCase()}
Registration number on pack: ${b.reg}
Batch: ${b.batch} · Expiry: ${expText(b)}
Supplier: ${sup.name}, ${sup.town} (${sup.kind.toLowerCase()})
Received: ${b.received} · Quantity held: ${b.qty} packs
${alert ? `Related alert: ${alert.id}, ${alert.date}` : 'Concern: registration number not found in the register'}
Reported by: ${PHARMACY}`;
}

/* ---------------- Formatting ---------------- */
export const ngnFull = (n) => `₦${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;

/* ---------------- Visual helpers (HTML strings) ---------------- */
export function flagList(b, s) {
  const fs = flags(b, s);
  if (!fs.length) return `<ul class="alerts"><li class="closed"><span><b class="t">No issues found</b><span class="meta">Registered, in date, no alert, usual price.</span></span>${statusChip('ok')}</li></ul>`;
  return `<ul class="alerts">${fs.map((f) => `<li class="${f.level === 'review' ? 'medium' : 'high'}"><span><b class="t">${esc(f.title)}</b><span class="meta">${esc(f.check)} · ${esc(f.basis)}</span></span>${statusChip(f.level)}<span class="txt">${esc(f.text)}</span></li>`).join('')}</ul>`;
}

export function readCard(b) {
  const sup = supplierById(b.supplier);
  const rows = [['Product', `${b.brand} ${b.name}`, 'Pack'], ['Registration no.', b.reg, 'Pack'], ['Batch', b.batch, b.noInvoiceBatch ? 'Pack only' : 'Pack and invoice'], ['Expiry', expText(b), 'Pack'], ['Supplier', sup.name, 'Invoice'], ['Price', `${ngnFull(b.price)} a pack`, 'Invoice'], ['Quantity', `${b.qty} packs`, 'Invoice']];
  return `<table class="ledger cost read"><caption class="sr-only">Details read from the pack and invoice photos for ${esc(b.brand)}</caption><thead><tr><th scope="col">Field</th><th scope="col">Read as</th><th scope="col">From</th></tr></thead><tbody>${rows.map(([k, v, f]) => `<tr><th scope="row">${k}</th><td>${esc(v)}</td><td class="src${f === 'Pack only' ? ' neg' : ''}">${f}</td></tr>`).join('')}</tbody></table>`;
}

export function registerCard(b) {
  const r = REGISTER[b.reg];
  if (!r) return `<table class="ledger cost read"><caption class="sr-only">Register lookup for ${esc(b.reg)}</caption><tbody><tr><th scope="row">Looked up</th><td>${esc(b.reg)}</td></tr><tr class="total neg"><th scope="row">Register says</th><td>Not found</td></tr></tbody></table>`;
  const same = (x, y) => (x === y ? '' : ' class="neg"');
  return `<table class="ledger cost read"><caption class="sr-only">Register lookup for ${esc(b.reg)}</caption><thead><tr><th scope="col"></th><th scope="col">Pack</th><th scope="col">Register</th></tr></thead><tbody>
    <tr><th scope="row">Name</th><td>${esc(b.brand)}</td><td${same(b.brand, r[0])}>${esc(r[0])}</td></tr>
    <tr><th scope="row">Strength</th><td>${esc(b.name)}</td><td${same(b.name, r[1])}>${esc(r[1])}</td></tr>
    <tr><th scope="row">Form</th><td>${esc(b.form)}</td><td${same(b.form, r[2])}>${esc(r[2])}</td></tr></tbody></table>`;
}

export function alertMatchCard(a) {
  const hits = BATCHES.filter((b) => a.batches.includes(b.batch) && a.product.startsWith(b.brand));
  const same = BATCHES.filter((b) => a.product.startsWith(b.brand) && !a.batches.includes(b.batch));
  return `<div class="alert-notice"><span class="a-kind">${esc(a.kind)} · ${esc(a.id)} · ${esc(a.date)}</span><b>${esc(a.product)}</b><span>Batches: ${a.batches.map(esc).join(', ')}</span></div>
    <p class="match ${hits.length ? 'hit' : 'miss'}">${hits.length ? `On your shelf: ${hits.map((b) => `${b.batch} (${b.qty} packs, from ${esc(supplierById(b.supplier).name)})`).join('; ')}` : same.length ? `You stock ${esc(same[0].brand)}, but not these batches.` : 'Not on your shelf.'}</p>`;
}

export function supplierTable(s) {
  return `<table class="ledger cost sup"><caption class="sr-only">Sample supplier risk scores</caption><thead><tr><th scope="col">Supplier</th><th scope="col" class="num">Batches</th><th scope="col" class="num">Score</th><th scope="col">Risk</th></tr></thead><tbody>${SUPPLIERS.map((x) => { const r = supplierScore(x, s); return `<tr><th scope="row">${esc(x.name)}<span class="reg">${esc(x.kind)} · ${esc(x.town)}</span></th><td class="num">${r.batches}</td><td class="num">${r.score}</td><td><span class="verdict ${r.band[0]}">${r.band[1]}</span></td></tr>`; }).join('')}</tbody></table>`;
}

export function reorderTable(s) {
  const rows = BATCHES.map((b) => ({ b, w: weeksCover(b), l: level(b, s) })).filter((x) => x.w < s.cover + 2).sort((x, y) => x.w - y.w);
  return `<table class="ledger cost"><caption class="sr-only">Sample reorder forecast</caption><thead><tr><th scope="col">Product</th><th scope="col" class="num">Weeks left</th><th scope="col">Suggestion</th></tr></thead><tbody>${rows.map(({ b, w, l }) => `<tr><th scope="row">${esc(b.brand)} ${esc(b.name.split(' ')[0])}<span class="reg">${b.qty} packs · about ${b.weekly} a week</span></th><td class="num">${w}</td><td class="sugg">${l === 'urgent' || l === 'issue' ? 'Don\'t reorder this batch' : w < s.cover ? `Reorder from ${esc(supplierById(b.supplier).name.split(' ')[0])}` : 'Enough for now'}</td></tr>`).join('')}</tbody></table>`;
}
