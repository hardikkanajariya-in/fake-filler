import type { Settings, Identity } from '@/types';
import { DEFAULT_SETTINGS } from '@/types';

const SETTINGS_KEY = 'sff_settings';
const IDENTITY_KEY = 'sff_identity';

export async function getSettings(): Promise<Settings> {
  const result = await chrome.storage.sync.get(SETTINGS_KEY);
  return { ...DEFAULT_SETTINGS, ...(result[SETTINGS_KEY] as Partial<Settings> | undefined) };
}

export async function saveSettings(settings: Settings): Promise<void> {
  await chrome.storage.sync.set({ [SETTINGS_KEY]: settings });
}

export async function getIdentity(): Promise<Identity | null> {
  const result = await chrome.storage.local.get(IDENTITY_KEY);
  return (result[IDENTITY_KEY] as Identity | undefined) ?? null;
}

export async function saveIdentity(identity: Identity): Promise<void> {
  await chrome.storage.local.set({ [IDENTITY_KEY]: identity });
}

export async function clearIdentity(): Promise<void> {
  await chrome.storage.local.remove(IDENTITY_KEY);
}

export function onSettingsChanged(callback: (settings: Settings) => void): () => void {
  const listener = (
    changes: { [key: string]: chrome.storage.StorageChange },
    areaName: string
  ) => {
    if (areaName === 'sync' && changes[SETTINGS_KEY]) {
      callback({ ...DEFAULT_SETTINGS, ...changes[SETTINGS_KEY].newValue });
    }
  };
  chrome.storage.onChanged.addListener(listener);
  return () => chrome.storage.onChanged.removeListener(listener);
}
