import { icon, esc, ctaBand, founderCards } from '../lib.mjs';
import { STATS, BATCH_ALERT } from './shared.mjs';

const src = (s) => `(<a class="text-link" href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a>)`;

export default (c) => ({
  path: '/about/',
  title: 'About the company, mission and team',
  crumb: 'About',
  description: `${c.name} was founded in ${c.foundedYear} as an early-stage Nigerian health-tech startup building software that helps community pharmacies keep falsified, unregistered and recalled medicines off their shelves.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">About</span>
    <h1>Every batch on the shelf <em>should be one you checked.</em></h1>
    <p class="lede">${c.name} is an early-stage Nigerian health-tech company building software that helps community pharmacies check every batch they buy against the NAFDAC register and NAFDAC's alerts, and keep a record of where it came from.</p>
  </div>
</section>

<section class="section">
  <div class="container split" style="align-items:start">
    <div>
      <h2>Why we started</h2>
      <p>NAFDAC has publicly stated that ${esc(STATS[0].figure)} of medicines in circulation in Nigeria are substandard or falsified ${src(STATS[0])}, and the pharmacists' association ACPN has warned the real figure could be far higher ${src(STATS[2])}. Earlier in 2026, NAFDAC seized over ₦3bn of counterfeit medicines, including 10 million doses of antimalarials ${src(STATS[1])}.</p>
      <p>The community pharmacy is often the last check before a medicine reaches a patient. ${esc(BATCH_ALERT.text)} ${src(BATCH_ALERT)}. But matching alerts and register entries against every batch on a busy shelf, by hand, rarely happens.</p>
      <p class="mb-0">${c.name} can't test what's inside a pack. What it can do is make the checks a pharmacist would make if they had the time: is it registered, does it match, is it named in an alert, is it in date, is the price believable, and is this supplier's record good. That's what we're building, and it has to prove itself in pilots.</p>
    </div>
    <div class="card reveal">
      <span class="label">Mission</span>
      <p class="lede" style="font-size:1.15rem">Give every community pharmacist an easy way to check each batch they buy, and to act fast when an alert names one they hold.</p>
      <hr class="rule" style="margin:20px 0">
      <dl class="dl-facts">
        <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
        <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
        <div><dt>Stage</dt><dd>Planning and prototype</dd></div>
        <div><dt>Company type</dt><dd>Privately held</dd></div>
        ${c.legalName ? `<div><dt>Legal entity</dt><dd>${esc(c.legalName)}${c.registrationCountry ? `, ${esc(c.registrationCountry)}` : ''}</dd></div>` : ''}
        ${c.address ? `<div><dt>Address</dt><dd>${esc(c.address)}</dd></div>` : ''}
        <div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's next</span><h2>Where we are.</h2><p class="lede">Our plan may change based on what pilot pharmacies teach us.</p></div>
    <ol class="roadmap reveal">
      <li><span class="when">Now</span><h3>Build</h3><p>The invoice and pack reader, register check, alert matching, supplier scores and reorder forecast; the architecture on AWS; and the in-browser demo.</p></li>
      <li><span class="when">Next</span><h3>Pilot</h3><p>Run a few weeks of deliveries with community pharmacies in Nigeria; measure reading accuracy; agree register and alert access with NAFDAC.</p></li>
      <li><span class="when">Then</span><h3>Grow</h3><p>Chains, verified-supplier profiles for wholesalers, and summary assurance for HMOs.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>The people building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? `${founderCards(c)}<p class="mt-2 muted">To reach the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>` : `<p class="lede">To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How we work</span><h2>Three rules.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('alert')}</div><h3>Say what we can't see</h3><p>Passing our checks never means a medicine is genuine, and we say so.</p></div>
      <div class="card reveal"><div class="ico">${icon('search')}</div><h3>Never guess a number</h3><p>Unclear batch numbers and dates go back to the pharmacist to confirm.</p></div>
      <div class="card reveal"><div class="ico">${icon('user')}</div><h3>The pharmacist decides</h3><p>We check and draft. The pharmacist quarantines, returns and reports.</p></div>
    </div>
  </div>
</section>

${ctaBand('Work with us', 'We are looking for community pharmacies and pharmacy chains in Nigeria to pilot with.')}
`
});
