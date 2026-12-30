import { getCategory, itemsForCategory } from "../content";
import { usePrimaryKey } from "../engine/hooks";
import { listeningSupported } from "../engine/listen";
import type { LessonItem, Media } from "../engine/types";
import { useTeachingText } from "../lessons/shared";
import { useSettings, type Settings } from "../settings";
import { MediaView } from "./MediaView";
import { PrimaryButton } from "./LessonStage";

interface Row {
  /** What the parent does: say it aloud, or tap a button. */
  action: string;
  /** The words, exactly as the lesson stores them. */
  words?: string;
}

/**
 * For the parent, not the child: one worked example from the category (its first item),
 * so the parent knows what to ask while the child sees only the picture.
 */
export function ParentGuide({ categoryId, onClose, closeLabel }: { categoryId: string; onClose: () => void; closeLabel: string }) {
  const t = useTeachingText();
  const { settings } = useSettings();
  usePrimaryKey(onClose, { overlay: true });
  const category = getCategory(categoryId);
  const example = itemsForCategory(categoryId)[0];
  if (!example) return null;

  const { picture, rows, tip } = describe(example, t, settings);

  return (
    <div className="guide">
      <div className="guide-body">
        <h2 className="guide-title">How to teach {category?.title ?? "this lesson"}</h2>
        <p className="guide-tip">
          {tip ?? "For you, the parent: the child sees only the picture. Say the words out loud and wait for the child to answer. i shows the answer and hides it again; Next moves on."}
        </p>

        <div className="guide-example">
          {picture && (
            <div className="guide-picture">
              <MediaView media={picture} compact />
            </div>
          )}
          <ol className="guide-rows">
            {rows.map((r, i) => (
              <li key={i}>
                <span className="guide-action">{r.action}</span>
                {r.words && <span className="guide-words">{r.words}</span>}
              </li>
            ))}
          </ol>
        </div>
        <p className="hint">Every lesson in {category?.title ?? "this category"} works the same way. Tap ? in the lesson to see this again.</p>
      </div>
      <div className="stage-actions">
        <PrimaryButton onClick={onClose}>{closeLabel}</PrimaryButton>
      </div>
    </div>
  );
}

function describe(item: LessonItem, t: ReturnType<typeof useTeachingText>, settings: Settings): { picture?: Media; rows: Row[]; tip?: string } {
  switch (item.kind) {
    case "recognition":
      return {
        picture: item.image,
        rows: item.learningSteps.flatMap((s, i) => [
          { action: i === 0 ? "Ask" : "Tap Next, then ask", words: t(s.question) },
          { action: "Tap i to show the answer (tap i again to hide it)", words: t(s.answer) },
        ]),
      };
    case "spatial":
      return {
        picture: item.image,
        rows: [
          { action: "Ask", words: t(item.question) },
          { action: "Tap i to show the answer (tap i again to hide it)", words: t(item.answer) },
        ],
      };
    case "instruction": {
      const frames = Array.isArray(item.demonstration) ? item.demonstration : [];
      const phrases = frames.map((f) => (f.label ? t(f.label) : "")).filter(Boolean);
      return {
        picture: item.promptMedia?.[0],
        rows: [
          { action: "Say", words: t(item.command) },
          { action: "Let the child try it for real" },
          { action: "Tap i to show how it is done, then Next", words: phrases.length ? phrases.join(" → ") : t(item.command) },
        ],
      };
    }
    case "sequence":
      return {
        picture: item.promptMedia?.[0],
        rows: [
          { action: "Say", words: t(item.command) },
          { action: "Let the child try it for real" },
          { action: "Tap i to show how it is done, then Next Step for each step", words: item.steps.map(t).join(" → ") },
        ],
      };
    case "odd-one-out":
      return {
        picture: item.same[0],
        tip: "For you, the parent: the app asks the question out loud and the child taps a picture. A wrong tap changes nothing on the screen; the app just asks again. The app never gives the answer: Next stays greyed out until the child finds the different one. It is in a new place every time.",
        rows: [
          { action: "The app asks", words: t(item.question) },
          { action: "The child taps the different picture. It is outlined and named", words: t(item.answer) },
          { action: "Then tap Next" },
        ],
      };
    case "writing": {
      const w = settings.spellingCapitals ? item.word.toUpperCase() : item.word;
      return {
        picture: item.image,
        tip: "For you, the parent: the child writes the word on paper. Next stays greyed out for the first 7 seconds, so there is time to write. If the child needs help, i shows the word; tap i again to hide it. The speaker says the word slowly. The three-block button splits the word into syllables and says each one. Tap a syllable to hear its sounds one at a time. Let the child listen first, praise any try that is close, and keep it to 3 to 5 minutes.",
        rows: [
          { action: "Show the picture. The child writes the word" },
          { action: "Needs help? Tap i to show the word, i again to hide it", words: w },
          { action: "Tap the three blocks: the child hears the word, then each syllable. Then the child says it" },
          { action: "Tap a syllable to hear its sounds one at a time" },
          { action: "When it is written, tap Next" },
        ],
      };
    }
    case "spelling": {
      const w = settings.spellingCapitals ? item.word.toUpperCase() : item.word;
      const from = item.image ? "Show the picture" : "The phone says the word";
      return {
        picture: item.image,
        tip: "For you, the parent: let the child place the letters. Only the right next letter stays; a wrong one just wiggles. Next stays greyed out until the whole word is spelled, then works straight away. The speaker says the word again.",
        rows: [
          ...(settings.spellingSteps === "both"
            ? [
                { action: `${from}. Build it: the child picks the right letters from the mixed tiles` },
                { action: "Tap Next. Type it: only the empty boxes; the child types on the phone or computer keyboard (tap the boxes if the phone keyboard is closed)" },
              ]
            : [{ action: `${from}. Type it: only the empty boxes; the child types on the phone or computer keyboard (tap the boxes if the phone keyboard is closed)` }]),
          ...(settings.spellingSayFirst && listeningSupported
            ? [{ action: "Say first: with the microphone on Listening, each box opens after the child says the letter. Tap it to Not listening while you talk" }]
            : []),
          { action: "Three blocks: the word fills in as each syllable is said. The letter tiles and keyboard step away while the child listens. Tap Next any time" },
          { action: "When the word is spelled, tap Next", words: w },
        ],
      };
    }
  }
}
