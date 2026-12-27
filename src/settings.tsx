import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { LanguageLevel } from "./engine/types";

export interface Settings {
  /** 1 Minimal (default) · 2 Simple · 3 Natural */
  languageLevel: LanguageLevel;
  /** A new random order in every folder each time the app is opened (kept while it stays open). */
  shuffleOnOpen: boolean;
  practiceLength: number;
  /** Show the parent guide (one worked example) before each category's lesson. */
  showGuide: boolean;
  /** Spelling: letters on the tiles that are not in the word (0 = only the word's letters). */
  spellingExtras: number;
  /** Spelling: the phone says each letter as it is placed, and the word when it is done. */
  spellingVoice: boolean;
  /** Spelling: CAPITAL letters instead of small ones. */
  spellingCapitals: boolean;
  /** Spelling: build it from tiles then type it, or type it only (a quick test). */
  spellingSteps: "both" | "type";
  /** Spelling, type step: the child says each letter before typing it (the app listens). */
  spellingSayFirst: boolean;
  /** The microphone button on the type step: listening now, or not (the parent is talking, or the child spells alone). */
  spellingListen: boolean;
  /**
   * Write it: syllables and sounds on for every word in the folder (the three-block button).
   * Never saved: it starts off each time a folder is opened (user request, 2026-12-27).
   */
  phonicsWrite: boolean;
  /** Spelling: the boxes grouped into syllables, with their sounds. Never saved, like phonicsWrite. */
  phonicsSpell: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  languageLevel: 1,
  shuffleOnOpen: true,
  practiceLength: 10,
  showGuide: true,
  spellingExtras: 2,
  spellingVoice: true,
  spellingCapitals: false,
  spellingSteps: "both",
  spellingSayFirst: false,
  spellingListen: true,
  phonicsWrite: false,
  phonicsSpell: false,
};

const STORAGE_KEY = "visual-learning.settings.v1";

function load(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const saved = { ...DEFAULT_SETTINGS, ...JSON.parse(raw), phonicsWrite: false, phonicsSpell: false };
    // Earlier versions had "shuffle" (off by default, reshuffled on every folder open).
    delete (saved as { shuffle?: boolean }).shuffle;
    // Earlier versions saved "all" / "picture".
    if (saved.spellingSteps !== "both" && saved.spellingSteps !== "type") saved.spellingSteps = saved.spellingSteps === "picture" ? "type" : "both";
    return saved;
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
      const { phonicsWrite: _w, phonicsSpell: _s, ...kept } = settings;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(kept));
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
