import type { Category, WritingItem } from "../../engine/types";
import { img } from "../helpers";
import { GROUPS, type Words } from "./spelling";

/*
 * Write it: the same words and photos as Spelling, written by hand on paper. Simple (3 to 5
 * letters) and Complex (6 or more) open like folders, each with the same groups.
 */

export const WRITE_SIMPLE = "write-simple";
export const WRITE_COMPLEX = "write-complex";

export const writingCategories: Category[] = [
  { id: WRITE_SIMPLE, title: "Simple", modeId: "write", cover: img("/media/fruits/mango.webp", "Mango") },
  { id: WRITE_COMPLEX, title: "Complex", modeId: "write", cover: img("/media/fruits/banana.webp", "Banana") },
  ...GROUPS.map((g) => ({ id: `${WRITE_SIMPLE}-${g.id}`, title: g.title, modeId: "write", parentId: WRITE_SIMPLE })),
  ...GROUPS.map((g) => ({ id: `${WRITE_COMPLEX}-${g.id}`, title: g.title, modeId: "write", parentId: WRITE_COMPLEX })),
];

const list = (categoryId: string, words: Words): WritingItem[] =>
  words.map(([word, src]) => ({ kind: "writing", id: `${categoryId}-${word}`, categoryId, word, image: img(src, word) }));

export const writingItems: WritingItem[] = [
  ...GROUPS.flatMap((g) => list(`${WRITE_SIMPLE}-${g.id}`, g.simple)),
  ...GROUPS.flatMap((g) => list(`${WRITE_COMPLEX}-${g.id}`, g.complex)),
];
