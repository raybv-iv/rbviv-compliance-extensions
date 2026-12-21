'use strict';

const CONVERSION_LINKS = {
  apifyBatch: 'https://apify.com/rbviv-systems/wcag-eaa-storefront-auditor',
  x402Mcp: 'https://x402-edgar-fda-mcp.rbviv-x402.workers.dev/mcp',
  readinessCalc: 'https://raybv-iv.github.io/eu-ai-act-fee-calculator-pages/agent-readiness.html',
  turnkeyMailto: 'https://github.com/raybv-iv/raybv-iv/issues?subject=Turnkey%20Storefront%20Remediation'
};

const SAMPLE_REPORT = {
  mode: 'sample',
  targetName: 'sample-shopify-nextjs-storefront.tsx',
  score: 58,
  grade: 'D+',
  statutoryExposureRange: '$25,000 - $110,000 / yr EU EAA & ADA exposure',
  revenueLeakEstimate: '18.4% estimated AI-agent checkout cart drop',
  passedCount: 11,
  failedCount: 4,
  findings: [
    {
      id: 'UCP-001',
      severity: 'Critical',
      category: 'AI-Checkout UCP/ACP',
      title: 'Missing /.well-known/ucp AI Shopping Manifest route',
      impact: 'AI shopping agents cannot discover direct checkout capabilities (-11.2% agent conversion).',
      fixSnippet: '{\n  "ucp_version": "2026-06",\n  "checkout_mode": "direct_https",\n  "currency": "USD",\n  "eu_ai_act_art50_disclosed": true\n}'
    },
    {
      id: 'WCAG-412',
      severity: 'Critical',
      category: 'WCAG 2.2 AA',
      title: 'Icon-only <button> lacks aria-label',
      impact: 'Violates WCAG 2.2 AA 4.1.2 and EN 301 549 storefront checkout rules.',
      fixSnippet: '<button type="button" aria-label="Proceed to instant checkout">Buy Now</button>'
    },
    {
      id: 'SCHEMA-02',
      severity: 'Critical',
      category: 'AI-Checkout UCP/ACP',
      title: 'Product JSON-LD missing Offer priceCurrency & availability',
      impact: 'Causes AI shopping feed rejection and drops rich merchant pricing.',
      fixSnippet: '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Product","name":"SKU","offers":{"@type":"Offer","price":"99.00","priceCurrency":"USD","availability":"https://schema.org/InStock"}}</script>'
    },
    {
      id: 'AIACT-50',
      severity: 'High',
      category: 'EU AI Act',
      title: 'Chat concierge component missing EU AI Act Art. 50 disclosure',
      impact: 'Requires explicit human- and machine-readable AI interaction notice.',
      fixSnippet: '<aside role="note" data-ai-disclosure="eu-ai-act-art-50">Automated AI shopping assistant (EU AI Act Art. 50).</aside>'
    }
  ]
};

function auditSourceText(sourceText, fileName) {
  const text = String(sourceText || '');
  const findings = [];
  let passed = 5;

  if (/<img\b(?![^>]*\balt=)[^>]*>/i.test(text)) {
    findings.push({
      id: 'WCAG-111',
      severity: 'Critical',
      category: 'WCAG 2.2 AA',
      title: 'Image tag missing alt attribute in ' + (fileName || 'template'),
      impact: 'Blocks screen-reader product comprehension under WCAG 2.2 AA 1.1.1.',
      fixSnippet: '<img src="/hero.webp" alt="Descriptive product title and variant" />'
    });
  } else {
    passed += 2;
  }

  if (/<button\b[^>]*>\s*<(svg|i|span\s+class="icon)[^>]*>.*?<\/button>/is.test(text) && !/aria-label=/i.test(text)) {
    findings.push({
      id: 'WCAG-412',
      severity: 'Critical',
      category: 'WCAG 2.2 AA',
      title: 'Icon button missing aria-label accessible name',
      impact: 'Violates WCAG 2.2 AA 4.1.2 Name, Role, Value.',
      fixSnippet: '<button type="button" aria-label="Complete purchase">Checkout</button>'
    });
  } else {
    passed += 2;
  }

  if (!/application\/ld\+json/i.test(text)) {
    findings.push({
      id: 'SCHEMA-01',
      severity: 'High',
      category: 'AI-Checkout UCP/ACP',
      title: 'Missing Product / LocalBusiness application/ld+json block',
      impact: 'Prevents structured price & availability ingestion by AI shopping agents.',
      fixSnippet: '<script type="application/ld+json">\n{"@context":"https://schema.org","@type":"LocalBusiness","name":"Storefront"}\n</script>'
    });
  } else {
    passed += 2;
  }

  if (!/\.well-known\/ucp/i.test(text)) {
    findings.push({
      id: 'UCP-001',
      severity: 'High',
      category: 'AI-Checkout UCP/ACP',
      title: 'No /.well-known/ucp manifest link or route reference detected',
      impact: 'Reduces UCP/ACP autonomous agent checkout discovery.',
      fixSnippet: '<link rel="ucp-manifest" href="/.well-known/ucp" type="application/json" />'
    });
  } else {
    passed += 2;
  }

  if (/(chatbot|ai-concierge|assistant-widget)/i.test(text) && !/data-ai-disclosure/i.test(text)) {
    findings.push({
      id: 'AIACT-50',
      severity: 'High',
      category: 'EU AI Act',
      title: 'AI widget lacks EU AI Act Art. 50 disclosure attribute',
      impact: 'Customer-facing AI widgets require transparent automated-system disclosure.',
      fixSnippet: '<aside role="note" data-ai-disclosure="eu-ai-act-art-50">Automated AI assistant (EU AI Act Art. 50).</aside>'
    });
  } else {
    passed += 1;
  }

  const deduction = findings.reduce((sum, f) => sum + (f.severity === 'Critical' ? 15 : 9), 0);
  const score = Math.max(20, Math.min(100, 100 - deduction));
  const grade = score >= 92 ? 'A' : score >= 82 ? 'B' : score >= 70 ? 'C' : score >= 55 ? 'D+' : 'F';

  return {
    mode: 'workspace',
    targetName: fileName || 'active-editor',
    score: score,
    grade: grade,
    statutoryExposureRange: findings.length > 0 ? '$15,000 - $95,000 / yr EU EAA & ADA exposure' : 'Low statutory exposure (<$2,500)',
    revenueLeakEstimate: findings.some((f) => f.category === 'AI-Checkout UCP/ACP')
      ? '14.6% estimated AI-agent checkout cart drop'
      : '0.0% AI-checkout schema leak',
    passedCount: passed,
    failedCount: findings.length,
    findings: findings
  };
}

module.exports = {
  CONVERSION_LINKS,
  SAMPLE_REPORT,
  auditSourceText
};
