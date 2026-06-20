import type { ExtensionMessage, FillResult } from '@/types';

async function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function ensureContentScript(tabId: number): Promise<void> {
  for (let attempt = 0; attempt < 12; attempt++) {
    try {
      const response = await chrome.tabs.sendMessage(tabId, { action: 'PING' } satisfies ExtensionMessage);
      if (response?.ready) return;
    } catch {
      // not injected yet
    }

    try {
      await chrome.scripting.executeScript({
        target: { tabId, allFrames: true },
        files: ['content/index.js'],
      });
    } catch {
      // may already be injected via manifest
    }

    await delay(50 + attempt * 25);
  }

  throw new Error('Could not connect to page. Refresh the tab and try again.');
}

export async function sendTabMessage(
  tabId: number,
  action: ExtensionMessage['action']
): Promise<FillResult> {
  await ensureContentScript(tabId);
  return chrome.tabs.sendMessage(tabId, { action });
}

export async function fillActiveTab(): Promise<FillResult> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) throw new Error('No active tab');
  if (tab.url?.startsWith('chrome://') || tab.url?.startsWith('chrome-extension://')) {
    throw new Error('Cannot fill forms on this page');
  }
  return sendTabMessage(tab.id, 'FILL_FORM');
}
