import type { RecognitionItem } from "../../engine/types";
import { img, step } from "../helpers";
import { M } from "../media";

/*
 * Teaching sentences are intentionally minimal: "This is potato", not "This is a potato."
 * Do not "fix" them. Use languageLevels ({ level1, level2, level3 }) to offer fuller grammar.
 */

/** object → color → category. Covers the common 3-step pattern; write steps by hand when it doesn't fit. */
function thing(
  id: string,
  categoryId: string,
  src: string,
  name: string,
  steps: RecognitionItem["learningSteps"],
): RecognitionItem {
  return { kind: "recognition", id, categoryId, image: img(src, name), learningSteps: steps };
}

export const thingItems: RecognitionItem[] = [
  /* ---------- Vegetables ---------- */
  thing("potato", "vegetables", "/media/vegetables/potato.webp", "Potato", [
    step("What is this?", "This is potato", { expected: ["potato"] }),
    step("What color?", {
      level1: "Potato is brown color",
      level2: "Potato is brown",
      level3: "The potato is brown",
      level4: "The potato is brown in color",
    }),
    step("What is potato?", {
      level1: "Potato is vegetable",
      level3: "A potato is a vegetable",
    }),
  ]),
  thing("brinjal", "vegetables", "/media/vegetables/brinjal.webp", "Brinjal", [
    step("What is this?", "This is brinjal", { expected: ["brinjal"] }),
    step("What color?", {
      level1: "Brinjal is purple color",
      level2: "Brinjal is purple",
      level3: "The brinjal is purple",
    }),
    step("What is brinjal?", {
      level1: "Brinjal is vegetable",
      level3: "A brinjal is a vegetable",
    }),
  ]),
  thing("tomato", "vegetables", "/media/vegetables/tomato.webp", "Tomato", [
    step("What is this?", "This is tomato"),
    step("What color?", "Tomato is red color"),
    step("What is tomato?", "Tomato is vegetable"),
  ]),
  thing("carrot", "vegetables", "/media/vegetables/carrot.webp", "Carrot", [
    step("What is this?", "This is carrot"),
    step("What color?", "Carrot is orange color"),
    step("What is carrot?", "Carrot is vegetable"),
  ]),
  thing("onion", "vegetables", "/media/vegetables/onion.webp", "Onion", [
    step("What is this?", "This is onion"),
    step("What color?", "Onion is pink color"),
    step("What is onion?", "Onion is vegetable"),
  ]),
  thing("cabbage", "vegetables", "/media/vegetables/cabbage.webp", "Cabbage", [
    step("What is this?", "This is cabbage"),
    step("What color?", "Cabbage is green color"),
    step("What is cabbage?", "Cabbage is vegetable"),
  ]),

  /* ---------- Fruits ---------- */
  thing("apple", "fruits", "/media/fruits/apple.webp", "Apple", [
    step("What is this?", "This is apple"),
    step("What color?", "Apple is red color"),
    step("What is apple?", "Apple is fruit"),
  ]),
  thing("banana", "fruits", "/media/fruits/banana.webp", "Banana", [
    step("What is this?", "This is banana"),
    step("What color?", "Banana is yellow color"),
    step("What is banana?", "Banana is fruit"),
  ]),
  thing("orange", "fruits", "/media/fruits/orange.webp", "Orange", [
    step("What is this?", "This is orange"),
    step("What color?", "Orange is orange color"),
    step("What is orange?", "Orange is fruit"),
  ]),
  thing("mango", "fruits", "/media/fruits/mango.webp", "Mango", [
    step("What is this?", "This is mango"),
    step("What color?", "Mango is yellow color"),
    step("What is mango?", "Mango is fruit"),
  ]),
  thing("grapes", "fruits", "/media/fruits/grapes.webp", "Grapes", [
    step("What is this?", "This is grapes"),
    step("What color?", "Grapes is green color"),
    step("What is grapes?", "Grapes is fruit"),
  ]),

  /* ---------- Animals ---------- */
  thing("dog", "animals", "/media/animals/dog.webp", "Dog", [
    step("What is this?", "This is dog"),
    step("What color?", "Dog is brown color"),
    step("What is dog?", "Dog is animal"),
  ]),
  thing("cat", "animals", "/media/animals/cat.webp", "Cat", [
    step("What is this?", "This is cat"),
    step("What color?", "Cat is white color"),
    step("What is cat?", "Cat is animal"),
  ]),
  thing("cow", "animals", "/media/animals/cow.webp", "Cow", [
    step("What is this?", "This is cow"),
    step("What color?", "Cow is white color"),
    step("What is cow?", "Cow is animal"),
  ]),
  thing("elephant", "animals", "/media/animals/elephant.webp", "Elephant", [
    step("What is this?", "This is elephant"),
    step("What color?", "Elephant is grey color"),
    step("Big or small?", "Elephant is big"),
    step("What is elephant?", "Elephant is animal"),
  ]),
  thing("hen", "animals", "/media/animals/hen.webp", "Hen", [
    step("What is this?", "This is hen"),
    step("What color?", "Hen is brown color"),
    step("What is hen?", "Hen is bird"),
  ]),

  /* ---------- Vehicles ---------- */
  thing("car", "vehicles", "/media/vehicles/car.webp", "Car", [
    step("What is this?", "This is car"),
    step("What color?", "Car is red color"),
    step("What is car?", "Car is vehicle"),
  ]),
  thing("bus", "vehicles", "/media/vehicles/bus.webp", "Bus", [
    step("What is this?", "This is bus"),
    step("What color?", "Bus is yellow color"),
    step("What is bus?", "Bus is vehicle"),
  ]),
  thing("bicycle", "vehicles", "/media/vehicles/bicycle.webp", "Bicycle", [
    step("What is this?", "This is bicycle"),
    step("What color?", "Bicycle is white color"),
    step("What is bicycle?", "Bicycle is vehicle"),
  ]),
  thing("auto-rickshaw", "vehicles", "/media/vehicles/auto-rickshaw.webp", "Auto rickshaw", [
    step("What is this?", "This is auto"),
    step("What color?", "Auto is yellow color"),
    step("What is auto?", "Auto is vehicle"),
  ]),
  thing("train", "vehicles", "/media/vehicles/train.webp", "Train", [
    step("What is this?", "This is train"),
    step("What is train?", "Train is vehicle"),
  ]),
  thing("aeroplane", "vehicles", "/media/vehicles/aeroplane.webp", "Aeroplane", [
    step("What is this?", "This is aeroplane"),
    step("What color?", "Aeroplane is white color"),
    step("What is aeroplane?", "Aeroplane is vehicle"),
  ]),

  /* ---------- Furniture ---------- */
  thing("table", "furniture", M.table.src, "Table", [
    step("What is this?", "This is table"),
    step("What color?", "Table is brown color"),
    step("What is table?", "Table is furniture"),
  ]),
  thing("chair", "furniture", M.chair.src, "Chair", [
    step("What is this?", "This is chair"),
    step("What color?", "Chair is brown color"),
    step("What is chair?", "Chair is furniture"),
  ]),
  thing("bed", "furniture", M.bed.src, "Bed", [
    step("What is this?", "This is bed"),
    step("What is bed?", "Bed is furniture"),
  ]),
  thing("cupboard", "furniture", M.cupboard.src, "Cupboard", [
    step("What is this?", "This is cupboard"),
    step("What is cupboard?", "Cupboard is furniture"),
  ]),
  thing("sofa", "furniture", "/media/furniture/sofa.webp", "Sofa", [
    step("What is this?", "This is sofa"),
    step("What is sofa?", "Sofa is furniture"),
  ]),

  /* ---------- Household ---------- */
  thing("bottle", "household", M.bottle.src, "Bottle", [
    step("What is this?", "This is bottle"),
    step("What color?", "Bottle is blue color"),
  ]),
  thing("plate", "household", M.plate.src, "Plate", [
    step("What is this?", "This is plate"),
    step("What color?", "Plate is white color"),
  ]),
  thing("cup", "household", "/media/household/cup.webp", "Cup", [
    step("What is this?", "This is cup"),
    step("What color?", "Cup is white color"),
  ]),
  thing("spoon", "household", "/media/household/spoon.webp", "Spoon", [
    step("What is this?", "This is spoon"),
    step("What use?", "Spoon for eating"),
  ]),
  thing("pillow", "household", M.pillow.src, "Pillow", [
    step("What is this?", "This is pillow"),
    step("What use?", "Pillow for sleeping"),
  ]),

  /* ---------- School ---------- */
  thing("book", "school", M.book.src, "Book", [
    step("What is this?", "This is book"),
    step("What use?", "Book for reading"),
  ]),
  thing("pencil", "school", "/media/school/pencil.webp", "Pencil", [
    step("What is this?", "This is pencil"),
    step("What use?", "Pencil for writing"),
  ]),
  thing("school-bag", "school", M.bag.src, "School bag", [
    step("What is this?", "This is bag"),
    step("What use?", "Bag for books"),
  ]),
  thing("eraser", "school", "/media/school/eraser.webp", "Eraser", [
    step("What is this?", "This is eraser"),
  ]),

  /* ---------- Clothes ---------- */
  thing("shirt", "clothes", "/media/clothes/shirt.webp", "Shirt", [
    step("What is this?", "This is shirt"),
    step("What color?", "Shirt is blue color"),
  ]),
  thing("shoes", "clothes", M.shoes.src, "Shoes", [
    step("What is this?", "This is shoes"),
    step("What color?", "Shoes is black color"),
  ]),
  thing("socks", "clothes", "/media/clothes/socks.webp", "Socks", [
    step("What is this?", "This is socks"),
    step("What color?", "Socks is black color"),
  ]),
  thing("cap", "clothes", "/media/clothes/cap.webp", "Cap", [
    step("What is this?", "This is cap"),
    step("What color?", "Cap is blue color"),
  ]),

  /* ---------- Food ---------- */
  thing("rice", "food", "/media/food/rice.webp", "Rice", [
    step("What is this?", "This is rice"),
    step("What color?", "Rice is white color"),
    step("What is rice?", "Rice is food"),
  ]),
  thing("bread", "food", "/media/food/bread.webp", "Bread", [
    step("What is this?", "This is bread"),
    step("What is bread?", "Bread is food"),
  ]),
  thing("milk", "food", "/media/food/milk.webp", "Milk", [
    step("What is this?", "This is milk"),
    step("What color?", "Milk is white color"),
  ]),
  thing("egg", "food", "/media/food/egg.webp", "Egg", [
    step("What is this?", "This is egg"),
    step("What color?", "Egg is white color"),
    step("What is egg?", "Egg is food"),
  ]),
];
