# Atlassian Marketplace (Jira Service Management Cloud) — Official v2.3.0 Store Listing

- **Studio Publisher:** `RBVIV Systems` (`290066404+raybv-iv@users.noreply.github.com` | `https://github.com/raybv-iv` | `https://apify.com/rbviv-systems`)
- **Canonical Package & Version:** `creditshield-sla-credits-for-jsm-v1.2.5 (creditshield-sla-credits-for-jsm)` (`Storefront Suite v2.3.0` — Verified `2026-12-18`)
- **Portfolio Alignment:** Track 02 — Pure-Forge Atlassian App #2 (0% Atlassian Commission to $1,000,000)

## Buyer Value Proposition Headline
**Stop Overpaying B2B SLA Credits — Reconcile JSM Ticket Breaches, Catch Retroactive P1 Escalations & Seal SHA-256 Invoice Statements in <1s**

## Store Card Short Description (`131 / 132` chars)
Turn JSM SLA timers into exact contractual credit brackets, forensic changelog breach audits, 4-eyes waivers & SHA-256 CSV ledgers.

## Why Buyers, Engineers & Enterprise Teams Install on Day One
Native Jira Service Management (JSM) timers track whether an individual ticket met or breached a target clock, yet enterprise MSPs, managed security providers, and B2B SaaS vendors owe financial invoice credits on **aggregate monthly or quarterly attainment brackets** governed by overall fee caps and contractual exclusions. Worse, a single unpaused `Waiting for customer` interval or a customer escalating a ticket from `Low` to `P1` five minutes before deadline can trigger thousands of dollars in illegitimate service credits. **CreditShield for Jira Service Management (`creditshield-sla-credits-for-jsm-v1.2.5`, Storefront Suite `v2.3.0`)** automates contractual SLA credit accounting 100% natively inside Atlassian Forge (`nodejs26.x`, `Runs on Atlassian`).

- **Eliminates Floating-Point Rounding Disputes:** Uses exact integer minor-unit (`cents` across `USD`, `EUR`, `GBP`) and cross-multiplied basis-point math (`metCount * 10000 < eligibleCount * belowBps`) so boundary attainment (`98.995%` vs. `99.00%`) is mathematically indisputable.
- **Forensic Changelog Breach Radar + 4-Eyes Waivers:** Detects mid-flight priority upgrades automatically and enforces two-person Separation of Duties (`proposedByAccountId !== decidedByAccountId`) before any breach exclusion alters customer billing.
- **Single Prevented False Credit Pays for All Year:** Catching even one invalid `5%` credit on a `$15,000/month` MSA retainer saves `$750` immediately.

## Interactive `<1s` Demo & 10-Second Onboarding Flow
1. Open **Project -> CreditShield SLA Statements** in Jira Service Management — an interactive `<1s` **Sample Enterprise MSA Breach & Credit Scorecard** loads immediately showing a caught `Low -> P1` escalation saving `$1,250.00`.
2. Select any live JSM project or Customer Organization, choose a contract template (`99.0% P1 / 95.0% P2`, `30%` at-risk cap), and click **Run Forensic SLA Reconciliation**.
3. Review flagged `MID_FLIGHT_PRIORITY_UPGRADE` and `UNPAUSED_CUSTOMER_WAIT_ANOMALY` tickets, route valid exclusions for 4-eyes Finance sign-off, and click **Seal SHA-256 Statement & Export ERP CSV**.

## Free-vs-Pro ROI & Pricing Comparison

