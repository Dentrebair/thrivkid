import type { InstructionItem, Media, SequenceItem } from "../../engine/types";
import { frames } from "../helpers";
import { M } from "../media";

/**
 * Each demonstration is 2–3 still photos of the same child doing the action,
 * shown in order after Show Me. Files are `${base}-1.webp`, `${base}-2.webp`…
 * and each caption describes one photo.
 */
function instr(
  id: string,
  categoryId: string,
  command: string,
  promptMedia: Media[],
  base: string,
  captions: string[],
): InstructionItem {
  return { kind: "instruction", id, categoryId, command, promptMedia, demonstration: frames(base, captions) };
}

const I = "/media/instructions";

/* ---------- Put It (spatial instructions) ---------- */

export const putItItems: InstructionItem[] = [
  instr("put-bottle-on-table", "put-it", "Keep bottle on table", [M.bottle, M.table], `${I}/table/bottle-on-table`, [
    "Child holding bottle, standing near table",
    "Child keeping bottle on table",
  ]),
  instr("put-bottle-under-table", "put-it", "Keep bottle under table", [M.bottle, M.table], `${I}/table/bottle-under-table`, [
    "Child holding bottle, standing near table",
    "Child bending down, keeping bottle on floor under table",
  ]),
  instr("put-bottle-left-of-table", "put-it", "Keep bottle left of table", [M.bottle, M.table], `${I}/table/bottle-left-of-table`, [
    "Child holding bottle, standing near table",
    "Child keeping bottle on floor, left of table",
  ]),
  instr("put-bottle-right-of-table", "put-it", "Keep bottle right of table", [M.bottle, M.table], `${I}/table/bottle-right-of-table`, [
    "Child holding bottle, standing near table",
    "Child keeping bottle on floor, right of table",
  ]),
  instr("put-bottle-inside-box", "put-it", "Keep bottle inside box", [M.bottle, M.box], `${I}/box/bottle-inside-box`, [
    "Child holding bottle, standing near open box",
    "Child putting bottle inside box",
  ]),
  instr("put-bottle-outside-box", "put-it", "Keep bottle outside box", [M.bottle, M.box], `${I}/box/bottle-outside-box`, [
    "Child taking bottle out of box",
    "Child keeping bottle on floor next to box",
  ]),
  instr("put-bottle-on-chair", "put-it", "Keep bottle on chair", [M.bottle, M.chair], `${I}/chair/bottle-on-chair`, [
    "Child holding bottle, standing near chair",
    "Child keeping bottle on chair seat",
  ]),
  instr("put-ball-inside-box", "put-it", "Keep ball inside box", [M.ball, M.box], `${I}/box/ball-inside-box`, [
    "Child holding ball, standing near open box",
    "Child putting ball inside box",
  ]),
  instr("put-ball-outside-box", "put-it", "Keep ball outside box", [M.ball, M.box], `${I}/box/ball-outside-box`, [
    "Child taking ball out of box",
    "Child keeping ball on floor next to box",
  ]),
];

/* ---------- Do This: keep things at home ---------- */

export const keepItems: InstructionItem[] = [
  instr("keep-bottle-bedroom", "keep", "Keep bottle in bedroom", [M.bottle, M.bedroom], `${I}/bedroom/bottle-bedroom`, [
    "Child picking up bottle",
    "Child walking into bedroom with bottle",
    "Child keeping bottle on bedside table",
  ]),
  instr("keep-bottle-kitchen", "keep", "Keep bottle in kitchen", [M.bottle, M.kitchen], `${I}/kitchen/bottle-kitchen`, [
    "Child picking up bottle",
    "Child walking into kitchen with bottle",
    "Child keeping bottle on kitchen counter",
  ]),
  instr("keep-book-in-bag", "keep", "Keep book in bag", [M.book, M.bag], `${I}/school-bag/book-in-bag`, [
    "Child holding book, school bag open",
    "Child putting book inside school bag",
  ]),
  instr("keep-toys-in-toy-box", "keep", "Keep toys in toy box", [M.toys, M.toyBox], `${I}/toy-box/toys-in-toy-box`, [
    "Child picking up toys from floor",
    "Child putting toys inside toy box",
  ]),
  instr("keep-clothes-in-cupboard", "keep", "Keep clothes in cupboard", [M.clothes, M.cupboard], `${I}/cupboard/clothes-in-cupboard`, [
    "Child holding folded clothes, standing at cupboard",
    "Child opening cupboard door",
    "Child keeping clothes inside cupboard",
  ]),
  instr("keep-plate-in-kitchen", "keep", "Keep plate in kitchen", [M.plate, M.kitchen], `${I}/kitchen/plate-kitchen`, [
    "Child holding plate with both hands",
    "Child keeping plate on kitchen counter",
  ]),
  instr("keep-pillow-on-bed", "keep", "Keep pillow on bed", [M.pillow, M.bed], `${I}/bed/pillow-on-bed`, [
    "Child holding pillow, standing near bed",
    "Child keeping pillow on bed",
  ]),
  instr("keep-book-on-table", "keep", "Keep book on table", [M.book, M.table], `${I}/table/book-on-table`, [
    "Child holding book, standing near table",
    "Child keeping book on table",
  ]),
  instr("keep-shoes-near-door", "keep", "Keep shoes near door", [M.shoes, M.door], `${I}/door/shoes-near-door`, [
    "Child holding pair of shoes",
    "Child keeping shoes on floor near door",
  ]),
  instr("keep-bottle-in-fridge", "keep", "Keep bottle in fridge", [M.bottle, M.fridge], `${I}/fridge/bottle-in-fridge`, [
    "Child holding bottle, fridge door open",
    "Child putting bottle inside fridge",
  ]),
];

