import { icon } from '../lib.mjs';

export default (c) => ({
  path: '/demo/',
  title: 'Live demo on a sample pharmacy shelf',
  crumb: 'Live demo',
  description: `Try ${c.name} in your browser on sample data: ten fictional batches from four fictional suppliers, checked against a sample register and three sample alerts; change the expiry and price settings, quarantine batches, score suppliers and draft quarantine reports.`,
  styles: '<link rel="stylesheet" href="/assets/css/demo.css">',
  scripts: '<script type="module" src="/assets/js/demo.js"></script>',
  body: `
<section class="page-hero demo-hero">
  <div class="container">
    <span class="label">Live demo</span>
    <h1>Check a pharmacy shelf. <em>On sample data.</em></h1>
    <p class="lede">A fictional pharmacy in Lagos holds ten batches from four suppliers. Open a batch to see what was read from the invoice and pack, the register check and any warnings; see which batches an alert names; compare suppliers; quarantine problem batches and draft the reports.</p>
  </div>
</section>

<section class="demo-section">
  <div class="container">
    <div class="demo-note" role="note">${icon('info')}<p><b>Demo · Sample data.</b> The pharmacy, suppliers, products, brand names, registration numbers, batches, prices, register and alerts are all fictional; the areas of Lagos are used only for setting. Registration numbers start with “SMP-”, a format NAFDAC does not use, and the alerts are not NAFDAC alerts. No photo is read, no register or alert is looked up and no AI runs: every detail is pre-set and every explanation and letter comes from a fixed template. Nothing is sent to anyone. ${c.name} cannot test medicines and is itself in development. Your settings and decisions are saved only in this browser until you reset.</p></div>
    <div class="demo-app" id="demo-app" aria-live="polite">
      <noscript><div class="card"><h2>The demo needs JavaScript</h2><p>Turn on JavaScript to run it, or read <a href="/how-it-works/">how ${c.name} works</a>.</p></div></noscript>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="cta">
      <div><h2>Try it on your own shelf?</h2><p>We're looking for community pharmacies in Nigeria for our first pilots.</p></div>
      <div class="btn-row"><a class="btn btn-accent" href="/contact/?plan=pharmacy">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/contact/?plan=pilot">Become a pilot pharmacy</a></div>
    </div>
  </div>
</section>
`
});
