// Shared layout, icons and product visuals for the Dosentry site build.
import { DEFAULTS, BATCHES, SUPPLIERS, ALERTS, REGISTER, PHARMACY, TODAY, batchById, supplierById, flags, level, statusChip, supplierScore, reportFor, supplierLetter, nafdacNote, ngnFull, expText, flagList, readCard, registerCard, alertMatchCard, supplierTable, reorderTable } from './assets/js/model.js';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- Icons ---------------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  minus: '<path d="M5 12h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  doc: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5a3 3 0 0 0-3-1.5c-1.7 0-3 .9-3 2s1 1.7 3 2 3 .9 3 2-1.3 2-3 2a3 3 0 0 1-3-1.5M12 6.5v11"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
  layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 13 10 5 10-5M2 18l10 5 10-5" opacity=".9"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  panel: '<path d="M4 6h16l-2 10H2z"/><path d="M3 11h16M8 6l-2 10M14 6l-2 10M10 16v4M6 20h8"/>',
  battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 10v4M6 10v4M10 10v4"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  fuel: '<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M6 9h6"/><path d="M14 8h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V9l-3-3"/>',
  receipt: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>'
};
export const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;

/* ---------------- Logo: a capsule inside a scanner frame ---------------- */
export const LOGO_SVG = '<rect width="32" height="32" rx="8" fill="#24123d"/><path d="M6 10V7.5A1.5 1.5 0 0 1 7.5 6H10M22 6h2.5A1.5 1.5 0 0 1 26 7.5V10M26 22v2.5a1.5 1.5 0 0 1-1.5 1.5H22M10 26H7.5A1.5 1.5 0 0 1 6 24.5V22" fill="none" stroke="#c9b6ef" stroke-width="1.7" stroke-linecap="round"/><g transform="rotate(-35 16 16)"><rect x="8.5" y="12.6" width="15" height="6.8" rx="3.4" fill="#c9b6ef"/><path d="M16 12.6h4.1a3.4 3.4 0 0 1 0 6.8H16z" fill="#ffc94a"/></g>';
export function logoMark(size = 32) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${LOGO_SVG}</svg>`;
}
const wordmark = '<span class="wordmark">Dos<b>entry</b></span>';

/* ---------------- Badges & chips ---------------- */
const B = { now: ['badge-now', 'Available now'], dev: ['badge-dev', 'In development'], roadmap: ['badge-roadmap', 'Roadmap'], proposed: ['badge-proposed', 'Proposed'], sample: ['badge-sample', 'Sample data'] };
export const badge = (k, t) => `<span class="badge ${B[k][0]}">${t || B[k][1]}</span>`;
export const yes = (t = 'Yes') => `<span class="yes">${icon('check')}${t}</span>`;
export const no = (t = 'No') => `<span class="no">${icon('minus')}${t}</span>`;
export const part = (t) => `<span class="part">${icon('clock')}${t}</span>`;

/* ---------------- Navigation & layout ---------------- */
export const NAV = [['/product/', 'Product'], ['/how-it-works/', 'How it works'], ['/solutions/', 'Who it\'s for'], ['/technology/', 'Technology'], ['/security/', 'Security'], ['/pricing/', 'Pricing'], ['/about/', 'About'], ['/about/#team', 'Team']];

export const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export function founderCards(c) {
  return `<div class="team">${c.founders.map((f) => `
    <article class="person">
      ${f.photo ? `<img src="${esc(f.photo)}" alt="${esc(f.name)}" width="84" height="84" loading="lazy">` : `<span class="initials" aria-hidden="true">${esc(initials(f.name))}</span>`}
      <h3>${esc(f.name)}</h3>
      <span class="role">${esc(f.title)}, ${esc(c.name)}</span>
      ${f.bio ? `<p>${esc(f.bio)}</p>` : ''}
      ${f.linkedin ? `<a class="arrow-link" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}
    </article>`).join('')}</div>`;
}
const founderLine = (c) => c.founders.map((f) => `<a href="/about/#team">${esc(f.name)}</a>${f.title && f.title !== 'Founder' ? `, ${esc(f.title)}` : ''}`).join('; ');

