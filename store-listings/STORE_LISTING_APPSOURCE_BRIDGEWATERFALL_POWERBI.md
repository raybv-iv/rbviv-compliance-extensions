# Microsoft Marketplace (AppSource — Transactable Power BI Custom Visual) — Official v2.3.0 Store Listing

- **Studio Publisher:** `RBVIV Systems` (`290066404+raybv-iv@users.noreply.github.com` | `https://github.com/raybv-iv` | `https://apify.com/rbviv-systems`)
- **Canonical Package & Version:** `bridgewaterfall-powerbi-visual-v1.2.5 (bridgeWaterfallPro8F4A2C91E7B04D12, API v5.9.0)` (`Storefront Suite v2.3.0` — Verified `2026-12-18`)
- **Portfolio Alignment:** Track 02 — Microsoft AppSource Power BI Visual (97% Developer Revenue Share, Private .pbiviz Binary)

## Buyer Value Proposition Headline
**Build IBCS-Compliant CFO P&L Budget-vs-Actual Variance Bridges & Multi-Step Subtotal Waterfalls Natively in Power BI With Zero Data Egress**

## Store Card Short Description (`125 / 132` chars)
Power BI Certified-ready IBCS P&L variance bridge & multi-subtotal waterfall visual with native M365 licensing & zero egress.

## Why Buyers, Engineers & Enterprise Teams Install on Day One
Power BI's built-in waterfall chart cannot render intermediate P&L subtotal pillars (`Gross Margin`, `Operating EBITDA`, `Net Free Cash Flow`) or invert expense variance polarity (`COGS` over-budget rendered red/downward while `Revenue` beat renders green/upward) without brittle multi-measure DAX hacks. CFOs and FP&A teams end up screenshotting Excel add-ins before every board meeting. **BridgeWaterfall Pro (`bridgewaterfall-powerbi-visual-v1.2.5`, GUID `bridgeWaterfallPro8F4A2C91E7B04D12`, Storefront Suite `v2.3.0`)** renders executive IBCS-grade variance bridges 100% client-side inside Power BI Desktop and Power BI Service.

- **Power BI Certified Zero-Egress Architecture (`"privileges": []`):** Declares an empty privileges array — zero network access, zero external DOM calls, and 100% compatibility with Export-to-PDF, PowerPoint, and sovereign government clouds.
- **Native Microsoft 365 Per-User Licensing (`IVisualLicenseManager`):** Procured straight onto your existing corporate Microsoft invoice and assigned inside Microsoft 365 Admin Center with zero third-party license keys or external portals.
- **Instant Expense-Polarity & Multi-Subtotal Math:** Bind `Category`, `Baseline / Budget`, `Actual`, and `Is Subtotal Pillar (0/1)` in seconds.

## Interactive `<1s` Demo & 10-Second Onboarding Flow
1. Add **BridgeWaterfall Pro** from Microsoft AppSource inside Power BI — an interactive `<1s` **12-Row Sample CFO Budget-vs-Actual EBITDA Bridge** renders immediately in preview mode so analysts test formatting with zero blank canvas.
2. Drag your own P&L `Category`, `Baseline / Budget Value`, `Actual / Current Value`, and `Is Subtotal Pillar` measures into the visual data wells (unlicensed evaluation previews up to `12` categories with an unobtrusive trial badge).
3. Toggle **Invert Expense Polarity** and **Show Step Connector Lines**, assign Microsoft 365 seats via `IVisualLicenseManager` to unlock unlimited rows and watermark-free Board PDF/PPTX export, or model enterprise cost recovery at https://raybv-iv.github.io/b2b-cost-recovery-calculators/.

## Free-vs-Pro ROI & Pricing Comparison

| Capability | Unlicensed AppSource Preview (`$0`) | Monthly Team Plan (`$4.00/user/mo`) | Annual Seat Plan (`$36.00/user/yr`) | Unlimited Tenant Site License (`$4,800/yr`) |
| :--- | :--- | :--- | :--- | :--- |
| `<1s` Built-In Sample CFO EBITDA Bridge | Included | Included | Included | Included |
| Active Dataset Categories & Subtotal Pillars | Up to 12 Categories (Eval Badge) | Unlimited P&L Rows & Subtotals | Unlimited P&L Rows & Subtotals | Unlimited Organization Users |
| IBCS Expense Polarity & Connector Formatting | Full Interactive Preview | Watermark-Free Production | Watermark-Free + 25% Annual Savings | Full Enterprise Rollout |
| Export to PDF / PowerPoint (`privileges: []`) | Eval Watermark | Clean Boardroom Export | Clean Boardroom Export | Clean Boardroom Export |
| Procurement & Billing Rail (`97%` Keep) | AppSource 1-Click Add | M365 Invoice (5-Seat Min = `$20/mo`) | M365 Admin Center Assignment | AppSource / Private Offer (`98.5%` Keep) |

## Core Capabilities & Technical Feature Breakdown
1. **Multi-Step Intermediate Subtotal Pillars:** Renders true grounded pillars (`Gross Profit`, `Contribution Margin`, `Operating Income`, `Net Income`) alongside floating variance delta steps in a single visual.
2. **Smart IBCS Expense Polarity Inversion (`invertExpensePolarity`):** Automatically treats favorable cost reductions as positive bridge contributions and unfavorable cost overruns as negative drags without rewriting underlying DAX signs.
3. **Zero-Privilege Certified Sandbox (`capabilities.json` `"privileges": []`):** Runs 100% inside Power BI's sandboxed iframe (`powerbi-visuals-api` `5.9.0`) with zero external HTTP calls and `$0.00/month` vendor hosting burn.
4. **Native `IVisualLicenseManager` M365 Seat Enforcement:** Checks Microsoft 365 commercial license entitlements natively at render time without calling external license servers.
5. **Companion B2B Cost-Recovery Calculators:** Paired with our public financial variance & SLA recovery modeling hub at https://raybv-iv.github.io/b2b-cost-recovery-calculators/.

