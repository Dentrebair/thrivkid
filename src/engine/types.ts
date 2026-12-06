/**
 * Content model for Visual Learning.
 *
 * Every screen is driven by these types. To add lessons, add data —
 * never a new component per topic (see README → "Adding content").
 */

/* ---------- Media ---------- */

/** image + gif are used in the MVP. video + audio are rendered but not yet used by seed content. */
export type MediaType = "image" | "gif" | "video" | "audio";

export interface Media {
  type: MediaType;
  /** Path under /public, e.g. "/media/vegetables/potato.jpg" */
  src: string;
  /** Plain description. Also shown on the placeholder until the file exists. */
  alt: string;
  /**
   * Short teaching phrase shown under a demonstration photo, e.g. "Take bottle".
   * Rendered exactly as written, like every other teaching sentence.
   */
  label?: TeachingText;
}

/* ---------- Teaching text ---------- */

/**
 * Optional progressive grammar for one sentence.
 * level1 is required and is the default (Minimal).
 */
export interface LanguageLevels {
  level1: string;
  level2?: string;
  level3?: string;
  level4?: string;
}

/**
 * A teaching sentence. A plain string is used at every level.
 * The app renders the chosen string exactly as written — no grammar fixes,
 * no added articles, no punctuation.
 */
export type TeachingText = string | LanguageLevels;

export type LanguageLevel = 1 | 2 | 3 | 4;

/* ---------- Lesson items ---------- */

export interface LearningStep {
  question: TeachingText;
  answer: TeachingText;
  /** Swap the picture for this step only (e.g. "Doctor works hospital" → hospital photo). */
  media?: Media;
  /**
   * Reserved for future speech recognition: words that count as a correct
   * spoken answer (e.g. ["potato"]). Unused in the MVP — the parent decides.
   */
  expected?: string[];
}

interface ItemBase {
  id: string;
  categoryId: string;
}

/** Picture → question → reveal, repeated for each learning step. */
export interface RecognitionItem extends ItemBase {
  kind: "recognition";
  /** Main picture (image or gif). */
  image: Media;
  learningSteps: LearningStep[];
}

/** "Where is bottle?" → "Bottle under table", with the position word highlighted. */
export interface SpatialItem extends ItemBase {
  kind: "spatial";
  /** Position word taught by this item: "on", "under", "left"… Highlighted in the answer. */
  concept: string;
  image: Media;
  question: TeachingText;
  answer: TeachingText;
}

/**
 * How an action is demonstrated once i is tapped:
 * - one GIF or video, or
 * - 2+ still frames shown in order ("child holding bottle" → "child keeping bottle on table").
 */
export type Demonstration = Media | Media[];

/** Command → child does it → parent taps i → demonstration. */
export interface InstructionItem extends ItemBase {
  kind: "instruction";
  command: TeachingText;
  /** What to show with the command (object, destination). Never the demonstration. */
  promptMedia?: Media[];
  demonstration: Demonstration;
  /** Shot list for a GIF demonstration, shown to the parent only while the file is missing. */
  steps?: string[];
}

/**
 * Multi-step command. Once i is tapped, the parent steps through first → next → last.
 * If `demonstration` is a list of frames, frame N is shown with step N.
 */
export interface SequenceItem extends ItemBase {
  kind: "sequence";
  command: TeachingText;
  promptMedia?: Media[];
  demonstration: Demonstration;
  steps: TeachingText[];
}

/**
 * Spell a word: copy it → fill the missing letters → spell it from the picture alone.
 * Without a photo the last step is "from the sound": the app says the word.
 */
export interface SpellingItem extends ItemBase {
  kind: "spelling";
  /** Lowercase letters a–z only. */
  word: string;
  image?: Media;
}

/**
 * Odd one out: four pictures, three that go together and one that doesn't. The child taps
 * the different one. The engine puts the four in a new random order each time.
 */
export interface OddOneOutItem extends ItemBase {
  kind: "odd-one-out";
  /** The three that go together: the same photo three times, or three things of one group. */
  same: Media[];
  /** The different one. */
  odd: Media;
  question: TeachingText;
  /** Said and shown once the different one is found, e.g. "Ball is different". */
  answer: TeachingText;
}

/**
 * Write it: the photo only; the child writes the word on paper. The parent taps Next once
 * it is written (not before 7 seconds). i shows the word while the child needs it.
 */
export interface WritingItem extends ItemBase {
  kind: "writing";
  /** Lowercase letters a–z only. */
  word: string;
  image: Media;
}

export type LessonItem = RecognitionItem | SpatialItem | InstructionItem | SequenceItem | SpellingItem | OddOneOutItem | WritingItem;
export type LessonKind = LessonItem["kind"];

/* ---------- Navigation ---------- */

/** A top-level card on the home screen. */
export interface Mode {
  id: string;
  title: string;
  /** One real teaching sentence from the mode, shown under the title, e.g. "This is potato" */
  example: string;
  cover?: Media;
}

export interface Category {
  id: string;
  title: string;
  modeId: string;
  /** Optional sub-heading on the mode screen, e.g. "Things", "Concepts". */
  group?: string;
  /** Shown inside another category's tile instead of on the mode screen (Food → Breakfast). */
  parentId?: string;
  cover?: Media;
}
