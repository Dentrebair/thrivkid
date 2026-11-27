import type { InstructionItem, Media, SequenceItem } from "../../engine/types";
import { frames, type Frame } from "../helpers";
import { M } from "../media";

/**
 * Each demonstration is 2–3 still photos of the same child doing the action,
 * shown in order after Show Me. Files are `${base}-1.webp`, `${base}-2.webp`…
 * Each photo is [short phrase shown under it, description used to generate it].
 */
function instr(
  id: string,
  categoryId: string,
  command: string,
  promptMedia: Media[],
  base: string,
  list: Frame[],
): InstructionItem {
  return { kind: "instruction", id, categoryId, command, promptMedia, demonstration: frames(base, list) };
}

const I = "/media/instructions";

/* ---------- Put It (spatial instructions) ---------- */

export const putItItems: InstructionItem[] = [
  instr("put-bottle-on-table", "put-it", "Keep bottle on table", [M.bottle, M.table], `${I}/table/bottle-on-table`, [
    ["Take bottle", "Child holding bottle, standing near table"],
    ["Keep bottle on table", "Child keeping bottle on table"],
  ]),
  instr("put-bottle-under-table", "put-it", "Keep bottle under table", [M.bottle, M.table], `${I}/table/bottle-under-table`, [
    ["Take bottle", "Child holding bottle, standing near table"],
    ["Keep bottle under table", "Child bending down, keeping bottle on floor under table"],
  ]),
  instr("put-bottle-left-of-table", "put-it", "Keep bottle left of table", [M.bottle, M.table], `${I}/table/bottle-left-of-table`, [
    ["Take bottle", "Child holding bottle, standing near table"],
    ["Keep bottle left of table", "Child keeping bottle on floor, left of table"],
  ]),
  instr("put-bottle-right-of-table", "put-it", "Keep bottle right of table", [M.bottle, M.table], `${I}/table/bottle-right-of-table`, [
    ["Take bottle", "Child holding bottle, standing near table"],
    ["Keep bottle right of table", "Child keeping bottle on floor, right of table"],
  ]),
  instr("put-bottle-inside-box", "put-it", "Keep bottle inside box", [M.bottle, M.box], `${I}/box/bottle-inside-box`, [
    ["Take bottle", "Child holding bottle, standing near open box"],
    ["Keep bottle inside box", "Child putting bottle inside box"],
  ]),
  instr("put-bottle-outside-box", "put-it", "Keep bottle outside box", [M.bottle, M.box], `${I}/box/bottle-outside-box`, [
    ["Take bottle out", "Child taking bottle out of box"],
    ["Keep bottle outside box", "Child keeping bottle on floor next to box"],
  ]),
  instr("put-bottle-on-chair", "put-it", "Keep bottle on chair", [M.bottle, M.chair], `${I}/chair/bottle-on-chair`, [
    ["Take bottle", "Child holding bottle, standing near chair"],
    ["Keep bottle on chair", "Child keeping bottle on chair seat"],
  ]),
  instr("put-ball-inside-box", "put-it", "Keep ball inside box", [M.ball, M.box], `${I}/box/ball-inside-box`, [
    ["Take ball", "Child holding ball, standing near open box"],
    ["Keep ball inside box", "Child putting ball inside box"],
  ]),
  instr("put-ball-outside-box", "put-it", "Keep ball outside box", [M.ball, M.box], `${I}/box/ball-outside-box`, [
    ["Take ball out", "Child taking ball out of box"],
    ["Keep ball outside box", "Child keeping ball on floor next to box"],
  ]),
];

/* ---------- Do This: keep things at home ---------- */

