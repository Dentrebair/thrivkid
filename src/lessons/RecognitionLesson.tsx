import { useState } from "react";
import { MediaView } from "../components/MediaView";
import { LessonStage, PrimaryButton, SecondaryButton } from "../components/LessonStage";
import { useHold, usePrimaryKey } from "../engine/hooks";
import type { RecognitionItem } from "../engine/types";
import { useTeachingText, type EngineProps } from "./shared";

/**
 * Picture only → parent asks the step's question aloud → Show → answer → Next … for every
 * learning step. Questions are never shown; the parent guide lists them.
 * Used for things, concepts, people, places, rooms and actions.
 */
export function RecognitionLesson({ item, onFinish, onBack, finishLabel, skipTo }: EngineProps<RecognitionItem>) {
  const t = useTeachingText();
  const [stepIndex, setStepIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const steps = item.learningSteps;
  const step = steps[stepIndex];
  const isLastStep = stepIndex === steps.length - 1;

  const hold = useHold(revealed, stepIndex);

  const primary = () => {
    if (hold.blocked()) return;
    if (!revealed) setRevealed(true);
    else if (!isLastStep) {
      setStepIndex(stepIndex + 1);
      setRevealed(false);
    } else onFinish();
  };

  const back = () => {
    if (revealed) setRevealed(false);
    else if (stepIndex > 0) {
      setStepIndex(stepIndex - 1);
      setRevealed(true);
    } else onBack?.();
  };

  usePrimaryKey(primary);

  return (
    <LessonStage
      panel={skipTo?.panel}
      media={<MediaView media={step.media ?? item.image} />}
      variant="answer"
      text={t(step.answer)}
      hideText={!revealed}
      progress={{ count: steps.length, index: stepIndex }}
      actions={
        <>
          <SecondaryButton onClick={back} disabled={!revealed && stepIndex === 0 && !onBack}>
            Back
          </SecondaryButton>
          {skipTo?.button}
          <PrimaryButton onClick={primary} waiting={hold.waiting}>{!revealed ? "Show" : isLastStep ? finishLabel : "Next"}</PrimaryButton>
        </>
      }
    />
  );
}
