# Atlassian Marketplace (Jira Cloud Migration & Admin Tools) — Official v2.3.0 Store Listing

- **Studio Publisher:** `RBVIV Systems` (`290066404+raybv-iv@users.noreply.github.com` | `https://github.com/raybv-iv` | `https://apify.com/rbviv-systems`)
- **Canonical Package & Version:** `JQLMigrator Pure-Forge App #6 (forge-rovoshield-jqlmigrator-and-21cfr11-suite-v2.1.0)` (`Storefront Suite v2.3.0` — Verified `2026-12-18`)
- **Portfolio Alignment:** Track 02 — Pure-Forge Atlassian App #6 (0% Atlassian Commission to $1,000,000)

## Buyer Value Proposition Headline
**Fix Broken Data Center-to-Cloud JQL Filters & Deprecated /rest/api/2/search Endpoints in <1 Second With Zero Data Egress**

## Store Card Short Description (`124 / 132` chars)
Pure-Forge JQL & REST remediator upgrading legacy email/username JQL to accountId and /rest/api/3/search/jql cleanly in <1s.

## Why Buyers, Engineers & Enterprise Teams Install on Day One
Two silent killers break enterprise Jira Cloud migrations and automation scripts: legacy Data Center JQL filters referencing plaintext emails or usernames (`assignee = "jane@company.com"`) fail under Atlassian Cloud GDPR `accountId` enforcement, and deprecated `/rest/api/2/search` & `/rest/api/3/search` REST calls fail once legacy search endpoints retire in favor of `/rest/api/3/search/jql`. **JQLMigrator (`JQLMigrator Pure-Forge #6`, `v2.1.0` runtime / `v2.3.0` Storefront Suite)** audits and rewrites broken JQL queries, saved board filters, and REST webhook paths 100% natively inside Atlassian Forge (`Runs on Atlassian`).

- **Idempotent Path & `accountId` Rewriting:** Upgrades `/rest/api/2/search` and `/rest/api/3/search` cleanly to `/rest/api/3/search/jql` with built-in anti-duplication guards (never corrupting already-upgraded paths into `/jql/jql`).
- **Zero External Script Credential Risk:** Runs inside Atlassian Forge (`nodejs22.x`) rather than requiring admins to export sensitive user-email mappings to external Python scripts or consultant laptops.
- **1-Click Side-by-Side Diffs:** Produces ready-to-apply JQL and REST endpoint patches for Jira Automation, Agile Boards, and CI/CD integrations.

## Interactive `<1s` Demo & 10-Second Onboarding Flow
1. Open **Jira Settings -> Apps -> JQLMigrator Remediator** — an interactive `<1s` **Sample DC-to-Cloud Filter & REST Endpoint Diff** loads immediately demonstrating live email-to-`accountId` and `/rest/api/3/search/jql` conversion.
2. Paste a legacy JQL batch or click **Scan Saved Filters & Automation Webhooks** (3-filter live preview included on free evaluations) to pinpoint deprecated user literals and legacy search routes.
3. Review the side-by-side validated diff, verify zero `/jql/jql` path collisions, and click **Copy Remediated JQL / Export Signed Migration CSV**.

## Free-vs-Pro ROI & Pricing Comparison

