import { useState } from "react";
import { MediaView } from "../components/MediaView";
import { LessonStage, PrimaryButton, SecondaryButton } from "../components/LessonStage";
import { usePrimaryKey } from "../engine/hooks";
import type { RecognitionItem } from "../engine/types";
import { useTeachingText, type EngineProps } from "./shared";

/**
 * Picture → question → parent taps Show → answer → Next … for every learning step.
 * Used for things, concepts, people, places, rooms and actions.
 */
export function RecognitionLesson({ item, onFinish, onBack, finishLabel }: EngineProps<RecognitionItem>) {
  const t = useTeachingText();
  const [stepIndex, setStepIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const steps = item.learningSteps;
  const step = steps[stepIndex];
  const isLastStep = stepIndex === steps.length - 1;

  const primary = () => {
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
      media={<MediaView media={step.media ?? item.image} />}
      variant={revealed ? "answer" : "question"}
      text={revealed ? t(step.answer) : t(step.question)}
      progress={{ count: steps.length, index: stepIndex }}
      actions={
        <>
          <SecondaryButton onClick={back} disabled={!revealed && stepIndex === 0 && !onBack}>
            Back
          </SecondaryButton>
          <PrimaryButton onClick={primary}>{!revealed ? "Show" : isLastStep ? finishLabel : "Next"}</PrimaryButton>
        </>
      }
    />
  );
}
