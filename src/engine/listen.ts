import { useEffect, useRef, useState } from "react";

/**
 * Listening for one spoken letter at a time (Spelling, "say each letter before typing").
 * Uses the browser's own speech recognition: Safari (iPhone, Mac) and Chrome have it,
 * Firefox does not. The browser sends the sound to Apple or Google to be recognised, so it
 * needs internet. Only the letter the child is on is checked, which is far easier than
 * telling all 26 letters apart.
 */

type Recognition = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((e: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
};
type RecognitionCtor = new () => Recognition;

const Ctor: RecognitionCtor | undefined =
  typeof window === "undefined"
    ? undefined
    : ((window as unknown as { SpeechRecognition?: RecognitionCtor }).SpeechRecognition ??
      (window as unknown as { webkitSpeechRecognition?: RecognitionCtor }).webkitSpeechRecognition);

export const listeningSupported = Boolean(Ctor);

/*
 * What a speech recogniser writes down when a letter is said on its own. A lone letter has
 * no words around it to help, so "S" comes back as "yes" and "U" as "you": each of those
 * counts as the letter.
 */
export const LETTER_SOUNDS: Record<string, string[]> = {
  a: ["a", "ay", "aye", "eh", "hey", "ae"],
  b: ["b", "be", "bee", "bea", "bi", "bie"],
  c: ["c", "see", "sea", "si", "cee", "she"],
  d: ["d", "dee", "de", "di", "the"],
  e: ["e", "ee", "he", "ea", "ii"],
  f: ["f", "ef", "eff", "if", "af"],
  g: ["g", "gee", "ji", "jee", "je", "gi"],
  h: ["h", "aitch", "haitch", "edge", "each", "age", "etch", "ech"],
  i: ["i", "eye", "aye", "ai", "hi"],
  j: ["j", "jay", "jae", "je", "jai"],
  k: ["k", "kay", "ok", "okay", "cay", "ke", "kai"],
  l: ["l", "el", "ell", "al", "elle", "hell"],
  m: ["m", "em", "am", "um", "aim"],
  n: ["n", "en", "an", "in", "and", "end"],
  o: ["o", "oh", "owe", "ow", "ho"],
  p: ["p", "pee", "pea", "pe", "pi"],
  q: ["q", "queue", "cue", "kew", "kyu", "que"],
  r: ["r", "are", "ar", "our", "aar", "err"],
  s: ["s", "es", "ess", "yes", "as", "is", "ass"],
  t: ["t", "tea", "tee", "ti", "te"],
  u: ["u", "you", "yu", "ew", "yo", "yoo"],
  v: ["v", "vee", "we", "wee", "vi", "ve"],
  w: ["w", "double u", "double you", "dabble you", "dablu", "doubleu"],
  x: ["x", "ex", "eggs", "ax", "ecks"],
  y: ["y", "why", "wai", "wi", "wy"],
  z: ["z", "zed", "zee", "zet", "said", "set"],
};

/** Did this transcript say `letter`? Any word in it (or "double you" for w) may match. */
export function heardLetter(transcript: string, letter: string): boolean {
  const text = ` ${transcript.toLowerCase().replace(/[^a-z]+/g, " ").trim()} `;
  return (LETTER_SOUNDS[letter] ?? [letter]).some((s) => text.includes(` ${s} `));
}

/** The app's own voice ("bee" after B is placed) must never count as the child saying it. */
let quietUntil = 0;
export function appIsSpeaking(): boolean {
  const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;
  if (synth?.speaking || synth?.pending) quietUntil = Date.now() + 600;
  return Date.now() < quietUntil;
}

export type ListenStatus = "off" | "listening" | "blocked" | "offline" | "unsupported";

/**
 * While `active`, listens without stopping and hands every transcript (with its alternatives)
 * to `onHeard`. The browser ends a listening session after a pause, so it is started again.
 * "blocked": the microphone was refused; "offline": the recogniser could not be reached.
 */
export function useLetterListener(
  active: boolean,
  onHeard: (transcripts: string[]) => void,
): { status: ListenStatus; consume: () => void } {
  const [status, setStatus] = useState<ListenStatus>(listeningSupported ? "off" : "unsupported");
  const heard = useRef(onHeard);
  heard.current = onHeard;
  // The recogniser keeps refining one utterance (and sends it again as final), so "pee" for the
  // first p in "apple" would also open the second. `consume` marks everything heard so far as used.
  const seen = useRef({ length: 0, used: 0 });

  useEffect(() => {
    if (!Ctor || !active) {
      setStatus(Ctor ? "off" : "unsupported");
      return;
    }
    let running = true;
    let lang = "en-IN";
    let rec: Recognition | null = null;
    let retry = 0;

    const begin = () => {
      if (!running) return;
      rec = new Ctor();
      rec.lang = lang;
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 3;
      seen.current = { length: 0, used: 0 };
      rec.onresult = (e) => {
        seen.current.length = e.results.length;
        if (appIsSpeaking()) {
          seen.current.used = e.results.length;
          return;
        }
        const said: string[] = [];
        for (let i = Math.max(e.resultIndex, seen.current.used); i < e.results.length; i++) {
          const r = e.results[i];
          for (let j = 0; j < r.length; j++) said.push(r[j].transcript);
        }
        if (said.length) heard.current(said);
      };
      rec.onerror = (e) => {
        if (e.error === "not-allowed" || e.error === "service-not-allowed") {
          running = false;
          setStatus("blocked");
        } else if (e.error === "network") {
          running = false;
          setStatus("offline");
        } else if (e.error === "language-not-supported" && lang !== "en-US") {
          lang = "en-US";
        }
        // "no-speech" and "aborted" are normal pauses: onend starts it again.
      };
      rec.onend = () => {
        if (running) retry = window.setTimeout(begin, 250);
      };
      try {
        rec.start();
        setStatus("listening");
      } catch {
        retry = window.setTimeout(begin, 500);
      }
    };
    begin();

    return () => {
      running = false;
      window.clearTimeout(retry);
      if (rec) {
        rec.onend = null;
        rec.onresult = null;
        rec.onerror = null;
        try {
          rec.abort();
        } catch {
          /* already stopped */
        }
      }
    };
  }, [active]);

  const consume = () => {
    seen.current.used = seen.current.length;
  };
  return { status, consume };
}
