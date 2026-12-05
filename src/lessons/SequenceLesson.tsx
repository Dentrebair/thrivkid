import { useState } from "react";
import { DemonstrationView, MediaView } from "../components/MediaView";
import { LessonStage, MediaRow, PrimaryButton, SecondaryButton } from "../components/LessonStage";
import { useHold, usePrimaryKey } from "../engine/hooks";
import type { SequenceItem } from "../engine/types";
import { useTeachingText, type EngineProps } from "./shared";

/**
 * Multi-step command. Like InstructionLesson, but after Show Me the parent
 * walks through the steps one at a time (first → next → last) under the GIF.
 */
export function SequenceLesson({ item, onFinish, onBack, finishLabel, skipTo }: EngineProps<SequenceItem>) {
  const t = useTeachingText();
  // -1 = command screen; 0..n-1 = demonstration, showing step n
  const [stepIndex, setStepIndex] = useState(-1);
  const [replay, setReplay] = useState(0);

  const showing = stepIndex >= 0;
  const isLastStep = stepIndex === item.steps.length - 1;

  const hold = useHold(showing, stepIndex);
  const primary = () => {
    if (hold.blocked()) return;
    if (!isLastStep) setStepIndex(stepIndex + 1);
    else onFinish();
  };
  const back = () => (showing ? setStepIndex(stepIndex - 1) : onBack?.());
  usePrimaryKey(primary);

  // One frame per step: show the frame that matches the current step.
  const demo = item.demonstration;
  const frameForStep = Array.isArray(demo) && demo.length === item.steps.length ? demo[stepIndex] : undefined;

  const media = showing ? (
    frameForStep ? (
      <MediaView media={frameForStep} showAlt />
    ) : (
      <DemonstrationView demo={demo} replayKey={replay} fallbackSteps={item.steps.map(t)} />
    )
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
      variant={showing ? "answer" : "command"}
      text={showing ? t(item.steps[stepIndex]) : t(item.command)}
      hideText={!showing}
      progress={showing ? { count: item.steps.length, index: stepIndex } : undefined}
      actions={
        <>
          <SecondaryButton onClick={back} disabled={!showing && !onBack}>
            Back
          </SecondaryButton>
          {showing && !frameForStep && <SecondaryButton onClick={() => setReplay((n) => n + 1)}>Again</SecondaryButton>}
          {skipTo?.button}
          <PrimaryButton onClick={primary} waiting={hold.waiting}>{!showing ? "Show Me" : isLastStep ? finishLabel : "Next Step"}</PrimaryButton>
        </>
      }
    />
  );
}
