import { useState } from "react";
import { DemonstrationView, MediaView } from "../components/MediaView";
import { LessonStage, MediaRow, PrimaryButton, SecondaryButton } from "../components/LessonStage";
import { usePrimaryKey } from "../engine/hooks";
import type { InstructionItem } from "../engine/types";
import { useTeachingText, type EngineProps } from "./shared";

/**
 * A. command (+ object pictures)  B. child tries it for real
 * C. parent taps Show Me          D. demonstration GIF plays
 */
export function InstructionLesson({ item, onFinish, onBack, finishLabel }: EngineProps<InstructionItem>) {
  const t = useTeachingText();
  const [showing, setShowing] = useState(false);
  const [replay, setReplay] = useState(0);

  const primary = () => (showing ? onFinish() : setShowing(true));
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
      media={media}
      variant="command"
      text={t(item.command)}
      actions={
        <>
          <SecondaryButton onClick={back} disabled={!showing && !onBack}>
            Back
          </SecondaryButton>
          {showing && <SecondaryButton onClick={() => setReplay((n) => n + 1)}>Again</SecondaryButton>}
          <PrimaryButton onClick={primary}>{showing ? finishLabel : "Show Me"}</PrimaryButton>
        </>
      }
    />
  );
}
