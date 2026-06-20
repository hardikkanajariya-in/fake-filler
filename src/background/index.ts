import type { ExtensionMessage } from '@/types';
import { fillActiveTab, sendTabMessage } from '@/services/messaging';

chrome.runtime.onMessage.addListener((message: ExtensionMessage, _sender, sendResponse) => {
  if (message.action === 'GET_STATUS') {
    sendResponse({ ready: true });
    return true;
  }
  return false;
});

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.id) return;
  if (tab.url?.startsWith('chrome://') || tab.url?.startsWith('chrome-extension://')) return;

  try {
    await sendTabMessage(tab.id, 'FILL_FORM');
  } catch (err) {
    console.error('Smart Fake Filler:', err);
  }
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (!tab?.id) return;

  try {
    switch (info.menuItemId) {
      case 'sff-generate-identity':
        await sendTabMessage(tab.id, 'GENERATE_IDENTITY');
        await fillActiveTab();
        break;
      case 'sff-clear-form':
        await sendTabMessage(tab.id, 'CLEAR_FORM');
        break;
      case 'sff-settings':
        chrome.runtime.openOptionsPage();
        break;
    }
  } catch (err) {
    console.error('Smart Fake Filler:', err);
  }
});

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: 'sff-generate-identity',
      title: 'Generate New Identity & Fill',
      contexts: ['action'],
    });
    chrome.contextMenus.create({
      id: 'sff-clear-form',
      title: 'Clear Form',
      contexts: ['action'],
    });
    chrome.contextMenus.create({
      id: 'sff-settings',
      title: 'Settings',
      contexts: ['action'],
    });
  });
});
