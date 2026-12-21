// RBVIV WordPress / WooCommerce Storefront Auditor v2.3.1 — Zero Cold Blank Screen UI
(function () {
  'use strict';

  const cfg = typeof window.RBVIV_WP_AUDITOR !== 'undefined' ? window.RBVIV_WP_AUDITOR : null;
  if (!cfg) return;

  let activeReport = cfg.sampleReport;
  let activeFilter = 'ALL';

  function showToast(text) {
    const el = document.getElementById('rbviv-wp-toast');
    if (!el) return;
    el.textContent = text;
    el.hidden = false;
    setTimeout(() => { el.hidden = true; }, 2100);
  }

  function render() {
    const root = document.getElementById('rbviv-wp-scorecard');
    if (!root || !activeReport) return;
    root.textContent = '';

    const summary = document.createElement('div');
    summary.className = 'rbviv-hero';
    summary.textContent =
      'Grade ' + activeReport.grade + ' (' + activeReport.score + '/100) — ' +
      activeReport.statutory_exposure_range + ' | ' + activeReport.revenue_leak_estimate;
    root.appendChild(summary);

    const filtered = (activeReport.findings || []).filter((item) => {
      if (activeFilter === 'ALL') return true;
      return item.severity === activeFilter || item.category === activeFilter;
    });

    filtered.forEach((f) => {
      const card = document.createElement('div');
      card.className = 'rbviv-card';

      const h3 = document.createElement('h3');
      h3.textContent = '[' + f.id + '] ' + f.title + ' (' + f.category + ')';

      const p = document.createElement('p');
      p.textContent = f.impact;

      const pre = document.createElement('pre');
      pre.textContent = f.fix_snippet;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rbviv-copy-btn';
      btn.textContent = 'Copy Ready-to-Paste Fix';
      btn.addEventListener('click', () => {
        if (navigator.clipboard) navigator.clipboard.writeText(f.fix_snippet);
        showToast('Copied ready-to-paste fix to clipboard!');
      });

      card.appendChild(h3);
      card.appendChild(p);
      card.appendChild(pre);
      card.appendChild(btn);
      root.appendChild(card);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    render();
    const sampleBtn = document.getElementById('rbviv-btn-sample-wp');
    if (sampleBtn) {
      sampleBtn.addEventListener('click', () => {
        activeReport = cfg.sampleReport;
        render();
        showToast('Loaded instant <1s sample WooCommerce scorecard!');
      });
    }
    const scanBtn = document.getElementById('rbviv-btn-scan-wp');
    if (scanBtn) {
      scanBtn.addEventListener('click', async () => {
        const body = new URLSearchParams({ action: 'rbviv_v230_scan', nonce: cfg.nonce });
        const resp = await fetch(cfg.ajaxUrl, { method: 'POST', body: body });
        const json = await resp.json();
        if (json && json.success && json.data) {
          activeReport = json.data.report;
          document.getElementById('rbviv-wp-quota-label').textContent =
            'Free Preview: ' + json.data.usedAudits + ' of 3 Local Audits Used';
          render();
        } else {
          showToast('Free Preview limit (3/3) reached — unlock site-wide Apify or x402 Pro below!');
        }
      });
    }
    document.querySelectorAll('.rbviv-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.rbviv-pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        activeFilter = pill.getAttribute('data-filter') || 'ALL';
        render();
      });
    });
  });
})();
