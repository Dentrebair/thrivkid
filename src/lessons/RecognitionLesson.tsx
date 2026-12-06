import { useState } from "react";
import { MediaView } from "../components/MediaView";
import { BackButton, InfoToggle, LessonStage, PrimaryButton } from "../components/LessonStage";
import { usePrimaryKey } from "../engine/hooks";
import type { RecognitionItem } from "../engine/types";
import { useTeachingText, type EngineProps } from "./shared";

/**
 * Picture only → parent asks the step's question aloud → i shows the answer (tap i again to
 * hide it) → Next … for every learning step. Questions are never shown; the parent guide lists them.
 * Used for things, concepts, people, places, rooms and actions.
 */
export function RecognitionLesson({ item, onFinish, onBack, finishLabel, skipTo }: EngineProps<RecognitionItem>) {
  const t = useTeachingText();
  const [stepIndex, setStepIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const steps = item.learningSteps;
  const step = steps[stepIndex];
  const isLastStep = stepIndex === steps.length - 1;

  const goStep = (i: number) => {
    setStepIndex(i);
    setRevealed(false);
  };
  const primary = () => (isLastStep ? onFinish() : goStep(stepIndex + 1));
  const back = () => (stepIndex > 0 ? goStep(stepIndex - 1) : onBack?.());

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
          <BackButton onClick={back} disabled={stepIndex === 0 && !onBack} />
          {skipTo?.button}
          <InfoToggle on={revealed} onToggle={() => setRevealed(!revealed)} />
          <PrimaryButton onClick={primary}>{isLastStep ? finishLabel : "Next"}</PrimaryButton>
        </>
      }
    />
  );
}
