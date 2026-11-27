import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Space / Enter / → trigger the screen's main button, so a parent on a laptop
 * never has to aim. Ignored while a button or form field has focus
 * (the browser already "clicks" a focused button).
 */
export function usePrimaryKey(action: () => void): void {
  const ref = useRef(action);
  ref.current = action;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key !== " " && e.key !== "Enter" && e.key !== "ArrowRight") return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("button, a, input, select, textarea")) return;
      e.preventDefault();
      ref.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}

type FsDoc = Document & { webkitFullscreenElement?: Element; webkitExitFullscreen?: () => void; webkitFullscreenEnabled?: boolean };
type FsEl = HTMLElement & { webkitRequestFullscreen?: () => void };

export function useFullscreen() {
  const doc = document as FsDoc;
  const supported = Boolean(doc.fullscreenEnabled || doc.webkitFullscreenEnabled);
  const current = () => Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
  const [active, setActive] = useState(current);

  useEffect(() => {
    const onChange = () => setActive(current());
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
    };
  }, []);

  const toggle = useCallback(() => {
    if (current()) {
      if (doc.exitFullscreen) void doc.exitFullscreen();
      else doc.webkitExitFullscreen?.();
    } else {
      const el = document.documentElement as FsEl;
      if (el.requestFullscreen) void el.requestFullscreen().catch(() => {});
      else el.webkitRequestFullscreen?.();
    }
  }, []);

  return { supported, active, toggle };
}
