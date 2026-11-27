import type { RecognitionItem, SpatialItem } from "../../engine/types";
import { img, step } from "../helpers";

const r = (id: string, categoryId: string, src: string, alt: string, steps: RecognitionItem["learningSteps"]): RecognitionItem => ({
  kind: "recognition",
  id,
  categoryId,
  image: img(src, alt),
  learningSteps: steps,
});

export const conceptItems: RecognitionItem[] = [
  /* ---------- Colors ---------- */
  r("color-red", "colors", "/media/concepts/red-ball.webp", "Red ball", [
    step("What color?", "Red color"),
    step("What is this?", "Ball is red color"),
  ]),
  r("color-blue", "colors", "/media/concepts/blue-bottle.webp", "Blue bottle", [
    step("What color?", "Blue color"),
    step("What is this?", "Bottle is blue color"),
  ]),
  r("color-yellow", "colors", "/media/concepts/yellow-banana.webp", "Yellow banana", [
    step("What color?", "Yellow color"),
    step("What is this?", "Banana is yellow color"),
  ]),
  r("color-green", "colors", "/media/concepts/green-leaf.webp", "Green leaf", [
    step("What color?", "Green color"),
    step("What is this?", "Leaf is green color"),
  ]),

  /* ---------- Shapes ---------- */
  r("shape-circle", "shapes", "/media/concepts/circle-plate.webp", "Round plate", [
    step("What shape?", "Circle shape"),
    step("What is this?", "Plate is circle shape"),
  ]),
  r("shape-square", "shapes", "/media/concepts/square-box.webp", "Square box", [
    step("What shape?", "Square shape"),
    step("What is this?", "Box is square shape"),
  ]),
  r("shape-triangle", "shapes", "/media/concepts/triangle-sandwich.webp", "Triangle sandwich", [
    step("What shape?", "Triangle shape"),
    step("What is this?", "Sandwich is triangle shape"),
  ]),

  /* ---------- Size ---------- */
  r("size-big-ball", "size", "/media/concepts/big-ball.webp", "Big ball", [
    step("Big or small?", "Ball is big"),
  ]),
  r("size-small-ball", "size", "/media/concepts/small-ball.webp", "Small ball", [
    step("Big or small?", "Ball is small"),
  ]),
  r("size-big-small", "size", "/media/concepts/big-and-small-ball.webp", "Big ball and small ball", [
    step("Which is big?", "This ball big"),
    step("Which is small?", "This ball small"),
  ]),

  /* ---------- Numbers ---------- */
  r("number-1", "numbers", "/media/concepts/one-apple.webp", "One apple", [step("How many?", "One apple")]),
  r("number-2", "numbers", "/media/concepts/two-apples.webp", "Two apples", [step("How many?", "Two apples")]),
  r("number-3", "numbers", "/media/concepts/three-apples.webp", "Three apples", [step("How many?", "Three apples")]),
  r("number-4", "numbers", "/media/concepts/four-apples.webp", "Four apples", [step("How many?", "Four apples")]),
  r("number-5", "numbers", "/media/concepts/five-apples.webp", "Five apples", [step("How many?", "Five apples")]),
];

/* ---------- Positions (Where Is It?) ---------- */

const where = (concept: string, src: string, answer: string): SpatialItem => ({
  kind: "spatial",
  id: `where-${concept}`,
  categoryId: "positions",
  concept,
  image: img(src, answer),
  question: "Where is bottle?",
  answer,
});

export const positionItems: SpatialItem[] = [
  where("on", "/media/positions/on/bottle-on-table.webp", "Bottle on table"),
  where("under", "/media/positions/under/bottle-under-table.webp", "Bottle under table"),
  where("front", "/media/positions/front/bottle-front-of-box.webp", "Bottle front of box"),
  where("behind", "/media/positions/behind/bottle-behind-box.webp", "Bottle behind box"),
  where("inside", "/media/positions/inside/bottle-inside-box.webp", "Bottle inside box"),
  where("outside", "/media/positions/outside/bottle-outside-box.webp", "Bottle outside box"),
  where("left", "/media/positions/left/bottle-left-of-table.webp", "Bottle left of table"),
  where("right", "/media/positions/right/bottle-right-of-table.webp", "Bottle right of table"),
  where("near", "/media/positions/near/bottle-near-table.webp", "Bottle near table"),
  where("far", "/media/positions/far/bottle-far-from-table.webp", "Bottle far from table"),
];