export const keepItems: InstructionItem[] = [
  instr("keep-bottle-bedroom", "keep", "Keep bottle in bedroom", [M.bottle, M.bedroom], `${I}/bedroom/bottle-bedroom`, [
    ["Take bottle", "Child picking up bottle"],
    ["Go to bedroom", "Child walking into bedroom with bottle"],
    ["Keep bottle on table", "Child keeping bottle on bedside table"],
  ]),
  instr("keep-bottle-kitchen", "keep", "Keep bottle in kitchen", [M.bottle, M.kitchen], `${I}/kitchen/bottle-kitchen`, [
    ["Take bottle", "Child picking up bottle"],
    ["Go to kitchen", "Child walking into kitchen with bottle"],
    ["Keep bottle on counter", "Child keeping bottle on kitchen counter"],
  ]),
  instr("keep-book-in-bag", "keep", "Keep book in bag", [M.book, M.bag], `${I}/school-bag/book-in-bag`, [
    ["Take book", "Child holding book, school bag open"],
    ["Keep book in bag", "Child putting book inside school bag"],
  ]),
  instr("keep-toys-in-toy-box", "keep", "Keep toys in toy box", [M.toys, M.toyBox], `${I}/toy-box/toys-in-toy-box`, [
    ["Take toys", "Child picking up toys from floor"],
    ["Keep toys in toy box", "Child putting toys inside toy box"],
  ]),
  instr("keep-clothes-in-cupboard", "keep", "Keep clothes in cupboard", [M.clothes, M.cupboard], `${I}/cupboard/clothes-in-cupboard`, [
    ["Take clothes", "Child holding folded clothes, standing at cupboard"],
    ["Open cupboard", "Child opening cupboard door"],
    ["Keep clothes in cupboard", "Child keeping clothes inside cupboard"],
  ]),
  instr("keep-plate-in-kitchen", "keep", "Keep plate in kitchen", [M.plate, M.kitchen], `${I}/kitchen/plate-kitchen`, [
    ["Take plate", "Child holding plate with both hands"],
    ["Keep plate on counter", "Child keeping plate on kitchen counter"],
  ]),
  instr("keep-pillow-on-bed", "keep", "Keep pillow on bed", [M.pillow, M.bed], `${I}/bed/pillow-on-bed`, [
    ["Take pillow", "Child holding pillow, standing near bed"],
    ["Keep pillow on bed", "Child keeping pillow on bed"],
  ]),
  instr("keep-book-on-table", "keep", "Keep book on table", [M.book, M.table], `${I}/table/book-on-table`, [
    ["Take book", "Child holding book, standing near table"],
    ["Keep book on table", "Child keeping book on table"],
  ]),
  instr("keep-shoes-near-door", "keep", "Keep shoes near door", [M.shoes, M.door], `${I}/door/shoes-near-door`, [
    ["Take shoes", "Child holding pair of shoes"],
    ["Keep shoes near door", "Child keeping shoes on floor near door"],
  ]),
  instr("keep-bottle-in-fridge", "keep", "Keep bottle in fridge", [M.bottle, M.fridge], `${I}/fridge/bottle-in-fridge`, [
    ["Open fridge", "Child holding bottle, fridge door open"],
    ["Keep bottle in fridge", "Child putting bottle inside fridge"],
  ]),
];

/* ---------- Do This: sorting ---------- */

export const sortingItems: InstructionItem[] = [
  instr("sort-vegetables", "sorting", "Keep vegetables in vegetable basket", [M.vegetables, M.vegetableBasket], `${I}/vegetable-basket/vegetables-in-basket`, [
    ["Take vegetables", "Child picking up vegetables"],
    ["Keep vegetables in basket", "Child putting vegetables inside vegetable basket"],
  ]),
  instr("sort-fruits", "sorting", "Keep fruits in fruit basket", [M.fruits, M.fruitBasket], `${I}/fruit-basket/fruits-in-basket`, [
    ["Take fruits", "Child picking up fruits"],
    ["Keep fruits in basket", "Child putting fruits inside fruit basket"],
  ]),
  instr("sort-clothes", "sorting", "Keep clothes in clothes basket", [M.clothes, M.clothesBasket], `${I}/clothes-basket/clothes-in-basket`, [
    ["Take clothes", "Child picking up clothes"],
    ["Keep clothes in basket", "Child putting clothes inside clothes basket"],
  ]),
  instr("sort-books", "sorting", "Keep books on bookshelf", [M.book, M.bookshelf], `${I}/bookshelf/books-on-bookshelf`, [
    ["Take books", "Child holding books, standing at bookshelf"],
    ["Keep books on shelf", "Child keeping books on bookshelf"],
  ]),
  // Same action as "Keep toys in toy box": reuses those photos.
  instr("sort-toys", "sorting", "Keep toys in toy box", [M.toys, M.toyBox], `${I}/toy-box/toys-in-toy-box`, [
    ["Take toys", "Child picking up toys from floor"],
    ["Keep toys in toy box", "Child putting toys inside toy box"],
  ]),
];

