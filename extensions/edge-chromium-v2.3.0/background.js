// RBVIV Storefront Auditor v2.3.1 — Minimal MV3 Service Worker / Background Script
(function () {
  'use strict';

  const extApi = typeof browser !== 'undefined' ? browser : (typeof chrome !== 'undefined' ? chrome : null);
  if (!extApi || !extApi.runtime) {
    return;
  }

  extApi.runtime.onInstalled.addListener(() => {
    if (extApi.storage && extApi.storage.local) {
      extApi.storage.local.get(['rbvivFreeAuditsUsed'], (res) => {
        if (!res || typeof res.rbvivFreeAuditsUsed !== 'number') {
          extApi.storage.local.set({ rbvivFreeAuditsUsed: 0, rbvivVersion: '2.3.1' });
        }
      });
    }
  });
})();
