import { useEffect, useState } from "react";
import { MediaView } from "../components/MediaView";
import { BackButton, InfoToggle, LessonStage, PrimaryButton, SpeakerButton, SyllablesToggle } from "../components/LessonStage";
import { PhonicsWord, type PhonicsMark } from "../components/PhonicsWord";
import { breakdownFor, wordClip } from "../content/phonics";
import { playClip, playSteps, stopClips } from "../engine/clips";
import { usePrimaryKey } from "../engine/hooks";
import type { WritingItem } from "../engine/types";
import { useSettings } from "../settings";
import { syllableSteps, wholeWordSteps } from "./phonicsSteps";
import type { EngineProps } from "./shared";

/** Next stays greyed out this long, so the child has time to write before anyone moves on. */
export const WRITE_WAIT_MS = 7000;

/**
 * Write it: the photo only. The child writes the word on paper; the parent taps Next once it
 * is written. Next is greyed out for the first 7 seconds (counted while the lesson is on screen,
 * not while the parent guide covers it). i shows the word while the child needs it and hides it
 * when tapped again; the speaker says the word, slowly, in the recorded voice.
 *
 * The syllables button is one switch for the whole Write it section (saved in settings), so it
 * stays on from word to word until tapped off. While it is on, the word is split (car · rot),
 * the speaker says the word, each syllable with a half-second gap, then the word again, and
 * tapping a syllable says its sounds one at a time (/k/ /ar/), then the syllable. Next works at
 * once while it is on: the parent leads the pace (user request, 2026-12-27).
 */
export function WritingLesson({ item, onFinish, onBack, finishLabel, skipTo, hidden }: EngineProps<WritingItem>) {
  const { settings, update } = useSettings();
  const [shown, setShown] = useState(false);
  const [mark, setMark] = useState<PhonicsMark | undefined>();
  const [waited, setWaited] = useState(false);
  const syllables = breakdownFor(item.word);
  const split = settings.phonicsWrite && !!syllables;
  const ready = waited || split;
  const word = settings.spellingCapitals ? item.word.toUpperCase() : item.word;

  useEffect(() => {
    if (hidden || waited) return;
    const id = window.setTimeout(() => setWaited(true), WRITE_WAIT_MS);
    return () => window.clearTimeout(id);
  }, [hidden, waited]);
  useEffect(() => stopClips, []);
  // While syllables are on, each new word is said straight away (once, when it is in view).
  const [autoSaid, setAutoSaid] = useState(false);
  useEffect(() => {
    if (autoSaid || hidden || !split || !syllables) return;
    setAutoSaid(true);
    void playSteps(wholeWordSteps(item.word, syllables), setMark);
  }, [autoSaid, hidden, split, syllables, item.word]);
  useEffect(() => {
    if (hidden) stopClips();
  }, [hidden]);

  const toggleSplit = () => {
    stopClips();
    setMark(undefined);
    setAutoSaid(true);
    update({ phonicsWrite: !split });
    if (!split && syllables) void playSteps(wholeWordSteps(item.word, syllables), setMark);
  };

  const sayWord = () => {
    stopClips();
    setMark(undefined);
    if (split && syllables) void playSteps(wholeWordSteps(item.word, syllables), setMark);
    else void playClip(wordClip(item.word), item.word);
  };

  const primary = () => {
    if (ready) onFinish();
  };
  usePrimaryKey(primary);

  const text =
    split && syllables ? (
      <PhonicsWord
        syllables={syllables}
        capitals={settings.spellingCapitals}
        mark={mark}
        onSyllable={(i) => void playSteps(syllableSteps(item.word, syllables, i), setMark)}
      />
    ) : (
      word
    );

  return (
    <LessonStage
      panel={skipTo?.panel}
      media={<MediaView media={item.image} />}
      variant="answer"
      text={text}
      hideText={!shown && !split}
      actions={
        <>
          <BackButton onClick={() => onBack?.()} disabled={!onBack} />
          <SpeakerButton onClick={sayWord} />
          {skipTo?.button}
          <InfoToggle on={shown} onToggle={() => setShown(!shown)} />
          {syllables && <SyllablesToggle on={split} onToggle={toggleSplit} />}
          <PrimaryButton onClick={primary} disabled={!ready}>
            {finishLabel}
          </PrimaryButton>
        </>
      }
    />
  );
}
