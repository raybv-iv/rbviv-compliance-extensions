# Salesforce AgentExchange & AppExchange (2GP Managed Package `rbvivcg`) — Official v2.3.0 Store Listing

- **Studio Publisher:** `RBVIV Systems` (`290066404+raybv-iv@users.noreply.github.com` | `https://github.com/raybv-iv` | `https://apify.com/rbviv-systems`)
- **Canonical Package & Version:** `salesforce-agentexchange-compliance-guard-v2.0.0 (Namespace: rbvivcg, API v62.0)` (`Storefront Suite v2.3.0` — Verified `2026-12-18`)
- **Portfolio Alignment:** Track 02 — Salesforce AgentExchange Compliance Guard ($0 Direct Enterprise Pilot -> Stage-3 $2,500 Revenue-Funded Security Review Queue)

## Buyer Value Proposition Headline
**Guard Every Salesforce Agentforce Prompt & CRM Record With Zero-Egress Apex PII/PCI Redaction, FLS Enforcement & SHA-256 Audit Receipts**

## Store Card Short Description (`128 / 132` chars)
Native Apex & LWC Agentforce prompt guard redacting SSNs, PCI PANs & API keys in <1s with zero external callouts & SHA-256 logs.

## Why Buyers, Engineers & Enterprise Teams Install on Day One
Enterprises rolling out Salesforce Agentforce autonomous service and sales agents risk feeding unredacted Social Security Numbers, 15-to-16-digit payment card numbers, HIPAA identifiers, and pasted API keys from `Case` or `EmailMessage` fields straight into LLM prompt contexts. External AI firewall APIs add network latency and require new sub-processor DPAs. **RBVIV AgentExchange Compliance Guard (`salesforce-agentexchange-compliance-guard-v2.0.0`, 2GP Namespace `rbvivcg`, Storefront Suite `v2.3.0`)** executes 100% natively inside your Salesforce Org's Apex and Lightning Web Component runtime with zero external callouts.

- **Drop-In Agentforce Invocable Action (`AgentforceComplianceAction.executePromptGuard`):** Bulkified to scrub `200`-record Flow and Agentforce batches inside a single governor-safe Apex transaction.
- **Zero External Callouts (`0` `NamedCredential`, `0` `RemoteSiteSetting`, `0` `HttpRequest`):** Uses native Apex `Crypto.generateDigest('SHA-256', ...)` so customer CRM records never leave Salesforce Trust infrastructure.
- **Strict `WITH USER_MODE` & `Security.stripInaccessible` Posture:** Architected from line one to satisfy strict enterprise InfoSec and AppExchange Security Review standards.

## Interactive `<1s` Demo & 10-Second Onboarding Flow
1. Drop the **RBVIV Compliance Audit Card (`lwc/complianceAuditCard`)** onto any Lightning App page or Case layout — click **Run `<1s` Sample Agentforce Prompt Guard** to preview live SSN, PCI card, and API-key redaction plus its SHA-256 Apex digest with zero setup.
2. Add the **`rbvivcg__AgentforceComplianceAction`** invocable action into any Agentforce Topic or Flow Builder prompt pre-processor (`3` flows / `25` live audit records included in the `$0` sandbox evaluation preview).
3. Inspect sealed **SHA-256 Compliance Receipt Custom Objects** (`WITH USER_MODE` enforced) and export formula-safe CSV audit trails for SOC 2, PCI-DSS, and EU AI Act Art. 50 governance.

## Free-vs-Pro ROI & Pricing Comparison

| Capability | `$0` Sandbox / Direct Pilot Preview | Starter Org (`<=25` Users, `$149/mo`) | Growth Org (`<=250` Users, `$449/mo`) | Enterprise Unlimited (`$1,190/mo`) |
| :--- | :--- | :--- | :--- | :--- |
| `<1s` Lightning Audit Card Sample Demo | Unlimited | Unlimited | Unlimited | Unlimited |
| Bulkified 200-Record Agentforce Prompt Guard | 3 Flows / 25 Eval Records | Up to 25 Agentforce / CRM Users | Up to 250 Agentforce / CRM Users | Unlimited Org Users & Flows |
| Native Apex `Crypto.generateDigest` SHA-256 | Included | Included | Included + Custom Regex Rules | Full Multi-Org Audit Retention |
| `WITH USER_MODE` & FLS/CRUD Compliance | Verified | Verified | Verified | Verified + Dedicated SLA |
| Deployment & Capital-Disciplined Rail | `$0.00` Direct SFDX Pilot Install | `$1,490/yr` (`15%` PNR Checkout) | `$4,490/yr` (`15%` PNR Checkout) | `$11,900/yr` or `290066404+raybv-iv@users.noreply.github.com` |

## Core Capabilities & Technical Feature Breakdown
1. **Bulkified Agentforce Invocable Prompt Guard (`AgentforceComplianceAction.executePromptGuard`):** Scrubs SSNs, 15-to-16-digit payment card PANs, bearer tokens, and cloud secrets across 200-record batches in one DML operation without hitting Apex CPU or SOQL governor limits.
2. **Lightning Web Component Governance Console (`lwc/complianceAuditCard`):** Built purely on standard SLDS base components under Lightning Web Security (LWS) with zero `innerHTML` or `eval` usage.
3. **Cryptographic Apex Audit Persistence:** Generates tamper-evident SHA-256 prompt-sanitization receipts via native `Crypto.generateDigest` without storing raw unredacted PII/PAN strings.
4. **Hardened FLS, CRUD & Sharing Enforcement:** Every Apex class declares `with sharing`, every SOQL query enforces `WITH USER_MODE` with bind variables (zero dynamic SOQL injection), and every DML write passes through `Security.stripInaccessible(AccessType.CREATABLE, ...)` + `insert as user`.
5. **Companion AI Readiness & MCP Verification:** Connects compliance architects to our free statutory readiness calculator at https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html and live `$0.015/call` `x402` MCP checks at https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp.

