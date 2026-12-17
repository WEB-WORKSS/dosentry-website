import { icon, esc, badge, yes, no, part, ctaBand, founderCards, heroCard, alertVisual, registerVisual, readVisual, supplierVisual } from '../lib.mjs';
import { STATS, SOURCE_NOTE, BATCH_ALERT, LIMIT_NOTE } from './shared.mjs';

export const statLinks = (s) => `Source: <a href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a>`;

export default (c) => ({
  path: '/',
  title: `${c.name}: a batch firewall for every pharmacy shelf`,
  description: `${c.name} is building a batch checker for community pharmacies in Nigeria: photograph supplier invoices and packs, check each product against the NAFDAC register, match NAFDAC alerts against the batches on your shelf, and see which suppliers are risky. In development; pilot pharmacies wanted.`,
  body: `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="pill"><span class="dot" aria-hidden="true"></span>In development · pilot pharmacies wanted</span>
      <h1>A batch firewall <em>for every pharmacy shelf.</em></h1>
      <p class="lede">${c.name} helps community pharmacies in Nigeria keep falsified, unregistered and recalled medicines off the shelf. Photograph the supplier's invoice and the packs; ${c.name} reads the registration number, batch and expiry, checks the product against the NAFDAC register, and tells you the moment a NAFDAC alert names a batch you hold.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/">Join the pilot ${icon('arrow')}</a>
        <a class="btn btn-line" href="/demo/">Try the live demo</a>
      </div>
      <p class="hero-note">${c.name} has no customers yet. The card shows the demo: a fictional pharmacy with ten batches from four fictional suppliers.</p>
    </div>
    <div class="hero-cards">
      ${heroCard()}
    </div>
  </div>
</section>

<section class="strip" aria-label="Who it's for">
  <div class="container strip-inner">
    <span class="strip-label">Built for</span>
    <ul class="strip-list">
      <li>${icon('building')}Community pharmacies</li>
      <li>${icon('layers')}Pharmacy chains</li>
      <li>${icon('users')}Wholesalers ${badge('roadmap')}</li>
      <li>${icon('shield')}HMOs ${badge('roadmap')}</li>
    </ul>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="hl-grid reveal">
      <div class="hl"><b>Two photos</b><p>An invoice and a pack are all it needs to start. ${badge('dev')}</p></div>
      <div class="hl"><b>Every batch</b><p>Checked against the register and every alert. ${badge('dev')}</p></div>
      <div class="hl"><b>Alerts that find you</b><p>New alerts matched against what's on your shelf. ${badge('dev')}</p></div>
      <div class="hl"><b>Stock only</b><p>No patient data, ever, at the start. ${badge('dev')}</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">The problem</span><h2>Fake medicines reach real shelves <em>through ordinary invoices.</em></h2>
      <p class="lede">A pharmacist can't see a falsified tablet. What they can check is the paperwork, the label and the alerts, but doing that by hand for every batch isn't realistic.</p></div>
    <div class="facts-grid f4">
      ${STATS.map((s) => `<article class="fact reveal"><b>${esc(s.figure)}</b><p>${esc(s.text)}</p><span class="src">${statLinks(s)}</span></article>`).join('')}
    </div>
    <p class="src-note">${SOURCE_NOTE}</p>
    <div class="grid g-2 mt-3">
      <div><h3>Alerts name batches, not shops</h3><p class="muted">${esc(BATCH_ALERT.text)} (<a class="text-link" href="${BATCH_ALERT.url}" rel="noopener" target="_blank">${esc(BATCH_ALERT.source)}</a>). Knowing whether one of those batches is on your shelf means checking every pack you hold.</p></div>
      <div><h3>The register is public, but slow to search</h3><p class="muted">NAFDAC publishes its register of approved products, the Greenbook. Looking up each new product by hand, at the counter, between customers, rarely happens.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head center"><span class="label">Today vs. with ${esc(c.name)}</span><h2>From trusting the supplier <em>to checking every batch.</em></h2></div>
    <div class="ba reveal">
      <div class="b"><h3>Today</h3><ul>
        <li>${icon('x')}<span>Invoices filed, batch numbers rarely recorded.</span></li>
        <li>${icon('x')}<span>Registration numbers looked up only when something seems off.</span></li>
        <li>${icon('x')}<span>Alerts read on social media, if at all, then the shelf searched by hand.</span></li>
        <li>${icon('x')}<span>Expired stock found when a customer notices.</span></li>
        <li>${icon('x')}<span>Supplier choices made on price alone.</span></li>
      </ul></div>
      <div class="a"><h3>With ${esc(c.name)}</h3><ul>
        <li>${icon('check')}<span>Every batch recorded from two photos.</span></li>
        <li>${icon('check')}<span>Each product checked against the register as it arrives.</span></li>
        <li>${icon('check')}<span>New alerts matched against the batches you hold.</span></li>
        <li>${icon('check')}<span>Expiry warnings before stock goes out of date.</span></li>
        <li>${icon('check')}<span>Suppliers scored by what their batches turned out to be.</span></li>
      </ul></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Product</span><h2>Five checks, one shelf.</h2><p class="lede">All five are in development. See each one on the <a class="text-link" href="/product/">product page</a>.</p></div>
    <div class="grid g-3">
      <a class="card card-link reveal" href="/product/#invoice-reader"><div class="ico">${icon('receipt')}</div><h3>Invoice &amp; pack reader</h3><p class="muted">Reads the registration number, batch, expiry, supplier and price from your photos.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#register-check"><div class="ico c">${icon('search')}</div><h3>Register check</h3><p class="muted">Checks each product against NAFDAC's register of approved products, the Greenbook.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#alert-matching"><div class="ico">${icon('bell')}</div><h3>Alert matching</h3><p class="muted">Matches NAFDAC recall and falsified-medicine alerts against the batches on your shelf.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#supplier-scores"><div class="ico c">${icon('users')}</div><h3>Supplier scores</h3><p class="muted">Rates each supplier by the problems found in the batches they sold you.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#reorder-forecast"><div class="ico">${icon('chart')}</div><h3>Reorder forecast</h3><p class="muted">Suggests what to reorder, and from whom, before you run out.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/demo/"><div class="ico c">${icon('play')}</div><h3>Try it on a sample shelf</h3><p class="muted">Ten fictional batches, four suppliers, three alerts: check, quarantine and draft the reports.</p><span class="arrow-link">Open the demo</span></a>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How it works</span><h2>From a delivery <em>to a checked shelf.</em></h2></div>
    <ol class="steps reveal">
      <li><h3>Photograph</h3><p>The supplier's invoice and one pack of each product, on WhatsApp or the web.</p></li>
      <li><h3>Read</h3><p>Registration number, batch, expiry, supplier and price.</p></li>
      <li><h3>Check</h3><p>Against the register, live alerts, expiry and your usual prices.</p></li>
      <li><h3>Act</h3><p>Quarantine, return or sell, with the reason recorded.</p></li>
      <li><h3>Watch</h3><p>Every new alert checked against what you hold.</p></li>
    </ol>
    <p class="mt-2"><a class="arrow-link" href="/how-it-works/">See each step in detail</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Alert matching</span>
      <h2>When an alert names a batch, <em>know if it's on your shelf.</em></h2>
      <p class="lede">NAFDAC publishes recalls and falsified-medicine alerts with batch numbers. ${esc(c.name)} checks each new alert against every batch you have recorded and tells you which packs to pull, and which supplier they came from.</p>
      <a class="arrow-link" href="/demo/">See alert matching in the demo</a>
    </div>
    <div class="reveal">${alertVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container split">
    <div class="reveal">${registerVisual()}</div>
    <div>
      <span class="label">Register check</span>
      <h2>Does the pack match <em>what was approved?</em></h2>
      <p class="lede">A registration number that doesn't exist, or one that belongs to a different strength, is a warning sign. ${esc(c.name)} compares the pack with the register entry and shows you any difference.</p>
      <a class="arrow-link" href="/product/#register-check">How the register check will work</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Suppliers</span>
      <h2>Know which suppliers <em>to trust.</em></h2>
      <p class="lede">Every issue found in a batch counts against the supplier who sold it. Over time, you see which suppliers keep sending stock that fails the checks, and which never do.</p>
      <a class="arrow-link" href="/product/#supplier-scores">See how suppliers are scored</a>
    </div>
    <div class="reveal">${supplierVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Compared</span><h2>How pharmacies check stock today.</h2></div>
    <div class="table-wrap reveal">
      <table>
        <caption class="sr-only">How ${esc(c.name)} compares with common ways of checking pharmacy stock</caption>
        <thead><tr><th scope="col">Capability</th><th scope="col">Manual checks</th><th scope="col">Pack verification codes</th><th scope="col" class="col-us">${esc(c.name)} (in development)</th></tr></thead>
        <tbody>
          <tr><th scope="row">Works on every product, with or without a code</th><td>${yes()}</td><td>${no('Only coded packs')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Registration checked against the register</th><td>${part('When there is time')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Alerts matched against batches you hold</th><td>${no()}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">A record of every batch and supplier</th><td>${part('On paper')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Tests what is inside the pack</th><td>${no()}</td><td>${no()}</td><td class="col-us">${no()}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Compares common ways of working, not named companies; individual products differ. ${esc(c.name)}'s column describes the product being built. ${esc(LIMIT_NOTE)}</p>
  </div>
</section>

<section class="section">
  <div class="container ai-grid">
    <div>
      <span class="label">How the AI is used</span>
      <h2>AI reads the photos. <em>Fixed rules make the call.</em></h2>
      <div class="dd mt-2">
        <div class="card"><h3>${icon('check')}What it does</h3><ul><li>Reads invoices and pack labels from your photos.</li><li>Shows how sure it is of each field, and asks you to check unclear ones.</li><li>Explains each flag in plain words.</li><li>Drafts letters to suppliers for you to review.</li></ul></div>
        <div class="card"><h3>${icon('ban')}What it never does</h3><ul><li>Decide whether a batch passes: register, alert, expiry and price checks are fixed rules.</li><li>Say a medicine is genuine: it can't test what's inside.</li><li>Accuse a supplier of selling fakes.</li><li>See or store patient data.</li></ul></div>
      </div>
      <p class="mt-2"><a class="arrow-link" href="/technology/">See the proposed architecture</a></p>
    </div>
    <div class="reveal">${readVisual()}<p class="mock-caption">Sample data: a fictional product, supplier and invoice.</p></div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Your data</span><h2>Stock data only.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Private to your pharmacy</h3><p class="muted">Your invoices, stock and supplier scores are visible only to the people you invite.</p></div>
      <div class="card reveal"><div class="ico c">${icon('ban')}</div><h3>No patient data</h3><p class="muted">${esc(c.name)} records what you buy and hold, not who you sell to. Prescriptions and patients are out of scope.</p></div>
      <div class="card reveal"><div class="ico">${icon('scale')}</div><h3>Reviewed under Nigerian law</h3><p class="muted">Data protection and pharmacy practice rules will be reviewed with advisers before the first pilot.</p></div>
    </div>
    <p class="mt-2"><a class="arrow-link" href="/security/">Read about security and data</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal"><div class="plans" style="grid-template-columns:1fr"><div class="plan featured"><span class="ribbon">Pricing model</span><h3>Not decided yet</h3><p class="for">Pilots will test a monthly subscription for each pharmacy, with a per-branch price for chains.</p><p class="small muted mb-0">${icon('info')} No prices are set. Nothing is charged today.</p></div></div></div>
    <div>
      <span class="label">Pricing</span>
      <h2>Priced for <em>a single pharmacy.</em></h2>
      <p class="lede">${esc(c.name)} is meant to work for one pharmacist with a phone, not only for chains with IT teams. How we charge will be agreed with pilot pharmacies first.</p>
      <a class="arrow-link" href="/pricing/">See the pricing page</a>
    </div>
  </div>
</section>

<section class="section section-white" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>Who is building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? founderCards(c) : `<p class="lede">${esc(c.name)} is an early-stage company founded in ${c.foundedYear}. To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
    <dl class="dl-facts mt-3">
      <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
      <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
      <div><dt>Stage</dt><dd>Planning and prototype</dd></div>
      ${c.founders.map((f) => `<div><dt>${esc(f.title)}</dt><dd>${esc(f.name)}</dd></div>`).join('')}
    </dl>
    <p class="mt-2"><a class="arrow-link" href="/about/#team">More about the company</a></p>
  </div>
</section>

${ctaBand()}
`
});
