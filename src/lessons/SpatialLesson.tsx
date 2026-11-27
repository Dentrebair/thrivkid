import { useState } from "react";
import { MediaView } from "../components/MediaView";
import { LessonStage, PrimaryButton, SecondaryButton } from "../components/LessonStage";
import { usePrimaryKey } from "../engine/hooks";
import { splitOnWord } from "../engine/text";
import type { SpatialItem } from "../engine/types";
import { useTeachingText, type EngineProps } from "./shared";

/**
 * "Where is bottle?" → Show → "Bottle under table", with the position word
 * coloured. Colour only — the sentence itself is rendered exactly as stored.
 */
export function SpatialLesson({ item, onFinish, onBack, finishLabel }: EngineProps<SpatialItem>) {
  const t = useTeachingText();
  const [revealed, setRevealed] = useState(false);

  const primary = () => (revealed ? onFinish() : setRevealed(true));
  const back = () => (revealed ? setRevealed(false) : onBack?.());
  usePrimaryKey(primary);

  const answer = t(item.answer);
  const parts = splitOnWord(answer, item.concept);

  return (
    <LessonStage
      media={<MediaView media={item.image} />}
      variant={revealed ? "answer" : "question"}
      text={
        !revealed ? (
          t(item.question)
        ) : parts ? (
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
          <PrimaryButton onClick={primary}>{revealed ? finishLabel : "Show"}</PrimaryButton>
        </>
      }
    />
  );
}
