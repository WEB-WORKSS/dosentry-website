// Dosentry in-browser demo. Runs entirely on sample data from model.js.
// Nothing is photographed, read, looked up or sent. State lives in localStorage only.
import { DEFAULTS, BATCHES, SUPPLIERS, ALERTS, PHARMACY, TODAY, batchById, supplierById, flags, level, STATUS, statusChip, supplierScore, reportFor, supplierLetter, nafdacNote, ngnFull, expText, daysLeft, weeksCover, readCard, registerCard, alertMatchCard } from './model.js';

const KEY = 'dosentry-demo-v1';
const app = document.getElementById('demo-app');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sv = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
const ICON = {
  back: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  check: sv('<path d="M20 6 9 17l-5-5"/>'),
  camera: sv('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
  search: sv('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>'),
  flag: sv('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
  box: sv('<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/>'),
  doc: sv('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>')
};
const REASONS = ['Checked the pack by eye: details are correct', 'Supplier sent proof of registration or source', 'Price explained by a genuine promotion', 'Will sell before expiry, or return agreed', 'Other'];
const REPORT_STATE = { draft: ['s-watch', 'Draft'], sent: ['s-gap', 'Marked as sent'], closed: ['s-ok', 'Closed'] };
const WINDOWS = [30, 60, 90, 180];

/* ---------------- State ---------------- */
const fresh = () => ({ v: 1, window: DEFAULTS.window, price: DEFAULTS.price, cover: DEFAULTS.cover, dec: {}, reports: {} });
let st = load();
let flash = null;
let checking = null;
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return { ...fresh(), ...s }; } catch (e) { /* ignore */ }
  return fresh();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignore */ } }
const S = () => ({ window: st.window, price: st.price, cover: st.cover });
function say(msg, bad = false) { flash = { msg, bad }; }
const statusOf = (b) => (st.dec[b.id]?.d === 'quarantined' ? 'quarantined' : st.dec[b.id]?.d === 'checked' && level(b, S()) !== 'urgent' ? 'checked' : level(b, S()));

