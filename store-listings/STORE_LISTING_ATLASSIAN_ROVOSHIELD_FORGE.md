# Atlassian Marketplace (Atlassian Rovo, Jira & Confluence Cloud) — Official v2.3.0 Store Listing

- **Studio Publisher:** `RBVIV Systems` (`290066404+raybv-iv@users.noreply.github.com` | `https://github.com/raybv-iv` | `https://apify.com/rbviv-systems`)
- **Canonical Package & Version:** `RovoShield Pure-Forge App #5 (forge-rovoshield-jqlmigrator-and-21cfr11-suite-v2.1.0)` (`Storefront Suite v2.3.0` — Verified `2026-12-18`)
- **Portfolio Alignment:** Track 02 — Pure-Forge Atlassian App #5 (0% Atlassian Commission to $1,000,000)

## Buyer Value Proposition Headline
**Deploy Atlassian Rovo AI Safely — Intercept & Redact SSNs, PCI Payment Cards & Live API Secrets Before They Enter Rovo Search & Chat**

## Store Card Short Description (`132 / 132` chars)
Zero-egress Pure-Forge Rovo AI guardrail scrubbing SSNs, 15-16 digit PANs & AWS/GitHub/Slack/AI keys in <1s with SHA-256 audit logs.

## Why Buyers, Engineers & Enterprise Teams Install on Day One
Enterprise CISOs want to unlock Atlassian Rovo AI Search and Rovo Agents across Jira and Confluence, but decades of historical support tickets and runbooks contain pasted customer Social Security Numbers, 15-to-16-digit payment card numbers (PANs), AWS `AKIA` keys, GitHub `ghp_` tokens, Slack `xoxb-` secrets, and `sk-` API keys. Without a pre-indexing guardrail, Rovo Agents can surface raw credentials and regulated PII in chat answers across teams. **RovoShield (`RovoShield Pure-Forge #5`, `v2.1.0` runtime / `v2.3.0` Storefront Suite)** intercepts and scrubs regulated PII, PCI, and live secrets in sub-millisecond Pure-Forge isolates with zero external egress.

- **Unblocks Enterprise Rovo Rollouts:** Gives Security & Privacy teams deterministic pre-index and pre-prompt redaction (`[REDACTED-SSN-ROVOSHIELD]`, `[REDACTED-PAN-ROVOSHIELD]`, `[REDACTED-SECRET-ROVOSHIELD]`) without sending data to third-party DLP clouds.
- **100% Pure-Forge `nodejs22.x` (`Runs on Atlassian`):** Zero external network calls, zero third-party sub-processors, and automatic Atlassian Cloud data-residency inheritance.
- **Quantified Redaction Telemetry:** Logs exact redaction counts and SHA-256 event digests per project/space without storing the raw unredacted secret.

## Interactive `<1s` Demo & 10-Second Onboarding Flow
1. Open the **RovoShield AI Guardrail Panel** in Jira Administration or on any Jira issue — click **Run `<1s` Sample Rovo Redaction Test** to watch live SSN, Visa/Amex PAN, AWS `AKIA`, and `sk-` key scrubbing in real time.
2. Click **Scan Project / Space Sample** (`100` recent issues or pages in preview mode) to generate a zero-leak **Rovo Readiness Exposure Scorecard** showing exact PII/PCI/secret hit counts.
3. Toggle **Active Rovo Pre-Index & Issue-Event Guardrail** to automatically scrub new and updated issue descriptions/comments and export signed **SHA-256 DLP Verification Receipts** for CISO sign-off.

## Free-vs-Pro ROI & Pricing Comparison

| Capability | Free Tier (`<=10` Users, `$0`) | Security Team (`11-100` Seats) | Enterprise Rovo Fleet (`251-5,000` Seats) | External CI/CD & Web Storefront DLP |
| :--- | :--- | :--- | :--- | :--- |
| `<1s` Interactive PII/PCI/Secret Sandbox | Unlimited | Unlimited | Unlimited | Included |
| SSN, 15-16 Digit Card PAN & Secret Scrubbing | Up to 10 Users (3-Project Preview) | Unlimited Jira Projects & Spaces | Org-Wide Real-Time Event Guard | GitHub & Storefront Secret Checks |
| AWS `AKIA`, GitHub `ghp_`, Slack & `sk-` Rules | Included | Included + Custom Regex Policy | Enforced + Executive DLP Digest | Live `x402` API (`$0.015/call`) |
| Zero-Plaintext SHA-256 Redaction Ledger | Local Forge Storage | Exportable SOC 2 / PCI-DSS CSV | 365-Day Rolling Compliance Vault | Apify Public-Leak Audit (`$0.025/pg`) |
| Pricing & Activation (`0%` Cut to `$1M`) | `$0.00` via Atlassian Marketplace | `$15/mo` flat + `$0.95/user/mo` | `$0.50` down to `$0.22/user/mo` | [AI Act & Readiness Hub](https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html) |

