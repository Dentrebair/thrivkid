import { useState } from "react";
import { categoriesForMode, itemsForModes, modes } from "../content";
import { shuffle } from "../engine/shuffle";
import { navigate } from "../router";
import { useSettings } from "../settings";
import { LessonPlayer } from "./LessonPlayer";

export function PracticeSetup() {
  const [selected, setSelected] = useState<string[]>(() => modes.map((m) => m.id));
  const { settings } = useSettings();
  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const available = itemsForModes(selected).length;

  return (
    <main className="page">
      <header className="page-header">
        <button type="button" className="link-btn" onClick={() => navigate("/")}>
          ‹ Home
        </button>
        <h1 className="page-title">Random Practice</h1>
      </header>

      <div className="chips">
        {modes
          .filter((m) => categoriesForMode(m.id).length > 0)
          .map((m) => (
            <button
              key={m.id}
              type="button"
              className={`chip${selected.includes(m.id) ? " on" : ""}`}
              aria-pressed={selected.includes(m.id)}
              onClick={() => toggle(m.id)}
            >
              {m.title}
            </button>
          ))}
      </div>

      <p className="hint">
        {Math.min(settings.practiceLength, available)} random lessons from {available}. Change the number in Parent settings.
      </p>

      <button
        type="button"
        className="btn btn-primary btn-wide"
        disabled={available === 0}
        onClick={() => navigate(`/practice/run?modes=${selected.join(",")}`)}
      >
        Start
      </button>
    </main>
  );
}

export function PracticeRun({ modeIds }: { modeIds: string[] }) {
  const { settings } = useSettings();
  const build = () => shuffle(itemsForModes(modeIds)).slice(0, settings.practiceLength);
  const [run, setRun] = useState(() => ({ key: 0, items: build() }));

  return (
    <LessonPlayer
      key={run.key}
      title="Practice"
      items={run.items}
      onClose={() => navigate("/practice")}
      onRestart={() => setRun((r) => ({ key: r.key + 1, items: build() }))}
    />
  );
}
