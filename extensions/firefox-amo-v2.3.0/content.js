// RBVIV Storefront Auditor v2.3.0 — Zero-Data-Retention Local DOM Snapshot Collector
(function () {
  'use strict';

  const extApi = typeof browser !== 'undefined' ? browser : (typeof chrome !== 'undefined' ? chrome : null);
  if (!extApi || !extApi.runtime || !extApi.runtime.onMessage) {
    return;
  }

  function collectSnapshot() {
    const t0 = performance.now();
    const htmlLang = (document.documentElement.getAttribute('lang') || '').trim();
    const imgs = Array.from(document.querySelectorAll('img'));
    const missingAltCount = imgs.filter((img) => !img.hasAttribute('alt')).length;

    const buttons = Array.from(document.querySelectorAll('button, [role="button"]'));
    const unnamedButtons = buttons.filter((btn) => {
      const txt = (btn.textContent || '').trim();
      const aria = (btn.getAttribute('aria-label') || '').trim();
      const labelledBy = (btn.getAttribute('aria-labelledby') || '').trim();
      return !txt && !aria && !labelledBy;
    }).length;

    const ldNodes = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
    const hasProductOrBusinessJsonLd = ldNodes.some((node) => {
      const raw = node.textContent || '';
      return raw.includes('Product') || raw.includes('LocalBusiness') || raw.includes('Offer');
    });

    const hasUcpLink = Boolean(
      document.querySelector('link[rel="ucp-manifest"], a[href*=".well-known/ucp"]')
    );

    const chatCandidates = Array.from(
      document.querySelectorAll('[id*="chat" i], [class*="chatbot" i], [data-chat-widget]')
    );
    const hasDisclosure = Boolean(document.querySelector('[data-ai-disclosure]'));
    const unlabeledChatWidgets = chatCandidates.length > 0 && !hasDisclosure ? chatCandidates.length : 0;

    return {
      url: window.location.href,
      hasHtmlLang: htmlLang.length >= 2,
      missingAltCount: missingAltCount,
      unnamedButtons: unnamedButtons,
      hasProductOrBusinessJsonLd: hasProductOrBusinessJsonLd,
      hasUcpLink: hasUcpLink,
      unlabeledChatWidgets: unlabeledChatWidgets,
      durationMs: Math.max(1, Math.round(performance.now() - t0))
    };
  }

  extApi.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg && msg.type === 'RBVIV_COLLECT_DOM_SNAPSHOT') {
      sendResponse(collectSnapshot());
      return true;
    }
    return false;
  });
})();
