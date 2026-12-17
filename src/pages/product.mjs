import { icon, esc, badge, ctaBand, readVisual, registerVisual, alertVisual, supplierVisual, reorderVisual } from '../lib.mjs';
import { URLS, LIMIT_NOTE, BATCH_ALERT } from './shared.mjs';

const F = (id, n, title, stage, what, benefit, when, visual) => `
<article class="feature" id="${id}">
  <div class="f-copy">
    <div class="f-meta"><span class="f-num">0${n} / 05</span>${badge(stage)}</div>
    <h3>${title}</h3>
    ${what}
    <p class="benefit"><b>Why it matters:</b> ${benefit}</p>
    <p class="small muted mb-0">${icon('layers')} <b>When it runs:</b> ${when}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

export default (c) => ({
  path: '/product/',
  title: 'Product: invoice and pack reader, register check, alert matching, supplier scores and reorder forecast',
  crumb: 'Product',
  description: `The ${c.name} product in detail: an invoice and pack reader, a check against the NAFDAC register, NAFDAC alert matching against your shelf, supplier risk scores and a reorder forecast. All in development.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Product</span>
    <h1>Five checks <em>on every batch you buy.</em></h1>
    <p class="lede">${c.name} is software for community pharmacies. All five parts below are in development and have not been used in a real pharmacy yet. The visuals on this page come from the in-browser demo: a fictional pharmacy, suppliers, products and alerts.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/demo/">Try the live demo ${icon('arrow')}</a><a class="btn btn-line" href="/how-it-works/">How it works</a></div>
  </div>
</section>

<section class="section">
  <div class="container narrow">
    <div class="notice neutral">${icon('info')}<p class="mb-0"><b>What ${esc(c.name)} can't do.</b> ${esc(LIMIT_NOTE)} Every check below is a reason to look closer, not a laboratory result.</p></div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="container features">
    ${F('invoice-reader', 1, 'Invoice &amp; pack reader', 'dev',
      `<p>Photograph the supplier's invoice and one pack of each product, on WhatsApp or the web. ${c.name} reads the product, NAFDAC registration number, batch, expiry, supplier, price and quantity, and shows where each field came from.</p><p>Fields it can't read clearly are marked for you to check, never guessed. A batch on the pack that isn't on the invoice is flagged, because it can't be traced back to the sale.</p>`,
      'a batch you never recorded is a batch no alert can find.',
      'whenever stock arrives.',
      readVisual())}
    ${F('register-check', 2, 'Register check', 'dev',
      `<p>NAFDAC publishes its register of approved products, the Greenbook; it listed 6,432 registered pharmaceutical products when it was unveiled in January 2024 (<a class="text-link" href="${URLS.businessday}" rel="noopener" target="_blank">BusinessDay</a>). ${c.name} compares each pack with the register entry for its registration number: name, strength and form.</p><p>A number that isn't in the register, or that belongs to a different product or strength, is flagged. How ${c.name} gets register data, and on what terms, is still to be agreed.</p>`,
      'a registration number is the first thing a falsifier copies, and the easiest to check.',
      'when each new product or batch is recorded.',
      registerVisual())}
    ${F('alert-matching', 3, 'Alert matching', 'dev',
      `<p>NAFDAC publishes recall and falsified-medicine alerts, often with batch numbers. ${esc(BATCH_ALERT.text)} (<a class="text-link" href="${BATCH_ALERT.url}" rel="noopener" target="_blank">${esc(BATCH_ALERT.source)}</a>).</p><p>${c.name} checks each new alert against every batch you've recorded, and tells you which packs to pull and who supplied them. Alerts are published as notices, not as a data feed, so how they are collected and checked for accuracy is part of the build.</p>`,
      'the hours after an alert matter, and searching a shelf by hand is slow.',
      'whenever a new alert is published, and on every new delivery.',
      alertVisual())}
    ${F('supplier-scores', 4, 'Supplier scores', 'dev',
      `<p>Every issue found in a batch counts against the supplier who sold it: an unregistered number, a batch named in a falsified-medicine alert, a price far below normal, an invoice with no batch numbers. A recall counts for less, because it usually isn't the supplier's fault.</p><p>Scores come from fixed rules you can see, not a black box, and a supplier is never called a counterfeiter.</p>`,
      'the cheapest way to avoid a fake is to stop buying from the source.',
      'updated with every batch you record.',
      supplierVisual())}
    ${F('reorder-forecast', 5, 'Reorder forecast', 'dev',
      `<p>From what you hold and what you sell each week, ${c.name} shows what will run out first and suggests a supplier with a good record. Batches with issues are never suggested for reorder.</p><p>Later, the forecast may use a trained model; at first it uses simple weekly averages you can check.</p>`,
      'running out is when pharmacies buy from whoever has stock.',
      'weekly, and whenever stock changes.',
      reorderVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's built</span><h2>Honest labels.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Status of each part of ${esc(c.name)}</caption>
        <thead><tr><th scope="col">Part</th><th scope="col">Status</th><th scope="col">Where you can try it today</th></tr></thead>
        <tbody>
          <tr><th scope="row">Invoice &amp; pack reader</th><td>${badge('dev')}</td><td>Demo; the fields are pre-set and no photo is read</td></tr>
          <tr><th scope="row">Register check</th><td>${badge('dev')}</td><td>Demo, against a small fictional register</td></tr>
          <tr><th scope="row">Alert matching</th><td>${badge('dev')}</td><td>Demo, with three fictional alerts</td></tr>
          <tr><th scope="row">Supplier scores</th><td>${badge('dev')}</td><td>Demo, with four fictional suppliers</td></tr>
          <tr><th scope="row">Reorder forecast</th><td>${badge('dev')}</td><td>Demo, with sample weekly sales and a cover setting you can change</td></tr>
          <tr><th scope="row">Verified-supplier profiles for wholesalers</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
          <tr><th scope="row">Reports for HMOs</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

${ctaBand()}
`
});
