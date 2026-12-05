import { useState } from "react";
import { DemonstrationView, MediaView } from "../components/MediaView";
import { LessonStage, MediaRow, PrimaryButton, SecondaryButton } from "../components/LessonStage";
import { useHold, usePrimaryKey } from "../engine/hooks";
import type { InstructionItem } from "../engine/types";
import { useTeachingText, type EngineProps } from "./shared";

/**
 * A. object pictures only; the parent says the command  B. child tries it for real
 * C. parent taps Show Me → the command appears and the demonstration plays
 */
export function InstructionLesson({ item, onFinish, onBack, finishLabel, skipTo }: EngineProps<InstructionItem>) {
  const t = useTeachingText();
  const [showing, setShowing] = useState(false);
  const [replay, setReplay] = useState(0);

  const hold = useHold(showing);
  const primary = () => {
    if (hold.blocked()) return;
    if (showing) onFinish();
    else setShowing(true);
  };
  const back = () => (showing ? setShowing(false) : onBack?.());
  usePrimaryKey(primary);

  const media = showing ? (
    <DemonstrationView demo={item.demonstration} replayKey={replay} fallbackSteps={item.steps} />
  ) : item.promptMedia && item.promptMedia.length > 0 ? (
    <MediaRow>
      {item.promptMedia.map((m) => (
        <MediaView key={m.src} media={m} compact />
      ))}
    </MediaRow>
  ) : undefined;

  return (
    <LessonStage
      panel={skipTo?.panel}
      media={media}
      variant="command"
      text={t(item.command)}
      hideText={!showing}
      actions={
        <>
          <SecondaryButton onClick={back} disabled={!showing && !onBack}>
            Back
          </SecondaryButton>
          {showing && <SecondaryButton onClick={() => setReplay((n) => n + 1)}>Again</SecondaryButton>}
          {skipTo?.button}
          <PrimaryButton onClick={primary} waiting={hold.waiting}>{showing ? finishLabel : "Show Me"}</PrimaryButton>
        </>
      }
    />
  );
}