## Core Capabilities & Technical Feature Breakdown
1. **Deterministic Sub-Millisecond Redaction Engine (`redactForRovoIndex` / `redactHandler`):** Scrubs US SSNs (`\b\d{3}-\d{2}-\d{4}\b`), 15-to-16-digit payment card PANs across space/hyphen separators, OpenAI/Anthropic `sk-` keys, AWS `AKIA` access keys, GitHub `ghp_` PATs, and Slack `xox[baprs]-` tokens in memory.
2. **Real-Time Jira & Confluence Event Interception:** Hooks Forge issue-create, issue-update, and page-publish triggers so toxic credentials are neutralized before Rovo indexing or cross-team Agent retrieval.
3. **Zero-Plaintext Audit Accounting:** Stores only opaque issue keys, rule categories triggered, integer `redactionCount`, and SHA-256 sanitization receipts in `storage:app` — never retaining raw secrets anywhere.
4. **Rovo Agent Skill Action Compatibility:** Exposes a safe `verify-prompt-hygiene` Rovo Agent action so enterprise employees can pre-check pasted logs before sharing tickets externally.
5. **SOC 2 Type II, HIPAA & PCI-DSS 4.0 Evidence Export:** Produces formula-safe CSV redaction summaries proving technical guardrails over enterprise AI workflows.

## Transparent Pricing Tiers & `$0.00` Day-1 Capital Discipline
- **Day-1 `$0.00` Capital Discipline & 0% Atlassian Cut:** `$0.00` upfront listing fee, `$0.00/month` external server hosting, and **0% Atlassian Marketplace revenue share up to `$1,000,000`** (`Runs on Atlassian`).
- **Free Tier & Preview Cap:** `$0.00/month` for teams up to `10` users (3-project scan preview on unlicensed sites + unlimited `<1s` synthetic redaction sandbox).
- **Progressive Per-User Monthly Tiers (`Paid via Atlassian`, 10-Month Annual Billing):**
  - `1-10 users`: `$0.00/month`
  - `11-100 users`: `$15.00` base + `$0.95/user/month`
  - `101-250 users`: `$0.75/user/month`
  - `251-1,000 users`: `$0.50/user/month`
  - `1,001-5,000 users`: `$0.22/user/month`.

## Security, Zero-Data-Retention Privacy & Anti-Copy Posture
- **100% Pure-Forge `nodejs22.x` Isolate (`Runs on Atlassian`):** Zero `connectModules`, zero `remotes`, zero external DLP API calls — solving the paradox of traditional cloud DLP tools that exfiltrate tickets externally just to scan them.
- **Regional Data Residency:** Inherits the host Atlassian Cloud site's data-residency realm automatically and purges all Forge KVS counters cleanly on uninstall.
- **Public Monetization & Anti-Copy Rule:** Core Forge runtime stays private under `RBVIV Systems`; external web/API compliance verification routes via https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp and https://apify.com/rbviv-systems.

## Visual Merchandising & v2.3.0 Storefront Gallery Mapping
- `01_screenshot_instant_scorecard_1280x800.png` — **Instant `<1s` Graded `A-F` Scorecard & Risk Breakdown (`1280x800`):** 2x-supersampled zero-EXIF dark-slate (`#0B101B`) interface preview displaying live severity filter pills, quantified financial/regulatory exposure, and zero-blank-screen sample telemetry.
- `02_screenshot_one_click_fix_diff_1280x800.png` — **1-Click Remediation Diff & Cryptographic Receipt View (`1280x800`):** Side-by-side comparison of failing vs. compliant configurations, copyable production patch blocks, and SHA-256 verification digests.
- `03_screenshot_pro_batch_ci_unlock_1280x800.png` — **Transparent Preview Meter & Pro Scaling Drawer (`1280x800`):** Displays exact free preview usage alongside frictionless native marketplace billing, `$0.015/call` Base USDC `x402` MCP automation, and `$0.025/page` Apify batch execution.
- `marquee_promo_1320x560.png` & `small_promo_440x280.png` — **Canonical V-Prism Brand Banners:** High-contrast `#38BDF8` center-diamond V-prism emblem at `(0.50, 0.36)` with zero EXIF metadata chunks.
- `og_social_preview_1200x630.png` & `icon.svg` (`16px..1024px`) — **Cross-Portal Social & Vector Icon Kit:** Crisp geometric studio emblems for partner directories, Slack unfurls, and documentation hubs.

## Exact Portal Submission & Verification Checklist
1. **Studio Identity Gate:** Publisher `RBVIV Systems` | Support `290066404+raybv-iv@users.noreply.github.com` | GitHub `https://github.com/raybv-iv` | Apify `https://apify.com/rbviv-systems` (`0` PII).
2. **Automated Test & Manifest Gate:** Run `node scripts/verifyManifest.js && node --test tests/forge_suite.test.js` (confirm `redactForRovoIndex` & `redactHandler` pass 100% with zero external domains).
3. **Standalone Forge Registration:** Register dedicated Pure-Forge App ARI `rovoshield-ai-dlp-for-jira`, run `forge deploy -e production`, and confirm `forge eligibility -e production` passes.
4. **Partner Portal Publish (`$0.00` Fee):** Enroll in **Forge 0% Revenue Share**, configure progressive `Paid via Atlassian` tiers, upload `v2.3.0` V-prism screenshots, and publish under **Security & Rovo AI**.

## Verified Live Conversion & Support Endpoints
- **Live Base USDC `x402` MCP Endpoint (`$0.015/call`):** https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp
- **Apify Store Batch Auditors (`$0.025/page`+):** https://apify.com/rbviv-systems
- **Interactive Readiness & Regulatory Fee Calculators (`$0`):** https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html
- **Studio Repository Hub:** https://github.com/raybv-iv
- **Enterprise B2B Scope, DPA & Support Desk:** https://github.com/raybv-iv/raybv-iv/issues

## High-Intent Marketplace Search Tags
`atlassian-rovo`, `ai-guardrails`, `pii-redaction`, `pci-dss`, `secret-scanning`, `atlassian-forge`, `runs-on-atlassian`
