import type { LessonItem, Media } from "./types";

/** The one picture that stands for a lesson item (its photo, or the first object of a command). */
export function itemPicture(item?: LessonItem): Media | undefined {
  if (!item) return undefined;
  // One of the three that go together: the different one would give the answer away.
  if (item.kind === "odd-one-out") return item.same[0];
  if (item.kind === "recognition" || item.kind === "spatial" || item.kind === "spelling" || item.kind === "writing") return item.image;
  if (item.promptMedia?.[0]) return item.promptMedia[0];
  return Array.isArray(item.demonstration) ? item.demonstration[0] : item.demonstration;
}
