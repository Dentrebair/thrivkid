import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { itemPicture } from "../engine/picture";
import type { LessonItem } from "../engine/types";
import { assetUrl } from "../engine/url";

interface Props {
  id: string;
  items: LessonItem[];
  current: number;
  onPick: (index: number) => void;
  onClose: () => void;
}

const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * "Skip to": every object in this lesson as a strip of photos that slides left and right.
 * Photos and numbers only, never names: the child can see the screen, and words stay
 * hidden until Show. Screen readers still get each name.
 */
export function SkipGallery({ id, items, current, onPick, onClose }: Props) {
  const listRef = useRef<HTMLOListElement>(null);
  const currentRef = useRef<HTMLButtonElement>(null);

  // Open on the current object, centred, with keyboard focus on it.
  useEffect(() => {
    currentRef.current?.scrollIntoView({ inline: "center", block: "nearest", behavior: "instant" as ScrollBehavior });
    currentRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const slide = (direction: -1 | 1) => {
    const list = listRef.current;
    if (!list) return;
    list.scrollBy({ left: direction * list.clientWidth * 0.8, behavior: reduceMotion() ? "auto" : "smooth" });
  };

  // Left and right arrows move between photos, like a row of keys.
  const onListKey = (e: KeyboardEvent<HTMLOListElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const buttons = [...(listRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [])];
    const at = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const next = buttons[Math.max(0, Math.min(buttons.length - 1, at + (e.key === "ArrowRight" ? 1 : -1)))];
    if (next) {
      e.preventDefault();
      e.stopPropagation();
      next.focus();
      next.scrollIntoView({ inline: "nearest", block: "nearest", behavior: reduceMotion() ? "auto" : "smooth" });
    }
  };

  return (
    <div className="skip" id={id} role="region" aria-label="Skip to an object">
      <button type="button" className="skip-slide" onClick={() => slide(-1)} aria-label="Slide left">
        ‹
      </button>
      <ol className="skip-list" ref={listRef} onKeyDown={onListKey}>
        {items.map((item, i) => {
          const picture = itemPicture(item);
          return (
            <li key={`${i}-${item.id}`}>
              <button
                type="button"
                ref={i === current ? currentRef : undefined}
                className="skip-item"
                aria-current={i === current ? "true" : undefined}
                aria-label={`${i + 1}: ${picture?.alt ?? item.id}${i === current ? " (now)" : ""}`}
                onClick={() => onPick(i)}
              >
                <span className="skip-photo">{picture && <Thumb src={picture.src} />}</span>
                <span className="skip-num" aria-hidden="true">
                  {i + 1}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <button type="button" className="skip-slide" onClick={() => slide(1)} aria-label="Slide right">
        ›
      </button>
    </div>
  );
}

function Thumb({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return <img src={assetUrl(src)} alt="" width={160} height={120} loading="lazy" draggable={false} onError={() => setFailed(true)} />;
}
