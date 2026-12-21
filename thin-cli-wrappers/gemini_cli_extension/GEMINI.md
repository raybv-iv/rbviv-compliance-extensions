# RBVIV Systems — SEC EDGAR & FDA 510(k) Remote MCP Extension

This thin client extension connects Gemini CLI directly to the hosted **RBVIV Systems** remote intelligence endpoints without bundling any local backend weights, API keys, or HMAC secrets.

## Remote Endpoints

- **Hosted MCP Server (Streamable HTTP `2025-11-25`):** `https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp`
- **Pay-Per-Event Batch Actors:** `https://apify.com/rbviv-systems`
- **Support & Enterprise Licensing:** `290066404+raybv-iv@users.noreply.github.com`

## Usage Notes

1. Discovery and schema inspection tools run over zero-secret remote HTTPS.
2. High-volume programmatic calls support Base mainnet (`eip155:8453`) USDC `x402` micropayments (`$0.015`/call via `PAYMENT-SIGNATURE`) or hosted Apify Pay-Per-Event runs at `https://apify.com/rbviv-systems`.
3. Never store private keys or proxy secrets inside project repositories.
