# Snowflake Marketplace (Snowflake Native App Framework v2) — Official v2.3.0 Store Listing

- **Studio Publisher:** `RBVIV Systems` (`290066404+raybv-iv@users.noreply.github.com` | `https://github.com/raybv-iv` | `https://apify.com/rbviv-systems`)
- **Canonical Package & Version:** `roleshield-snowflake-native-app-v1.2.5 (ROLESHIELD_PKG, manifest_version: 2)` (`Storefront Suite v2.3.0` — Verified `2026-12-18`)
- **Portfolio Alignment:** Track 02 — Snowflake Marketplace Native App ($0.00/mo Provider Compute, Capacity-Drawdown Ready)

## Buyer Value Proposition Headline
**Audit Snowflake RBAC Privilege-Escalation Paths, Toxic ACCOUNTADMIN Inheritance & MFA Gaps Natively Inside Your Warehouse in <1s**

## Store Card Short Description (`122 / 132` chars)
Zero-egress Snowpark Python & Streamlit RBAC graph auditor outputting least-privilege SQL fixes & SHA-256 SOC 2 snapshots.

## Why Buyers, Engineers & Enterprise Teams Install on Day One
Snowflake security and data-platform teams accumulate hundreds of custom roles, nested role hierarchies, and service accounts over time — creating hidden transitive paths to `ACCOUNTADMIN` or `SECURITYADMIN` and over-privileged `WRITE`/`OWNERSHIP` grants that fail SOC 2 Type II and ISO 27001 audits. External CSPM SaaS tools demand `ACCOUNT_USAGE` credentials outside Snowflake and charge `$25,000+/year`. **RoleShield (`roleshield-snowflake-native-app-v1.2.5`, `ROLESHIELD_PKG`, Storefront Suite `v2.3.0`)** executes 100% inside the consumer's own Snowflake warehouse on the **Snowflake Native App Framework (`manifest_version: 2`)** with zero external data egress.

- **Zero Vendor Egress & Consumer-Side Compute:** All Snowpark Python 3.11 RBAC graph traversals and Snowsight Streamlit sessions run inside your own Snowflake account — zero role grants or table names ever leave Snowflake.
- **Pay Directly From Prepaid Snowflake Capacity:** Enterprise buyers procure RoleShield in 60 seconds using existing committed Snowflake Capacity credits or Stripe Express with zero lengthy vendor data-processing addendums.
- **1-Click Least-Privilege Revoke SQL:** Pinpoints unused high-privilege grants against 90-day query history and outputs ready-to-run `REVOKE` / remediation scripts.

## Interactive `<1s` Demo & 10-Second Onboarding Flow
1. Install **RoleShield RBAC & Privilege-Escalation Auditor** from Snowflake Marketplace and open the **RoleShield Snowsight Streamlit App** — an interactive `<1s` **Synthetic Enterprise RBAC Escalation Graph (`D+` Score, 3 Transitive `ACCOUNTADMIN` Paths)** loads immediately before you even grant `IMPORTED PRIVILEGES`.
2. Grant read-only `SNOWFLAKE.ACCOUNT_USAGE` access (`14-day Limited Trial` evaluates your top `25` highest-risk roles and service users) and click **Scan Live RBAC Hierarchy**.
3. Inspect toxic transitive escalation chains, copy **1-Click Least-Privilege Remediation SQL**, and export a **SHA-256 Signed Access-Review Snapshot** directly to an internal Snowflake stage or CSV.

## Free-vs-Pro ROI & Pricing Comparison

| Capability | `<1s` Demo & 14-Day Limited Trial (`$0`) | Monthly Flat Subscription (`$350/mo`) | Annual Capacity Contract (`$3,600/yr`) | Custom Multi-Account Enterprise |
| :--- | :--- | :--- | :--- | :--- |
| `<1s` Synthetic RBAC Escalation Graph Demo | Unlimited | Unlimited | Unlimited | Included |
| Live `ACCOUNT_USAGE` Role Graph Traversal | Top 25 Roles (14-Day Trial Cap) | Unlimited Roles, Users & Grants | Unlimited Roles, Users & Grants | Multi-Org Snowflake Estates |
| Transitive `ACCOUNTADMIN` & MFA Gap Radar | Included | Included + Unused Grant Diffs | Included + Weekly Scheduled Task | Custom Policy Invariants |
| 1-Click Least-Privilege SQL & SHA-256 Audit | Trial Preview | Full SQL + SOC 2 / ISO 27001 CSV | Full SQL + Annual Savings (`$600` Off) | Private Listing Offer |
| Billing & Compute Architecture | `$0` Consumer Warehouse Credits | Snowflake Capacity / Stripe Express | Snowflake Capacity Drawdown | `290066404+raybv-iv@users.noreply.github.com` |

## Core Capabilities & Technical Feature Breakdown
1. **Transitive RBAC Privilege-Escalation Graph Engine (Snowpark Python 3.11):** Builds a directed graph across `GRANTS_TO_ROLES` and `GRANTS_TO_USERS` to uncover multi-hop escalation paths reaching `ACCOUNTADMIN`, `SECURITYADMIN`, `ORGADMIN`, or `SYSADMIN`.
2. **Service-Account MFA, Network-Policy & Key-Rotation Auditor:** Flags human and automated principals lacking MFA, missing network-policy CIDR bindings, or holding stale password/RSA credentials.
3. **90-Day Query-History Least-Privilege Reconciler:** Cross-checks granted `MODIFY`/`OWNERSHIP`/`WRITE` privileges against actual `ACCESS_HISTORY` usage to generate safe, copyable `REVOKE` SQL patches.
4. **Native Snowsight Streamlit Interactive Workbench:** Filter findings by severity (`CRITICAL`, `HIGH`, `STALE_GRANT`), simulate role-revoke blast radius before execution, and seal quarterly SOC 2 access reviews with SHA-256 digests.
5. **Zero-Ongoing-Burn Provider Economics:** Packaged natively (`snowflake.yml` + `manifest.yml` v2) so 100% of warehouse execution runs on the consumer's Snowflake compute (`$0.00/month` provider infrastructure cost).

