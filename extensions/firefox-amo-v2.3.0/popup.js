// RBVIV Storefront Auditor v2.3.1 — Zero Cold Blank Screen Interactive Popup Controller
(function () {
  'use strict';

  const extApi = typeof browser !== 'undefined' ? browser : (typeof chrome !== 'undefined' ? chrome : null);
  const MAX_FREE_AUDITS = 3;
  let activeReport = window.RBVIVAuditorCore.SAMPLE_STOREFRONT_REPORT;
  let activeFilter = 'ALL';
  let usedAudits = 0;

  function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.hidden = false;
    setTimeout(() => {
      toast.hidden = true;
    }, 2100);
  }

  async function copyText(snippet) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(snippet);
    }
    showToast('Copied ready-to-paste fix to clipboard!');
  }

  function updateQuotaBar(count) {
    usedAudits = Math.min(MAX_FREE_AUDITS, Math.max(0, count));
    const label = document.getElementById('quota-label');
    const fill = document.getElementById('quota-fill');
    const prog = document.getElementById('quota-progress');
    label.textContent = 'Free Preview: ' + usedAudits + ' of ' + MAX_FREE_AUDITS + ' Local Audits Used';
    prog.setAttribute('aria-valuenow', String(usedAudits));
    const pct = usedAudits === 0 ? 8 : Math.round((usedAudits / MAX_FREE_AUDITS) * 100);
    fill.style.width = pct + '%';
  }

  function loadStoredQuota() {
    if (extApi && extApi.storage && extApi.storage.local) {
      extApi.storage.local.get(['rbvivFreeAuditsUsed'], (res) => {
        const val = res && typeof res.rbvivFreeAuditsUsed === 'number' ? res.rbvivFreeAuditsUsed : 0;
        updateQuotaBar(val);
      });
    } else {
      const raw = Number(localStorage.getItem('rbvivFreeAuditsUsed') || '0');
      updateQuotaBar(raw);
    }
  }

  function incrementStoredQuota() {
    const next = Math.min(MAX_FREE_AUDITS, usedAudits + 1);
    updateQuotaBar(next);
    if (extApi && extApi.storage && extApi.storage.local) {
      extApi.storage.local.set({ rbvivFreeAuditsUsed: next });
    } else {
      localStorage.setItem('rbvivFreeAuditsUsed', String(next));
    }
  }

  function renderFindings(report) {
    const list = document.getElementById('findings-list');
    list.textContent = '';

    const items = report.findings.filter((item) => {
      if (activeFilter === 'ALL') return true;
      return item.severity === activeFilter || item.category === activeFilter;
    });

    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'finding-card';
      empty.textContent = 'No blockers in this category — switch filter pills or run batch crawl for deeper pages.';
      list.appendChild(empty);
      return;
    }

    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'finding-card';

      const head = document.createElement('div');
      head.className = 'finding-head';
      const badge = document.createElement('span');
      badge.className = 'badge-crit';
      badge.textContent = item.id + ' • ' + item.category;
      head.appendChild(badge);

      const title = document.createElement('div');
      title.className = 'finding-title';
      title.textContent = item.title;

      const impact = document.createElement('div');
      impact.className = 'finding-impact';
      impact.textContent = item.impact;

      const pre = document.createElement('pre');
      pre.className = 'fix-pre';
      pre.textContent = item.fixSnippet;

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn-copy';
      copyBtn.textContent = 'Copy Ready-to-Paste Fix';
      copyBtn.addEventListener('click', () => {
        copyText(item.fixSnippet);
      });

      card.appendChild(head);
      card.appendChild(title);
      card.appendChild(impact);
      card.appendChild(pre);
      card.appendChild(copyBtn);
      list.appendChild(card);
    });
  }

  function renderReport(report) {
    activeReport = report;
    const gradeBox = document.getElementById('grade-box');
    const gradeText = document.getElementById('score-grade');
    gradeText.textContent = report.grade;
    if (report.score >= 82) {
      gradeBox.classList.add('good');
    } else {
      gradeBox.classList.remove('good');
    }
    document.getElementById('score-numeric').textContent =
      report.score + ' / 100 Readiness (' + (report.mode === 'sample' ? 'Sample Demo' : 'Active Tab') + ')';
    document.getElementById('statutory-risk').textContent = report.statutoryExposureRange;
    document.getElementById('revenue-leak').textContent = report.revenueLeakEstimate;
    document.getElementById('pass-fail-counts').textContent =
      report.failedCount + ' Blockers • ' + report.passedCount + ' Passed Checks • ' + report.durationMs + 'ms';
    renderFindings(report);
  }

  async function scanActivePage() {
    if (usedAudits >= MAX_FREE_AUDITS) {
      document.getElementById('pro-unlock-panel').scrollIntoView({ behavior: 'smooth' });
      showToast('Free Preview limit (3/3) reached — unlock site-wide Apify or x402 Pro below!');
      return;
    }

    if (!extApi || !extApi.tabs) {
      incrementStoredQuota();
      renderReport(window.RBVIVAuditorCore.evaluateDomSnapshot({
        url: window.location.href,
        hasHtmlLang: true,
        missingAltCount: 1,
        unnamedButtons: 1,
        hasProductOrBusinessJsonLd: false,
        hasUcpLink: false,
        unlabeledChatWidgets: 0,
        durationMs: 19
      }));
      return;
    }

    extApi.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs && tabs[0];
      if (!tab || !tab.id) {
        renderReport(window.RBVIVAuditorCore.SAMPLE_STOREFRONT_REPORT);
        return;
      }
      extApi.tabs.sendMessage(tab.id, { type: 'RBVIV_COLLECT_DOM_SNAPSHOT' }, (snapshot) => {
        incrementStoredQuota();
        if (!snapshot) {
          renderReport(window.RBVIVAuditorCore.SAMPLE_STOREFRONT_REPORT);
          return;
        }
        const report = window.RBVIVAuditorCore.evaluateDomSnapshot(snapshot);
        renderReport(report);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    loadStoredQuota();
    // Zero Cold Blank Screen: render sample storefront scorecard immediately in <1s
    renderReport(window.RBVIVAuditorCore.SAMPLE_STOREFRONT_REPORT);

    document.getElementById('btn-sample-audit').addEventListener('click', () => {
      activeFilter = 'ALL';
      renderReport(window.RBVIVAuditorCore.SAMPLE_STOREFRONT_REPORT);
      showToast('Loaded instant <1s sample storefront scorecard!');
    });

    document.getElementById('btn-scan-active').addEventListener('click', () => {
      scanActivePage();
    });

    document.getElementById('btn-copy-all-fixes').addEventListener('click', () => {
      const combined = activeReport.findings.map((f) => '/* ' + f.id + ': ' + f.title + ' */\n' + f.fixSnippet).join('\n\n');
      copyText(combined || '/* All checks passing */');
    });

    document.querySelectorAll('.pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.getAttribute('data-filter') || 'ALL';
        renderFindings(activeReport);
      });
    });
  });
})();
