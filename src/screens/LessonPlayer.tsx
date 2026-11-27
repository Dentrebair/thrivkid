import { useState } from "react";
import { getCategory } from "../content";
import { useFullscreen } from "../engine/hooks";
import type { LessonItem } from "../engine/types";
import { LessonEngine } from "../lessons/LessonEngine";
import { LessonStage, PrimaryButton, SecondaryButton } from "../components/LessonStage";
import { usePrimaryKey } from "../engine/hooks";

interface Props {
  title: string;
  items: LessonItem[];
  onClose: () => void;
  onRestart: () => void;
}

/** Runs a list of items of any kind, one after another. Parent controls every step. */
export function LessonPlayer({ title, items, onClose, onRestart }: Props) {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(items.length === 0);
  const fullscreen = useFullscreen();

  const item = items[index];
  const isLast = index === items.length - 1;
  const finishLabel = isLast ? "Finish" : item && getCategory(item.categoryId)?.modeId === "learn" ? "Next Object" : "Next";

  return (
    <div className="lesson">
      <header className="topbar">
        <button type="button" className="topbar-btn" onClick={onClose} aria-label="Close lesson">
          ✕
        </button>
        <span className="topbar-title">{title}</span>
        <span className="topbar-count">{!done && items.length > 0 ? `${index + 1} / ${items.length}` : ""}</span>
        {fullscreen.supported && (
          <button type="button" className="topbar-btn" onClick={fullscreen.toggle} aria-label={fullscreen.active ? "Exit full screen" : "Full screen"}>
            {fullscreen.active ? "⤡" : "⤢"}
          </button>
        )}
      </header>

      {done ? (
        <DoneScreen empty={items.length === 0} onAgain={onRestart} onClose={onClose} />
      ) : (
        <LessonEngine
          key={`${index}-${item.id}`}
          item={item}
          finishLabel={finishLabel}
          onFinish={() => (isLast ? setDone(true) : setIndex(index + 1))}
          onBack={index > 0 ? () => setIndex(index - 1) : undefined}
        />
      )}
    </div>
  );
}

function DoneScreen({ empty, onAgain, onClose }: { empty: boolean; onAgain: () => void; onClose: () => void }) {
  usePrimaryKey(empty ? onClose : onAgain);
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
            <PrimaryButton onClick={onAgain}>Again</PrimaryButton>
          </>
        )
      }
    />
  );
}
