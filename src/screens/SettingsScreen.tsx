import { items } from "../content";
import { resolveText } from "../engine/text";
import type { LanguageLevel } from "../engine/types";
import { listeningSupported } from "../engine/listen";
import { speechSupported } from "../engine/speech";
import { navigate } from "../router";
import { useSettings } from "../settings";

const LEVELS: { level: LanguageLevel; name: string }[] = [
  { level: 1, name: "Minimal" },
  { level: 2, name: "Simple" },
  { level: 3, name: "Natural" },
];

const PRACTICE_LENGTHS = [5, 10, 20];
const SPELLING_EXTRAS = [0, 2, 4];

/** Example sentence for each level, taken from the real potato content. */
function exampleFor(level: LanguageLevel): string {
  const potato = items.find((i) => i.id === "potato");
  const answer = potato?.kind === "recognition" ? potato.learningSteps[1]?.answer : undefined;
  return answer ? resolveText(answer, level) : "";
}

export function SettingsScreen() {
  const { settings, update, reset } = useSettings();

  return (
    <main className="page page-narrow">
      <header className="page-header">
        <button type="button" className="link-btn" onClick={() => navigate("/")}>
          ‹ Home
        </button>
        <h1 className="page-title">Parent settings</h1>
      </header>

      <fieldset className="setting">
        <legend>Language level</legend>
        {LEVELS.map(({ level, name }) => (
          <label key={level} className={`option${settings.languageLevel === level ? " on" : ""}`}>
            <input
              type="radio"
              name="level"
              checked={settings.languageLevel === level}
              onChange={() => update({ languageLevel: level })}
            />
            <span className="option-name">
              Level {level}: {name}
              {level === 1 && <span className="option-default"> (default)</span>}
            </span>
            <span className="option-example">{exampleFor(level)}</span>
          </label>
        ))}
        <p className="hint">Lessons without a fuller sentence keep their minimal one.</p>
      </fieldset>

      <fieldset className="setting">
        <legend>Lesson order</legend>
        <label className={`option${settings.shuffleOnOpen ? " on" : ""}`}>
          <input type="checkbox" checked={settings.shuffleOnOpen} onChange={(e) => update({ shuffleOnOpen: e.target.checked })} />
          <span className="option-name">New order each time the app opens</span>
        </label>
      </fieldset>

      <fieldset className="setting">
        <legend>Parent guide</legend>
        <label className={`option${settings.showGuide ? " on" : ""}`}>
          <input type="checkbox" checked={settings.showGuide} onChange={(e) => update({ showGuide: e.target.checked })} />
          <span className="option-name">Show the guide before each lesson</span>
        </label>
        <p className="hint">The child sees only the picture. The guide shows you what to ask. The ? button in a lesson always opens it.</p>
      </fieldset>

      <fieldset className="setting">
        <legend>Random practice length</legend>
        <div className="chips">
          {PRACTICE_LENGTHS.map((n) => (
            <button
              key={n}
              type="button"
              className={`chip${settings.practiceLength === n ? " on" : ""}`}
              aria-pressed={settings.practiceLength === n}
              onClick={() => update({ practiceLength: n })}
            >
              {n}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="setting">
        <legend>Spelling</legend>
        <p className="setting-label">Extra letters on the tiles</p>
        <div className="chips">
          {SPELLING_EXTRAS.map((n) => (
            <button
              key={n}
              type="button"
              className={`chip${settings.spellingExtras === n ? " on" : ""}`}
              aria-pressed={settings.spellingExtras === n}
              onClick={() => update({ spellingExtras: n })}
            >
              {n === 0 ? "None" : n}
            </button>
          ))}
        </div>
        <p className="setting-label">Steps</p>
        <div className="chips">
          {(
            [
              ["both", "Build it from tiles, then type it"],
              ["type", "Type it only (a quick test)"],
            ] as const
          ).map(([value, name]) => (
            <button
              key={value}
              type="button"
              className={`chip${settings.spellingSteps === value ? " on" : ""}`}
              aria-pressed={settings.spellingSteps === value}
              onClick={() => update({ spellingSteps: value })}
            >
              {name}
            </button>
          ))}
        </div>
        <label className={`option${settings.spellingVoice ? " on" : ""}`}>
          <input type="checkbox" checked={settings.spellingVoice} onChange={(e) => update({ spellingVoice: e.target.checked })} />
          <span className="option-name">Say each letter and the word</span>
        </label>
        <label className={`option${settings.spellingCapitals ? " on" : ""}`}>
          <input type="checkbox" checked={settings.spellingCapitals} onChange={(e) => update({ spellingCapitals: e.target.checked })} />
          <span className="option-name">Use capital letters</span>
        </label>
        <p className="hint">
          {speechSupported
            ? "The voice is the phone's own. A real keyboard works in both steps."
            : "This browser has no voice, so spelling stays silent. A real keyboard always works."}
        </p>
        <label className={`option${settings.spellingSayFirst ? " on" : ""}`}>
          <input type="checkbox" checked={settings.spellingSayFirst} onChange={(e) => update({ spellingSayFirst: e.target.checked })} />
          <span className="option-name">Say each letter before typing it</span>
        </label>
        <p className="hint">
          {!listeningSupported
            ? "This browser cannot listen. Open the app in Safari on iPhone, or in Chrome."
            : settings.spellingSayFirst
              ? "On the type step a microphone button appears under the boxes. While it says Listening, each box opens only after the app hears that letter. Tap it to Not listening while you talk, or when the child spells alone: then typing works as usual. Needs internet: Safari and Chrome send the sound to Apple or Google to recognise it."
              : "Off: the app never listens."}
        </p>
        <button type="button" className="link-btn" onClick={() => navigate("/my-words")}>
          My spelling words ›
        </button>
      </fieldset>

      <div className="settings-footer">
        <button type="button" className="link-btn" onClick={reset}>
          Reset to defaults
        </button>
        <button type="button" className="link-btn" onClick={() => navigate("/credits")}>
          Photo credits
        </button>
      </div>
    </main>
  );
}
