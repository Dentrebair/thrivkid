import type { InstructionItem, Media, SequenceItem } from "../../engine/types";
import { frames, type Frame } from "../helpers";
import { M } from "../media";

/**
 * Each demonstration is 2–3 still photos of the same child doing the action,
 * shown in order after i is tapped. Files are `${base}-1.webp`, `${base}-2.webp`…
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
  instr("sort-toys", "sorting", "Keep toys in toy box", [M.toys, M.toyBox], `${I}/toy-box/toys-in-toy-box`, [
    ["Take toys", "Child picking up toys from floor"],
    ["Keep toys in toy box", "Child putting toys inside toy box"],
  ]),
];

/* ---------- Do This: go & come, and putting things away in the right room ---------- */

export const goItems: InstructionItem[] = [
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
  instr("come-to-man", "go", "Come to man", [M.man], `${I}/go/come-to-man`, [
    ["Walk to man", "Child walking toward man"],
    ["Stand near man", "Child standing in front of man"],
  ]),
  instr("walk-with-woman", "go", "Walk with woman", [M.woman], `${I}/go/walk-with-woman`, [
    ["Hold woman hand", "Child holding woman's hand"],
    ["Walk with woman", "Child and woman walking side by side across an open room, holding hands, both clearly mid-stride, seen from the side, no furniture in front of them"],
  ]),

  // Kitchen
  instr("keep-plate-in-kitchen", "go", "Keep plate in kitchen", [M.plate, M.kitchen], `${I}/kitchen/plate-kitchen`, [
    ["Take plate", "Child holding plate with both hands"],
    ["Keep plate on counter", "Child keeping plate on kitchen counter"],
  ]),
  instr("keep-cup-in-kitchen", "go", "Keep cup in kitchen", [M.cup, M.kitchen], `${I}/kitchen/cup-kitchen`, [
    ["Take cup", "Child holding the white cup with both hands"],
    ["Go to kitchen", "Child walking into kitchen holding the cup"],
    ["Keep cup on counter", "Child keeping the cup on kitchen counter"],
  ]),
  instr("keep-spoon-in-stand", "go", "Keep spoon in spoon stand", [M.spoon, M.spoonStand], `${I}/kitchen/spoon-in-stand`, [
    ["Take spoon", "Child holding the steel spoon, standing at the kitchen counter beside the empty spoon stand"],
    ["Keep spoon in stand", "Child putting the spoon into the steel spoon stand on the kitchen counter"],
  ]),
  instr("keep-box-on-shelf", "go", "Keep box on shelf", [M.steelBox, M.kitchenShelf], `${I}/kitchen/box-on-shelf`, [
    ["Take box", "Child holding the steel box with both hands in the kitchen"],
    ["Keep box on shelf", "Child keeping the steel box on the low kitchen shelf, within his reach"],
  ]),
  instr("keep-bottle-in-fridge", "go", "Keep bottle in fridge", [M.bottle, M.fridge], `${I}/fridge/bottle-in-fridge`, [
    ["Open fridge", "Child holding bottle, fridge door open"],
    ["Keep bottle in fridge", "Child putting bottle inside fridge"],
  ]),
  instr("keep-milk-in-fridge", "go", "Keep milk in fridge", [M.milk, M.fridge], `${I}/fridge/milk-in-fridge`, [
    ["Open fridge", "Child holding the milk packet, fridge door open"],
    ["Keep milk in fridge", "Child putting the milk packet inside fridge"],
  ]),

  // Bedroom
  instr("keep-pillow-on-bed", "go", "Keep pillow on bed", [M.pillow, M.bed], `${I}/bed/pillow-on-bed`, [
    ["Take pillow", "Child holding pillow, standing near bed"],
    ["Keep pillow on bed", "Child keeping pillow on bed"],
  ]),
  instr("keep-clothes-in-cupboard", "go", "Keep clothes in cupboard", [M.clothes, M.cupboard], `${I}/cupboard/clothes-in-cupboard`, [
    ["Take clothes", "Child holding folded clothes, standing at cupboard"],
    ["Open cupboard", "Child opening cupboard door"],
    ["Keep clothes in cupboard", "Child keeping clothes inside cupboard"],
  ]),

  // Bathroom
  instr("keep-towel-in-bathroom", "go", "Keep towel in bathroom", [M.towel, M.bathroom], `${I}/bathroom/towel-bathroom`, [
    ["Take towel", "Child holding the folded towel"],
    ["Go to bathroom", "Child walking into the bathroom holding the towel"],
    ["Hang towel", "Child hanging the towel on the towel rod on the bathroom wall"],
  ]),
  instr("keep-soap-in-soap-box", "go", "Keep soap in soap box", [M.soap, M.soapBox], `${I}/bathroom/soap-in-soap-box`, [
    ["Take soap", "Child holding the soap bar at the bathroom washbasin, the empty soap box beside the basin"],
    ["Keep soap in soap box", "Child putting the soap into the soap box beside the washbasin"],
  ]),

  // Front door
  instr("keep-shoes-near-door", "go", "Keep shoes near door", [M.shoes, M.door], `${I}/door/shoes-near-door`, [
    ["Take shoes", "Child holding pair of shoes"],
    ["Keep shoes near door", "Child keeping shoes on floor near door"],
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
