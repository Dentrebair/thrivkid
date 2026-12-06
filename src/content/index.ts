import type { Category, LessonItem, Mode } from "../engine/types";
import { categories } from "./categories";
import { modes } from "./modes";
import { conceptItems, positionItems } from "./items/concepts";
import { goItems, putItItems, sequenceItems, sortingItems } from "./items/instructions";
import { mealItems } from "./items/meals";
import { oddOneOutItems } from "./items/odd-one-out";
import { actionItems, peoplePlacesItems } from "./items/people-places";
import { spellingItems } from "./items/spelling";
import { thingItems } from "./items/things";
import { writingItems } from "./items/writing";
import { MY_WORDS, myWordItems } from "./myWords";

export { categories, modes };

/** Every lesson item. Add a new content file's export here. */
export const items: LessonItem[] = [
  ...thingItems,
  ...mealItems,
  ...conceptItems,
  ...positionItems,
  ...putItItems,
  ...sortingItems,
  ...goItems,
  ...sequenceItems,
  ...peoplePlacesItems,
  ...actionItems,
  ...spellingItems,
  ...writingItems,
  ...oddOneOutItems,
];

export const getMode = (id: string): Mode | undefined => modes.find((m) => m.id === id);
export const getCategory = (id: string): Category | undefined => categories.find((c) => c.id === id);
/** The categories on a mode screen: top level only (Food, not Breakfast). */
export const categoriesForMode = (modeId: string): Category[] => categories.filter((c) => c.modeId === modeId && !c.parentId);
/** Categories shown inside another one (Food → Breakfast, Lunch…). */
export const childCategories = (parentId: string): Category[] => categories.filter((c) => c.parentId === parentId);
/** "My words" lives on this device, so it is read fresh each time. */
export const itemsForCategory = (categoryId: string): LessonItem[] =>
  categoryId === MY_WORDS ? myWordItems() : items.filter((i) => i.categoryId === categoryId);
/** A category's own items plus those of the categories inside it (for counts and covers). */
export const itemsUnder = (categoryId: string): LessonItem[] => [
  ...itemsForCategory(categoryId),
  ...childCategories(categoryId).flatMap((c) => itemsUnder(c.id)),
];
export const itemsForModes = (modeIds: string[]): LessonItem[] => {
  const ids = new Set(categories.filter((c) => modeIds.includes(c.modeId)).map((c) => c.id));
  return [...items, ...(ids.has(MY_WORDS) ? myWordItems() : [])].filter((i) => ids.has(i.categoryId));
};
