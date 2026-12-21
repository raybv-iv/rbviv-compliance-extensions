import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXPECTED_MCP = "https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp";
const EXPECTED_APIFY = "https://apify.com/rbviv-systems";
const EXPECTED_VENDOR = "RBVIV Systems";
const EXPECTED_EMAIL = "290066404+raybv-iv@users.noreply.github.com";
const CREDENTIAL_LEAK_RE = /(api[_-]?key|client[_-]?secret|hmac[_-]?secret|"secret"\s*:|bearer\s+[a-z0-9]|ghp_[a-z0-9]|sk-[a-z0-9])/i;

test("Gemini CLI extension manifest is zero-secret and points to remote MCP + Apify", () => {
  const extPath = path.join(__dirname, "gemini_cli_extension", "gemini-extension.json");
  const raw = fs.readFileSync(extPath, "utf8");
  const parsed = JSON.parse(raw);

  assert.equal(parsed.author.name, EXPECTED_VENDOR);
  assert.equal(parsed.author.email, EXPECTED_EMAIL);
  assert.equal(parsed.mcpServers["rbviv-edgar-fda-x402"].httpUrl, EXPECTED_MCP);
  assert.equal(parsed.links.apifyStorefront, EXPECTED_APIFY);
  assert.equal(CREDENTIAL_LEAK_RE.test(raw), false);
});

test("Claude Code plugin and .mcp.json are zero-secret and point to remote MCP + Apify", () => {
  const pluginPath = path.join(__dirname, "claude_code_plugin", "plugin.json");
  const mcpPath = path.join(__dirname, "claude_code_plugin", ".mcp.json");

  const pluginRaw = fs.readFileSync(pluginPath, "utf8");
  const mcpRaw = fs.readFileSync(mcpPath, "utf8");
  const plugin = JSON.parse(pluginRaw);
  const mcp = JSON.parse(mcpRaw);

  assert.equal(plugin.publisher, EXPECTED_VENDOR);
  assert.equal(plugin.contact, EXPECTED_EMAIL);
  assert.equal(plugin.endpoints.remoteMcp, EXPECTED_MCP);
  assert.equal(plugin.endpoints.apifyProfile, EXPECTED_APIFY);
  assert.equal(mcp.mcpServers["rbviv-edgar-fda-x402"].url, EXPECTED_MCP);
  assert.equal(CREDENTIAL_LEAK_RE.test(pluginRaw + mcpRaw), false);
});
