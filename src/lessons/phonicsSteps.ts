import type { PhonicsMark } from "../components/PhonicsWord";
import { soundClip, spokenSyllable, syllableClip, wordClip, type Syllable } from "../content/phonics";
import type { Step } from "../engine/clips";

/*
 * What the syllables-and-sounds voice says, shared by Write it and Spelling.
 * Gaps between clips: each clip already starts and ends with about 0.45 s of silence in all
 * (0.18 s before, 0.27 s after), so 100 ms here makes about half a second of quiet between
 * syllables and between single sounds, as the user asked (2026-12-20).
 */
export const REPEAT_MS = 100;
const SOUND_GAP_MS = 100;

/** What the phone's voice says for a syllable that is not recorded yet (see spokenSyllable). */
const fallbackFor = (word: string, syllables: Syllable[], s: Syllable) => (syllables.length === 1 ? word : spokenSyllable(s));

/** The word, each syllable with a short gap after it, then the word again. */
export function wholeWordSteps(word: string, syllables: Syllable[]): Step<PhonicsMark>[] {
  return [
    { clip: wordClip(word), fallback: word, mark: {} },
    { pause: 700, mark: {} },
    ...syllables.flatMap((s, i): Step<PhonicsMark>[] => [
      { clip: syllableClip(word, i), fallback: fallbackFor(word, syllables, s), mark: { syllable: i } },
      { pause: REPEAT_MS, mark: { syllable: i } },
    ]),
    { clip: wordClip(word), fallback: word, mark: {} },
  ];
}

/** One syllable: its sounds one at a time, then the syllable. */
export function syllableSteps(word: string, syllables: Syllable[], i: number): Step<PhonicsMark>[] {
  const syllable = syllables[i];
  return [
    ...syllable.graphemes.flatMap((g, j): Step<PhonicsMark>[] =>
      g.sound === null
        ? []
        : [
            { clip: soundClip(g.sound), mark: { syllable: i, grapheme: j } },
            { pause: SOUND_GAP_MS, mark: { syllable: i } },
          ],
    ),
    { clip: syllableClip(word, i), fallback: fallbackFor(word, syllables, syllable), mark: { syllable: i } },
    { pause: REPEAT_MS, mark: { syllable: i } },
  ];
}
