# Dosentry website

A static multi-page site, plus an in-browser demo that checks ten fictional batches in a Lagos community pharmacy against a sample register and three sample alerts. There is no framework and there are no dependencies. The build needs Node 18 or later.

```
npm run build     # writes dist/ and runs QA checks (links, anchors, one h1 per page, no placeholder text)
npm run preview   # serves dist/ at http://localhost:4335 with clean URLs and the 404 page
```

## Where things live

| Path | What |
|---|---|
| `src/config.json` | **All company facts**: name, domain, email, founders, legal name, address and form endpoint. Blank fields are left off the site; nothing is filled in for them. A founder added here appears on the home page, the About page, the footer and the structured data. |
| `src/pages/*.mjs` | One file per route. The published figures, with their sources, are in `src/pages/shared.mjs`. |
| `src/lib.mjs` | The layout (head, SEO, JSON-LD, header, footer), icons, logo and product visuals. |
| `src/assets/js/model.js` | The sample data and checks: a fictional pharmacy (Oakleaf Pharmacy, Yaba), four fictional suppliers (three licensed wholesalers and one open-market trader), a small fictional register (numbers start with `SMP-`, a format NAFDAC does not use), three fictional alerts (AL-1 to AL-3) and ten batches (B01 to B10). It holds the checks (register, pack against register, alert match, expiry, price, invoice), supplier scores, reorder suggestions, quarantine reports and letter templates. It is shared by the build (for the page visuals) and the demo. No photo is read, no register or alert is looked up and no AI runs. |
| `src/assets/js/demo.js` | The `/demo` app, with five views:<ul><li>shelf (`#/shelf`): all ten batches with status, plus settings (expiry warning 30/60/90/180 days, price check, reorder line)</li><li>one batch (`#/batch/B01` to `#/batch/B10`): what was read, the register check, stock, and the flags; quarantine the batch, or mark it as checked with a reason (a batch named in an alert can only be quarantined)</li><li>alerts (`#/alerts`): each alert and the batches on the shelf it names</li><li>suppliers (`#/suppliers`): scores and the problems behind them</li><li>reports (`#/reports`): quarantine reports with the evidence, a summary for reporting to NAFDAC and a drafted supplier letter; mark as sent (nothing is sent), close, reopen or delete</li></ul>State is kept in `localStorage` under `dosentry-demo-v1`. |
| `src/assets/css/` | `site.css` (the design system) and `demo.css`. |
| `infra/contact-form/` | An optional AWS Lambda + Amazon SES handler for the contact form. |
| `tools/og.html` | The source for `og-image.png` (1200×630). |

## Routes

| Route | Anchors or parameters |
|---|---|
| `/` | `#team` |
| `/product/` | `#invoice-reader`, `#register-check`, `#alert-matching`, `#supplier-scores`, `#reorder-forecast` |
| `/how-it-works/` | |
| `/solutions/` | `#independent`, `#chains`, `#wholesalers`, `#hmos` |
| `/technology/` | |
| `/security/` | |
| `/pricing/` | |
| `/about/` | `#team` |
| `/demo/` | `#/shelf`, `#/batch/B01`…`#/batch/B10`, `#/alerts`, `#/suppliers`, `#/reports` |
| `/contact/` | `?plan=pharmacy`, `chain`, `wholesaler`, `pilot` or `other` |
| `/privacy/` | |
| `/terms/` | |
| `404.html` | |

## Rebuilding the share image

Open `tools/og.html` in a headless browser at 1200×630 and save a screenshot to `src/assets/img/og-image.png`. With Microsoft Edge on Windows:

```
msedge --headless=new --disable-gpu --hide-scrollbars --window-size=1200,630 --virtual-time-budget=4000 --screenshot=<full path>\src\assets\img\og-image.png file:///<full path>/tools/og.html
```

The figures on the card are those of the sample shelf at the demo's default settings. If you change the sample data or settings in `model.js`, update the card too.

## Deploying

### Vercel

1. Import the repo. `vercel.json` already sets the build command (`node build.mjs`) and the output directory (`dist`), so there is nothing else to configure.
2. Under Project → Settings → Domains, add **both** `www.<domain>` and `<domain>`.
3. Wait until both show a valid certificate.

If your DNS is on Cloudflare, keep these records set to **DNS only** (grey cloud).

### AWS Amplify Hosting

- Build command: `node build.mjs`
- Output directory: `dist`
- Add a 404 rewrite: source `/<*>`, target `/404.html`, type 404.
