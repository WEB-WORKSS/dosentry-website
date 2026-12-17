import { icon, esc, badge, ctaBand } from '../lib.mjs';

// [service, purpose]
const SERVICES = [
  ['Amazon Textract', 'Reads supplier invoices and pack labels from photos: product, registration number, batch, expiry, price and quantity.'],
  ['Amazon Bedrock', 'Helps read hard-to-parse labels, explains flags in plain words and drafts letters to suppliers for review.'],
  ['Amazon SageMaker', 'Trains and runs the reorder forecast once there is enough sales history; simple averages are used until then.'],
  ['AWS Lambda', 'Runs the register, alert, expiry and price checks, the supplier scores and the scheduled alert collection.'],
  ['Amazon API Gateway', 'Serves the web app and receives photos and messages from the WhatsApp channel.'],
  ['Amazon DynamoDB', 'Stores batches, suppliers, register entries, alerts, flags and decisions.'],
  ['Amazon S3', 'Stores invoice and pack photos and quarantine reports as received.'],
  ['Amazon Cognito', 'Sign-in for each pharmacy and the staff it invites, with each pharmacy\'s data kept private.'],
  ['AWS KMS', 'Manages the keys that encrypt stored data.'],
  ['Amazon EventBridge Scheduler', 'Runs the regular alert collection and expiry checks.'],
  ['Amazon CloudWatch + AWS CloudTrail', 'Monitoring and alarms for the service, and a record of administrative actions.']
];
const FROM_CONCEPT = 7;