## Transparent Pricing Tiers & `$0.00` Day-1 Capital Discipline
- **Day-1 `$0.00` Fee & 97% Microsoft AppSource Keep:** `$0.00` Microsoft Partner Center listing and Power BI Certification fee; **97% developer net payout** (3% Microsoft transaction fee, reduced to **1.5%** / **98.5% keep** on qualifying enterprise private-offer renewals) and `$0.00/month` server cost forever.
- **Public Monetization & Strict Anti-Copy Enforcement:** Per RBVIV Systems Anti-Copy Rule, `raybv-iv/bridgewaterfall-powerbi-visual` is strictly **Private** and the compiled `bridgeWaterfallPro8F4A2C91E7B04D12.pbiviz` commercial binary is **never** distributed on free public GitHub Releases — public visitors access only live interactive web calculators (`https://raybv-iv.github.io/b2b-cost-recovery-calculators/`) and transactable Microsoft AppSource checkout.
- **Transactable Partner Center Service Plans:**
  - `bridgewaterfall_pro_monthly`: `$4.00 / user / month` (5-seat minimum = `$20.00/month`)
  - `bridgewaterfall_pro_annual`: `$36.00 / user / year` (saves 25%)
  - `bridgewaterfall_site_license`: `$4,800.00 / year` unlimited tenant site license.

## Security, Zero-Data-Retention Privacy & Anti-Copy Posture
- **Zero External Egress (`"privileges": []`):** Visually and statically verified by Microsoft AppSource certification — zero `WebAccess` privileges, zero cookies, zero external telemetry, and zero financial P&L numbers ever leave the customer's Power BI tenant.
- **Zero Client-Side Secret Exposure:** Entitlement verification uses Microsoft's native `IVisualLicenseManager` platform token rather than embedded client-side API secrets.
- **Enterprise Support SLA:** 1-business-day engineering response via `290066404+raybv-iv@users.noreply.github.com`.

## Visual Merchandising & v2.3.0 Storefront Gallery Mapping
- `01_screenshot_instant_scorecard_1280x800.png` — **Instant `<1s` Graded `A-F` Scorecard & Risk Breakdown (`1280x800`):** 2x-supersampled zero-EXIF dark-slate (`#0B101B`) interface preview displaying live severity filter pills, quantified financial/regulatory exposure, and zero-blank-screen sample telemetry.
- `02_screenshot_one_click_fix_diff_1280x800.png` — **1-Click Remediation Diff & Cryptographic Receipt View (`1280x800`):** Side-by-side comparison of failing vs. compliant configurations, copyable production patch blocks, and SHA-256 verification digests.
- `03_screenshot_pro_batch_ci_unlock_1280x800.png` — **Transparent Preview Meter & Pro Scaling Drawer (`1280x800`):** Displays exact free preview usage alongside frictionless native marketplace billing, `$0.015/call` Base USDC `x402` MCP automation, and `$0.025/page` Apify batch execution.
- `marquee_promo_1320x560.png` & `small_promo_440x280.png` — **Canonical V-Prism Brand Banners:** High-contrast `#38BDF8` center-diamond V-prism emblem at `(0.50, 0.36)` with zero EXIF metadata chunks.
- `og_social_preview_1200x630.png` & `icon.svg` (`16px..1024px`) — **Cross-Portal Social & Vector Icon Kit:** Crisp geometric studio emblems for partner directories, Slack unfurls, and documentation hubs.

## Exact Portal Submission & Verification Checklist
1. **Studio Identity & Anti-Copy Gate:** Publisher `RBVIV Systems` | Support `290066404+raybv-iv@users.noreply.github.com` | Confirm `raybv-iv/bridgewaterfall-powerbi-visual` remains **Private** (`0` public `.pbiviz` binaries on GitHub Releases, `0` PII).
2. **Automated Build & Unit Test Gate:** Run `npm test && npx pbiviz package` (confirm `capabilities.json` `"privileges": []`, `apiVersion: "5.9.0"`, and `IVisualLicenseManager` evaluation-mode tests pass).
3. **Partner Center Account Gate (`$0.00` Fee):** Complete owner Tax/Payout onboarding in Microsoft Partner Center (`https://partner.microsoft.com/dashboard` — note: commercial Marketplace AppSource transactable offers cost `$0.00`, whereas consumer `$19` Windows MS Store remains separately gated on `>= $24.00` house money).
4. **AppSource Offer Publish:** Create **Power BI Visual** transactable offer, upload private `bridgeWaterfallPro8F4A2C91E7B04D12.pbiviz`, configure `bridgewaterfall_pro_monthly` (`$4`), `bridgewaterfall_pro_annual` (`$36`), and `bridgewaterfall_site_license` (`$4,800`), check **Request Power BI Certification**, attach `v2.3.0` gallery assets, and click **Publish**.

## Verified Live Conversion & Support Endpoints
- **Live Base USDC `x402` MCP Endpoint (`$0.015/call`):** https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp
- **Apify Store Batch Auditors (`$0.025/page`+):** https://apify.com/rbviv-systems
- **Interactive Readiness & Regulatory Fee Calculators (`$0`):** https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html
- **Studio Repository Hub:** https://github.com/raybv-iv
- **Enterprise B2B Scope, DPA & Support Desk:** https://github.com/raybv-iv/raybv-iv/issues

## High-Intent Marketplace Search Tags
`power-bi-visual`, `appsource`, `waterfall-chart`, `variance-bridge`, `ibcs-fpa`, `p-and-l`, `power-bi-certified`