export function header(c, p) {
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
    <nav class="nav" aria-label="Main">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">${icon('menu', 'i-open')}${icon('x', 'i-close')}</button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">${NAV.map(([h, l]) => `<li><a href="${h}"${p.path === h ? ' aria-current="page"' : ''}>${esc(l)}</a></li>`).join('')}</ul>
        <div class="nav-actions">
          <a class="nav-demo" href="/demo/"${p.path === '/demo/' ? ' aria-current="page"' : ''}>${icon('play')}Live demo</a>
          <a class="btn btn-primary btn-sm" href="/contact/">Join the pilot</a>
        </div>
      </div>
    </nav>
  </div>
</header>`;
}

export function footer(c) {
  const legal = c.legalName ? `${esc(c.legalName)}${c.registrationCountry ? `, registered in ${esc(c.registrationCountry)}` : ''}.` : '';
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
        <p>A batch firewall for every pharmacy shelf. ${esc(c.name)} helps community pharmacies in ${esc(c.firstMarket)} check every batch they buy against the register, NAFDAC alerts and their own records.</p>
        ${c.founders.length ? `<p>Founded in ${c.foundedYear} by ${founderLine(c)}.</p>` : ''}
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p>${esc(c.address)}</p>` : ''}
        ${c.companyLinkedin ? `<p><a href="${esc(c.companyLinkedin)}" rel="noopener">LinkedIn</a></p>` : ''}
      </div>
      <div><h2>Product</h2><ul>
        <li><a href="/product/#invoice-reader">Invoice &amp; pack reader</a></li><li><a href="/product/#register-check">Register check</a></li><li><a href="/product/#alert-matching">Alert matching</a></li><li><a href="/product/#supplier-scores">Supplier scores</a></li><li><a href="/product/#reorder-forecast">Reorder forecast</a></li><li><a href="/demo/">Live demo</a></li></ul></div>
      <div><h2>For</h2><ul>
        <li><a href="/solutions/#independent">Independent pharmacies</a></li><li><a href="/solutions/#chains">Pharmacy chains</a></li><li><a href="/solutions/#wholesalers">Wholesalers</a></li><li><a href="/solutions/#hmos">HMOs</a></li></ul></div>
      <div><h2>Company</h2><ul>
        <li><a href="/about/">About</a></li><li><a href="/about/#team">Team</a></li><li><a href="/security/">Security</a></li><li><a href="/technology/">Technology</a></li><li><a href="/pricing/">Pricing</a></li><li><a href="/contact/">Contact</a></li></ul></div>
    </div>
    <div class="footer-status">
      <p>${esc(c.name)} is in development and has no customers yet. It flags batches for a pharmacist to check; it cannot test what is inside a pack, does not certify any medicine and is not connected to NAFDAC. The demo runs on a fictional pharmacy, suppliers, products and alerts.</p>
      <p>© ${c.foundedYear} ${esc(c.name)}. ${legal} <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></p>
    </div>
  </div>
</footer>`;
}

export function layout(c, p) {
  const site = `https://www.${c.domain}`;
  const url = site + p.path;
  const title = p.path === '/' ? p.title : `${p.title} | ${c.name}`;
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: c.name,
    ...(c.legalName ? { legalName: c.legalName } : {}),
    url: site + '/', logo: site + '/assets/img/logo-mark.svg', email: c.email, foundingDate: String(c.foundedYear),
    slogan: "A batch firewall for every pharmacy shelf.",
    description: "Dosentry is building software for community pharmacies in Nigeria. Pharmacists photograph supplier invoices and packs; Dosentry reads the registration number, batch and expiry, checks the product against the NAFDAC register, matches NAFDAC recall and falsified-medicine alerts against batches on the shelf, scores suppliers and forecasts reorders. It flags batches for the pharmacist to check and cannot test what is inside a pack.",
    ...(c.founders.length ? { founder: c.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.title, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
    ...(c.address ? { address: c.address } : {}),
    ...(c.companyLinkedin ? { sameAs: [c.companyLinkedin] } : {}),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: c.email }]
  };
  const ld = [org];
  if (p.path === '/') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: c.name, url: site + '/' });
  if (p.path !== '/' && !p.noindex) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' }, { '@type': 'ListItem', position: 2, name: p.crumb || p.title, item: url }] });
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(c.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#24123d">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lexend:wght@500;600;700&family=Nunito+Sans:opsz,wght@6..12,400;6..12,600;6..12,700&family=DM+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
${p.styles || ''}
<script>document.documentElement.classList.remove('no-js')</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(c, p)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer(c)}
<script src="/assets/js/site.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;
}

export function ctaBand(title = "Check your shelf with us in a pilot", text = "We are looking for community pharmacies in Nigeria to photograph a few weeks of invoices and packs with us and tell us where our flags are wrong.") {
  return `<section class="section-tight"><div class="container">
  <div class="cta reveal">
    <div><h2>${title}</h2><p>${text}</p></div>
    <div class="btn-row"><a class="btn btn-accent" href="/contact/">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/demo/">Try the live demo</a></div>
  </div>
</div></section>`;
}

