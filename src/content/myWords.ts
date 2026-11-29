import type { Media, SpellingItem } from "../engine/types";

/**
 * The parent's own spelling words, kept on this device only (no account, nothing uploaded).
 * Clearing the browser's site data removes them.
 */
export const MY_WORDS = "my-words";
const KEY = "visual-learning.my-words.v1";

export interface MyWord {
  word: string;
  image?: Media;
}

/** Lowercase a–z only: what the letter tiles can build. */
export const cleanWord = (raw: string) => raw.toLowerCase().replace(/[^a-z]/g, "").slice(0, 14);

export function loadMyWords(): MyWord[] {
  try {
    const raw = typeof localStorage === "undefined" ? null : localStorage.getItem(KEY);
    const list = raw ? (JSON.parse(raw) as MyWord[]) : [];
    return Array.isArray(list) ? list.filter((w) => w && cleanWord(w.word) === w.word && w.word.length > 0) : [];
  } catch {
    return [];
  }
}

export function saveMyWords(list: MyWord[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* private mode: the list lasts for this visit only */
  }
}

export const myWordItems = (): SpellingItem[] =>
  loadMyWords().map((w) => ({ kind: "spelling", id: `${MY_WORDS}-${w.word}`, categoryId: MY_WORDS, word: w.word, image: w.image }));
