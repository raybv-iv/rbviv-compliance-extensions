'use strict';

const { CONVERSION_LINKS } = require('./auditorCore');

function buildWebviewHtml(initialReport, usedAudits) {
  const safeJson = JSON.stringify(initialReport).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>RBVIV Compliance & AI-Checkout Scorecard v2.3.1</title>
  <style>
    body { background: #0B101B; color: #F1F5F9; font-family: system-ui, sans-serif; padding: 18px; }
    .toolbar { display: flex; gap: 10px; margin-bottom: 14px; flex-wrap: wrap; }
    button { cursor: pointer; border: none; border-radius: 8px; padding: 9px 14px; font-weight: 700; }
    .btn-scan { background: #2563EB; color: #FFF; }
    .btn-sample { background: #10B981; color: #0B101B; }
    .quota { background: #121A2B; border: 1px solid #2E3F61; border-radius: 8px; padding: 10px; margin-bottom: 14px; }
    .bar { height: 7px; background: #1E293B; border-radius: 4px; margin-top: 6px; overflow: hidden; }
    .fill { height: 100%; background: #38BDF8; }
    .hero { display: flex; gap: 16px; background: #121A2B; border: 1px solid #2E3F61; border-radius: 12px; padding: 14px; margin-bottom: 14px; }
    .grade { width: 72px; height: 72px; border-radius: 12px; background: #3B1222; border: 2px solid #F43F5E; color: #F43F5E; display: flex; align-items: center; justify-content: center; font-size: 32px; font-weight: 800; }
    .pills { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
    .pill { background: #121A2B; color: #CBD5E1; border: 1px solid #2E3F61; border-radius: 999px; padding: 5px 12px; font-size: 12px; }
    .pill.active { background: #2563EB; color: #FFF; border-color: #38BDF8; }
    .card { background: #121A2B; border: 1px solid #2E3F61; border-radius: 10px; padding: 12px; margin-bottom: 10px; }
    pre { background: #070B12; color: #A7F3D0; padding: 10px; border-radius: 6px; overflow-x: auto; }
    .copy-btn { background: #10B981; color: #0B101B; padding: 6px 12px; border-radius: 6px; }
    .unlock { background: #121A2B; border: 1px solid #38BDF8; border-radius: 12px; padding: 14px; margin-top: 16px; }
    .links { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px; }
    .links a { background: #0B101B; border: 1px solid #2E3F61; border-radius: 8px; padding: 10px; color: #38BDF8; text-decoration: none; font-weight: 600; }
    #toast { position: fixed; bottom: 16px; right: 16px; background: #38BDF8; color: #0B101B; padding: 10px 16px; border-radius: 8px; font-weight: 700; display: none; }
  </style>
</head>
<body>
  <div class="toolbar">
    <button class="btn-scan" id="scan-btn">Scan Active Workspace</button>
    <button class="btn-sample" id="sample-btn">Try Instant Sample Storefront Audit</button>
  </div>
  <div class="quota">
    <strong id="quota-text">Free Preview: ${usedAudits} of 3 Local Audits Used</strong>
    <div class="bar"><div class="fill" style="width: ${Math.max(8, Math.round((usedAudits / 3) * 100))}%;"></div></div>
  </div>
  <div class="hero">
    <div class="grade" id="grade-el"></div>
    <div>
      <h2 id="score-el"></h2>
      <div id="risk-el" style="color:#FDA4AF;"></div>
      <div id="leak-el" style="color:#FCD34D;"></div>
    </div>
  </div>
  <div class="pills">
    <button class="pill active" data-filter="ALL">All</button>
    <button class="pill" data-filter="Critical">Critical</button>
    <button class="pill" data-filter="AI-Checkout UCP/ACP">AI-Checkout UCP/ACP</button>
    <button class="pill" data-filter="WCAG 2.2 AA">WCAG 2.2 AA</button>
    <button class="pill" data-filter="EU AI Act">EU AI Act</button>
  </div>
  <div id="findings"></div>
  <section class="unlock">
    <h3>Unlock Unlimited Site-Wide &amp; CI/CD Audits</h3>
    <div class="links">
      <a href="${CONVERSION_LINKS.apifyBatch}">Apify Store Batch Crawl ($0.025/page)</a>
      <a href="${CONVERSION_LINKS.x402Mcp}">Base USDC x402 MCP API ($0.015/call)</a>
      <a href="${CONVERSION_LINKS.readinessCalc}">Free Readiness &amp; Fee Calculator</a>
      <a href="${CONVERSION_LINKS.turnkeyMailto}">Turnkey B2B Remediation</a>
    </div>
  </section>
  <div id="toast">Copied ready-to-paste fix to clipboard!</div>
  <script>
    const vscode = typeof acquireVsCodeApi === 'function' ? acquireVsCodeApi() : null;
    let report = ${safeJson};
    let filter = 'ALL';
    function toast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.style.display = 'block';
      setTimeout(() => { t.style.display = 'none'; }, 2000);
    }
    function render() {
      document.getElementById('grade-el').textContent = report.grade;
      document.getElementById('score-el').textContent = report.score + ' / 100 — ' + report.targetName;
      document.getElementById('risk-el').textContent = report.statutoryExposureRange;
      document.getElementById('leak-el').textContent = report.revenueLeakEstimate;
      const box = document.getElementById('findings');
      box.textContent = '';
      report.findings
        .filter((f) => filter === 'ALL' || f.severity === filter || f.category === filter)
        .forEach((f) => {
          const card = document.createElement('div');
          card.className = 'card';
          const h = document.createElement('strong');
          h.textContent = '[' + f.id + '] ' + f.title + ' (' + f.category + ')';
          const p = document.createElement('p');
          p.textContent = f.impact;
          const pre = document.createElement('pre');
          pre.textContent = f.fixSnippet;
          const btn = document.createElement('button');
          btn.className = 'copy-btn';
          btn.textContent = 'Copy Ready-to-Paste Fix';
          btn.onclick = () => {
            if (navigator.clipboard) navigator.clipboard.writeText(f.fixSnippet);
            if (vscode) vscode.postMessage({ type: 'copyFix', snippet: f.fixSnippet });
            toast('Copied ready-to-paste fix to clipboard!');
          };
          card.appendChild(h);
          card.appendChild(p);
          card.appendChild(pre);
          card.appendChild(btn);
          box.appendChild(card);
        });
    }
    document.getElementById('scan-btn').onclick = () => vscode && vscode.postMessage({ type: 'scanActive' });
    document.getElementById('sample-btn').onclick = () => vscode && vscode.postMessage({ type: 'loadSample' });
    document.querySelectorAll('.pill').forEach((b) => {
      b.onclick = () => {
        document.querySelectorAll('.pill').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        filter = b.getAttribute('data-filter');
        render();
      };
    });
    render();
  </script>
</body>
</html>`;
}

module.exports = { buildWebviewHtml };
