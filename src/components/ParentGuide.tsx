import { getCategory, itemsForCategory } from "../content";
import { usePrimaryKey } from "../engine/hooks";
import type { LessonItem, Media } from "../engine/types";
import { useTeachingText } from "../lessons/shared";
import { MediaView } from "./MediaView";
import { PrimaryButton } from "./LessonStage";

interface Row {
  /** What the parent does: say it aloud, or tap a button. */
  action: string;
  /** The words, exactly as the lesson stores them. */
  words?: string;
}

/**
 * For the parent, not the child: one worked example from the category (its first item),
 * so the parent knows what to ask while the child sees only the picture.
 */
export function ParentGuide({ categoryId, onClose, closeLabel }: { categoryId: string; onClose: () => void; closeLabel: string }) {
  const t = useTeachingText();
  usePrimaryKey(onClose, { overlay: true });
  const category = getCategory(categoryId);
  const example = itemsForCategory(categoryId)[0];
  if (!example) return null;

  const { picture, rows } = describe(example, t);

  return (
    <div className="guide">
      <div className="guide-body">
        <h2 className="guide-title">How to teach {category?.title ?? "this lesson"}</h2>
        <p className="guide-tip">For you, the parent: the child sees only the picture. Say the words out loud, wait for the child to answer, then tap the button.</p>

        <div className="guide-example">
          {picture && (
            <div className="guide-picture">
              <MediaView media={picture} compact />
            </div>
          )}
          <ol className="guide-rows">
            {rows.map((r, i) => (
              <li key={i}>
                <span className="guide-action">{r.action}</span>
                {r.words && <span className="guide-words">{r.words}</span>}
              </li>
            ))}
          </ol>
        </div>
        <p className="hint">Every lesson in {category?.title ?? "this category"} works the same way. Tap ? in the lesson to see this again.</p>
      </div>
      <div className="stage-actions">
        <PrimaryButton onClick={onClose}>{closeLabel}</PrimaryButton>
      </div>
    </div>
  );
}

function describe(item: LessonItem, t: ReturnType<typeof useTeachingText>): { picture?: Media; rows: Row[] } {
  switch (item.kind) {
    case "recognition":
      return {
        picture: item.image,
        rows: item.learningSteps.flatMap((s, i) => [
          { action: i === 0 ? "Ask" : "Tap Next, then ask", words: t(s.question) },
          { action: "Tap Show", words: t(s.answer) },
        ]),
      };
    case "spatial":
      return {
        picture: item.image,
        rows: [
          { action: "Ask", words: t(item.question) },
          { action: "Tap Show", words: t(item.answer) },
        ],
      };
    case "instruction": {
      const frames = Array.isArray(item.demonstration) ? item.demonstration : [];
      const phrases = frames.map((f) => (f.label ? t(f.label) : "")).filter(Boolean);
      return {
        picture: item.promptMedia?.[0],
        rows: [
          { action: "Say", words: t(item.command) },
          { action: "Let the child try it for real" },
          { action: "Tap Show Me", words: phrases.length ? phrases.join(" → ") : t(item.command) },
        ],
      };
    }
    case "sequence":
      return {
        picture: item.promptMedia?.[0],
        rows: [
          { action: "Say", words: t(item.command) },
          { action: "Let the child try it for real" },
          { action: "Tap Show Me, then Next Step", words: item.steps.map(t).join(" → ") },
        ],
      };
  }
}
