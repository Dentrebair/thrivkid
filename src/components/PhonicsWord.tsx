import type { Syllable } from "../content/phonics";

/** What is being said right now: a syllable, or one letter group inside it. */
export interface PhonicsMark {
  syllable?: number;
  grapheme?: number;
}

/**
 * The word split into syllables (car · rot), each a button: tapping one says its sounds one at
 * a time, then the syllable. Inside a syllable the letters that make one sound sit together
 * (c · ar), and a silent letter is drawn faint. The syllable or letters being said are lit.
 */
export function PhonicsWord({
  syllables,
  capitals,
  mark,
  onSyllable,
}: {
  syllables: Syllable[];
  capitals: boolean;
  mark?: PhonicsMark;
  onSyllable: (index: number) => void;
}) {
  const shown = (s: string) => (capitals ? s.toUpperCase() : s);
  return (
    <span className="phonics">
      {syllables.map((syl, i) => (
        <button
          key={i}
          type="button"
          className={`syllable${mark?.syllable === i ? " lit" : ""}`}
          onClick={() => onSyllable(i)}
          aria-label={`Sounds in ${syl.text}`}
        >
          {syl.graphemes.map((g, j) => (
            <span
              key={j}
              className={`grapheme${g.sound === null ? " silent" : ""}${mark?.syllable === i && mark.grapheme === j ? " lit" : ""}`}
            >
              {j === 0 ? <FirstLetter text={shown(g.letters)} /> : shown(g.letters)}
            </span>
          ))}
        </button>
      ))}
    </span>
  );
}

/** The text with its first letter in red (Write it: the start of the word and of each syllable). */
export function FirstLetter({ text }: { text: string }) {
  return (
    <>
      <span className="first-letter">{text.slice(0, 1)}</span>
      {text.slice(1)}
    </>
  );
}
