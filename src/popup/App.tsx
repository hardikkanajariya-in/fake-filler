import { useState, useEffect } from 'react';
import type { FillResult, Identity } from '@/types';
import { getIdentity } from '@/storage';

async function sendToActiveTab(action: 'FILL_FORM' | 'CLEAR_FORM' | 'GENERATE_IDENTITY'): Promise<FillResult> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) throw new Error('No active tab');

  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id, allFrames: true },
      files: ['content/index.js'],
    });
  } catch {
    // may already be injected
  }

  return chrome.tabs.sendMessage(tab.id, { action });
}

function IconFill() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  );
}

function IconRefresh() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  );
}

function IconClear() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  );
}

function IconSettings() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

export default function App() {
  const [loading, setLoading] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [identity, setIdentity] = useState<Identity | null>(null);

  useEffect(() => {
    getIdentity().then(setIdentity);
  }, []);

  const runAction = async (action: 'FILL_FORM' | 'CLEAR_FORM' | 'GENERATE_IDENTITY', label: string) => {
    setLoading(label);
    setStatus(null);
    try {
      const result = await sendToActiveTab(action);
      if (action === 'GENERATE_IDENTITY') {
        const id = await getIdentity();
        setIdentity(id);
      }
      setStatus(result.message + (result.fieldsFilled > 0 ? ` (${result.fieldsFilled} fields)` : ''));
    } catch (err) {
      setStatus(err instanceof Error ? err.message : 'Action failed. Try refreshing the page.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="w-[340px] bg-surface-900 p-5 animate-fade-in">
      <header className="mb-5">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-brand-500/30">
            SF
          </div>
          <div>
            <h1 className="text-base font-semibold text-white">Smart Fake Filler</h1>
            <p className="text-xs text-slate-400">One-click intelligent form filling</p>
          </div>
        </div>
      </header>

      {identity && (
        <div className="mb-4 p-3 rounded-lg bg-surface-800 border border-surface-600/50">
          <p className="text-xs text-slate-500 mb-1">Current Identity</p>
          <p className="text-sm font-medium text-slate-200">{identity.fullName}</p>
          <p className="text-xs text-slate-400 truncate">{identity.email}</p>
        </div>
      )}

      <div className="space-y-2.5">
        <button
          onClick={() => runAction('FILL_FORM', 'fill')}
          disabled={!!loading}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white font-medium text-sm transition-all shadow-lg shadow-brand-600/25 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <IconFill />
          {loading === 'fill' ? 'Filling...' : 'Fill Form'}
        </button>

        <button
          onClick={() => runAction('GENERATE_IDENTITY', 'generate')}
          disabled={!!loading}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-surface-700 hover:bg-surface-600 text-slate-200 font-medium text-sm transition-all border border-surface-600/50 disabled:opacity-50"
        >
          <IconRefresh />
          {loading === 'generate' ? 'Generating...' : 'Generate New Identity'}
        </button>

        <button
          onClick={() => runAction('CLEAR_FORM', 'clear')}
          disabled={!!loading}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-surface-700 hover:bg-surface-600 text-slate-200 font-medium text-sm transition-all border border-surface-600/50 disabled:opacity-50"
        >
          <IconClear />
          {loading === 'clear' ? 'Clearing...' : 'Clear Form'}
        </button>

        <button
          onClick={() => chrome.runtime.openOptionsPage()}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-surface-800 font-medium text-sm transition-all"
        >
          <IconSettings />
          Open Settings
        </button>
      </div>

      {status && (
        <div className="mt-4 p-3 rounded-lg bg-brand-900/30 border border-brand-700/30 text-xs text-brand-200 animate-slide-up">
          {status}
        </div>
      )}

      <footer className="mt-4 pt-3 border-t border-surface-700/50 text-center">
        <p className="text-[10px] text-slate-600">100% local · No tracking · No network calls</p>
      </footer>
    </div>
  );
}
