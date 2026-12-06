import { useEffect, useState } from "react";
import { MediaView } from "../components/MediaView";
import { BackButton, LessonStage, PrimaryButton } from "../components/LessonStage";
import { usePrimaryKey } from "../engine/hooks";
import { shuffle } from "../engine/shuffle";
import { speak, stopSpeaking } from "../engine/speech";
import type { Media, OddOneOutItem } from "../engine/types";
import { useTeachingText, type EngineProps } from "./shared";

/**
 * Four pictures and "Which one is different?" (shown and said). The child taps one:
 * - the different one: it is outlined and named, and Next works;
 * - any other: nothing happens to it, the app just asks again (no red, no buzzer).
 * The app never gives the answer: Next stays greyed out until the child has found it.
 */
export function OddOneOutLesson({ item, onFinish, onBack, finishLabel, skipTo, hidden }: EngineProps<OddOneOutItem>) {
  const t = useTeachingText();
  // A new place for the different one every time the lesson opens.
  const [cards] = useState<{ media: Media; odd: boolean }[]>(() =>
    shuffle([...item.same.map((media) => ({ media, odd: false })), { media: item.odd, odd: true }]),
  );
  const [done, setDone] = useState(false);
  const question = t(item.question);
  const answer = t(item.answer);

  // Ask as soon as the lesson is on screen (not while the parent guide covers it).
  useEffect(() => {
    if (!hidden && !done) speak(question);
  }, [hidden, done, question]);
  useEffect(() => stopSpeaking, []);

  const tap = (odd: boolean) => {
    if (done) return;
    if (odd) {
      setDone(true);
      speak(answer);
    } else speak(question);
  };

  const primary = () => {
    if (done) onFinish();
  };
  const back = () => {
    if (done) setDone(false);
    else onBack?.();
  };

  usePrimaryKey(primary);

  return (
    <LessonStage
      panel={skipTo?.panel}
      media={
        <div className="odd-frame">
          <div className={`odd-grid${done ? " done" : ""}`}>
            {cards.map((c, i) => (
              <button
                key={i}
                type="button"
                className={`odd-pic${done && c.odd ? " right" : ""}`}
                onClick={() => tap(c.odd)}
                aria-label={c.media.alt}
                aria-disabled={done || undefined}
              >
                <MediaView media={c.media} compact />
              </button>
            ))}
          </div>
        </div>
      }
      variant={done ? "answer" : "question"}
      text={done ? answer : question}
      actions={
        <>
          <BackButton onClick={back} disabled={!done && !onBack} />
          {skipTo?.button}
          <PrimaryButton onClick={primary} disabled={!done}>
            {finishLabel}
          </PrimaryButton>
        </>
      }
    />
  );
}
