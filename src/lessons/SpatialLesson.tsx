import { useState } from "react";
import { MediaView } from "../components/MediaView";
import { LessonStage, PrimaryButton, SecondaryButton } from "../components/LessonStage";
import { useHold, usePrimaryKey } from "../engine/hooks";
import { splitOnWord } from "../engine/text";
import type { SpatialItem } from "../engine/types";
import { useTeachingText, type EngineProps } from "./shared";

/**
 * Picture only (the parent asks "Where is bottle?" aloud) → Show → "Bottle under table",
 * with the position word coloured. Colour only — the sentence itself is rendered exactly as stored.
 */
export function SpatialLesson({ item, onFinish, onBack, finishLabel, skipTo }: EngineProps<SpatialItem>) {
  const t = useTeachingText();
  const [revealed, setRevealed] = useState(false);

  const hold = useHold(revealed);
  const primary = () => {
    if (hold.blocked()) return;
    if (revealed) onFinish();
    else setRevealed(true);
  };
  const back = () => (revealed ? setRevealed(false) : onBack?.());
  usePrimaryKey(primary);

  const answer = t(item.answer);
  const parts = splitOnWord(answer, item.concept);

  return (
    <LessonStage
      panel={skipTo?.panel}
      media={<MediaView media={item.image} />}
      variant="answer"
      hideText={!revealed}
      text={
        parts ? (
          <>
            {parts[0]}
            <mark className="concept">{parts[1]}</mark>
            {parts[2]}
          </>
        ) : (
          answer
        )
      }
      actions={
        <>
          <SecondaryButton onClick={back} disabled={!revealed && !onBack}>
            Back
          </SecondaryButton>
          {skipTo?.button}
          <PrimaryButton onClick={primary} waiting={hold.waiting}>{revealed ? finishLabel : "Show"}</PrimaryButton>
        </>
      }
    />
  );
}
