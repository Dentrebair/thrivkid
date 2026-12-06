import { Fragment, useEffect, useState } from "react";
import type { Demonstration, Media } from "../engine/types";
import { useTeachingText } from "../lessons/shared";
import { assetUrl } from "../engine/url";

interface Props {
  media: Media;
  /** Change this number to restart a GIF from its first frame. */
  replayKey?: number;
  /** Shown on the placeholder when the file is missing (demonstration shot list). */
  fallbackSteps?: string[];
  compact?: boolean;
  /** Show the alt text on the placeholder (only once i shows the demonstration, where it can't give the answer away). */
  showAlt?: boolean;
}

/**
 * Renders any Media type. While a file doesn't exist yet, shows a quiet
 * placeholder with the expected path — never the answer in big letters.
 */
export function MediaView({ media, replayKey = 0, fallbackSteps, compact, showAlt }: Props) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const onError = () => setFailedSrc(media.src);

  if (failedSrc === media.src) {
    return (
      <div className={`media-placeholder${compact ? " compact" : ""}`} role="img" aria-label={media.alt}>
        <span className="media-placeholder-label">{media.type === "gif" ? "GIF missing" : "Photo missing"}</span>
        {showAlt && <span className="media-placeholder-alt">{media.alt}</span>}
        {fallbackSteps && fallbackSteps.length > 0 && (
          <ol className="media-placeholder-steps">
            {fallbackSteps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        )}
        {!compact && <code className="media-placeholder-path">public{media.src}</code>}
      </div>
    );
  }

  switch (media.type) {
    case "video":
      return (
        <video
          key={`${media.src}#${replayKey}`}
          className="media"
          src={assetUrl(media.src)}
          aria-label={media.alt}
          autoPlay
          muted
          loop
          playsInline
          onError={onError}
        />
      );
    case "audio":
      return <audio className="media-audio" src={assetUrl(media.src)} aria-label={media.alt} controls onError={onError} />;
    case "gif":
    case "image":
    default: {
      // A query string forces the browser to restart the GIF animation.
      const src = assetUrl(media.type === "gif" && replayKey > 0 ? `${media.src}?replay=${replayKey}` : media.src);
      return <img key={src} className="media" src={src} alt={media.alt} draggable={false} onError={onError} />;
    }
  }
}

/** Card cover: shows the photo if it exists, otherwise nothing (the tile colour shows through). */
export function CoverImage({ media }: { media?: Media }) {
  const [failed, setFailed] = useState(false);
  if (!media || failed || media.type === "audio") return null;
  return <img className="tile-cover" src={assetUrl(media.src)} alt="" draggable={false} onError={() => setFailed(true)} />;
}

const FRAME_DELAY_MS = 1400;

/**
 * Still frames of an action, revealed one after another with arrows between them:
 * [child holding bottle] → [child keeping bottle on table].
 * Change `replayKey` to play the reveal again.
 */
export function FrameSequence({ frames, replayKey = 0 }: { frames: Media[]; replayKey?: number }) {
  const t = useTeachingText();
  const [shown, setShown] = useState(1);

  useEffect(() => {
    setShown(1);
    const id = window.setInterval(() => {
      setShown((n) => {
        if (n >= frames.length) window.clearInterval(id);
        return Math.min(n + 1, frames.length);
      });
    }, FRAME_DELAY_MS);
    return () => window.clearInterval(id);
  }, [replayKey, frames.length]);

  return (
    <div className="frames">
      {frames.map((frame, i) => (
        <Fragment key={frame.src}>
          {i > 0 && (
            <span className={`frame-arrow${i < shown ? " in" : ""}`} aria-hidden="true">
              →
            </span>
          )}
          <figure className={`frame${i < shown ? " in" : ""}`}>
            <div className="frame-media">
              <MediaView media={frame} compact showAlt />
            </div>
            <figcaption className="frame-label">
              <span className="frame-num" aria-hidden="true">
                {i + 1}
              </span>
              {frame.label && t(frame.label)}
            </figcaption>
          </figure>
        </Fragment>
      ))}
    </div>
  );
}

/** A demonstration is either one GIF/video or a list of still frames. */
export function DemonstrationView({ demo, replayKey, fallbackSteps }: { demo: Demonstration; replayKey: number; fallbackSteps?: string[] }) {
  if (Array.isArray(demo)) {
    return demo.length === 1 ? <MediaView media={demo[0]} showAlt /> : <FrameSequence frames={demo} replayKey={replayKey} />;
  }
  return <MediaView media={demo} replayKey={replayKey} fallbackSteps={fallbackSteps} showAlt />;
}
