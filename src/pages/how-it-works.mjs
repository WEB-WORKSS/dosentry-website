import { icon, esc, ctaBand, readVisual, registerVisual, alertVisual, reportVisual, reorderVisual, supplierVisual } from '../lib.mjs';
import { LIMIT_NOTE } from './shared.mjs';

const step = (n, title, lead, items, visual) => `
<div class="flow-step">
  <span class="flow-num" aria-hidden="true">${n}</span>
  <div><h3>${title}</h3><p>${lead}</p><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>
  <div class="flow-visual reveal">${visual}</div>
</div>`;

export default (c) => ({
  path: '/how-it-works/',
  title: 'How it works: from a delivery to a checked shelf',
  crumb: 'How it works',
  description: `How ${c.name} will work: photograph invoices and packs, read the registration number, batch and expiry, check against the NAFDAC register and alerts, quarantine or return problem batches, and keep watching as new alerts are published.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">How it works</span>
    <h1>Five steps <em>from delivery to shelf.</em></h1>
    <p class="lede">This is how a delivery will run through ${esc(c.name)}, from the first photo to a batch you can sell or a batch you quarantine. Everything shown is in development; the visuals come from the demo, with a fictional pharmacy, suppliers, products and alerts.</p>
  </div>
</section>

<section class="section">
  <div class="container flow">
    ${step(1, 'Photograph the delivery', 'When stock arrives, take a photo of the supplier\'s invoice and one pack of each product, on WhatsApp or the web.', ['No new hardware: a phone is enough.', 'Photos kept as received.', 'Stock data only, no patient details.'], readVisual())}
    ${step(2, 'Check against the register', 'Each product is compared with its entry in NAFDAC\'s register of approved products.', ['Number not in the register.', 'Pack doesn\'t match the registered product.', 'Unclear fields sent back to you to confirm.'], registerVisual())}
    ${step(3, 'Match the alerts', 'Every batch is checked against NAFDAC recall and falsified-medicine alerts, now and as new ones are published.', ['Batch numbers matched exactly.', 'Who supplied each matching batch.', 'Alerts for products you don\'t stock are ignored.'], alertVisual())}
    ${step(4, 'Quarantine or return', 'For any batch that fails a check, you decide: quarantine it, return it, or record why it\'s fine.', ['A report with the photos and lookups.', 'A drafted letter to the supplier.', 'A summary ready for you to report to NAFDAC.'], reportVisual())}
    ${step(5, 'Watch and reorder', 'Supplier scores and reorder suggestions build up from every batch you record.', ['Expiry warnings before stock goes out of date.', 'Suppliers ranked by their record.', 'No reorders of problem batches.'], reorderVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">The hard parts</span>
      <h2>What photos and paperwork can't settle.</h2>
      <p class="lede">${esc(c.name)} is designed around what can and can't be checked from the outside of a pack, and says so on every flag.</p>
    </div>
    <ul class="list-check">
      <li>${icon('check')}<span><b>It can't test the medicine.</b> ${esc(LIMIT_NOTE)}</span></li>
      <li>${icon('check')}<span><b>Register access.</b> NAFDAC publishes the Greenbook for the public and health professionals. Whether automated look-ups are allowed, and on what terms, has to be agreed before launch.</span></li>
      <li>${icon('check')}<span><b>Alerts are notices.</b> Alerts are published as notices, not as a data feed. Collecting them reliably, and checking each one, is part of the work.</span></li>
      <li>${icon('check')}<span><b>Photos can be misread.</b> A blurred batch number could cause a false match or a missed one. Unclear fields are always sent back to you to confirm.</span></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">${supplierVisual()}</div>
    <div>
      <span class="label">What it isn't</span>
      <h2>A second pair of eyes, <em>not a laboratory.</em></h2>
      <p class="lede">${esc(c.name)} doesn't certify medicines, replace a pharmacist's judgement, or report anything to NAFDAC for you. It makes the checks a pharmacist would make if they had the time, and keeps the record.</p>
      <div class="notice neutral mt-2">${icon('info')}<p class="mb-0">Every decision to sell, quarantine, return or report stays with the pharmacist.</p></div>
    </div>
  </div>
</section>

${ctaBand('See it for yourself', 'The demo lets you check ten fictional batches from four suppliers against a sample register and three sample alerts, quarantine the problem ones and draft the reports.')}
`
});
