import { useEffect, useState } from "react";
import { MediaView } from "../components/MediaView";
import { BackButton, InfoToggle, LessonStage, PrimaryButton, SpeakerButton, SyllablesToggle } from "../components/LessonStage";
import { FirstLetter, PhonicsWord, type PhonicsMark } from "../components/PhonicsWord";
import { breakdownFor, soundClip, syllableClip, wordClip, type Syllable } from "../content/phonics";
import { playClip, playSteps, stopClips, type Step } from "../engine/clips";
import { usePrimaryKey } from "../engine/hooks";
import type { WritingItem } from "../engine/types";
import { useSettings } from "../settings";
import type { EngineProps } from "./shared";

/** Next stays greyed out this long, so the child has time to write before anyone moves on. */
export const WRITE_WAIT_MS = 7000;
/*
 * Gaps between clips. Each clip already starts and ends with about 0.45 s of silence in all
 * (0.18 s before, 0.27 s after), so 100 ms here makes about half a second of quiet between
 * syllables and between single sounds, as the user asked (2026-12-20).
 */
export const REPEAT_MS = 100;
const SOUND_GAP_MS = 100;

/** The word, each syllable with a short gap after it, then the word again. */
function wholeWordSteps(word: string, syllables: Syllable[]): Step<PhonicsMark>[] {
  return [
    { clip: wordClip(word), fallback: word, mark: {} },
    { pause: 700, mark: {} },
    ...syllables.flatMap((s, i): Step<PhonicsMark>[] => [
      { clip: syllableClip(word, i), fallback: s.text, mark: { syllable: i } },
      { pause: REPEAT_MS, mark: { syllable: i } },
    ]),
    { clip: wordClip(word), fallback: word, mark: {} },
  ];
}

/** One syllable: its sounds one at a time, then the syllable. */
function syllableSteps(word: string, syllable: Syllable, i: number): Step<PhonicsMark>[] {
  return [
    ...syllable.graphemes.flatMap((g, j): Step<PhonicsMark>[] =>
      g.sound === null
        ? []
        : [
            { clip: soundClip(g.sound), mark: { syllable: i, grapheme: j } },
            { pause: SOUND_GAP_MS, mark: { syllable: i } },
          ],
    ),
    { clip: syllableClip(word, i), fallback: syllable.text, mark: { syllable: i } },
    { pause: REPEAT_MS, mark: { syllable: i } },
  ];
}

/**
 * Write it: the photo only. The child writes the word on paper; the parent taps Next once it
 * is written. Next is greyed out for the first 7 seconds (counted while the lesson is on screen,
 * not while the parent guide covers it). i shows the word while the child needs it and hides it
 * when tapped again; the speaker says the word, slowly, in the recorded voice.
 *
 * The syllables button splits the word (car · rot) and says it: the word, each syllable with a
 * half-second gap, the word again. Tapping a syllable says its sounds one at a time
 * (/k/ /ar/), then the syllable. Tapping the button again hides the split and stops the voice.
 */
export function WritingLesson({ item, onFinish, onBack, finishLabel, skipTo, hidden }: EngineProps<WritingItem>) {
  const { settings } = useSettings();
  const [shown, setShown] = useState(false);
  const [split, setSplit] = useState(false);
  const [mark, setMark] = useState<PhonicsMark | undefined>();
  const [ready, setReady] = useState(false);
  const syllables = breakdownFor(item.word);
  const word = settings.spellingCapitals ? item.word.toUpperCase() : item.word;

  useEffect(() => {
    if (hidden || ready) return;
    const id = window.setTimeout(() => setReady(true), WRITE_WAIT_MS);
    return () => window.clearTimeout(id);
  }, [hidden, ready]);
  useEffect(() => stopClips, []);
  useEffect(() => {
    if (hidden) stopClips();
  }, [hidden]);

  const toggleSplit = () => {
    if (split || !syllables) {
      stopClips();
      setMark(undefined);
      setSplit(false);
      return;
    }
    setSplit(true);
    void playSteps(wholeWordSteps(item.word, syllables), setMark);
  };

  const sayWord = () => {
    setMark(undefined);
    void playClip(wordClip(item.word), item.word);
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
        onSyllable={(i) => void playSteps(syllableSteps(item.word, syllables[i], i), setMark)}
      />
    ) : (
      <FirstLetter text={word} />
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