## Transparent Pricing Tiers & `$0.00` Day-1 Capital Discipline
- **Day-1 `$0.00` Fee & `$0.00/Month` Provider Compute:** `$0.00` Snowflake Marketplace listing fee and `$0.00/month` ongoing ETL/warehouse burn for `RBVIV Systems`.
- **Trial & Preview Cap:** Free `<1s` synthetic graph demo + `14-day Limited Trial` capped at the top `25` roles so buyers verify real findings immediately before activating full org coverage.
- **Snowflake Provider Studio Recurring Flat-Fee Pricing:**
  - **Monthly Plan:** `$350.00 USD / month` per Snowflake account (unlimited users & roles)
  - **Annual Capacity Plan:** `$3,600.00 USD / year` (saves `$600/year`, eligible for prepaid Snowflake Capacity commitment drawdown)
  - ** Companion B2B Cost Modeling:** Free governance ROI planner at https://raybv-iv.github.io/b2b-cost-recovery-calculators/.

## Security, Zero-Data-Retention Privacy & Anti-Copy Posture
- **100% In-Warehouse Execution (`0` External Egress):** `manifest.yml` (`manifest_version: 2`) requests zero `EXTERNAL_ACCESS_INTEGRATIONS` and zero outbound network rules.
- **Read-Only Metadata Inspection:** RoleShield never modifies roles automatically; it emits deterministic SQL patches that the customer's own `SECURITYADMIN` reviews and executes.
- **Anti-Copy Protection:** Native App application package (`ROLESHIELD_PKG`) source logic is concealed from consumer inspection per Snowflake Native App versioned-stage isolation rules.

## Visual Merchandising & v2.3.0 Storefront Gallery Mapping
- `01_screenshot_instant_scorecard_1280x800.png` — **Instant `<1s` Graded `A-F` Scorecard & Risk Breakdown (`1280x800`):** 2x-supersampled zero-EXIF dark-slate (`#0B101B`) interface preview displaying live severity filter pills, quantified financial/regulatory exposure, and zero-blank-screen sample telemetry.
- `02_screenshot_one_click_fix_diff_1280x800.png` — **1-Click Remediation Diff & Cryptographic Receipt View (`1280x800`):** Side-by-side comparison of failing vs. compliant configurations, copyable production patch blocks, and SHA-256 verification digests.
- `03_screenshot_pro_batch_ci_unlock_1280x800.png` — **Transparent Preview Meter & Pro Scaling Drawer (`1280x800`):** Displays exact free preview usage alongside frictionless native marketplace billing, `$0.015/call` Base USDC `x402` MCP automation, and `$0.025/page` Apify batch execution.
- `marquee_promo_1320x560.png` & `small_promo_440x280.png` — **Canonical V-Prism Brand Banners:** High-contrast `#38BDF8` center-diamond V-prism emblem at `(0.50, 0.36)` with zero EXIF metadata chunks.
- `og_social_preview_1200x630.png` & `icon.svg` (`16px..1024px`) — **Cross-Portal Social & Vector Icon Kit:** Crisp geometric studio emblems for partner directories, Slack unfurls, and documentation hubs.

## Exact Portal Submission & Verification Checklist
1. **Studio Identity Gate:** Provider `RBVIV Systems` | Support `290066404+raybv-iv@users.noreply.github.com` | GitHub `https://github.com/raybv-iv` | Apify `https://apify.com/rbviv-systems` (`0` PII).
2. **Automated Unit Test Gate:** Run `python3 -m unittest discover -s tests -v` (confirm RBAC graph traversal, MFA detector, and manifest schema tests exit `0`).
3. **Owner Provider Studio KYC Gate (`$0.00` Fee):** Complete 60-second **Snowsight -> Marketplace -> Provider Studio** profile & **Stripe Express** payout activation.
4. **Deploy & Submit Listing:** Run `snow app deploy` and `snow app version create v1_2_5`, attach `ROLESHIELD_PKG` in Provider Studio with `14-day Limited Trial` + `$350/mo` (`$3,600/yr`) pricing and `v2.3.0` gallery assets, and click **Submit for Approval**.

## Verified Live Conversion & Support Endpoints
- **Live Base USDC `x402` MCP Endpoint (`$0.015/call`):** https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp
- **Apify Store Batch Auditors (`$0.025/page`+):** https://apify.com/rbviv-systems
- **Interactive Readiness & Regulatory Fee Calculators (`$0`):** https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html
- **Studio Repository Hub:** https://github.com/raybv-iv
- **Enterprise B2B Scope, DPA & Support Desk:** https://github.com/raybv-iv/raybv-iv/issues

## High-Intent Marketplace Search Tags
`snowflake-native-app`, `rbac-security`, `privilege-escalation`, `snowpark-python`, `streamlit-snowsight`, `soc2-access-review`, `zero-egress`
