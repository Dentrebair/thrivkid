/**
 * The phone's own voice (Web Speech API), preferring Indian English. Works offline on most
 * devices once a voice is installed. Every call cancels what is still speaking, so fast taps
 * never queue up a stream of sound.
 */
const synth = typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : undefined;

export const speechSupported = Boolean(synth);

let cached: SpeechSynthesisVoice | null | undefined;
synth?.addEventListener?.("voiceschanged", () => (cached = undefined));

function voice(): SpeechSynthesisVoice | null {
  if (cached !== undefined) return cached;
  const all = synth?.getVoices() ?? [];
  const by = (re: RegExp) => all.find((v) => re.test(v.lang.replace("_", "-")));
  cached = by(/^en-IN/i) ?? by(/^en-GB/i) ?? by(/^en/i) ?? null;
  return cached;
}

/*
 * Slow on purpose: "aaapple", not "apple", so the child catches every sound. One speed for
 * the whole app (words, questions, answers); letters are a little quicker so a name like
 * "double you" still sounds like one letter.
 */
const WORD_RATE = 0.6;
const LETTER_RATE = 0.7;

/**
 * Says the text. The promise settles when the voice has finished (or was cut off by the next
 * call or stopSpeaking), so a caller can wait before saying the next thing.
 */
export function speak(text: string, rate = WORD_RATE): Promise<void> {
  if (!synth) return Promise.resolve();
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = voice();
  if (v) u.voice = v;
  u.lang = v?.lang ?? "en-IN";
  u.rate = rate;
  return new Promise((resolve) => {
    // Some phones never fire "end": give up after a generous time for this much text.
    const timer = window.setTimeout(resolve, 1500 + text.length * 400);
    u.onend = u.onerror = () => {
      window.clearTimeout(timer);
      resolve();
    };
    synth.speak(u);
  });
}

/*
 * Letter names spelled out, so the voice says "ay", "bee", "see". Passing the letter itself
 * goes wrong both ways: "A" is read as "capital A", and a lone "a" can be read as "uh".
 */
const LETTER_NAMES: Record<string, string> = {
  a: "ay", b: "bee", c: "see", d: "dee", e: "ee", f: "eff", g: "jee", h: "aitch", i: "eye",
  j: "jay", k: "kay", l: "ell", m: "em", n: "en", o: "oh", p: "pee", q: "cue", r: "ar",
  s: "ess", t: "tee", u: "you", v: "vee", w: "double you", x: "ex", y: "why", z: "zed",
};

export const speakLetter = (letter: string) => speak(LETTER_NAMES[letter.toLowerCase()] ?? letter.toLowerCase(), LETTER_RATE);

export function stopSpeaking(): void {
  synth?.cancel();
}
