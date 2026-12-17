import { icon, esc, badge, ctaBand } from '../lib.mjs';

const li = (t) => `<li>${icon('check')}<span>${t}</span></li>`;

export default (c) => ({
  path: '/pricing/',
  title: 'Pricing: a monthly subscription per pharmacy, per branch for chains',
  crumb: 'Pricing',
  description: `How ${c.name} plans to charge: a monthly subscription for each community pharmacy, a per-branch price for chains, and a verified-supplier profile for wholesalers later. Prices are not set yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Pricing</span>
    <h1>Priced for one pharmacy, <em>not a head office.</em></h1>
    <p class="lede">This is the model we plan to test. Prices aren't set yet, and pilot terms are agreed in writing with each early partner.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <p class="notice">${icon('info')}<span><b>Prices are not set yet.</b> Everything below is a working assumption that pilots will test, and it may change. Nothing is charged today.</span></p>
    <div class="plans mt-3">
      <article class="plan featured">
        <span class="ribbon">Core plan</span>
        <h3>Pharmacy</h3>
        <p class="for">Independent community pharmacies.</p>
        <p><b>A monthly subscription</b> for each pharmacy.</p>
        <ul>${li('Invoice and pack reading on WhatsApp or the web')}${li('Register, alert, expiry and price checks')}${li('Quarantine reports and supplier letters')}${li('Supplier scores and reorder suggestions')}</ul>
        <a class="btn btn-primary" href="/contact/?plan=pharmacy">Pilot it in your pharmacy</a>
      </article>
      <article class="plan">
        <h3>Chains</h3>
        <p class="for">Pharmacy chains with several branches.</p>
        <p><b>A monthly price per branch</b>, with a view across the chain.</p>
        <ul>${li('The same checks in every branch')}${li('Alert matches across all branches')}${li('Supplier records compared chain-wide')}</ul>
        <a class="btn btn-line" href="/contact/?plan=chain">Ask about chains</a>
      </article>
      <article class="plan">
        <h3>Wholesalers ${badge('roadmap')}</h3>
        <p class="for">Licensed wholesalers.</p>
        <p><b>A verified-supplier profile</b>, built from how their batches fare in pharmacies' checks.</p>
        <ul>${li('A record pharmacies can trust')}${li('Early notice of problems with their stock')}${li('Planned after the first pharmacy pilots')}</ul>
        <a class="btn btn-line" href="/contact/?plan=wholesaler">Register interest</a>
      </article>
      <article class="plan">
        <h3>Pilot pharmacies</h3>
        <p class="for">The first pharmacies to test ${esc(c.name)}.</p>
        <p><b>Terms agreed in writing</b> with each pharmacy, before any photos are shared.</p>
        <ul>${li('A few weeks of deliveries to start')}${li('Our flags compared with your own checks')}${li('Your feedback shapes the product')}</ul>
        <a class="btn btn-line" href="/contact/?plan=pilot">Talk to us about a pilot</a>
      </article>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Who pays what</span><h2>Where the money comes from.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">${esc(c.name)} revenue streams</caption>
        <thead><tr><th scope="col">Stream</th><th scope="col">Who pays</th><th scope="col">Basis</th><th scope="col">Price</th></tr></thead>
        <tbody>
          <tr><th scope="row">Pharmacy subscription</th><td>Community pharmacies</td><td>Per pharmacy, per month</td><td>Not set</td></tr>
          <tr><th scope="row">Chain subscription</th><td>Pharmacy chains</td><td>Per branch, per month</td><td>Not set</td></tr>
          <tr><th scope="row">Verified-supplier profile</th><td>Wholesalers</td><td>To be decided</td><td>Not set</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">A wholesaler's profile would only ever show how its batches fared; paying for a profile would not change a supplier's score.</p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Why it's worth paying for</span>
      <h2>One bad batch <em>costs more.</em></h2>
    </div>
    <p class="lede">This is our assumption, which pilots will test: a single falsified or recalled batch can cost a pharmacy the stock, the customer's trust and trouble with regulators. ${esc(c.name)} has to cost less each month than the time it saves and the risk it reduces.</p>
  </div>
</section>

${ctaBand()}
`
});
