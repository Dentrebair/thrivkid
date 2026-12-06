import { useEffect, useState } from "react";
import { MediaView } from "../components/MediaView";
import { BackButton, InfoToggle, LessonStage, PrimaryButton, SpeakerButton } from "../components/LessonStage";
import { usePrimaryKey } from "../engine/hooks";
import { speak, speechSupported, stopSpeaking } from "../engine/speech";
import type { WritingItem } from "../engine/types";
import { useSettings } from "../settings";
import type { EngineProps } from "./shared";

/** Next stays greyed out this long, so the child has time to write before anyone moves on. */
export const WRITE_WAIT_MS = 7000;

/**
 * Write it: the photo only. The child writes the word on paper; the parent taps Next once it
 * is written. Next is greyed out for the first 7 seconds (counted while the lesson is on screen,
 * not while the parent guide covers it). i shows the word while the child needs it and hides it
 * when tapped again; the speaker says the word, slowly.
 */
export function WritingLesson({ item, onFinish, onBack, finishLabel, skipTo, hidden }: EngineProps<WritingItem>) {
  const { settings } = useSettings();
  const [shown, setShown] = useState(false);
  const [ready, setReady] = useState(false);
  const word = settings.spellingCapitals ? item.word.toUpperCase() : item.word;

  useEffect(() => {
    if (hidden || ready) return;
    const id = window.setTimeout(() => setReady(true), WRITE_WAIT_MS);
    return () => window.clearTimeout(id);
  }, [hidden, ready]);
  useEffect(() => stopSpeaking, []);

  const primary = () => {
    if (ready) onFinish();
  };
  usePrimaryKey(primary);

  return (
    <LessonStage
      panel={skipTo?.panel}
      media={<MediaView media={item.image} />}
      variant="answer"
      text={word}
      hideText={!shown}
      actions={
        <>
          <BackButton onClick={() => onBack?.()} disabled={!onBack} />
          {speechSupported && <SpeakerButton onClick={() => speak(item.word)} />}
          {skipTo?.button}
          <InfoToggle on={shown} onToggle={() => setShown(!shown)} />
          <PrimaryButton onClick={primary} disabled={!ready}>
            {finishLabel}
          </PrimaryButton>
        </>
      }
    />
  );
}
