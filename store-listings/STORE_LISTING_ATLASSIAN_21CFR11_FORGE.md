# Atlassian Marketplace (Jira Cloud Regulated Life Sciences & GxP) — Official v2.3.0 Store Listing

- **Studio Publisher:** `RBVIV Systems` (`290066404+raybv-iv@users.noreply.github.com` | `https://github.com/raybv-iv` | `https://apify.com/rbviv-systems`)
- **Canonical Package & Version:** `GxPSign 21CFR11 Pure-Forge App #7 (forge-rovoshield-jqlmigrator-and-21cfr11-suite-v2.1.0)` (`Storefront Suite v2.3.0` — Verified `2026-12-18`)
- **Portfolio Alignment:** Track 02 — Pure-Forge Atlassian App #7 (0% Atlassian Commission to $1,000,000)

## Buyer Value Proposition Headline
**Enforce FDA 21 CFR Part 11 & EU Annex 11 Electronic Signatures in Jira Cloud With Independent Signer & SHA-256 Mutation Guards**

## Store Card Short Description (`125 / 132` chars)
Zero-egress Pure-Forge FDA 21 CFR Part 11 e-signature gate enforcing independent QA signers, meaning & SHA-256 payload locks.

## Why Buyers, Engineers & Enterprise Teams Install on Day One
MedTech, Biotech, SaMD (Software as a Medical Device), and Pharmaceutical quality teams managing Design Controls, CAPAs, and 510(k) engineering changes in Jira Cloud face immediate FDA warning-letter exposure if an issue author can self-approve their own regulated change or alter fields after QA sign-off. Legacy GxP Jira plugins charge enterprise six-figure contracts while routing clinical metadata through external multi-tenant servers. **GxPSign 21 CFR Part 11 for Jira (`21CFR11 Pure-Forge #7`, `v2.1.0` runtime / `v2.3.0` Storefront Suite)** enforces strict FDA 21 CFR Part 11 electronic signature controls 100% inside Atlassian Forge (`Runs on Atlassian`) with zero external egress.

- **Hard Separation-of-Duties Gate:** Blocks workflow transitions automatically whenever `signerAccountId === authorAccountId` or when mandatory signature meaning (`QA Release`, `Design Verification`, `CAPA Closure`) is omitted.
- **Cryptographic Post-Signature Mutation Detection:** Computes a deterministic `sha256Manifest` across signer identity, signature meaning, and canonical issue payload — immediately invalidating attestation if any regulated field mutates afterward.
- **Pairs With Live openFDA 510(k) Intelligence:** Optional outbound workflow link connects regulatory engineers to our `$0.015/call` openFDA 510(k) predicate & recall MCP endpoint (`https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp`).

## Interactive `<1s` Demo & 10-Second Onboarding Flow
1. Open the **GxPSign 21 CFR Part 11 Panel** on any Jira issue — click **Try `<1s` Sample 510(k) Design-Control Attestation** to test both a valid QA e-signature and a blocked self-approval / post-signature payload mutation.
2. Attach the **GxPSign Part 11 Validator** to any regulated Jira workflow transition (`Approve Design Input`, `Close CAPA`, `Release Production Build`).
3. Select explicit signature meaning, record independent QA sign-off, and click **Export 21 CFR Part 11 SHA-256 Audit Certificate** for your Design History File (DHF).

## Free-vs-Pro ROI & Pricing Comparison

| Capability | Free Tier (`<=10` Users, `$0`) | MedTech Startup (`11-100` Seats) | Enterprise Pharma / GxP (`251-5,000` Seats) | openFDA 510(k) `x402` MCP & Batch |
| :--- | :--- | :--- | :--- | :--- |
| `<1s` Interactive Part 11 & Mutation Demo | Unlimited | Unlimited | Unlimited | Included |
| Independent Signer (`signer !== author`) Gate | Up to 10 Jira Users | Unlimited GxP Workflows | Multi-Site QMS / CAPA Governance | Automated CI Release Attestation |
| Explicit Meaning & `sha256Manifest` Seal | Included | Included + Tamper Alert Banner | Immutable Forge Storage DHF Vault | Live 510(k) Recall Check (`$0.015`) |
| Inspector-Ready Part 11 / Annex 11 Export | Sample/10-User Export | Signed CSV + Markdown Certificate | Full Validation IQ/OQ Test Pack | Apify Predicate Lineage (`$0.025+`) |
| Pricing & Activation (`0%` Cut to `$1M`) | `$0.00` via Atlassian Marketplace | `$25/mo` flat + `$1.35/user/mo` | `$0.75` down to `$0.45/user/mo` | [Connect `x402` FDA MCP](https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp) |

## Core Capabilities & Technical Feature Breakdown
1. **FDA 21 CFR Part 11 §11.50 & §11.70 Signature Validator (`verify21CfrPart11Signature` / `gxpHandler`):** Enforces non-empty independent `signerAccountId` (`signerAccountId !== authorAccountId`), explicit human-readable signature meaning, UTC timestamping, and cryptographic record-to-signature binding.
2. **Post-Attestation Payload Tamper Detection:** Recomputes `sha256(JSON.stringify({ signerAccountId, meaning, issuePayload }))` on every view and transition, raising `Payload mutated after signature attestation` if regulated fields drift.
3. **Pure-Forge Workflow Validator & Issue Panel:** Drops directly into Jira Company-Managed workflows without external webhooks or third-party identity brokers.
4. **Automated IQ/OQ Validation Evidence Receipt:** Ships deterministic `node --test` verification outputs so Quality Assurance teams complete Computer Software Assurance (CSA / GAMP 5) qualification rapidly.
5. **Seamless openFDA 510(k) Research Bridge:** Links regulatory affairs teams to live predicate lineage and Class I/II recall lookups via https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp and https://apify.com/rbviv-systems.

