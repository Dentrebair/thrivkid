import { useEffect, useMemo, useRef, useState } from "react";
import { LessonStage, PrimaryButton, SecondaryButton } from "../components/LessonStage";
import { MediaView } from "../components/MediaView";
import { usePrimaryKey } from "../engine/hooks";
import { shuffle } from "../engine/shuffle";
import { speak, speakLetter, speechSupported, stopSpeaking } from "../engine/speech";
import type { SpellingItem } from "../engine/types";
import { useSettings } from "../settings";
import type { EngineProps } from "./shared";

/**
 * Spelling, in two steps on the same photo (or from the sound, when there is no photo):
 *   1. Build it: mixed letter tiles; the child picks the right ones to complete the word.
 *   2. Type it: only the empty boxes and a plain keyboard, nothing picked out as a clue.
 * Letters are never pre-filled: the child always spells the whole word.
 * Only the right next letter stays. A wrong one gives a small nudge and nothing else: no
 * cross, no buzzer, no timer. Show fills the word in; the parent decides when to move on.
 */
type Step = "build" | "type";

const ALPHABET = "abcdefghijklmnopqrstuvwxyz";
const KEY_ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

interface Tile {
  id: number;
  letter: string;
  used: boolean;
}

/** The word's letters plus `extras` letters that are not in it, mixed up. */
function makeTiles(word: string, extras: number): Tile[] {
  const spare = shuffle(ALPHABET.split("").filter((l) => !word.includes(l))).slice(0, extras);
  return shuffle([...word.split(""), ...spare]).map((letter, id) => ({ id, letter, used: false }));
}

export function SpellingLesson({ item, onFinish, onBack, finishLabel, skipTo, onMissed }: EngineProps<SpellingItem>) {
  const { settings } = useSettings();
  const steps: Step[] = settings.spellingSteps === "type" ? ["type"] : ["build", "type"];
  const [stepIndex, setStepIndex] = useState(0);
  const step = steps[stepIndex];
  const word = item.word;
  const show = (s: string) => (settings.spellingCapitals ? s.toUpperCase() : s);
  const voice = settings.spellingVoice && speechSupported;

  // Everything that belongs to one step, rebuilt when the step changes.
  const fresh = () => ({ filled: word.split("").map(() => false), tiles: makeTiles(word, settings.spellingExtras), wrong: 0, shown: false, nudge: "" });
  const [state, setState] = useState(fresh);
  const { filled, tiles, wrong, shown, nudge } = state;
  const complete = filled.every(Boolean);
  const next = filled.indexOf(false);
  const isLastStep = stepIndex === steps.length - 1;
  const noPhoto = !item.image;

  // With no photo, each step is spelled from the sound.
  useEffect(() => {
    if (voice && noPhoto) speak(word);
  }, [step, noPhoto, voice, word]);
  useEffect(() => stopSpeaking, []);

  /** `from` names what was pressed ("tile-3", "key-q"), so that one thing can nudge. */
  const place = (letter: string, from = "", tileId?: number) => {
    if (complete) return;
    const l = letter.toLowerCase();
    if (l !== word[next]) {
      setState((st) => ({ ...st, wrong: st.wrong + 1, nudge: from || "slot" }));
      return;
    }
    setState((st) => {
      const nowFilled = st.filled.slice();
      nowFilled[next] = true;
      // The tile tapped, or (from a keyboard) the first unused tile with that letter.
      const pick = tileId ?? st.tiles.find((t) => !t.used && t.letter === l)?.id;
      return { ...st, filled: nowFilled, tiles: st.tiles.map((t) => (t.id === pick ? { ...t, used: true } : t)), nudge: "" };
    });
    if (voice) {
      if (filled.filter((f) => !f).length === 1) speak(word);
      else speakLetter(l);
    }
  };

  // A real keyboard works in every step.
  const placeRef = useRef(place);
  placeRef.current = place;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if ((e.target as HTMLElement | null)?.closest("input, textarea, select")) return;
      if (/^[a-z]$/i.test(e.key)) {
        e.preventDefault();
        placeRef.current(e.key);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // The nudge on a wrong tile lasts a moment, then clears.
  useEffect(() => {
    if (!nudge) return;
    const t = window.setTimeout(() => setState((st) => ({ ...st, nudge: "" })), 400);
    return () => window.clearTimeout(t);
  }, [nudge, wrong]);

  const goStep = (i: number) => {
    stopSpeaking();
    setStepIndex(i);
    setState(fresh());
  };

  const primary = () => {
    if (!complete) {
      setState((st) => ({ ...st, filled: st.filled.map(() => true), tiles: st.tiles.map((t) => ({ ...t, used: true })), shown: true }));
      if (voice) speak(word);
    } else if (!isLastStep) goStep(stepIndex + 1);
    else {
      if (shown || wrong > 0) onMissed?.();
      onFinish();
    }
  };

  const back = () => {
    if (stepIndex > 0) goStep(stepIndex - 1);
    else onBack?.();
  };

  usePrimaryKey(primary);

  const slots = useMemo(() => word.split(""), [word]);

  const board = (
    <div className="spell">
      <div className={`spell-slots${complete ? " done" : ""}`} aria-label={complete ? show(word) : `${word.length} letters`}>
        {slots.map((ch, i) => (
          <span key={`${i}-${i === next ? wrong : 0}`} className={`slot${filled[i] ? " filled" : ""}${i === next && !complete ? " next" : ""}${i === next && nudge ? " nudge" : ""}`} aria-hidden="true">
            {filled[i] ? show(ch) : ""}
          </span>
        ))}
      </div>

      {step === "type" ? (
        <div className="keys" role="group" aria-label="Keyboard">
          {KEY_ROWS.map((row) => (
            <div key={row} className="keys-row">
              {row.split("").map((l) => (
                <button
                  key={l}
                  type="button"
                  className={`key${nudge === `key-${l}` ? " nudge" : ""}`}
                  onClick={() => place(l, `key-${l}`)}
                  aria-label={`Letter ${l.toUpperCase()}`}
                >
                  {show(l)}
                </button>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="letter-tiles" role="group" aria-label="Letters">
          {tiles.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`letter-tile${t.used ? " used" : ""}${nudge === `tile-${t.id}` ? " nudge" : ""}`}
              disabled={t.used || complete}
              onClick={() => place(t.letter, `tile-${t.id}`, t.id)}
              aria-label={`Letter ${t.letter.toUpperCase()}`}
            >
              {show(t.letter)}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <LessonStage
      panel={
        <>
          {board}
          {skipTo?.panel}
        </>
      }
      media={item.image ? <MediaView media={item.image} /> : undefined}
      variant="answer"
      // No sentence line: the boxes show the word once it is spelled, so the photo gets that room.
      text=""
      progress={{ count: steps.length, index: stepIndex }}
      actions={
        <>
          <SecondaryButton onClick={back} disabled={stepIndex === 0 && !onBack}>
            Back
          </SecondaryButton>
          {voice && <SecondaryButton onClick={() => speak(word)}>Hear</SecondaryButton>}
          {skipTo?.button}
          <PrimaryButton onClick={primary}>{!complete ? "Show" : isLastStep ? finishLabel : "Next"}</PrimaryButton>
        </>
      }
    />
  );
}
