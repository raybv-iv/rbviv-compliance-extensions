# Atlassian Marketplace (Confluence Cloud Engineering & API Docs) — Official v2.3.0 Store Listing

- **Studio Publisher:** `RBVIV Systems` (`290066404+raybv-iv@users.noreply.github.com` | `https://github.com/raybv-iv` | `https://apify.com/rbviv-systems`)
- **Canonical Package & Version:** `specsync-living-docs-for-confluence-v2.0.0 (@rbviv-systems/specsync-living-docs-for-confluence)` (`Storefront Suite v2.3.0` — Verified `2026-12-18`)
- **Portfolio Alignment:** Track 02 — Pure-Forge Atlassian Confluence App (0% Atlassian Commission to $1,000,000)

## Buyer Value Proposition Headline
**End API & Architecture Documentation Rot in Confluence — Detect OpenAPI 3.1 Contract Drift, Lint ADRs & Enforce Freshness SLAs in <1s**

## Store Card Short Description (`122 / 132` chars)
Pure-Forge Confluence OpenAPI 3.0/3.1 contract drift detector, MADR linter & tiered 30/60/90/180-day freshness SLA scorer.

## Why Buyers, Engineers & Enterprise Teams Install on Day One
Engineering wikis rot silently: teams ship new REST endpoints, add required payload fields, or deprecate routes while Confluence API pages and Architecture Decision Records (ADRs) sit frozen six months behind production. During on-call incidents or SOC 2 audits, stale runbooks cost hours of outage recovery. **SpecSync Living Docs for Confluence (`specsync-living-docs-for-confluence-v2.0.0`, Storefront Suite `v2.3.0`)** embeds deterministic OpenAPI 3.0/3.1 drift detection, MADR structure linting, and tiered freshness SLAs 100% natively inside Confluence Cloud (`Runs on Atlassian`).

- **Catches Breaking API Doc Drift Without External Egress:** Diffs documented Confluence endpoints against baseline OpenAPI 3.0/3.1 JSON/YAML contracts inside Atlassian Forge — zero proprietary API schemas ever leave your Confluence Cloud site.
- **Automated MADR Governance:** Verifies mandatory ADR sections (`Context`, `Decision`, `Consequences`, `Status`) and validates superseding ADR links so architectural lineage never breaks.
- **Tiered Stale-Page SLA Sweeps:** Daily Forge `scheduledTrigger` scores 30-day Runbook, 60-day API/Architecture, 90-day Onboarding, and 180-day Reference SLAs automatically.

## Interactive `<1s` Demo & 10-Second Onboarding Flow
1. Type `/SpecSync` on any Confluence page — click **Load `<1s` Sample OpenAPI 3.1 & ADR Drift Audit** to inspect an instant `A-F` documentation health scorecard catching 2 undocumented routes and 1 missing required parameter.
2. Paste or attach your service's OpenAPI 3.0/3.1 contract block and select a freshness SLA tier (`30d Runbook`, `60d Architecture/API`, `90d Onboarding`, `180d Reference`).
3. Click **Copy Ready-to-Paste Spec Table / MADR Fix** to insert missing endpoint rows or compliant ADR headers directly into the Confluence editor.

## Free-vs-Pro ROI & Pricing Comparison

| Capability | Free Tier (`<=10` Users, `$0`) | Platform Team (`11-100` Seats) | Enterprise Engineering (`251-5,000` Seats) | External `x402` CI/CD Contract Gate |
| :--- | :--- | :--- | :--- | :--- |
| `<1s` Sample OpenAPI 3.1 & MADR Demo | Unlimited | Unlimited | Unlimited | Included |
| OpenAPI 3.0 / 3.1 Route & Parameter Diff | Up to 10 Confluence Users | Unlimited Service Spaces | Org-Wide API Catalog Governance | Automated PR Schema Check (`$0.015`) |
| MADR Section & Superseding-Link Linter | Included | Included | Included + Architecture Index | Turnkey OpenAPI 3.1 Hub Migration |
| Daily 30/60/90/180-Day Freshness SLA Sweep | Included | Automated Stale-Runbook Alerts | Space-Level SLA CSV / MD Ledger | [Agent Readiness Calculator](https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html) |
| Pricing & Activation (`0%` Cut to `$1M`) | `$0.00` via Atlassian Marketplace | `$15/mo` flat + `$0.90/user/mo` | `$0.45` down to `$0.25/user/mo` | [Connect `x402` MCP](https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp) |

## Core Capabilities & Technical Feature Breakdown
1. **Zero-Egress OpenAPI 3.0 / 3.1 Contract Drift Detector:** Compares documented Confluence endpoint tables against baseline OpenAPI schemas in memory, flagging undocumented active endpoints, missing required query/body parameters, and phantom deleted routes.
2. **MADR Architecture Decision Record Validator:** Audits ADR pages for mandatory MADR structural sections, valid lifecycle status transitions (`Proposed -> Accepted -> Superseded`), and non-broken superseding links.
3. **4-Tier Stale-Page Freshness SLA Engine:** Tracks `30-day` Incident Runbook, `60-day` API/Architecture, `90-day` Engineer Onboarding, and `180-day` Reference SLAs via daily Forge `scheduledTrigger` sweeps.
4. **1-Click Copyable Markdown/Confluence Patch Snippets:** Generates formatted parameter tables and MADR boilerplate so authors fix documentation drift in seconds.
5. **SHA-256 Engineering Governance Export:** Produces formula-safe CSV freshness reports for SOC 2 Change Management and ISO 27001 operational-documentation audits.

