import type { LearningStep, Media, TeachingText } from "../engine/types";

/** Shorthands that keep content files readable. They never change the text. */
export const img = (src: string, alt: string): Media => ({ type: "image", src, alt });
export const gif = (src: string, alt: string): Media => ({ type: "gif", src, alt });

export const step = (question: TeachingText, answer: TeachingText, extra?: Partial<LearningStep>): LearningStep => ({
  question,
  answer,
  ...extra,
});

/** Still frames of an action: frames("/media/x/bottle-on-table", ["…", "…"]) → bottle-on-table-1.webp, -2.webp */
export const frames = (base: string, captions: string[]): Media[] =>
  captions.map((alt, i) => img(`${base}-${i + 1}.webp`, alt));
