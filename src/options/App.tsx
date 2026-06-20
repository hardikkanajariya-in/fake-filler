import { useState, useEffect } from 'react';
import type { Settings } from '@/types';
import { DEFAULT_SETTINGS } from '@/types';
import { getSettings, saveSettings } from '@/storage';

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <label className="flex items-center justify-between py-3 cursor-pointer group">
      <div>
        <span className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">{label}</span>
        {description && <p className="text-xs text-slate-500 mt-0.5">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors ${checked ? 'bg-brand-600' : 'bg-surface-600'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`}
        />
      </button>
    </label>
  );
}

function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
  description,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  description?: string;
}) {
  return (
    <div className="py-3">
      <label className="block text-sm font-medium text-slate-200 mb-1">{label}</label>
      {description && <p className="text-xs text-slate-500 mb-2">{description}</p>}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="w-full px-3 py-2 rounded-lg bg-surface-700 border border-surface-600 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function App() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getSettings().then(setSettings);
  }, []);

  const update = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = async () => {
    await saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS);
    setSaved(false);
  };

  return (
    <div className="min-h-screen bg-surface-900">
      <div className="max-w-2xl mx-auto px-6 py-10">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold shadow-lg shadow-brand-500/30">
              SF
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Settings</h1>
              <p className="text-sm text-slate-400">Configure Smart Fake Filler behavior</p>
            </div>
          </div>
        </header>

        <div className="space-y-6">
          <section className="bg-surface-800 rounded-xl border border-surface-600/50 p-5">
            <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">Data Generation</h2>

            <SelectField
              label="Country Mode"
              description="Controls names, addresses, and phone number formats"
              value={settings.countryMode}
              onChange={(v) => update('countryMode', v)}
              options={[
                { value: 'india', label: 'India Mode' },
                { value: 'usa', label: 'USA Mode' },
                { value: 'global', label: 'Random Global Mode' },
              ]}
            />

            <SelectField
              label="Temp Email Provider"
              description="Domain used for generated email addresses"
              value={settings.tempEmailProvider}
              onChange={(v) => update('tempEmailProvider', v)}
              options={[
                { value: 'example.com', label: 'example.com' },
                { value: 'yopmail.com', label: 'yopmail.com' },
                { value: 'mailinator.com', label: 'mailinator.com' },
              ]}
            />

            <div className="py-3">
              <label className="block text-sm font-medium text-slate-200 mb-1">Default Password</label>
              <p className="text-xs text-slate-500 mb-2">Used for password and confirm password fields</p>
              <input
                type="text"
                value={settings.defaultPassword}
                onChange={(e) => update('defaultPassword', e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-surface-700 border border-surface-600 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/50"
              />
            </div>

            <SelectField
              label="Smart Detection Aggressiveness"
              description="Higher aggressiveness fills more fields with lower confidence matches"
              value={settings.aggressiveness}
              onChange={(v) => update('aggressiveness', v)}
              options={[
                { value: 'low', label: 'Low (strict matching)' },
                { value: 'medium', label: 'Medium (balanced)' },
                { value: 'high', label: 'High (aggressive)' },
              ]}
            />
          </section>

          <section className="bg-surface-800 rounded-xl border border-surface-600/50 p-5">
            <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">Automation</h2>

            <Toggle
              label="Auto Fill On Page Load"
              description="Automatically fill forms when a page loads"
              checked={settings.autoFillOnPageLoad}
              onChange={(v) => update('autoFillOnPageLoad', v)}
            />

            <Toggle
              label="Auto Accept Checkboxes"
              description="Check terms, consent, and newsletter boxes automatically"
              checked={settings.autoAcceptCheckboxes}
              onChange={(v) => update('autoAcceptCheckboxes', v)}
            />

            <Toggle
              label="Auto Select Dropdowns"
              description="Automatically pick valid dropdown options"
              checked={settings.autoSelectDropdowns}
              onChange={(v) => update('autoSelectDropdowns', v)}
            />
          </section>

          <section className="bg-surface-800 rounded-xl border border-surface-600/50 p-5">
            <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">Appearance</h2>

            <SelectField
              label="Theme"
              value={settings.theme}
              onChange={(v) => update('theme', v)}
              options={[
                { value: 'dark', label: 'Dark' },
                { value: 'light', label: 'Light' },
                { value: 'system', label: 'System' },
              ]}
            />
          </section>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSave}
              className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 text-white font-medium text-sm transition-all shadow-lg shadow-brand-600/25"
            >
              Save Settings
            </button>
            <button
              onClick={handleReset}
              className="px-6 py-2.5 rounded-lg bg-surface-700 hover:bg-surface-600 text-slate-300 font-medium text-sm transition-all border border-surface-600/50"
            >
              Reset to Defaults
            </button>
            {saved && <span className="text-sm text-green-400 animate-fade-in">Saved!</span>}
          </div>
        </div>

        <footer className="mt-10 pt-6 border-t border-surface-700/50 text-center">
          <p className="text-xs text-slate-600">
            Smart Fake Filler v1.0.0 — All data generated locally. No analytics. No tracking. No network calls.
          </p>
        </footer>
      </div>
    </div>
  );
}
