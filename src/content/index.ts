import type { ExtensionMessage, FillResult } from '@/types';
import { getSettings, getIdentity, saveIdentity } from '@/storage';
import { createIdentity } from '@/generators/identity';
import { fillForm, clearForm } from '@/services/formFiller';
import { showToast } from '@/services/notification';

async function ensureIdentity(regenerate = false) {
  const settings = await getSettings();
  let identity = await getIdentity();

  if (!identity || regenerate) {
    identity = createIdentity(settings, Date.now());
    await saveIdentity(identity);
  }

  return { identity, settings };
}

async function handleFill(regenerate = false): Promise<FillResult> {
  const { identity, settings } = await ensureIdentity(regenerate);
  const fieldsFilled = fillForm(identity, settings);
  showToast('Form Filled Successfully', fieldsFilled);
  return { success: true, fieldsFilled, message: 'Form Filled Successfully' };
}

async function handleClear(): Promise<FillResult> {
  const fieldsFilled = clearForm();
  return { success: true, fieldsFilled, message: 'Form Cleared' };
}

async function handleGenerateIdentity(): Promise<FillResult> {
  const settings = await getSettings();
  const identity = createIdentity(settings, Date.now());
  await saveIdentity(identity);
  return { success: true, fieldsFilled: 0, message: 'New identity generated' };
}

chrome.runtime.onMessage.addListener((message: ExtensionMessage, _sender, sendResponse) => {
  if (message.action === 'PING' || message.action === 'GET_STATUS') {
    sendResponse({ ready: true });
    return true;
  }

  const respond = async () => {
    switch (message.action) {
      case 'FILL_FORM':
        return handleFill(false);
      case 'CLEAR_FORM':
        return handleClear();
      case 'GENERATE_IDENTITY':
        return handleGenerateIdentity();
      default:
        return { success: false, fieldsFilled: 0, message: 'Unknown action' };
    }
  };

  respond().then(sendResponse);
  return true;
});

async function initAutoFill() {
  const settings = await getSettings();
  if (settings.autoFillOnPageLoad) {
    setTimeout(() => handleFill(false), 500);
  }
}

initAutoFill();

const observer = new MutationObserver(() => {
  // re-attach for multi-step forms - content script stays loaded
});

observer.observe(document.documentElement, { childList: true, subtree: true });

export { handleFill, handleClear, handleGenerateIdentity };
