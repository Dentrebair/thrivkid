import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { LanguageLevel } from "./engine/types";

export interface Settings {
  /** 1 Minimal (default) · 2 Simple · 3 Natural */
  languageLevel: LanguageLevel;
  shuffle: boolean;
  practiceLength: number;
  /** Show the parent guide (one worked example) before each category's lesson. */
  showGuide: boolean;
}

export const DEFAULT_SETTINGS: Settings = { languageLevel: 1, shuffle: false, practiceLength: 10, showGuide: true };

const STORAGE_KEY = "visual-learning.settings.v1";

function load(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

interface SettingsContextValue {
  settings: Settings;
  update: (patch: Partial<Settings>) => void;
  reset: () => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      /* private mode: settings last for this session only */
    }
  }, [settings]);

  const update = useCallback((patch: Partial<Settings>) => setSettings((s) => ({ ...s, ...patch })), []);
  const reset = useCallback(() => setSettings(DEFAULT_SETTINGS), []);

  return <SettingsContext.Provider value={{ settings, update, reset }}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside SettingsProvider");
  return ctx;
}
