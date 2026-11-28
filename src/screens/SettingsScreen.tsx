import { items } from "../content";
import { resolveText } from "../engine/text";
import type { LanguageLevel } from "../engine/types";
import { navigate } from "../router";
import { useSettings } from "../settings";

const LEVELS: { level: LanguageLevel; name: string }[] = [
  { level: 1, name: "Minimal" },
  { level: 2, name: "Simple" },
  { level: 3, name: "Natural" },
];

const PRACTICE_LENGTHS = [5, 10, 20];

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
        <label className={`option${settings.shuffle ? " on" : ""}`}>
          <input type="checkbox" checked={settings.shuffle} onChange={(e) => update({ shuffle: e.target.checked })} />
          <span className="option-name">Shuffle items in a category</span>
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
