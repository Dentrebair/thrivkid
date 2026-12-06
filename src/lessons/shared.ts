import { useCallback, type ReactNode } from "react";
import { resolveText } from "../engine/text";
import type { TeachingText } from "../engine/types";
import { useSettings } from "../settings";

/** Props every lesson engine receives from the LessonPlayer. */
export interface EngineProps<T> {
  item: T;
  /** Move to the next item. */
  onFinish: () => void;
  /** Move to the previous item (undefined on the first one). */
  onBack?: () => void;
  /** Label for the last button: "Next Object", "Next", "Finish". */
  finishLabel: string;
  /**
   * "Skip to": a button the engine places just before its main button, and the gallery panel
   * it opens, shown above the buttons. Both come from the LessonPlayer (it owns the item list).
   */
  skipTo?: { button: ReactNode; panel: ReactNode };
  /** The child needed help with this item (spelling: a wrong letter or Show on the last step). */
  onMissed?: () => void;
  /** The parent guide is covering the lesson (it stays mounted underneath). */
  hidden?: boolean;
}

/** Resolve teaching text at the parent's chosen language level. */
export function useTeachingText(): (text: TeachingText) => string {
  const { settings } = useSettings();
  return useCallback((text: TeachingText) => resolveText(text, settings.languageLevel), [settings.languageLevel]);
}