/* ---------- Do This: sorting ---------- */

export const sortingItems: InstructionItem[] = [
  instr("sort-vegetables", "sorting", "Keep vegetables in vegetable basket", [M.vegetables, M.vegetableBasket], `${I}/vegetable-basket/vegetables-in-basket`, [
    "Child picking up vegetables",
    "Child putting vegetables inside vegetable basket",
  ]),
  instr("sort-fruits", "sorting", "Keep fruits in fruit basket", [M.fruits, M.fruitBasket], `${I}/fruit-basket/fruits-in-basket`, [
    "Child picking up fruits",
    "Child putting fruits inside fruit basket",
  ]),
  instr("sort-clothes", "sorting", "Keep clothes in clothes basket", [M.clothes, M.clothesBasket], `${I}/clothes-basket/clothes-in-basket`, [
    "Child picking up clothes",
    "Child putting clothes inside clothes basket",
  ]),
  instr("sort-books", "sorting", "Keep books on bookshelf", [M.book, M.bookshelf], `${I}/bookshelf/books-on-bookshelf`, [
    "Child holding books, standing at bookshelf",
    "Child keeping books on bookshelf",
  ]),
  // Same action as "Keep toys in toy box": reuses those photos.
  instr("sort-toys", "sorting", "Keep toys in toy box", [M.toys, M.toyBox], `${I}/toy-box/toys-in-toy-box`, [
    "Child picking up toys from floor",
    "Child putting toys inside toy box",
  ]),
];

/* ---------- Do This: bring / give / take / go ---------- */

export const actionCommandItems: InstructionItem[] = [
  instr("bring-bottle", "bring", "Bring bottle", [M.bottle], `${I}/bring/bring-bottle`, [
    "Child picking up bottle",
    "Child giving bottle to father",
  ]),
  instr("bring-book", "bring", "Bring book", [M.book], `${I}/bring/bring-book`, [
    "Child picking up book",
    "Child giving book to father",
  ]),

  instr("give-ball-father", "give", "Give ball to father", [M.ball, M.father], `${I}/give/ball-to-father`, [
    "Child holding ball, walking to father",
    "Child giving ball to father",
  ]),
  instr("give-bottle-grandmother", "give", "Give bottle to grandmother", [M.bottle, M.grandmother], `${I}/give/bottle-to-grandmother`, [
    "Child holding bottle, walking to grandmother",
    "Child giving bottle to grandmother",
  ]),

  instr("take-plate-kitchen", "take", "Take plate to kitchen", [M.plate, M.kitchen], `${I}/kitchen/take-plate-kitchen`, [
    "Child holding plate with both hands",
    "Child walking into kitchen with plate",
    "Child keeping plate on kitchen counter",
  ]),

  instr("go-bedroom", "go", "Go to bedroom", [M.bedroom], `${I}/go/go-bedroom`, [
    "Child walking to bedroom door",
    "Child standing inside bedroom with empty hands",
  ]),
  instr("go-bathroom", "go", "Go to bathroom", [M.bathroom], `${I}/go/go-bathroom`, [
    "Child walking to bathroom door",
    "Child standing inside bathroom",
  ]),
  instr("sit-on-chair", "go", "Sit on chair", [M.chair], `${I}/chair/sit-on-chair`, [
    "Child standing next to chair",
    "Child sitting on chair",
  ]),
  instr("stand-near-table", "go", "Stand near table", [M.table], `${I}/table/stand-near-table`, [
    "Child walking to table",
    "Child standing still next to table",
  ]),
  instr("come-to-father", "go", "Come to father", [M.father], `${I}/go/come-to-father`, [
    "Child walking toward father",
    "Child standing in front of father",
  ]),
  instr("walk-with-grandmother", "go", "Walk with grandmother", [M.grandmother], `${I}/go/walk-with-grandmother`, [
    "Child holding grandmother's hand",
    "Child and grandmother walking together",
  ]),
];

/* ---------- Do This: multi-step (sequence engine) — one photo per step ---------- */

export const sequenceItems: SequenceItem[] = [
  {
    kind: "sequence",
    id: "seq-bottle-table",
    categoryId: "multi-step",
    command: "Take bottle and keep on table",
    promptMedia: [M.bottle, M.table],
    steps: ["Pick bottle", "Walk to table", "Put bottle on table"],
    demonstration: frames(`${I}/multi-step/bottle-to-table`, [
      "Child picking up bottle",
      "Child walking to table with bottle",
      "Child keeping bottle on table",
    ]),
  },
  {
    kind: "sequence",
    id: "seq-clothes-cupboard",
    categoryId: "multi-step",
    command: "Take clothes and keep in cupboard",
    promptMedia: [M.clothes, M.cupboard],
    steps: ["Pick clothes", "Walk to cupboard", "Open cupboard", "Put clothes inside", "Close cupboard"],
    demonstration: frames(`${I}/multi-step/clothes-to-cupboard`, [
      "Child picking up folded clothes",
      "Child walking to cupboard with clothes",
      "Child opening cupboard door",
      "Child keeping clothes inside cupboard",
      "Child closing cupboard door",
    ]),
  },
  {
    kind: "sequence",
    id: "seq-book-bag",
    categoryId: "multi-step",
    command: "Take book and keep in bag",
    promptMedia: [M.book, M.bag],
    steps: ["Pick book", "Find school bag", "Open bag", "Put book inside"],
    demonstration: frames(`${I}/multi-step/book-to-bag`, [
      "Child picking up book",
      "Child finding school bag",
      "Child opening school bag",
      "Child putting book inside school bag",
    ]),
  },
];
