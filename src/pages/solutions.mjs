import { icon, esc, ctaBand, heroCard, supplierVisual, reportVisual, reorderVisual } from '../lib.mjs';
import { STATS } from './shared.mjs';

const seg = (c, id, ic, name, who, problem, how, benefit, visual, cta) => `
<article class="seg" id="${id}">
  <div>
    <div class="ico">${icon(ic)}</div>
    <h2 style="font-size:clamp(1.8rem,3vw,2.4rem)">${name}</h2>
    <dl>
      <div><dt>Who they are</dt><dd>${who}</dd></div>
      <div><dt>The problem</dt><dd>${problem}</dd></div>
      <div><dt>How they'd use ${esc(c.name)}</dt><dd>${how}</dd></div>
      <div><dt>The benefit</dt><dd>${benefit}</dd></div>
    </dl>
    <p class="mt-2 mb-0">${cta}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

const share = STATS[0], acpn = STATS[2];

export default (c) => ({
  path: '/solutions/',
  title: 'Who it\'s for: community pharmacies, chains, wholesalers and HMOs',
  crumb: 'Who it\'s for',
  description: `${c.name} is for independent community pharmacies first, then pharmacy chains, and later wholesalers who want a verified-supplier profile and HMOs that want assurance about the pharmacies they use.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Who it's for</span>
    <h1>For the pharmacist <em>at the counter.</em></h1>
    <p class="lede">${esc(c.name)} starts with the independent community pharmacy, where one pharmacist checks everything. Jump to: <a class="text-link" href="#independent">independent pharmacies</a>, <a class="text-link" href="#chains">pharmacy chains</a>, <a class="text-link" href="#wholesalers">wholesalers</a>, <a class="text-link" href="#hmos">HMOs</a>.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${seg(c, 'independent', 'building', 'Independent community pharmacies',
      'Community pharmacies with one or a few pharmacists, buying from several wholesalers and, sometimes, open markets.',
      `NAFDAC has publicly put the share of substandard and falsified medicines in circulation at ${esc(share.figure)} (<a class="text-link" href="${share.url}" rel="noopener" target="_blank">${esc(share.source)}</a>). A single pharmacist has no time to check every batch against the register and every alert.`,
      'Photograph each delivery, act on the flags, and let new alerts be matched against the shelf automatically.',
      'A checked shelf and a record of every batch, without extra staff.',
      heroCard(), `<a class="arrow-link" href="/contact/?plan=pharmacy">Pilot it in your pharmacy</a>`)}
    ${seg(c, 'chains', 'layers', 'Pharmacy chains',
      'Chains with several branches, each receiving stock and each answerable for it.',
      'Branches buy differently and record differently. Head office can\'t see which branch holds a recalled batch until someone checks.',
      'Run the same checks in every branch, see alert matches across the chain, and compare suppliers across branches.',
      'One view of every batch in every branch, and a faster response to alerts.',
      reportVisual(), `<a class="arrow-link" href="/contact/?plan=chain">Talk to us about your branches</a>`)}
    ${seg(c, 'wholesalers', 'users', 'Wholesalers',
      'Licensed wholesalers who want pharmacies to trust their stock.',
      `Pharmacists are wary: the pharmacists' association ACPN has warned the true share of fake and substandard medicines could exceed ${esc(acpn.figure.replace('+', ''))} (<a class="text-link" href="${acpn.url}" rel="noopener" target="_blank">${esc(acpn.source)}</a>). Good wholesalers have no easy way to prove their record.`,
      'A verified-supplier profile built from how their batches fare in pharmacies\' checks. This is a later stage of the product.',
      'A record that shows their stock passes, to win and keep customers.',
      supplierVisual(), `<a class="arrow-link" href="/contact/?plan=wholesaler">Register interest</a>`)}
    ${seg(c, 'hmos', 'shield', 'HMOs',
      'Health maintenance organisations that send members to community pharmacies.',
      'They pay for medicines dispensed in pharmacies they can\'t inspect often.',
      'Assurance that partner pharmacies check their stock, from summary reports. This is a later stage, and would never include patient data.',
      'Confidence in their pharmacy network.',
      reorderVisual(), `<a class="arrow-link" href="/contact/?plan=other">Talk to us</a>`)}
  </div>
</section>

<section class="section section-white">
  <div class="container narrow">
    <div class="notice neutral">${icon('info')}<p class="mb-0">The figures on this page describe medicines in Nigeria, not results from ${esc(c.name)}, which has no customers yet. The visuals use a fictional pharmacy, suppliers, products and alerts.</p></div>
  </div>
</section>

${ctaBand()}
`
});