/* ---------- Do This: bring / give / take / go ---------- */

export const actionCommandItems: InstructionItem[] = [
  instr("bring-bottle", "bring", "Bring bottle", [M.bottle], `${I}/bring/bring-bottle`, [
    ["Take bottle", "Child picking up bottle"],
    ["Give bottle to father", "Child giving bottle to father"],
  ]),
  instr("bring-book", "bring", "Bring book", [M.book], `${I}/bring/bring-book`, [
    ["Take book", "Child picking up book"],
    ["Give book to father", "Child giving book to father"],
  ]),

  instr("give-ball-father", "give", "Give ball to father", [M.ball, M.father], `${I}/give/ball-to-father`, [
    ["Go to father", "Child holding ball, walking to father"],
    ["Give ball to father", "Child giving ball to father"],
  ]),
  instr("give-bottle-grandmother", "give", "Give bottle to grandmother", [M.bottle, M.grandmother], `${I}/give/bottle-to-grandmother`, [
    ["Go to grandmother", "Child holding bottle, walking to grandmother"],
    ["Give bottle to grandmother", "Child giving bottle to grandmother"],
  ]),

  instr("take-plate-kitchen", "take", "Take plate to kitchen", [M.plate, M.kitchen], `${I}/kitchen/take-plate-kitchen`, [
    ["Take plate", "Child holding plate with both hands"],
    ["Go to kitchen", "Child walking into kitchen with plate"],
    ["Keep plate on counter", "Child keeping plate on kitchen counter"],
  ]),

  instr("go-bedroom", "go", "Go to bedroom", [M.bedroom], `${I}/go/go-bedroom`, [
    ["Go to bedroom", "Child walking to bedroom door"],
    ["Stand in bedroom", "Child standing inside bedroom with empty hands"],
  ]),
  instr("go-bathroom", "go", "Go to bathroom", [M.bathroom], `${I}/go/go-bathroom`, [
    ["Go to bathroom", "Child walking to bathroom door"],
    ["Stand in bathroom", "Child standing inside bathroom"],
  ]),
  instr("sit-on-chair", "go", "Sit on chair", [M.chair], `${I}/chair/sit-on-chair`, [
    ["Go to chair", "Child standing next to chair"],
    ["Sit on chair", "Child sitting on chair"],
  ]),
  instr("stand-near-table", "go", "Stand near table", [M.table], `${I}/table/stand-near-table`, [
    ["Go to table", "Child walking to table"],
    ["Stand near table", "Child standing still next to table"],
  ]),
  instr("come-to-father", "go", "Come to father", [M.father], `${I}/go/come-to-father`, [
    ["Walk to father", "Child walking toward father"],
    ["Stand near father", "Child standing in front of father"],
  ]),
  instr("walk-with-grandmother", "go", "Walk with grandmother", [M.grandmother], `${I}/go/walk-with-grandmother`, [
    ["Hold grandmother hand", "Child holding grandmother's hand"],
    ["Walk with grandmother", "Child and grandmother walking together"],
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
      ["Pick bottle", "Child picking up bottle"],
      ["Walk to table", "Child walking to table with bottle"],
      ["Put bottle on table", "Child keeping bottle on table"],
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
      ["Pick clothes", "Child picking up folded clothes"],
      ["Walk to cupboard", "Child walking to cupboard with clothes"],
      ["Open cupboard", "Child opening cupboard door"],
      ["Put clothes inside", "Child keeping clothes inside cupboard"],
      ["Close cupboard", "Child closing cupboard door"],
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
      ["Pick book", "Child picking up book"],
      ["Find school bag", "Child finding school bag"],
      ["Open bag", "Child opening school bag"],
      ["Put book inside", "Child putting book inside school bag"],
    ]),
  },
];
