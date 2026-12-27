import { useCallback, useEffect, useState } from "react";
import { getCategory } from "../content";
import { useFullscreen } from "../engine/hooks";
import type { LessonItem } from "../engine/types";
import { LessonEngine } from "../lessons/LessonEngine";
import { LessonStage, PrimaryButton, SecondaryButton } from "../components/LessonStage";
import { ParentGuide } from "../components/ParentGuide";
import { SkipGallery } from "../components/SkipGallery";
import { usePrimaryKey } from "../engine/hooks";
import { useSettings } from "../settings";

interface Props {
  title: string;
  items: LessonItem[];
  onClose: () => void;
  onRestart: () => void;
  /** A single-category lesson opens on that category's parent guide (if the setting is on). */
  guideFirst?: boolean;
}

const SKIP_BUTTON_ID = "skip-to";
const SKIP_PANEL_ID = "skip-to-panel";

/** Runs a list of items of any kind, one after another. Parent controls every step. */
export function LessonPlayer({ title, items: allItems, onClose, onRestart, guideFirst }: Props) {
  const { settings, update } = useSettings();
  // The syllables button starts off in every folder; tapping it turns it on for the folder.
  useEffect(() => update({ phonicsWrite: false, phonicsSpell: false }), [update]);
  // "Practise missed" narrows the run to the items the child needed help with.
  const [items, setItems] = useState(allItems);
  const [missed, setMissed] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(items.length === 0);
  const fullscreen = useFullscreen();

  const item = items[index];
  // Guide is opened before the first item, or any time from the ? button (for the current item's category).
  const [guide, setGuide] = useState<"start" | "help" | null>(guideFirst && settings.showGuide && item ? "start" : null);
  const isLast = index === items.length - 1;
  const finishLabel = isLast ? "Finish" : item && getCategory(item.categoryId)?.modeId === "learn" ? "Next Object" : "Next";

  // "Skip to": hidden until asked for; closes whenever the lesson moves to another object.
  const [skipOpen, setSkipOpen] = useState(false);
  const goTo = (i: number) => {
    setSkipOpen(false);
    setIndex(i);
  };
  const closeSkip = useCallback(() => {
    setSkipOpen(false);
    document.getElementById(SKIP_BUTTON_ID)?.focus({ preventScroll: true });
  }, []);
  const skipTo =
    items.length > 1
      ? {
          button: (
            <SecondaryButton
              id={SKIP_BUTTON_ID}
              onClick={() => (skipOpen ? closeSkip() : setSkipOpen(true))}
              expanded={skipOpen}
              controls={SKIP_PANEL_ID}
            >
              Skip to
            </SecondaryButton>
          ),
          panel: skipOpen ? <SkipGallery id={SKIP_PANEL_ID} items={items} current={index} onPick={goTo} onClose={closeSkip} /> : null,
        }
      : undefined;

  return (
    <main className="lesson">
      <header className="topbar">
        <button type="button" className="topbar-btn" onClick={onClose} aria-label="Close lesson">
          ✕
        </button>
        <h1 className="topbar-title">{title}</h1>
        <span className="topbar-count">{!done && items.length > 0 ? `${index + 1} / ${items.length}` : ""}</span>
        {!done && item && (
          <button
            type="button"
            className={`topbar-btn${guide ? " on" : ""}`}
            onClick={() => setGuide(guide ? null : "help")}
            aria-label="Parent guide"
            aria-pressed={!!guide}
          >
            ?
          </button>
        )}
        {fullscreen.supported && (
          <button type="button" className="topbar-btn" onClick={fullscreen.toggle} aria-label={fullscreen.active ? "Exit full screen" : "Full screen"}>
            {fullscreen.active ? "⤡" : "⤢"}
          </button>
        )}
      </header>

      {done ? (
        <DoneScreen
          empty={items.length === 0}
          missed={missed.length}
          onAgain={onRestart}
          onClose={onClose}
          onMissed={() => {
            setItems(items.filter((i) => missed.includes(i.id)));
            setMissed([]);
            setIndex(0);
            setDone(false);
          }}
        />
      ) : (
        <>
          {guide && (
            <ParentGuide categoryId={item.categoryId} onClose={() => setGuide(null)} closeLabel={guide === "start" ? "Start" : "Back to lesson"} />
          )}
          {/* Stays mounted under the guide so the lesson keeps its step. */}
          <div className="lesson-body" hidden={!!guide}>
            <LessonEngine
              key={`${index}-${item.id}`}
              item={item}
              hidden={!!guide}
              finishLabel={finishLabel}
              skipTo={skipTo}
              onFinish={() => (isLast ? setDone(true) : goTo(index + 1))}
              onMissed={() => setMissed((m) => (m.includes(item.id) ? m : [...m, item.id]))}
              onBack={index > 0 ? () => goTo(index - 1) : undefined}
            />
          </div>
        </>
      )}
    </main>
  );
}

function DoneScreen({
  empty,
  missed,
  onAgain,
  onClose,
  onMissed,
}: {
  empty: boolean;
  missed: number;
  onAgain: () => void;
  onClose: () => void;
  onMissed: () => void;
}) {
  usePrimaryKey(empty ? onClose : missed ? onMissed : onAgain);
  return (
    <LessonStage
      variant="answer"
      text={empty ? "No lessons yet" : "All done"}
      actions={
        empty ? (
          <PrimaryButton onClick={onClose}>Close</PrimaryButton>
        ) : (
          <>
            <SecondaryButton onClick={onClose}>Close</SecondaryButton>
            {missed > 0 ? (
              <>
                <SecondaryButton onClick={onAgain}>All again</SecondaryButton>
                <PrimaryButton onClick={onMissed}>{missed === 1 ? "Practise 1 missed word" : `Practise ${missed} missed words`}</PrimaryButton>
              </>
            ) : (
              <PrimaryButton onClick={onAgain}>Again</PrimaryButton>
            )}
          </>
        )
      }
    />
  );
}
