import { useState } from "react";
import { DemonstrationView, MediaView } from "../components/MediaView";
import { BackButton, InfoToggle, LessonStage, MediaRow, PrimaryButton, SecondaryButton } from "../components/LessonStage";
import { usePrimaryKey } from "../engine/hooks";
import type { InstructionItem } from "../engine/types";
import { useTeachingText, type EngineProps } from "./shared";

/**
 * A. object pictures only; the parent says the command  B. child tries it for real
 * C. i → the command appears and the demonstration plays (i again hides it) · Next moves on
 */
export function InstructionLesson({ item, onFinish, onBack, finishLabel, skipTo }: EngineProps<InstructionItem>) {
  const t = useTeachingText();
  const [showing, setShowing] = useState(false);
  const [replay, setReplay] = useState(0);

  const primary = onFinish;
  const back = () => onBack?.();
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
          <BackButton onClick={back} disabled={!onBack} />
          {showing && <SecondaryButton onClick={() => setReplay((n) => n + 1)}>Again</SecondaryButton>}
          {skipTo?.button}
          <InfoToggle on={showing} onToggle={() => setShowing(!showing)} />
          <PrimaryButton onClick={primary}>{finishLabel}</PrimaryButton>
        </>
      }
    />
  );
}
