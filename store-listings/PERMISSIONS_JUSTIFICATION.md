# RBVIV Systems `v2.3.0` Reviewer Guide & Minimal Permission Justifications

**Package Version:** `2.3.0` (December 18, 2026)
**Reviewer Fast-Test (<10 Seconds):** Open the extension popup or VS Code command `RBVIV Auditor: Try Instant Sample Storefront Audit (<1s)`. An interactive Graded `D+` (`58/100`) Storefront Compliance & AI-Checkout Scorecard renders immediately with filterable findings and 1-click **Copy Ready-to-Paste Fix** buttons — zero login, zero API key, and zero external network dependency required.

## 1. Browser Extension Permissions (Chrome Web Store, Firefox AMO, Microsoft Edge)

| Permission / Field | Exact Scope | Reviewer Justification |
| :--- | :--- | :--- |
| `activeTab` | On-demand user click only | Allows reading non-sensitive structural DOM metadata (`<html lang>`, `<img>` alt presence, `<button>` ARIA labels, `application/ld+json` blocks, and `/.well-known/ucp` links) on the active tab **only** when the user clicks **Scan Active Page**. |
| `storage` | Local device (`storage.local`) | Stores only the local integer counter `rbvivFreeAuditsUsed` (`0..3`) and version flag `2.3.0`. Zero personal or browsing data is stored. |
| `content_scripts` | `http://*/*`, `https://*/*` (`document_idle`) | Listens passively for the popup's `RBVIV_COLLECT_DOM_SNAPSHOT` message to compute `<50ms` local accessibility & schema diagnostics without modifying host page DOM or transmitting data externally. |
| Firefox `data_collection_permissions` | `required: ["none"]` | Declares and enforces Firefox AMO's strict zero-data-collection posture. |

## 2. Permissions Explicitly NOT Requested
- **No `cookies`, `webRequest`, `history`, `tabs` URL tracking, or `scripting` remote code execution.**
- **No remote hosted JS/WASM:** 100% of execution logic is bundled statically inside the submitted package (`popup.js`, `sample_audit.js`, `content.js`, `background.js`).

## 3. VS Code / OpenVSX & WordPress Reviewer Notes
- **VS Code / OpenVSX (`rbviv-vscode-mcp-compliance-auditor-2.3.0.vsix`):** Reads `vscode.window.activeTextEditor.document.getText()` strictly in memory when the user runs `Scan Active Workspace` and writes ready-to-paste fixes to `vscode.env.clipboard` only when the user clicks **Copy Ready-to-Paste Fix**.
- **WordPress (`rbviv-eaa-ai-checkout-auditor`):** Restricted to `manage_options` administrators via `check_ajax_referer( 'rbviv_v230_nonce', 'nonce' )`; performs a local `wp_remote_get( home_url( '/' ) )` check only on admin click.

## 4. Transparent Monetization Disclosure
- **Sample Demo Mode:** Unlimited & free forever.
- **Local Active Audits:** 3 free local audits included out of the box.
- **Optional Pro Scaling Links:** Clearly labeled outbound links to `https://apify.com/rbviv-systems/wcag-eaa-storefront-auditor` (`$0.025/page`), `https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp` (`$0.015/call` Base USDC `x402`), `https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html` (free calculator), and `https://github.com/raybv-iv/raybv-iv/issues?subject=Turnkey%20Storefront%20Remediation` (fixed-fee turnkey B2B engineering).
