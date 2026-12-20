import { speak, stopSpeaking } from "./speech";

/*
 * Recorded voice clips (public/media/audio, made by `npm run audio`). One clip plays at a time:
 * starting a new run stops whatever is still playing, so fast taps never pile up sound.
 * A run is a list of steps (a clip, or a pause); each step can tell the screen what to
 * highlight while it plays.
 */

export type Step<T> = { clip: string; fallback?: string; mark?: T } | { pause: number; mark?: T };

let audio: HTMLAudioElement | undefined;
/** Ends the clip that is playing now, so a stopped run does not wait for it forever. */
let finish: (() => void) | undefined;
let run = 0;
const FALLBACK_GAP_MS = 400;

/** Plays one clip and resolves when it ends (or fails, or is stopped). */
function play(src: string, fallback: string | undefined, token: number): Promise<void> {
  return new Promise((resolve) => {
    if (typeof Audio === "undefined") return resolve();
    audio?.pause();
    const el = new Audio(src);
    audio = el;
    const done = () => {
      el.onended = el.onerror = null;
      if (finish === done) finish = undefined;
      resolve();
    };
    finish = done;
    // No clip yet (not recorded, or offline): say it with the phone's voice instead.
    // Waits until the phone has finished saying it, so the next syllable never cuts it off.
    let handled = false;
    const failed = () => {
      if (handled || finish !== done) return;
      handled = true;
      el.onended = el.onerror = null;
      // The phone's voice has no silence around it, unlike the clips: add the same ~0.4 s.
      if (fallback && token === run) void speak(fallback).then(() => wait(FALLBACK_GAP_MS)).then(done);
      else done();
    };
    el.onended = done;
    el.onerror = failed;
    el.play().catch((e: unknown) => (e instanceof DOMException && e.name === "NotSupportedError" ? failed() : done()));
  });
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Plays the steps in order. onMark is called with each step's mark as it starts, and with
 * undefined at the end. Resolves false if another run (or stopClips) cut it short.
 */
export async function playSteps<T>(steps: Step<T>[], onMark?: (mark: T | undefined) => void): Promise<boolean> {
  stopClips();
  const token = ++run;
  for (const step of steps) {
    if (token !== run) return false;
    onMark?.(step.mark);
    if ("clip" in step) await play(step.clip, step.fallback, token);
    else await wait(step.pause);
  }
  if (token !== run) return false;
  onMark?.(undefined);
  return true;
}

export const playClip = (clip: string, fallback?: string) => playSteps([{ clip, fallback }]);

export function stopClips(): void {
  run++;
  audio?.pause();
  audio = undefined;
  finish?.();
  stopSpeaking();
}
