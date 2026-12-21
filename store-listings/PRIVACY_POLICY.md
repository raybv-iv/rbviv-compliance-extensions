# RBVIV Systems Storefront & IDE Extensions (`v2.3.0`) — Zero-Data-Retention Privacy Policy

**Effective Date:** December 18, 2026
**Applies To:** RBVIV EAA, WCAG 2.2 & AI-Checkout Storefront Auditor across Chrome Web Store, Firefox AMO, Microsoft Edge Add-ons, VS Code / OpenVSX, WordPress.org, Obsidian, Unity UPM, and Atlassian Marketplace (`v2.3.0`).

## 1. Zero Personal Data & Zero DOM Telemetry Collection
- **100% Local In-Process Free Scans:** Both **Try Instant Sample Storefront Audit** and **Scan Active Page / Workspace** execute locally inside your browser tab, code editor, or self-hosted WordPress admin session.
- **0 Bytes Transmitted by Default:** The extension does **not** transmit browsing history, cookies, session tokens, form inputs, customer PII, or unreleased DOM/source code to RBVIV Systems or any third party.
- **Local Quota Counter Only:** The `Free Preview: X of 3 Local Audits Used` meter is stored locally on your device (`chrome.storage.local`, VS Code `globalState`, or your own WordPress `wp_options` table).

## 2. Explicit Opt-In Cloud & Batch Endpoints
External network calls occur **only** when you explicitly click or invoke an external Pro service:
1. **Live Base USDC `x402` MCP Endpoint (`https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp`):** Evaluates only the public URL or schema payload submitted in that request transiently in memory and returns deterministic compliance JSON + SHA-256 evidence digest with zero post-response storage.
2. **Apify Store Batch Crawler (`https://apify.com/rbviv-systems/wcag-eaa-storefront-auditor`):** Crawls only the public domain URLs you configure in your own Apify run.
3. **Free Interactive Readiness Calculator (`https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html`):** Static client-side GitHub Pages calculator with zero backend database.
4. **Turnkey B2B Remediation (`https://github.com/raybv-iv/raybv-iv/issues?subject=Turnkey%20Storefront%20Remediation`):** Standard direct email inquiry initiated by your mail client.

## 3. Zero Third-Party Trackers, Analytics, or Ad SDKs
All `v2.3.0` binaries and unpacked packages ship strictly **zero** third-party analytics scripts, advertising pixels, fingerprinting libraries, or background data brokers.

## 4. Enterprise Security & Privacy Contact
Questions, DPA inquiries, or turnkey B2B scope requests: `290066404+raybv-iv@users.noreply.github.com`
