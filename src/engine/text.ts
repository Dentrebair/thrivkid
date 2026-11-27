import type { LanguageLevel, LanguageLevels, TeachingText } from "./types";

const LEVEL_KEYS = ["level1", "level2", "level3", "level4"] as const;

/**
 * Pick the sentence for the parent's language level.
 * Falls back to the nearest lower level that exists, ending at level1.
 * Returns the stored string untouched — never edits grammar or punctuation.
 */
export function resolveText(text: TeachingText, level: LanguageLevel): string {
  if (typeof text === "string") return text;
  for (let i = level - 1; i >= 0; i--) {
    const value = text[LEVEL_KEYS[i] as keyof LanguageLevels];
    if (value) return value;
  }
  return text.level1;
}

/** Split `sentence` around the first whole-word match of `word` (case-insensitive). */
export function splitOnWord(sentence: string, word: string): [string, string, string] | null {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = new RegExp(`\\b${escaped}\\b`, "i").exec(sentence);
  if (!match) return null;
  const start = match.index;
  const end = start + match[0].length;
  return [sentence.slice(0, start), sentence.slice(start, end), sentence.slice(end)];
}
