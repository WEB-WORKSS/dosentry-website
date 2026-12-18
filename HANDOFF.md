# Dosentry website: handoff

This site was built from the business concept titled *Dosentry* (dated 14 Dec 2026). The concept says the product was first called PharmaTrace and was renamed because a company called PharmaTrace already exists. The items below each need a real fact, a decision or a check before the site goes live or before you apply to AWS Activate.

## 1. Must confirm before publishing

Change these in `src/config.json`, then run `node build.mjs`.

| Item | Current value | Why it matters |
|---|---|---|
| **Founders** | Afolabi Khalid, Founder & CEO | You named the founder; the title "Founder & CEO" is my default, so correct it if needed. Add anyone else who should be listed. The name appears on the home page, About (`#team`), the footer and the structured data. A LinkedIn URL, photo and short bio are optional; add them in `src/config.json`. |
| **Name** | Dosentry | A trademark and company-name check is still advisable. |
| **Domain** | `dosentry.site` | You confirmed on 18 Dec 2026 that you own `dosentry.site` (registered outside the Spaceship and Vercel accounts connected here). Its DNS already points `www` at a Vercel project in another Vercel account, which has no working certificate yet, so browsers show a privacy warning. Connect the domain to the Vercel project that serves this site. It should match the email on your AWS application. |
| **Business email** | `hello@dosentry.site` | A working value only. It must be a real mailbox on that domain. |
| **Company LinkedIn** | none | The concept mentions one, but it could not be verified, so none is linked. Add the URL once you have confirmed it. |
| **Legal entity and country** | none | These are shown once provided. Until a country is set, the Terms have no governing-law clause. |

## 2. Decisions and checks

- **It cannot test medicines (most important).** The site says on the home, product, how-it-works and security pages that Dosentry checks paperwork, labels and alerts, and that a batch that passes every check can still be substandard or falsified. Keep this wording; it is the main protection against over-claiming.
- **Register and alert access.** The site says the NAFDAC Greenbook and NAFDAC's alerts are public, but that terms for automated use are still to be agreed, and that alerts are published as notices, not a data feed. Confirm with NAFDAC before claiming more.
- **Liability and professional rules.** The site says the pharmacist decides, quarantines, returns and reports, and that Dosentry never contacts a supplier or reports to NAFDAC. The Terms have a section "Flags support a pharmacist's checks; they do not certify medicines". Have a lawyer review this and the Privacy Policy, and check fit with Pharmacy Council of Nigeria rules.
- **No patient data.** The site commits to holding stock, supplier and decision data only. Confirm you are happy to stand behind this.
- **Supplier fairness.** Supplier scores are private to each pharmacy, a recall counts for less than a falsified batch, and a supplier is never called a counterfeiter. A paid wholesaler profile would not change a supplier's score. Confirm these.
- **Prices.** The site says **prices are not set**. Four plans are shown:
  - pharmacy, monthly per pharmacy (`?plan=pharmacy`), the featured plan
  - chains, monthly per branch (`?plan=chain`)
  - wholesalers' verified-supplier profile, marked *Roadmap* (`?plan=wholesaler`)
  - pilot pharmacies (`?plan=pilot`)
- **AWS status.** The concept's services are all marked *Proposed*:
  - Textract
  - Bedrock
  - SageMaker (reorder forecast, marked as later)
  - Lambda
  - API Gateway
  - DynamoDB
  - S3

  I added four more, also *Proposed*:
  - Cognito (sign-in for each pharmacy's staff)
  - KMS (encryption keys)
  - EventBridge Scheduler (alert collection and expiry checks)
  - CloudWatch + CloudTrail (monitoring and audit)

  The WhatsApp channel would run on a WhatsApp business messaging provider, outside AWS. Make your Activate application match this list, or tell me what to change. The data Region is listed as an open question.
- **Competitors.** None is named. The comparison table compares ways of working instead: manual checks and pack verification codes.
- **Vercel domains.** Add both `www.` and the bare domain, and confirm that both certificates are issued.

## 3. Content choices made for accuracy

**Figures used.** Each was checked against the linked page on 17 Dec 2026, and the site says they describe medicines in Nigeria, not Dosentry:

- **13–15%** of medicines in circulation substandard or falsified, as NAFDAC has stated publicly (Nigeria Health Watch, May 2026).
- **₦3bn+** of counterfeit medicines seized earlier in 2026, including 10 million doses of antimalarials (Nigeria Health Watch, May 2026).
- The pharmacists' association ACPN warned the real share could exceed **50%** (Daily Trust, Apr 2026).
- **6,432** registered products in the NAFDAC Greenbook when it was unveiled in January 2024 (BusinessDay, Jan 2024).
- NAFDAC named counterfeit batches of Avastin and Tecentriq by batch number in March 2026 (AllAfrica, from Vanguard).

**Not used:** a SaharaReporters article (timed out) and a Fast Company article (refused access), so neither could be checked.

**The demo** says on screen that everything in it is fictional:

- a fictional pharmacy (Oakleaf Pharmacy, Yaba), four fictional suppliers and ten fictional products with invented brand names, the Lagos areas used only for setting
- a small fictional register whose numbers start with `SMP-`, a format NAFDAC does not use, and three fictional alerts that are not NAFDAC alerts
- one of each case: alert match (falsified), alert match (recall), close to expiry, number not in the register, pack not matching the register, expired, price well below usual, invoice missing a batch number, and clean batches
- settings that can be changed; no photo read, no register or alert looked up and no AI; explanations and letters come from fixed templates
- nothing sent or reported to anyone

## 4. Consistency across pages

Every page and all the metadata read from `config.json`. These facts are the same everywhere:

- Dosentry · www.dosentry.site · hello@dosentry.site
- founded 2026 · product in development · no customers · first market Nigeria
- AWS services proposed only · prices not set · the pharmacist decides

The build fails if it finds a broken internal link, a missing anchor, more than one `<h1>` on a page, or placeholder text.
