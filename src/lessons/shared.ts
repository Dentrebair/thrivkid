import { useCallback } from "react";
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
}

/** Resolve teaching text at the parent's chosen language level. */
export function useTeachingText(): (text: TeachingText) => string {
  const { settings } = useSettings();
  return useCallback((text: TeachingText) => resolveText(text, settings.languageLevel), [settings.languageLevel]);
}