export default (c) => ({
  path: '/technology/',
  title: 'Technology: proposed architecture on AWS',
  crumb: 'Technology',
  description: `The architecture ${c.name} proposes to build on AWS: Amazon Textract to read invoices and packs, AWS Lambda for register and alert checks, Amazon Bedrock to explain flags, Amazon SageMaker for reorder forecasts, and DynamoDB, S3 and API Gateway behind the WhatsApp and web app. Nothing is deployed yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Technology</span>
    <h1>A proposed architecture <em>for checking batches.</em></h1>
    <p class="lede">${esc(c.name)} is in development. This is the architecture we plan to build on AWS. Every service below is proposed: none is deployed or tested yet, and we'll update this page as that changes.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Status</span><h2>Where each piece stands.</h2></div>
    <div class="grid g-3">
      <div class="card"><h3>Deployed and tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Configured, not yet tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Proposed</h3><p class="muted mb-0">All ${SERVICES.length} services listed on this page.</p></div>
    </div>
    <p class="table-note">This public website is a static site and does not run on the architecture below. The demo runs entirely in your browser: no photo is read, no register or alert is looked up, no AI runs, and nothing is uploaded or sent.</p>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Architecture</span><h2>How a delivery would be checked.</h2></div>
    <figure class="arch">
      <svg viewBox="0 0 980 520" role="img" aria-labelledby="arch-t arch-d" font-family="Nunito Sans, sans-serif">
        <title id="arch-t">Proposed ${esc(c.name)} architecture on AWS</title>
        <desc id="arch-d">Pharmacists send invoice and pack photos through a WhatsApp business channel or the web app, both through Amazon API Gateway with sign-in through Amazon Cognito. AWS Lambda runs the checks, using register entries from the NAFDAC Greenbook and NAFDAC's published alerts, collected on a schedule by Amazon EventBridge Scheduler, on terms still to be agreed. Lambda uses Amazon Textract to read photos, Amazon Bedrock to explain flags and draft letters, and Amazon SageMaker for reorder forecasts. Photos and reports are stored in Amazon S3, encrypted with AWS KMS, and batches, suppliers, alerts and decisions are kept in Amazon DynamoDB. CloudWatch and CloudTrail provide monitoring and audit.</desc>
        <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#675a7d"/></marker></defs>
        <g fill="#fff" stroke="#cbc0dc" stroke-width="1.5">
          <rect x="20" y="40" width="160" height="66" rx="10"/><rect x="20" y="150" width="160" height="66" rx="10"/><rect x="20" y="300" width="160" height="66" rx="10" fill="#f4ecff"/><rect x="20" y="400" width="160" height="66" rx="10" fill="#f4ecff"/>
          <rect x="220" y="95" width="170" height="66" rx="10"/><rect x="220" y="345" width="170" height="66" rx="10"/>
          <rect x="425" y="146" width="170" height="70" rx="10"/>
          <rect x="640" y="20" width="320" height="62" rx="10"/><rect x="640" y="104" width="320" height="62" rx="10"/><rect x="640" y="188" width="320" height="62" rx="10"/><rect x="640" y="272" width="320" height="62" rx="10"/><rect x="640" y="356" width="320" height="62" rx="10"/>
          <rect x="425" y="440" width="535" height="52" rx="10"/>
        </g>
        <g font-size="14" font-weight="700" fill="#24123d">
          <text x="100" y="70" text-anchor="middle">WhatsApp channel</text><text x="100" y="180" text-anchor="middle">Pharmacy web app</text><text x="100" y="330" text-anchor="middle">NAFDAC Greenbook</text><text x="100" y="430" text-anchor="middle">NAFDAC alerts</text>
          <text x="305" y="125" text-anchor="middle">API Gateway</text><text x="305" y="375" text-anchor="middle">EventBridge Scheduler</text>
          <text x="510" y="178" text-anchor="middle">AWS Lambda</text>
          <text x="800" y="48" text-anchor="middle">Amazon Textract</text>
          <text x="800" y="132" text-anchor="middle">Amazon Bedrock</text>
          <text x="800" y="216" text-anchor="middle">Amazon SageMaker</text>
          <text x="800" y="300" text-anchor="middle">Amazon S3 + AWS KMS</text>
          <text x="800" y="384" text-anchor="middle">Amazon DynamoDB</text>
          <text x="692" y="471" text-anchor="middle">Cognito · CloudWatch · CloudTrail: sign-in, monitoring, audit</text>
        </g>
        <g font-size="12" fill="#675a7d">
          <text x="100" y="90" text-anchor="middle">invoice and pack photos</text>
          <text x="100" y="200" text-anchor="middle">shelf, flags, reports</text>
          <text x="100" y="350" text-anchor="middle">register entries</text>
          <text x="100" y="450" text-anchor="middle">recalls and fakes</text>
          <text x="305" y="145" text-anchor="middle">app, photos, messages</text>
          <text x="305" y="395" text-anchor="middle">regular collection</text>
          <text x="510" y="198" text-anchor="middle">checks · scores</text>
          <text x="800" y="68" text-anchor="middle">invoices and pack labels</text>
          <text x="800" y="152" text-anchor="middle">hard labels, explanations, letter drafts</text>
          <text x="800" y="236" text-anchor="middle">reorder forecast, later</text>
          <text x="800" y="320" text-anchor="middle">photos, quarantine reports</text>
          <text x="800" y="404" text-anchor="middle">batches, suppliers, alerts, decisions</text>
        </g>
        <g stroke="#675a7d" stroke-width="1.6" fill="none" marker-end="url(#ah)">
          <path d="M180 73 C200 73 200 122 218 122"/>
          <path d="M180 183 C200 183 200 136 218 136"/>
          <path d="M180 333 C200 333 200 370 218 370"/>
          <path d="M180 433 C200 433 200 386 218 386"/>
          <path d="M390 128 C408 128 405 170 423 170"/>
          <path d="M390 378 C408 378 405 206 423 206"/>
          <path d="M595 160 C618 160 618 51 638 51"/><path d="M595 168 C620 168 620 135 638 135"/><path d="M595 180 C620 180 620 219 638 219" stroke-dasharray="5 4"/><path d="M595 196 C620 196 620 303 638 303"/><path d="M595 208 C618 208 618 387 638 387"/>
        </g>
        <g fill="#6b3fa0" font-size="11" font-weight="700"><text x="20" y="510">All services: Proposed · Shaded: outside source, access terms to be agreed · Dashed: later · Region to be confirmed</text></g>
      </svg>
    </figure>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Services</span><h2>What each service is for.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Proposed AWS services and their purpose</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Purpose in ${esc(c.name)}</th><th scope="col">Status</th></tr></thead>
        <tbody>${SERVICES.map(([s, p]) => `<tr><th scope="row">${esc(s)}</th><td>${esc(p)}</td><td>${badge('proposed')}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="table-note">The first ${FROM_CONCEPT} services are the core of the plan. The rest cover sign-in, encryption, scheduling and monitoring. The WhatsApp channel itself would run on a WhatsApp business messaging provider, outside AWS.</p>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">Design choices</span><h2>Why it's shaped this way.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('scale')}</div><h3>Checks are rules, not AI</h3><p>Register look-ups, batch matching, expiry and price checks run in Lambda as fixed rules. AI reads photos and writes text; it never decides whether a batch passes.</p></div>
      <div class="card reveal"><div class="ico">${icon('search')}</div><h3>Unclear means ask</h3><p>A field read with low confidence is sent back to the pharmacist to confirm, never guessed, because one wrong digit can hide a match.</p></div>
      <div class="card reveal"><div class="ico">${icon('ban')}</div><h3>No patient data</h3><p>The data model holds stock, suppliers and decisions only. There is nowhere to put a patient's name.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Open questions</span><h2>What we still have to prove.</h2></div>
    <div class="grid g-2">
      <div class="card"><h3>Register and alert access</h3><p class="muted mb-0">The Greenbook and NAFDAC's alerts are public, but terms for automated use aren't settled. We want to agree them with NAFDAC rather than assume them.</p></div>
      <div class="card"><h3>Reading accuracy</h3><p class="muted mb-0">How reliably batch numbers and expiry dates can be read from phone photos, in pharmacy lighting, hasn't been measured. Pilots will measure it.</p></div>
      <div class="card"><h3>Pharmacy rules</h3><p class="muted mb-0">How the product fits Pharmacy Council of Nigeria rules on records and practice is still to be reviewed with advisers.</p></div>
      <div class="card"><h3>Hosting</h3><p class="muted mb-0">The AWS Region for data, and the WhatsApp business messaging provider, are not chosen yet.</p></div>
    </div>
  </div>
</section>

${ctaBand('Build it with us', 'We are looking for community pharmacies in Nigeria willing to photograph a few weeks of deliveries and compare our flags with their own checks.')}
`
});
