import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { BackButton, LessonStage, PrimaryButton, SpeakerButton, SyllablesToggle } from "../components/LessonStage";
import type { PhonicsMark } from "../components/PhonicsWord";
import { breakdownFor } from "../content/phonics";
import { playSteps, stopClips } from "../engine/clips";
import { MediaView } from "../components/MediaView";
import { usePrimaryKey } from "../engine/hooks";
import { shuffle } from "../engine/shuffle";
import { heardLetter, listeningSupported, useLetterListener } from "../engine/listen";
import { speak, speakLetter, speechSupported, stopSpeaking } from "../engine/speech";
import type { SpellingItem } from "../engine/types";
import { useSettings } from "../settings";
import { syllableSteps, wholeWordSteps } from "./phonicsSteps";
import type { EngineProps } from "./shared";

/**
 * Spelling, in two steps on the same photo (or from the sound, when there is no photo):
 *   1. Build it: mixed letter tiles; the child picks the right ones to complete the word.
 *   2. Type it: only the empty boxes. The child types on the device's own keyboard (the phone's
 *      keyboard opens by itself; a computer's keyboard just works). No on-screen keyboard.
 * Letters are never pre-filled: the child always spells the whole word.
 * Only the right next letter stays. A wrong one gives a small nudge and nothing else: no
 * cross, no buzzer, no timer. The main button stays a greyed-out Show until the child has
 * spelled the whole word, then turns straight into Next (no answer is ever given away).
 *
 * Syllables and sounds (the three-block button) is one switch for the whole Spelling section,
 * saved in settings. While it is on, the empty boxes are grouped by syllable (□□□ □□□ for
 * carrot); tapping a group says its sounds one at a time, then the syllable, and the speaker
 * says the word, each syllable, the word again. As each sound or syllable is said, its letters
 * appear in their boxes, and Next works at once, so the parent leads the pace. This is the one
 * place Spelling shows letters before the child places them: the user asked for it (2026-12-27).
 * The letter tiles and the phone's keyboard are hidden while it is on, and the word is one step
 * (build and type would look the same): the child is listening to the syllables, not spelling,
 * and the keys only got in the way (user, 2026-12-30). With the switch off, nothing is shown,
 * both steps come back, and Next waits until the word is spelled.
 */
type Step = "build" | "type" | "listen";

const ALPHABET = "abcdefghijklmnopqrstuvwxyz";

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