| Capability | Free Tier (`<=10` Users / 3-Filter Preview, `$0`) | Cloud Migration Team (`11-100` Seats) | Enterprise DC-to-Cloud (`251-5,000` Seats) | External CI/CD & Migration Calculators |
| :--- | :--- | :--- | :--- | :--- |
| `<1s` Interactive JQL & `/search/jql` Demo | Unlimited | Unlimited | Unlimited | Included |
| Email/Username -> `accountId` JQL Rewriter | 3 Saved Filters / <=10 Users | Unlimited Filters & Agile Boards | Site-Wide Bulk Filter Remediation | Pre-Cutover Budget Forecast |
| `/rest/api/2|3/search` -> `/search/jql` Fixer | Included | Included + Automation Audit | Full Integration & Webhook Catalog | Live `x402` Schema Check (`$0.015`) |
| Idempotent Collision Guard & CSV Diff Export | Preview Diff | Signed RFC 4180 CSV + Rollback Map | Change-Board Audit Binder | Fixed-Fee Migration Engineering |
| Pricing & Direct Funnel (`0%` Cut to `$1M`) | `$0.00` via Atlassian Marketplace | `$15/mo` flat + `$0.80/user/mo` | `$0.40` down to `$0.20/user/mo` | [2027 Migration Calculator](https://raybv-iv.github.io/forced-migration-2027-calculators/) |

## Core Capabilities & Technical Feature Breakdown
1. **Deterministic Legacy DC JQL Remediator (`remediateLegacyDcJql` / `jqlHandler`):** Replaces single- and double-quoted email/username literals (`"user@domain.com"`, `'user@domain.com'`) with verified Atlassian `accountId` identifiers across complex nested JQL clauses.
2. **Idempotent Jira Search REST API Upgrader:** Converts deprecated `/rest/api/2/search` and `/rest/api/3/search` references to `/rest/api/3/search/jql` while normalizing `/jql/jql` edge cases cleanly.
3. **Agile Board & Dashboard Filter Dependency Mapper:** Identifies which executive dashboards, Scrum/Kanban boards, and SLA filters depend on broken post-migration JQL before Monday morning sprint kickoff.
4. **Rollback-Safe Before/After Ledger:** Stores immutable pre-remediation filter snapshots and SHA-256 checksums inside Forge `storage:app` so admins can revert any filter expression in one click.
5. **Cross-Linked Migration Cost Forecaster:** Pairs seamlessly with our public 2027 forced-migration ROI calculator hub at https://raybv-iv.github.io/forced-migration-2027-calculators/.

## Transparent Pricing Tiers & `$0.00` Day-1 Capital Discipline
- **Day-1 `$0.00` Outlay & 0% Atlassian Revenue Share:** `$0.00` listing fee, `$0.00/month` external hosting burn, and **100% developer payout up to `$1,000,000`** under Atlassian's Pure-Forge program.
- **Free Tier & Preview Cap:** `$0.00/month` for up to `10` Jira users (3-filter live remediation preview on unlicensed enterprise sites + unlimited `<1s` interactive JQL sandbox).
- **Progressive Per-User Monthly Tiers (`Paid via Atlassian`, 10-Month Annual Billing):**
  - `1-10 users`: `$0.00/month`
  - `11-100 users`: `$15.00` base + `$0.80/user/month`
  - `101-250 users`: `$0.60/user/month`
  - `251-1,000 users`: `$0.40/user/month`
  - `1,001-5,000 users`: `$0.20/user/month`.

## Security, Zero-Data-Retention Privacy & Anti-Copy Posture
- **Zero External Egress (`Runs on Atlassian`):** User-email-to-`accountId` mapping tables never leave Atlassian Cloud (`0` `remotes`, `0` external fetch domains in `manifest.yml`).
- **Regional Data Residency & Automatic Purge:** Snapshots inherit the customer's pinned Jira Cloud region in `storage:app` and delete automatically upon app removal.
- **Anti-Copy Posture:** Production Forge resolvers remain private under `RBVIV Systems`; public calculators and `$0.015/call` `x402` MCP endpoints (`https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp`) serve strictly as customer acquisition funnels.

## Visual Merchandising & v2.3.0 Storefront Gallery Mapping
- `01_screenshot_instant_scorecard_1280x800.png` — **Instant `<1s` Graded `A-F` Scorecard & Risk Breakdown (`1280x800`):** 2x-supersampled zero-EXIF dark-slate (`#0B101B`) interface preview displaying live severity filter pills, quantified financial/regulatory exposure, and zero-blank-screen sample telemetry.
- `02_screenshot_one_click_fix_diff_1280x800.png` — **1-Click Remediation Diff & Cryptographic Receipt View (`1280x800`):** Side-by-side comparison of failing vs. compliant configurations, copyable production patch blocks, and SHA-256 verification digests.
- `03_screenshot_pro_batch_ci_unlock_1280x800.png` — **Transparent Preview Meter & Pro Scaling Drawer (`1280x800`):** Displays exact free preview usage alongside frictionless native marketplace billing, `$0.015/call` Base USDC `x402` MCP automation, and `$0.025/page` Apify batch execution.
- `marquee_promo_1320x560.png` & `small_promo_440x280.png` — **Canonical V-Prism Brand Banners:** High-contrast `#38BDF8` center-diamond V-prism emblem at `(0.50, 0.36)` with zero EXIF metadata chunks.
- `og_social_preview_1200x630.png` & `icon.svg` (`16px..1024px`) — **Cross-Portal Social & Vector Icon Kit:** Crisp geometric studio emblems for partner directories, Slack unfurls, and documentation hubs.

## Exact Portal Submission & Verification Checklist
1. **Studio Identity Gate:** Vendor `RBVIV Systems` | Support `290066404+raybv-iv@users.noreply.github.com` | GitHub `https://github.com/raybv-iv` | Apify `https://apify.com/rbviv-systems` (`0` PII).
2. **Verification Gate:** Run `node scripts/verifyManifest.js && node --test tests/forge_suite.test.js` (confirm `remediateLegacyDcJql` & `jqlHandler` unit tests exit `0`).
3. **Forge Production Deployment:** Register `jqlmigrator-dc-to-cloud-for-jira`, run `forge deploy -e production`, and verify `forge eligibility -e production` confirms `Runs on Atlassian`.
4. **Partner Portal Submission (`$0.00` Fee):** Activate `Paid via Atlassian`, enroll in **Forge 0% Revenue Share**, upload `v2.3.0` gallery screenshots, and submit under **Admin Tools & Migration**.

## Verified Live Conversion & Support Endpoints
- **Live Base USDC `x402` MCP Endpoint (`$0.015/call`):** https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp
- **Apify Store Batch Auditors (`$0.025/page`+):** https://apify.com/rbviv-systems
- **Interactive Readiness & Regulatory Fee Calculators (`$0`):** https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html
- **Studio Repository Hub:** https://github.com/raybv-iv
- **Enterprise B2B Scope, DPA & Support Desk:** https://github.com/raybv-iv/raybv-iv/issues

## High-Intent Marketplace Search Tags
`jql-migration`, `dc-to-cloud`, `jira-rest-api`, `atlassian-forge`, `runs-on-atlassian`, `admin-automation`, `gdpr-accountid`
