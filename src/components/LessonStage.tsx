import type { ReactNode } from "react";
import { HOLD_MS } from "../engine/hooks";

export type TextVariant = "question" | "answer" | "command";

interface Props {
  media?: ReactNode;
  text: ReactNode;
  variant: TextVariant;
  /**
   * Keep the sentence's space but don't show it. Before Show the child sees only the
   * picture; reserving the space stops the picture jumping when the text appears.
   */
  hideText?: boolean;
  /** Number of steps and current index, drawn as small dots for the parent. */
  progress?: { count: number; index: number };
  /** Optional panel shown between the picture and the buttons (the Skip to gallery). */
  panel?: ReactNode;
  actions: ReactNode;
}

/**
 * The one layout every lesson uses:
 * ONE SHORT LINE (above the picture, hidden until Show) → LARGE MEDIA → ONE BUTTON.
 */
export function LessonStage({ media, text, variant, hideText, progress, panel, actions }: Props) {
  return (
    <div className={`stage stage-${variant}${media ? "" : " stage-no-media"}`}>
      <div className="stage-text" aria-live="polite">
        <p className={`teach teach-${variant}${hideText ? " teach-hidden" : ""}`} aria-hidden={hideText || undefined}>
          {text}
        </p>
        {progress && progress.count > 1 && (
          <div className="dots" aria-hidden="true">
            {Array.from({ length: progress.count }, (_, i) => (
              <span key={i} className={i === progress.index ? "dot on" : i < progress.index ? "dot done" : "dot"} />
            ))}
          </div>
        )}
      </div>
      {media && <div className="stage-media">{media}</div>}
      {panel}
      <div className="stage-actions">{actions}</div>
    </div>
  );
}

/**
 * `waiting`: the answer has only just appeared. The button fills up over the hold and
 * does nothing until it is full (the lesson's own action checks the hold too, for the keyboard).
 */
export function PrimaryButton({
  children,
  onClick,
  waiting,
  disabled,
}: {
  children: ReactNode;
  onClick: () => void;
  waiting?: boolean;
  /** Greyed out and does nothing (Spelling's Show, until the word is spelled). */
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      className={`btn btn-primary${waiting ? " waiting" : ""}`}
      style={waiting ? { ["--hold" as string]: `${HOLD_MS}ms` } : undefined}
      aria-disabled={waiting || undefined}
      disabled={disabled}
      onClick={waiting ? undefined : onClick}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  onClick,
  disabled,
  expanded,
  controls,
  id,
}: {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  /** For a button that opens a panel (Skip to). */
  expanded?: boolean;
  controls?: string;
  id?: string;
}) {
  return (
    <button
      type="button"
      id={id}
      className="btn btn-secondary"
      onClick={onClick}
      disabled={disabled}
      aria-expanded={expanded}
      aria-controls={controls}
    >
      {children}
    </button>
  );
}

/** Row of 1–3 prompt pictures (object + destination). */
export function MediaRow({ children }: { children: ReactNode }) {
  return <div className="media-row">{children}</div>;
}
