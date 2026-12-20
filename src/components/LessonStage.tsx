import type { ReactNode } from "react";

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

export function PrimaryButton({
  children,
  onClick,
  disabled,
}: {
  children: ReactNode;
  onClick: () => void;
  /** Greyed out and does nothing (until the word is spelled, the answer found, or 7 seconds pass). */
  disabled?: boolean;
}) {
  return (
    <button type="button" className="btn btn-primary" onClick={onClick} disabled={disabled}>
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

/** The icons a lesson uses instead of words on its small buttons. Drawn, never emoji. */
function Icon({ name }: { name: "back" | "info" | "speaker" | "syllables" }) {
  return (
    <svg className="btn-icon-svg" viewBox="0 0 24 24" aria-hidden="true">
      {name === "back" && <path d="M19 12H5M11 6l-6 6 6 6" />}
      {name === "info" && (
        <>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M12 11v6" />
          <circle cx="12" cy="7.5" r="0.6" className="fill" />
        </>
      )}
      {name === "speaker" && (
        <>
          <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" className="fill" />
          <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
        </>
      )}
      {name === "syllables" && (
        <>
          <rect x="2.5" y="8" width="5.5" height="8" rx="1.5" />
          <rect x="9.25" y="8" width="5.5" height="8" rx="1.5" />
          <rect x="16" y="8" width="5.5" height="8" rx="1.5" />
        </>
      )}
    </svg>
  );
}

/** ← : back one step, or to the previous object. */
export function BackButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" className="btn btn-secondary btn-icon" onClick={onClick} disabled={disabled} aria-label="Back">
      <Icon name="back" />
    </button>
  );
}

/** i : shows the answer while it is on, hides it again when tapped a second time. */
export function InfoToggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      className={`btn btn-secondary btn-icon${on ? " on" : ""}`}
      onClick={onToggle}
      aria-pressed={on}
      aria-label={on ? "Hide the answer" : "Show the answer"}
    >
      <Icon name="info" />
    </button>
  );
}

/** Three blocks: splits the word into syllables and sounds and says them, until tapped again. */
export function SyllablesToggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      className={`btn btn-secondary btn-icon${on ? " on" : ""}`}
      onClick={onToggle}
      aria-pressed={on}
      aria-label={on ? "Hide the syllables" : "Syllables and sounds"}
    >
      <Icon name="syllables" />
    </button>
  );
}

/** Speaker: says the word (slowly) again. */
export function SpeakerButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="btn btn-secondary btn-icon" onClick={onClick} aria-label="Hear it">
      <Icon name="speaker" />
    </button>
  );
}

/** Row of 1–3 prompt pictures (object + destination). */
export function MediaRow({ children }: { children: ReactNode }) {
  return <div className="media-row">{children}</div>;
}