## Transparent Pricing Tiers & `$0.00` Day-1 Capital Discipline
- **Day-1 `$0.00` Outlay & 0% Atlassian Cut:** `$0.00` Marketplace listing fee, `$0.00/month` external server burn, and **100% net developer share on the first `$1,000,000`** under Atlassian's Pure-Forge tier.
- **Free Tier & Evaluation:** `$0.00/month` for Biotech/SaMD teams up to `10` Jira users + 30-day full-site evaluation (`Paid via Atlassian`).
- **Progressive GxP Cloud Tiers (10-Month Annual Billing = 2 Months Free):**
  - `1-10 users`: `$0.00/month`
  - `11-100 users`: `$25.00` base + `$1.35/user/month`
  - `101-250 users`: `$1.05/user/month`
  - `251-1,000 users`: `$0.75/user/month`
  - `1,001-5,000 users`: `$0.45/user/month`.

## Security, Zero-Data-Retention Privacy & Anti-Copy Posture
- **100% Pure-Forge `nodejs22.x` (`Runs on Atlassian`):** Zero `remotes`, zero `connectModules`, and zero external PHI/clinical data egress outside Atlassian Cloud.
- **Regional Data Residency:** All signature manifests reside strictly in tenant-isolated Forge Storage (`storage:app`), inheriting the customer's pinned regional data boundary.
- **Anti-Copy Architecture:** Core Forge validation bundle and private `fda-510k-predicate-recall-saas` backends remain strictly private under `RBVIV Systems`.

## Visual Merchandising & v2.3.0 Storefront Gallery Mapping
- `01_screenshot_instant_scorecard_1280x800.png` — **Instant `<1s` Graded `A-F` Scorecard & Risk Breakdown (`1280x800`):** 2x-supersampled zero-EXIF dark-slate (`#0B101B`) interface preview displaying live severity filter pills, quantified financial/regulatory exposure, and zero-blank-screen sample telemetry.
- `02_screenshot_one_click_fix_diff_1280x800.png` — **1-Click Remediation Diff & Cryptographic Receipt View (`1280x800`):** Side-by-side comparison of failing vs. compliant configurations, copyable production patch blocks, and SHA-256 verification digests.
- `03_screenshot_pro_batch_ci_unlock_1280x800.png` — **Transparent Preview Meter & Pro Scaling Drawer (`1280x800`):** Displays exact free preview usage alongside frictionless native marketplace billing, `$0.015/call` Base USDC `x402` MCP automation, and `$0.025/page` Apify batch execution.
- `marquee_promo_1320x560.png` & `small_promo_440x280.png` — **Canonical V-Prism Brand Banners:** High-contrast `#38BDF8` center-diamond V-prism emblem at `(0.50, 0.36)` with zero EXIF metadata chunks.
- `og_social_preview_1200x630.png` & `icon.svg` (`16px..1024px`) — **Cross-Portal Social & Vector Icon Kit:** Crisp geometric studio emblems for partner directories, Slack unfurls, and documentation hubs.

## Exact Portal Submission & Verification Checklist
1. **Studio Identity Gate:** Vendor `RBVIV Systems` | Support `290066404+raybv-iv@users.noreply.github.com` | GitHub `https://github.com/raybv-iv` | Apify `https://apify.com/rbviv-systems` (`0` PII).
2. **Pre-Flight Automated Tests:** Run `node scripts/verifyManifest.js && node --test tests/forge_suite.test.js` (confirm `verify21CfrPart11Signature` & `gxpHandler` pass all positive, self-sign rejection, and mutation-detection assertions).
3. **Forge Registration & Eligibility:** Register `gxpsign-21cfr11-compliance-for-jira`, deploy with `forge deploy -e production`, and verify `forge eligibility -e production`.
4. **Partner Portal Publish (`$0.00` Fee):** Enroll in **0% Pure-Forge Revenue Share**, configure GxP pricing bands, attach `v2.3.0` visual assets, and submit under **Workflow & Quality Management**.

## Verified Live Conversion & Support Endpoints
- **Live Base USDC `x402` MCP Endpoint (`$0.015/call`):** https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp
- **Apify Store Batch Auditors (`$0.025/page`+):** https://apify.com/rbviv-systems
- **Interactive Readiness & Regulatory Fee Calculators (`$0`):** https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html
- **Studio Repository Hub:** https://github.com/raybv-iv
- **Enterprise B2B Scope, DPA & Support Desk:** https://github.com/raybv-iv/raybv-iv/issues

## High-Intent Marketplace Search Tags
`21-cfr-part-11`, `fda-compliance`, `gxp-validation`, `electronic-signatures`, `medtech-samd`, `atlassian-forge`, `runs-on-atlassian`