/* ---------------- Routing ---------------- */
function route() {
  const [view, id] = location.hash.replace(/^#\/?/, '').split('/');
  if (view === 'batch' && batchById(id)) return { view: 'batch', id };
  if (view === 'alerts') return { view: 'alerts' };
  if (view === 'suppliers') return { view: 'suppliers' };
  if (view === 'reports') return { view: 'reports' };
  return { view: 'shelf' };
}

/* ---------------- Shared pieces ---------------- */
function tabs(r) {
  const hits = BATCHES.filter((b) => level(b, S()) === 'urgent' && !st.dec[b.id]).length;
  const open = Object.values(st.reports).filter((x) => x.state !== 'closed').length;
  const t = (hash, label, on, n, what) => `<a href="${hash}"${on ? ' aria-current="page"' : ''}>${label}${n ? `<span class="count" aria-label="${n} ${what}">${n}</span>` : ''}</a>`;
  return `<div class="demo-top"><nav class="demo-tabs" aria-label="Demo views">${t('#/shelf', 'Shelf', r.view === 'shelf' || r.view === 'batch', 0)}${t('#/alerts', 'Alerts', r.view === 'alerts', hits, 'batches to quarantine')}${t('#/suppliers', 'Suppliers', r.view === 'suppliers', 0)}${t('#/reports', 'Reports', r.view === 'reports', open, 'open')}</nav>
    <button class="btn btn-line btn-sm" type="button" data-act="reset">Reset demo</button></div>`;
}
function settings() {
  return `<div class="card settings" aria-label="Your settings">
    <div class="set"><span class="lbl" id="s-win-l">Expiry warning</span><div class="seg-btns" role="group" aria-labelledby="s-win-l">${WINDOWS.map((d) => `<button type="button" class="btn btn-line btn-sm" data-win="${d}" aria-pressed="${st.window === d}">${d} days</button>`).join('')}</div></div>
    <div class="set"><label for="s-price">Price check <output id="s-price-out" for="s-price">${st.price}% below usual</output></label><input id="s-price" type="range" min="10" max="60" step="5" value="${st.price}"></div>
    <div class="set"><label for="s-cover">Reorder when under <output id="s-cover-out" for="s-cover">${st.cover} weeks</output></label><input id="s-cover" type="range" min="1" max="8" step="1" value="${st.cover}"></div>
    <p class="small muted set-note">Sample settings. Prices are compared with what you usually pay for the same product. Weeks of stock come from sample weekly sales. Today in the demo is ${TODAY}.</p>
  </div>`;
}
const flashHtml = () => (flash ? `<p class="flash${flash.bad ? ' bad' : ''}" role="status">${esc(flash.msg)}</p>` : '');

/* ---------------- Views ---------------- */
function viewShelf() {
  const s = S(), rows = BATCHES.map((b) => ({ b, stt: statusOf(b) }));
  const n = (k) => rows.filter((r) => r.stt === k).length;
  const reorder = BATCHES.filter((b) => weeksCover(b) < s.cover && !['urgent', 'issue'].includes(level(b, s))).length;
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">${PHARMACY} · ${TODAY}</h2><p class="muted">Ten fictional batches from four fictional suppliers, checked against a sample register and three sample alerts.</p></div></div>
    ${flashHtml()}
    ${settings()}
    <div class="kpis"><div class="kpi alert"><span class="k">Quarantine now</span><b>${n('urgent')}</b><span>named in an alert</span></div><div class="kpi warn"><span class="k">Remove from sale</span><b>${n('issue')}</b><span>unregistered or expired</span></div><div class="kpi"><span class="k">To check</span><b>${n('review')}</b><span>batches with a warning</span></div><div class="kpi good"><span class="k">Reorder soon</span><b>${reorder}</b><span>under ${st.cover} weeks of stock</span></div></div>
    <div class="card flush"><div class="card-h"><h3>Batches on the shelf</h3><p class="small muted mb-0">Expiry warning at ${st.window} days; price check at ${st.price}% below usual. Quarantined and checked batches keep their record.</p></div><div class="scroll"><table class="dtable"><caption class="sr-only">Sample batches on the shelf with expiry, stock, price and status</caption>
      <thead><tr><th scope="col">Batch</th><th scope="col">Expiry</th><th scope="col" class="num">Stock</th><th scope="col" class="num">Cost a pack</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Open</span></th></tr></thead>
      <tbody>${rows.map(({ b, stt }) => { const dl = daysLeft(b); return `<tr${stt === 'urgent' || stt === 'issue' ? ' class="on"' : ''}><th scope="row">${esc(b.brand)} ${esc(b.name)}<span class="reg">Batch ${b.batch} · ${esc(supplierById(b.supplier).name)}</span></th><td${dl < 0 ? ' class="neg"' : ''}>${expText(b)}<span class="reg">${dl < 0 ? `expired ${-dl} days ago` : `${dl} days left`}</span></td><td class="num">${b.qty}<span class="reg">${weeksCover(b)} weeks</span></td><td class="num">${ngnFull(b.price)}<span class="reg">usual ${ngnFull(b.usual)}</span></td><td>${statusChip(stt)}</td><td><a class="btn btn-line btn-sm" href="#/batch/${b.id}">Open<span class="sr-only"> ${esc(b.brand)} batch ${b.batch}</span></a></td></tr>`; }).join('')}</tbody></table></div></div>`;
}

function actionCard(b) {
  const s = S(), fs = flags(b, s), dec = st.dec[b.id], lv = level(b, s), rp = st.reports[b.id]?.state;
  const list = fs.length ? `<ul class="alerts mt-1">${fs.map((f) => `<li class="${f.level === 'review' ? 'medium' : 'high'}"><span><b class="t">${esc(f.title)}</b><span class="meta">${esc(f.check)} · ${esc(f.basis)}</span></span>${statusChip(f.level)}<span class="txt">${esc(f.text)}</span><span class="txt"><b>What to do:</b> ${esc(f.action)}</span></li>`).join('')}</ul>` : `<p class="small mb-0">${ICON.check} No issues at your current settings: registered, matches the register, no alert, in date, usual price.</p>`;
  let act = '';
  if (dec?.d === 'quarantined') {
    act = `<p class="small"><span class="done">${ICON.check}Quarantined: ${b.qty} packs off the shelf.</span></p><div class="btn-row">${rp ? `<a class="btn btn-line btn-sm" href="#/reports">Report: ${REPORT_STATE[rp][1].toLowerCase()}</a>` : `<button class="btn btn-primary btn-sm" type="button" data-report="${b.id}">Build quarantine report</button>`}<button class="btn btn-line btn-sm" type="button" data-undo="${b.id}">Undo quarantine</button></div>`;
  } else if (dec?.d === 'checked' && lv !== 'urgent') {
    act = `<p class="small"><span class="done">${ICON.check}Marked as checked.</span> Reason recorded: ${esc(dec.reason)}</p><div class="btn-row"><button class="btn btn-line btn-sm" type="button" data-undo="${b.id}">Undo</button></div>`;
  } else if (fs.length) {
    const form = checking === b.id ? `<form class="dismiss" data-check="${b.id}" novalidate><label for="ck-${b.id}">Why is this batch fine to sell? *</label><select id="ck-${b.id}" name="reason"><option value="">Choose a reason</option>${REASONS.map((r) => `<option>${esc(r)}</option>`).join('')}</select><span class="err" id="ck-${b.id}-err" aria-live="polite"></span><div class="btn-row"><button class="btn btn-primary btn-sm" type="submit">Mark as checked</button><button class="btn btn-line btn-sm" type="button" data-act="cancel-check">Cancel</button></div></form>` : '';
    act = `<div class="btn-row"><button class="btn btn-primary btn-sm" type="button" data-quarantine="${b.id}">Quarantine batch</button>${lv === 'urgent' || checking === b.id ? '' : `<button class="btn btn-line btn-sm" type="button" data-checking="${b.id}">Mark as checked…</button>`}</div>${lv === 'urgent' ? '<p class="small muted mt-1 mb-0">A batch named in an alert can only be quarantined.</p>' : ''}${form}`;
  }
  return `<div class="card"><h3>${ICON.flag} Checks</h3>${list}${act ? `<div class="mt-1">${act}</div>` : ''}</div>`;
}

function viewBatch(id) {
  const b = batchById(id), i = BATCHES.indexOf(b), sup = supplierById(b.supplier), sc = supplierScore(sup, S());
  const prev = BATCHES[(i + BATCHES.length - 1) % BATCHES.length], next = BATCHES[(i + 1) % BATCHES.length];
  const w = weeksCover(b), lv = level(b, S());
  return `<div class="demo-head"><a class="arrow-back" href="#/shelf">${ICON.back}Shelf</a><div class="btn-row"><a class="btn btn-line btn-sm" href="#/batch/${prev.id}">Previous batch</a><a class="btn btn-line btn-sm" href="#/batch/${next.id}">Next batch</a></div></div>
    ${flashHtml()}
    <div class="site-title"><span class="site-no">${b.batch}</span><div><h2 class="demo-h" tabindex="-1">${esc(b.brand)} ${esc(b.name)}</h2><p class="muted">${esc(b.form)} · ${b.reg} · from ${esc(sup.name)} (${esc(sup.kind.toLowerCase())}), received ${esc(b.received)}</p></div>${statusChip(statusOf(b))}</div>
    <div class="demo-grid">
      <div class="col">
        <div class="card"><h3>${ICON.camera} Read from the photos</h3><p class="small muted">Pre-set for the demo. In the product, read from your invoice and pack photos, with unclear fields sent back to you.</p>${readCard(b)}</div>
        <div class="card"><h3>${ICON.search} Register check</h3><p class="small muted">Against a small fictional register that stands in for the NAFDAC Greenbook.</p>${registerCard(b)}</div>
        <div class="card"><h3>${ICON.box} Stock</h3><p class="small mb-0">${b.qty} packs, about ${b.weekly} sold a week: ${w} weeks of stock. ${lv === 'urgent' || lv === 'issue' ? 'Don\'t reorder this batch.' : w < st.cover ? `Under your ${st.cover}-week line: reorder soon. ${esc(sup.name)}'s score is ${sc.score} (${sc.band[1].toLowerCase()}).` : 'Enough for now.'}</p></div>
      </div>
      <div class="col">
        ${actionCard(b)}
      </div>
    </div>`;
}

function viewAlerts() {
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Alerts</h2><p class="muted">Three fictional alerts, standing in for NAFDAC's recall and falsified-medicine notices, matched against every batch on the shelf.</p></div></div>
    ${flashHtml()}
    <div class="grid g-alerts">${ALERTS.map((a) => { const hits = BATCHES.filter((b) => a.batches.includes(b.batch) && a.product.startsWith(b.brand)); return `<article class="card">${alertMatchCard(a)}<p class="small muted">${esc(a.text)}</p>${hits.map((b) => `<div class="btn-row">${statusChip(statusOf(b))}<a class="btn btn-line btn-sm" href="#/batch/${b.id}">Open batch ${b.batch}</a></div>`).join('')}</article>`; }).join('')}</div>
    <p class="small muted">In the product, new alerts are collected as they are published and checked against your shelf automatically, and against every new delivery.</p>`;
}

function viewSuppliers() {
  const s = S();
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Suppliers</h2><p class="muted">Each supplier's score starts at 100 and drops for problems found in the batches they sold you. Scores use the checks, not your decisions, and change with your settings.</p></div></div>
    ${flashHtml()}
    <div class="grid g-sup">${SUPPLIERS.map((x) => { const r = supplierScore(x, s); return `<article class="card"><div class="pack-head"><div><h3>${esc(x.name)}</h3><p class="small muted mb-0">${esc(x.kind)} · ${esc(x.town)} · buying since ${esc(x.since)} · ${r.batches} batch${r.batches > 1 ? 'es' : ''}</p></div><span class="score"><b>${r.score}</b><span class="verdict ${r.band[0]}">${r.band[1]}</span></span></div>${r.issues.length ? `<ul class="checklist">${r.issues.map(({ b, f }) => `<li class="t"><span><b>${esc(b.brand)} · batch ${b.batch}</b>${esc(f.title)}</span></li>`).join('')}${x.kind !== 'Licensed wholesaler' ? '<li class="t"><span><b>Supplier type</b>Not a licensed wholesaler</span></li>' : ''}</ul>` : `<p class="small mb-0">${ICON.check} No problems found in this supplier's batches.${x.kind !== 'Licensed wholesaler' ? ' Not a licensed wholesaler.' : ''}</p>`}</article>`; }).join('')}</div>
    <p class="small muted">A recall counts for less than a falsified batch, because it is usually not the supplier's doing. Fictional suppliers.</p>`;
}

function viewReports() {
  const ids = Object.keys(st.reports);
  const cards = ids.map((id) => {
    const b = batchById(id), r = reportFor(b), state = st.reports[id].state;
    r.date = st.reports[id].date;
    return `<article class="card pack"><div class="plot-head"><div><b>Quarantine report: ${esc(b.brand)} ${esc(b.name)}</b><span class="reg">Batch ${b.batch} · ${b.qty} packs · from ${esc(r.sup.name)}</span></div><span class="verdict ${REPORT_STATE[state][0]}">${REPORT_STATE[state][1]}</span></div>
      <div class="demo-grid"><div class="col"><div><h4>In the report</h4><ul class="checklist">${r.docs.map(([d, n]) => `<li><span><b>${esc(d)}</b>${esc(n)}</span></li>`).join('')}</ul></div><div><h4>Summary for reporting to NAFDAC</h4><pre class="letter">${esc(nafdacNote(r))}</pre><p class="small muted mb-0">For you to submit through NAFDAC's own reporting channels. ${'Dosentry'} does not report for you.</p></div></div>
      <div class="col"><div><h4>Drafted letter to the supplier</h4><pre class="letter">${esc(supplierLetter(r))}</pre></div></div></div>
      <div class="btn-row mt-1">${state === 'draft' ? `<button class="btn btn-primary btn-sm" type="button" data-sent="${id}">Mark as sent</button>` : ''}${state !== 'closed' ? `<button class="btn btn-line btn-sm" type="button" data-close="${id}">Close report</button>` : `<button class="btn btn-line btn-sm" type="button" data-reopen="${id}">Reopen</button>`}<a class="btn btn-line btn-sm" href="#/batch/${id}">Open batch</a><button class="btn btn-line btn-sm" type="button" data-delreport="${id}">Delete report</button></div>
      <p class="small muted mt-1 mb-0">Nothing is sent from the demo. In the product, you review the letter and send it yourself.</p></article>`;
  }).join('');
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Reports</h2><p class="muted">Quarantine reports with the evidence, a summary for reporting to NAFDAC and a drafted letter to the supplier.</p></div></div>
    ${flashHtml()}
    ${ids.length ? cards : `<div class="card"><p class="mb-0">No reports yet. Quarantine a batch, for example the <a class="text-link" href="#/batch/B02">Lumacure batch named in an alert</a> or the <a class="text-link" href="#/batch/B05">Ciproxa batch with an unknown registration number</a>, then choose <b>Build quarantine report</b>.</p></div>`}`;
}

/* ---------------- Render & events ---------------- */
function render(focus) {
  const r = route();
  const body = r.view === 'batch' ? viewBatch(r.id) : r.view === 'alerts' ? viewAlerts() : r.view === 'suppliers' ? viewSuppliers() : r.view === 'reports' ? viewReports() : viewShelf();
  app.innerHTML = `${tabs(r)}<div class="demo-body">${body}</div>`;
  flash = null;
  if (focus) { const h = app.querySelector('.demo-h'); if (h) h.focus({ preventScroll: true }); const top = app.getBoundingClientRect().top; if (top < 0 || top > window.innerHeight * 0.6) app.scrollIntoView({ block: 'start' }); }
}
const keepFocus = (sel) => app.querySelector(sel)?.focus();

app.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t) return;
  const d = t.dataset;
  if (d.act === 'reset') { st = fresh(); checking = null; save(); say('Demo reset. Settings, decisions and reports are back to the start.'); render(true); return; }
  if (d.win) { st.window = Number(d.win); save(); say(`Expiry warning set to ${st.window} days. Every batch has been re-checked.`); render(); keepFocus(`[data-win="${d.win}"]`); return; }
  if (d.quarantine) { const b = batchById(d.quarantine); st.dec[b.id] = { d: 'quarantined' }; save(); say(`Quarantined: ${b.qty} packs of ${b.brand}, batch ${b.batch}. Build the report next.`); render(true); return; }
  if (d.checking) { checking = d.checking; render(); keepFocus(`#ck-${d.checking}`); return; }
  if (d.act === 'cancel-check') { const id = checking; checking = null; render(); keepFocus(`[data-checking="${id}"]`); return; }
  if (d.undo) { delete st.dec[d.undo]; save(); say('Decision undone. The batch is back on the shelf for review.'); render(true); return; }
  if (d.report) { st.reports[d.report] = { state: 'draft', date: TODAY }; const b = batchById(d.report); save(); say(`Quarantine report started for ${b.brand}, batch ${b.batch}. See the Reports tab.`); render(true); return; }
  if (d.sent) { st.reports[d.sent].state = 'sent'; save(); say('Marked as sent. Nothing was sent from the demo.'); render(true); return; }
  if (d.close) { st.reports[d.close].state = 'closed'; save(); say('Report closed.'); render(true); return; }
  if (d.reopen) { st.reports[d.reopen].state = 'draft'; save(); say('Reopened as a draft.'); render(true); return; }
  if (d.delreport) { delete st.reports[d.delreport]; save(); say('Report deleted.'); render(true); }
});

app.addEventListener('input', (e) => {
  if (e.target.id === 's-price') app.querySelector('#s-price-out').textContent = `${e.target.value}% below usual`;
  if (e.target.id === 's-cover') app.querySelector('#s-cover-out').textContent = `${e.target.value} weeks`;
});

app.addEventListener('change', (e) => {
  const t = e.target;
  if (t.id === 's-price') { st.price = Number(t.value); save(); say(`Price check set to ${st.price}% below the usual price.`); render(); keepFocus('#s-price'); return; }
  if (t.id === 's-cover') { st.cover = Number(t.value); save(); say(`Reorder line set to ${st.cover} weeks of stock.`); render(); keepFocus('#s-cover'); }
});

app.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target, id = f.dataset.check;
  if (!id) return;
  const reason = f.reason.value, err = f.querySelector('.err');
  if (!reason) { err.textContent = 'Choose a reason, so the record shows why.'; f.reason.setAttribute('aria-invalid', 'true'); f.reason.focus(); return; }
  st.dec[id] = { d: 'checked', reason }; checking = null; save(); say(`Marked as checked. Reason recorded: ${reason}. You can undo it at any time.`); render(true);
});

window.addEventListener('hashchange', () => { checking = null; render(true); });
render(false);