/* ---------------- Visuals (computed from the demo model) ---------------- */
const S = DEFAULTS;
const mock = (title, label, body) => `<div class="mock" role="img" aria-label="${esc(label)}"><div class="mock-bar"><span class="mock-title">${title}</span><span class="tag">Demo data</span></div><div class="mock-body">${body}</div></div>`;
const batchHead = (b) => `<div class="site-head"><span class="site-no">${b.batch}</span><div><b>${esc(b.brand)} ${esc(b.name)}</b><span class="reg">${esc(b.form)} · ${esc(supplierById(b.supplier).name)} · received ${esc(b.received)}</span></div></div>`;

export function shelf() {
  const rows = BATCHES.map((b) => ({ b, l: level(b, S), fl: flags(b, S) }));
  const n = (k) => rows.filter((r) => r.l === k).length;
  return { rows, urgent: n('urgent'), issue: n('issue'), review: n('review') };
}

export function heroCard() {
  const { rows, urgent, issue, review } = shelf();
  const order = { urgent: 0, issue: 1, review: 2, ok: 3 };
  const top = rows.slice().sort((x, y) => order[x.l] - order[y.l]).slice(0, 6);
  return mock(`${PHARMACY} · ${TODAY}`, `Sample shelf check for a fictional pharmacy: ${rows.length} batches, ${urgent} named in alerts and to quarantine, ${issue} to remove from sale and ${review} to check.`,
    `<div class="counts"><div class="c-r"><b>${urgent}</b><span>to quarantine now</span></div><div class="c-f"><b>${issue}</b><span>to remove from sale</span></div><div class="c-g"><b>${review}</b><span>to check</span></div></div>
    <ul class="site-list">${top.map(({ b, l, fl }) => `<li><span><b>${esc(b.brand)} ${esc(b.name.split(' ').slice(-2).join(' '))}</b><span class="meta">Batch ${b.batch} · ${fl.length ? esc(fl[0].check) : 'all checks passed'}</span></span><span class="num">${b.qty} packs</span>${statusChip(l)}</li>`).join('')}</ul>
    <p class="small muted" style="margin:10px 0 0">${rows.length - top.length} more batches with no issues. Fictional products, suppliers and alerts.</p>`);
}

export function readVisual() {
  const b = batchById('B10');
  return mock('Invoice &amp; pack reader', 'Sample of details read from a fictional invoice and pack photo: product, registration number, batch, expiry, supplier, price and quantity, with the batch found on the pack but missing from the invoice.',
    `${batchHead(b)}${readCard(b)}<p class="small muted" style="margin:10px 0 0">Pre-set for the demo. In the product, read from your photos.</p>`);
}

export function registerVisual() {
  const b = batchById('B06');
  return mock('Register check', 'Sample register check for a fictional product: the pack says 5 mg but the registration number belongs to the 10 mg product.',
    `${batchHead(b)}${registerCard(b)}<div class="mt-1">${flagList(b, S)}</div>`);
}

export function alertVisual() {
  const a = ALERTS[0];
  return mock('Alert matching', 'Sample alert about a falsified antimalarial, matched against the batches on a fictional pharmacy\'s shelf: one batch on the shelf is named in the alert.',
    `${alertMatchCard(a)}${alertMatchCard(ALERTS[2])}`);
}

export function supplierVisual() {
  return mock('Supplier scores', 'Sample risk scores for four fictional suppliers, from the issues found in the batches each one sold.',
    `${supplierTable(S)}<p class="small muted" style="margin:10px 0 0">Scores come from fixed rules over each supplier's batches; a recall counts for less than a falsified batch.</p>`);
}

export function reorderVisual() {
  return mock('Reorder forecast', 'Sample reorder suggestions for a fictional pharmacy, based on stock on hand and weekly sales, with no reorder of batches that have issues.',
    `${reorderTable(S)}`);
}

export function reportVisual() {
  const r = reportFor(batchById('B02'));
  return mock('Quarantine report', 'Sample quarantine report for a falsified batch on a fictional pharmacy\'s shelf: photos, register lookup, the alert and the quarantine record, with a drafted letter to the supplier.',
    `${batchHead(r.b)}<div class="pack-head"><b>Quarantine report</b>${statusChip('urgent')}</div><ul class="checklist">${r.docs.map(([d, n]) => `<li><span><b>${esc(d)}</b>${esc(n)}</span></li>`).join('')}</ul><pre class="letter mt-1">${esc(supplierLetter(r).split('\n\n').slice(0, 4).join('\n\n'))}\n…</pre>`);
}

export { DEFAULTS, BATCHES, SUPPLIERS, ALERTS, PHARMACY, TODAY, batchById, flags, level };
