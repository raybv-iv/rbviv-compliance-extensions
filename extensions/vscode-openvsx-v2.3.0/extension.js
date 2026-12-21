'use strict';

const vscode = require('vscode');
const { SAMPLE_REPORT, auditSourceText } = require('./src/auditorCore');
const { buildWebviewHtml } = require('./src/webviewPanel');

const STATE_KEY = 'rbvivFreeAuditsUsedV230';

function activate(context) {
  let activePanel = null;

  function openOrUpdate(report) {
    const used = Number(context.globalState.get(STATE_KEY, 0));
    if (!activePanel) {
      activePanel = vscode.window.createWebviewPanel(
        'rbvivComplianceScorecard',
        'RBVIV Storefront Auditor v2.3.1',
        vscode.ViewColumn.Beside,
        { enableScripts: true }
      );
      activePanel.onDidDispose(() => {
        activePanel = null;
      });
      activePanel.webview.onDidReceiveMessage(async (msg) => {
        if (msg.type === 'copyFix' && msg.snippet) {
          await vscode.env.clipboard.writeText(msg.snippet);
          vscode.window.showInformationMessage('Copied ready-to-paste fix to clipboard.');
        } else if (msg.type === 'loadSample') {
          openOrUpdate(SAMPLE_REPORT);
        } else if (msg.type === 'scanActive') {
          vscode.commands.executeCommand('rbvivAuditor.scanWorkspace');
        }
      });
    }
    activePanel.webview.html = buildWebviewHtml(report, used);
  }

  context.subscriptions.push(
    vscode.commands.registerCommand('rbvivAuditor.openScorecard', () => {
      // Zero Cold Blank Screen: open immediately with interactive <1s sample report
      openOrUpdate(SAMPLE_REPORT);
    }),
    vscode.commands.registerCommand('rbvivAuditor.trySampleAudit', () => {
      openOrUpdate(SAMPLE_REPORT);
    }),
    vscode.commands.registerCommand('rbvivAuditor.scanWorkspace', async () => {
      const used = Number(context.globalState.get(STATE_KEY, 0));
      if (used >= 3) {
        vscode.window.showWarningMessage(
          'Free Preview: 3 of 3 Local Audits Used. Unlock unlimited CI/CD & batch audits via Base USDC x402 or Apify.'
        );
        openOrUpdate(SAMPLE_REPORT);
        return;
      }
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        openOrUpdate(SAMPLE_REPORT);
        return;
      }
      await context.globalState.update(STATE_KEY, used + 1);
      const report = auditSourceText(editor.document.getText(), editor.document.fileName);
      openOrUpdate(report);
    })
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