export function SpellingLesson({ item, onFinish, onBack, finishLabel, skipTo, onMissed, hidden }: EngineProps<SpellingItem>) {
  const { settings, update } = useSettings();
  const word = item.word;
  const syllables = useMemo(() => breakdownFor(word), [word]);
  const phonics = settings.phonicsSpell && !!syllables;
  // Syllables on: one listening step, no tiles and no keyboard.
  const steps: Step[] = phonics ? ["listen"] : settings.spellingSteps === "type" ? ["type"] : ["build", "type"];
  const [stepIndex, setStepIndex] = useState(0);
  const step = steps[Math.min(stepIndex, steps.length - 1)];
  const show = (s: string) => (settings.spellingCapitals ? s.toUpperCase() : s);
  const voice = settings.spellingVoice && speechSupported;
  // The hidden text box over the letter boxes: focusing it opens the phone's own keyboard.
  const typeRef = useRef<HTMLInputElement>(null);
  const [mark, setMark] = useState<PhonicsMark | undefined>();
  /** Boxes whose letter has been said aloud (syllables on): shown faintly until placed. */
  const [said, setSaid] = useState<ReadonlySet<number>>(() => new Set());

  // Everything that belongs to one step, rebuilt when the step changes.
  // heardAt: the box whose letter the child has just said (Say first), -1 for none yet.
  const fresh = () => ({ filled: word.split("").map(() => false), tiles: makeTiles(word, settings.spellingExtras), wrong: 0, nudge: "", heardAt: -1 });
  const [state, setState] = useState(fresh);
  const { filled, tiles, wrong, nudge, heardAt } = state;
  const complete = filled.every(Boolean);
  const next = filled.indexOf(false);
  const isLastStep = stepIndex >= steps.length - 1;
  const noPhoto = !item.image;

  // With no photo, each step is spelled from the sound.
  useEffect(() => {
    if (voice && noPhoto) speak(word);
  }, [step, noPhoto, voice, word]);
  useEffect(() => stopSpeaking, []);
  useEffect(() => stopClips, []);
  // While syllables are on, each new word is said straight away, so its letters fill in.
  const [autoSaid, setAutoSaid] = useState(false);
  useEffect(() => {
    if (autoSaid || hidden || !phonics || !syllables) return;
    setAutoSaid(true);
    void playSteps(wholeWordSteps(word, syllables), onMarkRef.current);
  }, [autoSaid, hidden, phonics, syllables, word]);

  // Type step on a computer: focus the box so typing goes straight in. (A phone needs the
  // focus to come from a tap, which goStep and the boxes themselves provide.)
  // Once the word is spelled, let go of the keyboard so the phone closes it and Next is in view.
  useEffect(() => {
    if (step === "type" && !complete) typeRef.current?.focus({ preventScroll: true });
    if (complete) typeRef.current?.blur();
  }, [step, complete]);

  // The latest state, so several letters arriving in one go (a phone keyboard can send "nana"
  // at once) are each checked against the boxes as the previous letter left them.
  const live = useRef(state);
  live.current = state;
  const commit = (st: typeof state) => {
    live.current = st;
    setState(st);
  };

  /*
   * Say first (a parent setting): on the type step, while the microphone button is on
   * Listening, a box opens only after the child says its letter. Not listening (the parent
   * is talking, or the child spells alone) means typing works as usual.
   */
  const sayFirst = settings.spellingSayFirst && listeningSupported && step === "type";
  const listen = useLetterListener(sayFirst && settings.spellingListen && !complete, (said) => {
    const st = live.current;
    const at = st.filled.indexOf(false);
    if (at === -1 || st.heardAt === at) return;
    if (said.some((t) => heardLetter(t, word[at]))) {
      listen.consume();
      commit({ ...st, heardAt: at, nudge: "" });
    }
  });
  const mustSay = sayFirst && settings.spellingListen && listen.status === "listening";

  /** `from` names what was pressed ("tile-3"), so that one thing can nudge. */
  const place = (letter: string, from = "", tileId?: number) => {
    const st = live.current;
    const at = st.filled.indexOf(false);
    if (at === -1) return;
    const l = letter.toLowerCase();
    if (l !== word[at]) {
      commit({ ...st, wrong: st.wrong + 1, nudge: from || "slot" });
      return;
    }
    // The right letter, but not said yet: a wiggle, not a mistake.
    if (mustSay && st.heardAt !== at) {
      commit({ ...st, nudge: "say", wrong: st.wrong });
      return;
    }
    const nowFilled = st.filled.slice();
    nowFilled[at] = true;
    // The tile tapped, or (from a keyboard) the first unused tile with that letter.
    const pick = tileId ?? st.tiles.find((t) => !t.used && t.letter === l)?.id;
    commit({ ...st, filled: nowFilled, tiles: st.tiles.map((t) => (t.id === pick ? { ...t, used: true } : t)), nudge: "" });
    if (voice) {
      if (nowFilled.every(Boolean)) speak(word);
      else speakLetter(l);
    }
  };

  // A computer's keyboard works in both steps (while the type box has focus, it handles the keys).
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

  // The nudge on a wrong letter lasts a moment, then clears.
  useEffect(() => {
    if (!nudge) return;
    const t = window.setTimeout(() => setState((st) => ({ ...st, nudge: "" })), 400);
    return () => window.clearTimeout(t);
  }, [nudge, wrong]);

  const goStep = (i: number) => {
    stopSpeaking();
    stopClips();
    setMark(undefined);
    setSaid(new Set());
    setStepIndex(i);
    commit(fresh());
    // Syllables on: the next step starts by saying the word again, so its letters fill in.
    if (phonics && syllables) void playSteps(wholeWordSteps(word, syllables), onMark);
    // Still inside the tap, so the phone agrees to open its keyboard.
    if (steps[i] === "type") typeRef.current?.focus();
    else typeRef.current?.blur();
  };

  // Nothing happens until the word is spelled; then Next works at once.
  const primary = () => {
    if (!complete && !phonics) return;
    if (!isLastStep) goStep(stepIndex + 1);
    else {
      if (wrong > 0 || !complete) onMissed?.();
      onFinish();
    }
  };

  const back = () => {
    if (stepIndex > 0) goStep(stepIndex - 1);
    else onBack?.();
  };

  usePrimaryKey(primary);

  const slots = useMemo(() => word.split(""), [word]);

  /** Which syllable and letter group each box belongs to (for grouping and lighting). */
  const groups = useMemo(() => {
    if (!syllables) return [];
    let at = 0;
    return syllables.map((syl) =>
      syl.graphemes.flatMap((g, j) => g.letters.split("").map(() => ({ box: at++, grapheme: j }))),
    );
  }, [syllables]);

  /** Lights what is being said, and lets its letters appear in their boxes. */
  const onMark = (m: PhonicsMark | undefined) => {
    setMark(m);
    if (m?.syllable === undefined) return;
    const boxes = groups[m.syllable]?.filter((b) => m.grapheme === undefined || b.grapheme === m.grapheme) ?? [];
    if (boxes.length) setSaid((prev) => new Set([...prev, ...boxes.map((b) => b.box)]));
  };

  const onMarkRef = useRef(onMark);
  onMarkRef.current = onMark;

  const sayAll = () => {
    stopSpeaking();
    stopClips();
    setMark(undefined);
    if (phonics && syllables) void playSteps(wholeWordSteps(word, syllables), onMark);
    else speak(word);
  };

  const togglePhonics = () => {
    stopSpeaking();
    stopClips();
    setMark(undefined);
    setAutoSaid(true);
    // The steps change (one listening step, or build and type), so the word starts again.
    setSaid(new Set());
    setStepIndex(0);
    commit(fresh());
    typeRef.current?.blur();
    update({ phonicsSpell: !phonics });
    if (!phonics && syllables) void playSteps(wholeWordSteps(word, syllables), onMark);
  };

  const box = (ch: string, i: number, syllable?: number, grapheme?: number) => (
    <span
      key={`${i}-${i === next ? wrong : 0}`}
      className={`slot${filled[i] ? " filled" : ""}${i === next && !complete ? " next" : ""}${i === next && nudge ? " nudge" : ""}${
        i === next && !complete && mustSay ? (heardAt === next ? " heard" : " say") : ""
      }${syllable !== undefined && mark?.syllable === syllable && mark.grapheme === grapheme ? " lit" : ""}`}
      aria-hidden="true"
    >
      {filled[i] ? show(ch) : phonics && said.has(i) ? <span className="slot-said">{show(ch)}</span> : ""}
    </span>
  );

  const board = (
    <div className="spell">
      <div className={`spell-slots${complete ? " done" : ""}${step === "type" ? " typing" : ""}${phonics ? " grouped" : ""}`}>
        {phonics
          ? groups.map((boxes, s) => (
              <button
                key={s}
                type="button"
                className={`spell-syllable${mark?.syllable === s ? " lit" : ""}`}
                style={{ "--n": boxes.length } as CSSProperties}
                aria-label={`Sounds in syllable ${s + 1}`}
                // Keep the phone keyboard open on the type step: the tap must not take focus away.
                onPointerDown={(e) => e.preventDefault()}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  stopSpeaking();
                  stopClips();
                  void playSteps(syllableSteps(word, syllables!, s), onMark);
                  if (step === "type" && !complete) typeRef.current?.focus();
                }}
              >
                {boxes.map(({ box: i, grapheme }) => box(slots[i], i, s, grapheme))}
              </button>
            ))
          : slots.map((ch, i) => box(ch, i))}
        {/* Type step: an invisible text box over the boxes. Tapping the boxes opens the phone's
            keyboard; each letter typed is checked like a tile, then the box is emptied again. */}
        <input
          ref={typeRef}
          // Always in the page (a hidden box cannot take focus), but only live in the type step.
          className={`type-catcher${step === "type" && !complete ? " on" : ""}`}
          tabIndex={step === "type" && !complete ? 0 : -1}
          value=""
          onChange={(e) => {
            for (const ch of e.target.value) if (/[a-z]/i.test(ch)) place(ch);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              primary();
            }
          }}
          aria-label={complete ? show(word) : `Type the word, ${word.length} letters`}
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          inputMode="text"
          enterKeyHint="next"
        />
      </div>

      {sayFirst && !complete && (
        <button
          type="button"
          className={`listen-btn${mustSay ? " on" : ""}`}
          aria-pressed={settings.spellingListen}
          // Keep the phone keyboard open: the tap must not take focus from the type box.
          onPointerDown={(e) => e.preventDefault()}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => update({ spellingListen: !settings.spellingListen })}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="listen-icon">
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
            {!mustSay && <path d="M4 4l16 16" />}
          </svg>
          {!settings.spellingListen
            ? "Not listening"
            : listen.status === "blocked"
              ? "Microphone blocked"
              : listen.status === "offline"
                ? "No internet: not listening"
                : "Listening"}
        </button>
      )}

      {step === "build" && (
        <div className="letter-tiles" role="group" aria-label="Letters">
          {tiles.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`letter-tile${t.used ? " used" : ""}${nudge === `tile-${t.id}` ? " nudge" : ""}`}
              disabled={t.used || complete}
              onClick={() => place(t.letter, `tile-${t.id}`, t.id)}
              aria-label={`Letter ${t.letter}`}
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
          <BackButton onClick={back} disabled={stepIndex === 0 && !onBack} />
          {(voice || phonics) && <SpeakerButton onClick={sayAll} />}
          {skipTo?.button}
          {syllables && <SyllablesToggle on={phonics} onToggle={togglePhonics} />}
          {/* Greyed out until the word is spelled, unless syllables are on (the parent leads). */}
          <PrimaryButton onClick={primary} disabled={!complete && !phonics}>
            {isLastStep ? finishLabel : "Next"}
          </PrimaryButton>
        </>
      }
    />
  );
}
