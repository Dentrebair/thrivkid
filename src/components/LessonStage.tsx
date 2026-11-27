import type { ReactNode } from "react";

export type TextVariant = "question" | "answer" | "command";

interface Props {
  media?: ReactNode;
  text: ReactNode;
  variant: TextVariant;
  /** Number of steps and current index, drawn as small dots for the parent. */
  progress?: { count: number; index: number };
  actions: ReactNode;
}

/**
 * The one layout every lesson uses:
 * ONE SHORT LINE (above the picture) → LARGE MEDIA → ONE BUTTON.
 */
export function LessonStage({ media, text, variant, progress, actions }: Props) {
  return (
    <div className={`stage stage-${variant}${media ? "" : " stage-no-media"}`}>
      <div className="stage-text" aria-live="polite">
        <p className={`teach teach-${variant}`}>{text}</p>
        {progress && progress.count > 1 && (
          <div className="dots" aria-hidden="true">
            {Array.from({ length: progress.count }, (_, i) => (
              <span key={i} className={i === progress.index ? "dot on" : i < progress.index ? "dot done" : "dot"} />
            ))}
          </div>
        )}
      </div>
      {media && <div className="stage-media">{media}</div>}
      <div className="stage-actions">{actions}</div>
    </div>
  );
}

export function PrimaryButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button type="button" className="btn btn-primary" onClick={onClick}>
      {children}
    </button>
  );
}

export function SecondaryButton({ children, onClick, disabled }: { children: ReactNode; onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" className="btn btn-secondary" onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

/** Row of 1–3 prompt pictures (object + destination). */
export function MediaRow({ children }: { children: ReactNode }) {
  return <div className="media-row">{children}</div>;
}