## Transparent Pricing Tiers & `$0.00` Day-1 Capital Discipline
- **Mandatory `$0.00` Day-1 Capital Gate (`SALESFORCE_999_SECURITY_FEE_GATE_NOTE.md` Enforced):**
  - **Immediate Day-1 `$0.00` Enterprise Channel:** Distributed at **`$0.00` upfront fee** via direct 2GP subscriber install links for private B2B enterprise sandbox pilots and turnkey retainers (`https://github.com/raybv-iv/raybv-iv/issues`).
  - **Stage-3 Revenue-Funded Public AppExchange Gate:** Because public commercial Salesforce AppExchange / AgentExchange ISV listings charge a **`$999.00 USD` upfront Security Review fee per attempt** (plus `15%` PNR ongoing share), public portal fee payment is strictly gated until settled cumulative net B2B plugin profit from our `$0`-fee marketplaces (`monday.com`, `HubSpot`, `Autodesk`, `GitHub`, `Atlassian Forge`, `AppSource`) reaches **`>= $2,500.00 USD`** alongside a 100% zero-finding OWASP ZAP + `sf scanner` pre-flight pass.
- **Commercial Org Subscription Tiers (85% Net Keep Under 15% PNR Checkout, `$0.00/mo` Vendor Server Cost):**
  - **Starter Org (`<=25` users):** `$149.00 / org / month` (`$1,490 / year`)
  - **Growth Org (`<=250` users):** `$449.00 / org / month` (`$4,490 / year`)
  - **Enterprise Unlimited Org:** `$1,190.00 / org / month` (`$11,900 / year`).

## Security, Zero-Data-Retention Privacy & Anti-Copy Posture
- **100% Zero-Egress Native Salesforce Execution:** Zero `NamedCredential`, zero `RemoteSiteSetting`, zero `HttpRequest` callouts, and `$0.00/month` external server infrastructure.
- **Pre-Verified Static Security Posture:** Validated against `node --test tests/validate_sfdx.test.js` and `sf scanner run --engine pmd,eslint,retire-js` so the first Stage-3 Security Review passes with zero re-test fees.
- **Anti-Copy Protection:** Managed 2GP Apex classes (`rbvivcg` namespace) compile as IP-protected obfuscated managed metadata in subscriber orgs.

## Visual Merchandising & v2.3.0 Storefront Gallery Mapping
- `01_screenshot_instant_scorecard_1280x800.png` — **Instant `<1s` Graded `A-F` Scorecard & Risk Breakdown (`1280x800`):** 2x-supersampled zero-EXIF dark-slate (`#0B101B`) interface preview displaying live severity filter pills, quantified financial/regulatory exposure, and zero-blank-screen sample telemetry.
- `02_screenshot_one_click_fix_diff_1280x800.png` — **1-Click Remediation Diff & Cryptographic Receipt View (`1280x800`):** Side-by-side comparison of failing vs. compliant configurations, copyable production patch blocks, and SHA-256 verification digests.
- `03_screenshot_pro_batch_ci_unlock_1280x800.png` — **Transparent Preview Meter & Pro Scaling Drawer (`1280x800`):** Displays exact free preview usage alongside frictionless native marketplace billing, `$0.015/call` Base USDC `x402` MCP automation, and `$0.025/page` Apify batch execution.
- `marquee_promo_1320x560.png` & `small_promo_440x280.png` — **Canonical V-Prism Brand Banners:** High-contrast `#38BDF8` center-diamond V-prism emblem at `(0.50, 0.36)` with zero EXIF metadata chunks.
- `og_social_preview_1200x630.png` & `icon.svg` (`16px..1024px`) — **Cross-Portal Social & Vector Icon Kit:** Crisp geometric studio emblems for partner directories, Slack unfurls, and documentation hubs.

## Exact Portal Submission & Verification Checklist
1. **Studio Identity Gate:** ISV Publisher `RBVIV Systems` | Security Contact `290066404+raybv-iv@users.noreply.github.com` | Hub `https://github.com/raybv-iv` | Apify `https://apify.com/rbviv-systems` (`0` PII).
2. **Automated SFDX & Scanner Gate:** Run `node --test tests/validate_sfdx.test.js` and `sf scanner run --engine pmd,eslint,retire-js` (`0` critical/high findings, `0` external callouts).
3. **Day-1 `$0.00` Direct Pilot Packaging:** Build 2GP version via `sf package version create --package "RBVIV AgentExchange Compliance Guard" --code-coverage` for `$0` direct customer sandbox/pilot installs.
4. **Stage-3 Public AppExchange Unlock Gate:** Confirm `>= $2,500.00` realized net B2B plugin profit before authorizing the `$999.00` AppExchange Security Review submission under **AgentExchange / Security & Compliance** with `v2.3.0` gallery assets.

## Verified Live Conversion & Support Endpoints
- **Live Base USDC `x402` MCP Endpoint (`$0.015/call`):** https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp
- **Apify Store Batch Auditors (`$0.025/page`+):** https://apify.com/rbviv-systems
- **Interactive Readiness & Regulatory Fee Calculators (`$0`):** https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html
- **Studio Repository Hub:** https://github.com/raybv-iv
- **Enterprise B2B Scope, DPA & Support Desk:** https://github.com/raybv-iv/raybv-iv/issues

## High-Intent Marketplace Search Tags
`salesforce-agentforce`, `agentexchange`, `appexchange-2gp`, `apex-pii-redaction`, `eu-ai-act`, `pci-dss`, `zero-egress`
