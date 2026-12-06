import { useState } from "react";
import { MediaView } from "../components/MediaView";
import { BackButton, InfoToggle, LessonStage, PrimaryButton } from "../components/LessonStage";
import { usePrimaryKey } from "../engine/hooks";
import { splitOnWord } from "../engine/text";
import type { SpatialItem } from "../engine/types";
import { useTeachingText, type EngineProps } from "./shared";

/**
 * Picture only (the parent asks "Where is bottle?" aloud) → i → "Bottle under table" (i again hides it),
 * with the position word coloured. Colour only — the sentence itself is rendered exactly as stored.
 */
export function SpatialLesson({ item, onFinish, onBack, finishLabel, skipTo }: EngineProps<SpatialItem>) {
  const t = useTeachingText();
  const [revealed, setRevealed] = useState(false);

  const primary = onFinish;
  const back = () => onBack?.();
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
          <BackButton onClick={back} disabled={!onBack} />
          {skipTo?.button}
          <InfoToggle on={revealed} onToggle={() => setRevealed(!revealed)} />
          <PrimaryButton onClick={primary}>{finishLabel}</PrimaryButton>
        </>
      }
    />
  );
}
