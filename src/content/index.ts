import type { Category, LessonItem, Mode } from "../engine/types";
import { categories } from "./categories";
import { modes } from "./modes";
import { conceptItems, positionItems } from "./items/concepts";
import { actionCommandItems, keepItems, putItItems, sequenceItems, sortingItems } from "./items/instructions";
import { mealItems } from "./items/meals";
import { actionItems, peoplePlacesItems } from "./items/people-places";
import { thingItems } from "./items/things";

export { categories, modes };

/** Every lesson item. Add a new content file's export here. */
export const items: LessonItem[] = [
  ...thingItems,
  ...mealItems,
  ...conceptItems,
  ...positionItems,
  ...putItItems,
  ...keepItems,
  ...sortingItems,
  ...actionCommandItems,
  ...sequenceItems,
  ...peoplePlacesItems,
  ...actionItems,
];

export const getMode = (id: string): Mode | undefined => modes.find((m) => m.id === id);
export const getCategory = (id: string): Category | undefined => categories.find((c) => c.id === id);
/** The categories on a mode screen: top level only (Food, not Breakfast). */
export const categoriesForMode = (modeId: string): Category[] => categories.filter((c) => c.modeId === modeId && !c.parentId);
/** Categories shown inside another one (Food → Breakfast, Lunch…). */
export const childCategories = (parentId: string): Category[] => categories.filter((c) => c.parentId === parentId);
export const itemsForCategory = (categoryId: string): LessonItem[] => items.filter((i) => i.categoryId === categoryId);
/** A category's own items plus those of the categories inside it (for counts and covers). */
export const itemsUnder = (categoryId: string): LessonItem[] => [
  ...itemsForCategory(categoryId),
  ...childCategories(categoryId).flatMap((c) => itemsUnder(c.id)),
];
export const itemsForModes = (modeIds: string[]): LessonItem[] => {
  const ids = new Set(categories.filter((c) => modeIds.includes(c.modeId)).map((c) => c.id));
  return items.filter((i) => ids.has(i.categoryId));
};
