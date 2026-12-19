'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { SAMPLE_REPORT, CONVERSION_LINKS, auditSourceText } = require('../src/auditorCore');
const { buildWebviewHtml } = require('../src/webviewPanel');

test('SAMPLE_REPORT delivers instant <1s graded scorecard with 4 copyable fixes', () => {
  assert.equal(SAMPLE_REPORT.grade, 'D+');
  assert.equal(SAMPLE_REPORT.findings.length, 4);
  assert.ok(CONVERSION_LINKS.apifyBatch.includes('apify.com/rbviv-systems/wcag-eaa-storefront-auditor'));
  assert.ok(CONVERSION_LINKS.x402Mcp.includes('x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp'));
});

test('auditSourceText flags broken markup and rewards compliant UCP + ARIA + JSON-LD markup', () => {
  const broken = auditSourceText('<img src="/a.png"><button><svg></svg></button><div class="chatbot">Hi</div>', 'checkout.tsx');
  assert.ok(broken.failedCount >= 4);
  assert.ok(broken.score < 70);

  const clean = auditSourceText(
    '<html lang="en"><link rel="ucp-manifest" href="/.well-known/ucp"><script type="application/ld+json">{"@type":"Product"}</script><img src="/a.png" alt="Espresso"><button aria-label="Buy">Buy</button><aside data-ai-disclosure="eu-ai-act-art-50">AI</aside></html>',
    'clean.tsx'
  );
  assert.equal(clean.failedCount, 0);
  assert.equal(clean.grade, 'A');
});

test('buildWebviewHtml embeds Try Instant Sample Storefront Audit, Copy Ready-to-Paste Fix, and Pro unlock CTAs', () => {
  const html = buildWebviewHtml(SAMPLE_REPORT, 1);
  assert.ok(html.includes('Try Instant Sample Storefront Audit'));
  assert.ok(html.includes('Copy Ready-to-Paste Fix'));
  assert.ok(html.includes('Free Preview: 1 of 3 Local Audits Used'));
  assert.ok(html.includes('Unlock Unlimited Site-Wide &amp; CI/CD Audits'));
});
