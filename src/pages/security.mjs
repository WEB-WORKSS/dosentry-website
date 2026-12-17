import { icon, esc, badge, ctaBand } from '../lib.mjs';

export default (c) => ({
  path: '/security/',
  title: 'Security, data and honest limits',
  crumb: 'Security',
  description: `How ${c.name} is designed to keep each pharmacy's stock and supplier data private, hold no patient data, show the reason behind every flag, treat suppliers fairly and be clear that it cannot test medicines, with an honest list of what isn't settled yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Security &amp; data</span>
    <h1>Stock data only. <em>Honest about what it can't see.</em></h1>
    <p class="lede">Pharmacies will trust ${esc(c.name)} with their invoices, suppliers and stock, and will act on its flags with patients' medicines. These are the rules it is being designed around. The product is in development, so this page also says plainly what isn't built or settled yet.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Principles</span><h2>Six commitments.</h2><p class="lede">These are design commitments for the product being built, not claims about a running service.</p></div>
    <div class="grid g-2">
      <div class="card"><div class="ico">${icon('ban')}</div><h3>No patient data</h3><p>${esc(c.name)} records what a pharmacy buys and holds, not who it sells to. Prescriptions, patient names and sales to individuals are out of scope.</p></div>
      <div class="card"><div class="ico c">${icon('lock')}</div><h3>Private to your pharmacy</h3><p>Invoices, stock, supplier scores and decisions are visible only to the people you invite. Suppliers never see your scores of them.</p></div>
      <div class="card"><div class="ico">${icon('doc')}</div><h3>Every flag shows its reason</h3><p>Each flag lists what was read, what it was compared with, and which rule failed, so the pharmacist can check it.</p></div>
      <div class="card"><div class="ico c">${icon('alert')}</div><h3>Clear about its limits</h3><p>${esc(c.name)} never says a medicine is genuine. A batch that passes every check can still be substandard or falsified, and the product says so.</p></div>
      <div class="card"><div class="ico">${icon('scale')}</div><h3>Fair to suppliers</h3><p>A recall counts for less than a falsified batch, scores follow rules you can read, and a supplier is never called a counterfeiter.</p></div>
      <div class="card"><div class="ico c">${icon('user')}</div><h3>The pharmacist decides</h3><p>${esc(c.name)} drafts letters and report summaries. It never contacts a supplier or reports to NAFDAC for you.</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container ai-grid">
    <div>
      <span class="label">The AI</span>
      <h2>What the AI is allowed to do.</h2>
      <p class="lede">We plan to use Amazon Textract to read invoices and packs, and Amazon Bedrock to help with hard labels and to write text. Their jobs are narrow.</p>
    </div>
    <div class="dd">
      <div class="card"><h3>${icon('check')}Allowed</h3><ul><li>Read invoices and pack labels from photos.</li><li>Say how sure it is of each field.</li><li>Explain flags in plain words.</li><li>Draft supplier letters and report summaries for review.</li></ul></div>
      <div class="card"><h3>${icon('ban')}Not allowed</h3><ul><li>Decide whether a batch passes: those checks are fixed rules.</li><li>Guess a batch number or expiry it can't read.</li><li>Say a medicine is genuine or safe.</li><li>Contact anyone on your behalf.</li></ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Data handling</span><h2>How data will be handled.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Planned data handling</caption>
        <thead><tr><th scope="col">Data</th><th scope="col">Why it's needed</th><th scope="col">Plan</th></tr></thead>
        <tbody>
          <tr><th scope="row">Pharmacy staff names, phone numbers and emails</th><td>Sign-in, WhatsApp and alerts</td><td>Used only to run the service; reviewed under the Nigeria Data Protection Act 2023 before any pilot</td></tr>
          <tr><th scope="row">Invoice and pack photos</th><td>Reading batches and evidence</td><td>Stored as received, encrypted; private to the pharmacy</td></tr>
          <tr><th scope="row">Batches, stock and prices</th><td>Checks, scores and reorders</td><td>Private to the pharmacy; not shared or used to train models</td></tr>
          <tr><th scope="row">Suppliers' names and addresses</th><td>Supplier scores and letters</td><td>Business details only; scores are private to the pharmacy</td></tr>
          <tr><th scope="row">Patient information</th><td>Not needed</td><td>Not collected</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Honest status</span><h2>What isn't built or settled yet.</h2></div>
    <ul class="list-check">
      <li>${icon('clock')}<span><b>The product itself.</b> All features are ${badge('dev')}. ${esc(c.name)} has no customers and has not checked a real pharmacy's stock; only this website and the in-browser demo exist today.</span></li>
      <li>${icon('clock')}<span><b>Reading accuracy.</b> How often batch numbers and expiry dates are read correctly from phone photos hasn't been measured. Pilots will measure it.</span></li>
      <li>${icon('clock')}<span><b>Register and alert terms.</b> How ${esc(c.name)} may use the NAFDAC Greenbook and NAFDAC's alerts is still to be agreed.</span></li>
      <li>${icon('clock')}<span><b>Legal and professional review.</b> Data protection obligations, liability and Pharmacy Council of Nigeria rules still have to be reviewed with advisers.</span></li>
      <li>${icon('clock')}<span><b>Hosting and certifications.</b> The AWS Region isn't chosen, and ${esc(c.name)} holds no security certifications today.</span></li>
    </ul>
  </div>
</section>

${ctaBand('Questions about your data?', `Email ${esc(c.email)}. We'd rather answer hard questions now than after launch.`)}
`
});