## Transparent Pricing Tiers & `$0.00` Day-1 Capital Discipline
- **Day-1 `$0.00` Outlay & 0% Atlassian Revenue Share:** `$0.00` Marketplace listing fee, `$0.00/month` external server cost, and **100% developer keep up to `$1,000,000`** under Atlassian's Pure-Forge tier.
- **Free Tier & Evaluation:** `$0.00/month` for teams up to `10` Confluence users + 30-day full-site evaluation (`Paid via Atlassian`).
- **Progressive Per-User Monthly Tiers (10-Month Annual Billing = 2 Months Free):**
  - `1-10 users`: `$0.00/month`
  - `11-100 users`: `$15.00` base + `$0.90/user/month`
  - `101-250 users`: `$0.70/user/month`
  - `251-1,000 users`: `$0.45/user/month`
  - `1,001-5,000 users`: `$0.25/user/month`.

## Security, Zero-Data-Retention Privacy & Anti-Copy Posture
- **100% Pure-Forge (`Runs on Atlassian`):** `manifest.yml` declares zero `remotes`, zero `connectModules`, and zero external fetch domains; internal OpenAPI specifications and incident runbooks never egress Atlassian Cloud.
- **Regional Forge Storage:** Baselines and freshness SLA ledgers reside exclusively in tenant-isolated `storage:app` partitions matching the customer's pinned data-residency region.
- **Anti-Copy Posture:** Production Forge bundle stays private under `RBVIV Systems`; external MCP contract testing routes through https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp.

## Visual Merchandising & v2.3.0 Storefront Gallery Mapping
- `01_screenshot_instant_scorecard_1280x800.png` — **Instant `<1s` Graded `A-F` Scorecard & Risk Breakdown (`1280x800`):** 2x-supersampled zero-EXIF dark-slate (`#0B101B`) interface preview displaying live severity filter pills, quantified financial/regulatory exposure, and zero-blank-screen sample telemetry.
- `02_screenshot_one_click_fix_diff_1280x800.png` — **1-Click Remediation Diff & Cryptographic Receipt View (`1280x800`):** Side-by-side comparison of failing vs. compliant configurations, copyable production patch blocks, and SHA-256 verification digests.
- `03_screenshot_pro_batch_ci_unlock_1280x800.png` — **Transparent Preview Meter & Pro Scaling Drawer (`1280x800`):** Displays exact free preview usage alongside frictionless native marketplace billing, `$0.015/call` Base USDC `x402` MCP automation, and `$0.025/page` Apify batch execution.
- `marquee_promo_1320x560.png` & `small_promo_440x280.png` — **Canonical V-Prism Brand Banners:** High-contrast `#38BDF8` center-diamond V-prism emblem at `(0.50, 0.36)` with zero EXIF metadata chunks.
- `og_social_preview_1200x630.png` & `icon.svg` (`16px..1024px`) — **Cross-Portal Social & Vector Icon Kit:** Crisp geometric studio emblems for partner directories, Slack unfurls, and documentation hubs.

## Exact Portal Submission & Verification Checklist
1. **Studio Identity Gate:** Vendor `RBVIV Systems` | Support `290066404+raybv-iv@users.noreply.github.com` | GitHub `https://github.com/raybv-iv` | Apify `https://apify.com/rbviv-systems` (`0` PII).
2. **Pre-Flight Verification:** Run `node scripts/verifyManifest.js && node --test tests/specsync.test.js` (confirm 100% green unit tests and zero external egress).
3. **Forge Deploy & Eligibility:** Execute `forge register specsync-living-docs-for-confluence`, `forge deploy --environment production`, and `forge eligibility -e production`.
4. **Partner Portal Submission (`$0.00` Fee):** Enroll in **Forge 0% Revenue Share**, load `PRICING_TIERS.json`, attach `PRIVACY_EULA_SLA.md` and `v2.3.0` visual assets, and submit under **Confluence Documentation & Developer Tools**.

## Verified Live Conversion & Support Endpoints
- **Live Base USDC `x402` MCP Endpoint (`$0.015/call`):** https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp
- **Apify Store Batch Auditors (`$0.025/page`+):** https://apify.com/rbviv-systems
- **Interactive Readiness & Regulatory Fee Calculators (`$0`):** https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html
- **Studio Repository Hub:** https://github.com/raybv-iv
- **Enterprise B2B Scope, DPA & Support Desk:** https://github.com/raybv-iv/raybv-iv/issues

## High-Intent Marketplace Search Tags
`confluence-cloud`, `openapi-3-1`, `adr-governance`, `living-documentation`, `runbook-sla`, `atlassian-forge`, `runs-on-atlassian`