| Capability | `<1s` Demo & 30-Day Trial (`$0`) | Starter Service Desk (`1-10` Agents) | Growth MSP / SaaS (`26-250` Agents) | Enterprise Operations (`1,000-10,000` Seats) |
| :--- | :--- | :--- | :--- | :--- |
| `<1s` Interactive MSA Credit & Breach Demo | Unlimited | Unlimited | Unlimited | Unlimited |
| Multi-Currency Integer Retainer & Cap Engine | 30-Day Full Evaluation | Unlimited MSAs (`USD`/`EUR`/`GBP`) | Unlimited MSAs + Org Scoping | Global Multi-Desk Portfolio |
| Changelog Forensic Breach-Dispute Auditor | Included | Included | Included | Included |
| 4-Eyes Separation-of-Duties Waiver Workflow | Included | Enforced (`accountId` Split) | Enforced + HMAC-SHA256 Chain | Full SOX / SOC 2 Audit Trail |
| Pricing & Activation (`0%` Cut to `$1M`) | `$0.00` Trial + [Cost Recovery Hub](https://raybv-iv.github.io/b2b-cost-recovery-calculators/) | `$15.00/month` Flat | `$2.10` to `$1.65/user/month` | `$1.15` down to `$0.45/user/month` |

## Core Capabilities & Technical Feature Breakdown
1. **Exact Integer Minor-Unit Contractual Credit Engine (`contractEngine.js`):** Models `MONTHLY` and `QUARTERLY` retainers in exact minor units (`cents`), evaluates multi-tier attainment schedules (`<99.0% -> 5%`, `<95.0% -> 10%`, `<90.0% -> 25%`), and enforces overall monthly at-risk credit caps (`30.0%` max fee exposure).
2. **Jira Changelog Forensic Breach Auditor (`changelogAudit.js`):** Scans issue history on every breached SLA cycle to flag `MID_FLIGHT_PRIORITY_UPGRADE` (priority raised after elapsed triage grace window), `UNPAUSED_CUSTOMER_WAIT_ANOMALY`, and `MULTI_CYCLE_REOPEN_BREACH`.
3. **Four-Eyes Separation-of-Duties Waiver Governance (`waiverWorkflow.js`):** Account Managers submit changelog-backed waiver proposals; a distinct Finance Controller or Admin (`proposedByAccountId !== decidedByAccountId`) must approve before attainment recalculates.
4. **Tamper-Evident `CS-LEDGER-v1` Hash-Chained Statements & Safe CSV (`auditLedger.js`, `csvExporter.js`):** Seals statements with canonical UTF-8 SHA-256 hash chains plus tenant HMAC-SHA256 attestation and OWASP formula-neutralized RFC 4180 CRLF CSV exports.
5. **Built-In GDPR Right-to-Erasure Engine (`storageRepo.js`):** `eraseUserPersonalData` irreversibly pseudonymizes target Atlassian `accountId` records (`GDPR_ERASED_<12-hex>`) across contracts, waivers, and sealed ledgers while preserving cryptographic chain integrity.

## Transparent Pricing Tiers & `$0.00` Day-1 Capital Discipline
- **Day-1 `$0.00` Outlay & 0% Atlassian Revenue Share:** `$0.00` listing fee, `$0.00/month` external server cost (100% Forge `nodejs26.x` + `@forge/kvs`), and `100%` developer revenue share up to `$1,000,000` under the Pure-Forge program.
- **Evaluation & Interactive Preview:** 30-day free full-feature evaluation via `Paid via Atlassian`, plus built-in `<1s` synthetic MSA demo data and public ROI modeling at https://raybv-iv.github.io/b2b-cost-recovery-calculators/.
- **Monthly Per-User Tiers (Annual Billing Grants 2 Months Free):**
  - `1-10 users`: `$15.00/month` flat starter tier
  - `11-25 users`: `$2.50/user/month`
  - `26-100 users`: `$2.10/user/month`
  - `101-250 users`: `$1.65/user/month`
  - `251-1,000 users`: `$1.15/user/month`
  - `1,001-2,500 users`: `$0.75/user/month`
  - `2,501-10,000 users`: `$0.45/user/month`.

## Security, Zero-Data-Retention Privacy & Anti-Copy Posture
- **Strict Least-Privilege Read-Only Scopes:** Requests only `storage:app`, `read:jira-work`, and `read:servicedesk-request`. Never requests `write:jira-work`, `manage:jira-configuration`, or `read:jira-user` (zero user email addresses or customer comment bodies stored).
- **100% Runs on Atlassian (`0` Egress):** Zero `remotes`, zero `permissions.external`, zero `webtrigger`, and 100% self-contained Custom UI (`static/ui/dist/*`) with light/dark theme tokens and zero external CDN calls.
- **Anti-Copy & Production License Enforcement:** `src/lib/license.js` enforces active Atlassian Marketplace production entitlement while keeping commercial Forge source private under `RBVIV Systems`.

## Visual Merchandising & v2.3.0 Storefront Gallery Mapping
- `01_screenshot_instant_scorecard_1280x800.png` — **Instant `<1s` Graded `A-F` Scorecard & Risk Breakdown (`1280x800`):** 2x-supersampled zero-EXIF dark-slate (`#0B101B`) interface preview displaying live severity filter pills, quantified financial/regulatory exposure, and zero-blank-screen sample telemetry.
- `02_screenshot_one_click_fix_diff_1280x800.png` — **1-Click Remediation Diff & Cryptographic Receipt View (`1280x800`):** Side-by-side comparison of failing vs. compliant configurations, copyable production patch blocks, and SHA-256 verification digests.
- `03_screenshot_pro_batch_ci_unlock_1280x800.png` — **Transparent Preview Meter & Pro Scaling Drawer (`1280x800`):** Displays exact free preview usage alongside frictionless native marketplace billing, `$0.015/call` Base USDC `x402` MCP automation, and `$0.025/page` Apify batch execution.
- `marquee_promo_1320x560.png` & `small_promo_440x280.png` — **Canonical V-Prism Brand Banners:** High-contrast `#38BDF8` center-diamond V-prism emblem at `(0.50, 0.36)` with zero EXIF metadata chunks.
- `og_social_preview_1200x630.png` & `icon.svg` (`16px..1024px`) — **Cross-Portal Social & Vector Icon Kit:** Crisp geometric studio emblems for partner directories, Slack unfurls, and documentation hubs.

## Exact Portal Submission & Verification Checklist
1. **Studio Identity Gate:** Publisher `RBVIV Systems` | Contact `290066404+raybv-iv@users.noreply.github.com` | Hub `https://github.com/raybv-iv` | Apify `https://apify.com/rbviv-systems` (`0` PII).
2. **Pre-Flight Verification:** Run `node scripts/verifyManifest.js && node --test tests/*.test.js` (`16/16` unit and integration tests passing, zero egress verified).
3. **Forge CLI Registration & Eligibility:** Run `forge register "CreditShield - SLA Credits for JSM"`, `forge deploy -e production`, and confirm `forge eligibility -e production` outputs `eligible for the Runs on Atlassian program`.
4. **Partner Portal Publish (`$0.00` Fee):** Enable `Paid via Atlassian`, configure `PRICING_TIERS.json`, attach `PRIVACY_AND_SECURITY.md`, `EULA_AND_SLA.md`, and the `v2.3.0` screenshot gallery, and submit under **IT & Helpdesk / Reporting & Charts**.

## Verified Live Conversion & Support Endpoints
- **Live Base USDC `x402` MCP Endpoint (`$0.015/call`):** https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp
- **Apify Store Batch Auditors (`$0.025/page`+):** https://apify.com/rbviv-systems
- **Interactive Readiness & Regulatory Fee Calculators (`$0`):** https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html
- **Studio Repository Hub:** https://github.com/raybv-iv
- **Enterprise B2B Scope, DPA & Support Desk:** https://github.com/raybv-iv/raybv-iv/issues

## High-Intent Marketplace Search Tags
`jira-service-management`, `sla-credits`, `atlassian-forge`, `runs-on-atlassian`, `msp-billing`, `four-eyes-sox`, `breach-reconciliation`
