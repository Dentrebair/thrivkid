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
  thing("cauliflower", "vegetables", "/media/vegetables/cauliflower.webp", "Cauliflower", [
    step("What is this?", "This is cauliflower"),
    step("What color?", "Cauliflower is white color"),
    step("What is cauliflower?", "Cauliflower is vegetable"),
  ]),
  thing("cucumber", "vegetables", "/media/vegetables/cucumber.webp", "Cucumber", [
    step("What is this?", "This is cucumber"),
    step("What color?", "Cucumber is green color"),
    step("What is cucumber?", "Cucumber is vegetable"),
  ]),
  thing("pumpkin", "vegetables", "/media/vegetables/pumpkin.webp", "Pumpkin", [
    step("What is this?", "This is pumpkin"),
    step("What color?", "Pumpkin is orange color"),
    step("What is pumpkin?", "Pumpkin is vegetable"),
  ]),
  thing("capsicum", "vegetables", "/media/vegetables/capsicum.webp", "Capsicum", [
    step("What is this?", "This is capsicum"),
    step("What color?", "Capsicum is green color"),
    step("What is capsicum?", "Capsicum is vegetable"),
  ]),
  thing("radish", "vegetables", "/media/vegetables/radish.webp", "Radish", [
    step("What is this?", "This is radish"),
    step("What color?", "Radish is white color"),
    step("What is radish?", "Radish is vegetable"),
  ]),
  thing("corn", "vegetables", "/media/vegetables/corn.webp", "Corn", [
    step("What is this?", "This is corn"),
    step("What color?", "Corn is yellow color"),
    step("What is corn?", "Corn is vegetable"),
  ]),
  thing("beans", "vegetables", "/media/vegetables/beans.webp", "Beans", [
    step("What is this?", "This is beans"),
    step("What color?", "Beans is green color"),
    step("What is beans?", "Beans is vegetable"),
  ]),
  thing("ladies-finger", "vegetables", "/media/vegetables/ladies-finger.webp", "Ladies finger", [
    step("What is this?", "This is ladies finger"),
    step("What color?", "Ladies finger is green color"),
    step("What is ladies finger?", "Ladies finger is vegetable"),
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
  thing("watermelon", "fruits", "/media/fruits/watermelon.webp", "Watermelon", [
    step("What is this?", "This is watermelon"),
    step("What color?", "Watermelon is green color"),
    step("What is watermelon?", "Watermelon is fruit"),
  ]),
  thing("pineapple", "fruits", "/media/fruits/pineapple.webp", "Pineapple", [
    step("What is this?", "This is pineapple"),
    step("What color?", "Pineapple is yellow color"),
    step("What is pineapple?", "Pineapple is fruit"),
  ]),
  thing("strawberry", "fruits", "/media/fruits/strawberry.webp", "Strawberry", [
    step("What is this?", "This is strawberry"),
    step("What color?", "Strawberry is red color"),
    step("What is strawberry?", "Strawberry is fruit"),
  ]),
  thing("pomegranate", "fruits", "/media/fruits/pomegranate.webp", "Pomegranate", [
    step("What is this?", "This is pomegranate"),
    step("What color?", "Pomegranate is red color"),
    step("What is pomegranate?", "Pomegranate is fruit"),
  ]),
  thing("guava", "fruits", "/media/fruits/guava.webp", "Guava", [
    step("What is this?", "This is guava"),
    step("What color?", "Guava is green color"),
    step("What is guava?", "Guava is fruit"),
  ]),
  thing("papaya", "fruits", "/media/fruits/papaya.webp", "Papaya", [
    step("What is this?", "This is papaya"),
    step("What color?", "Papaya is yellow color"),
    step("What is papaya?", "Papaya is fruit"),
  ]),
  thing("lemon", "fruits", "/media/fruits/lemon.webp", "Lemon", [
    step("What is this?", "This is lemon"),
    step("What color?", "Lemon is yellow color"),
    step("What is lemon?", "Lemon is fruit"),
  ]),
  thing("coconut", "fruits", "/media/fruits/coconut.webp", "Coconut", [
    step("What is this?", "This is coconut"),
    step("What color?", "Coconut is brown color"),
    step("What is coconut?", "Coconut is fruit"),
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

  /* ---------- Birds ---------- */
  thing("crow", "birds", "/media/birds/crow.webp", "Crow", [
    step("What is this?", "This is crow"),
    step("What color?", "Crow is black color"),
    step("What is crow?", "Crow is bird"),
  ]),
  thing("parrot", "birds", "/media/birds/parrot.webp", "Parrot", [
    step("What is this?", "This is parrot"),
    step("What color?", "Parrot is green color"),
    step("What is parrot?", "Parrot is bird"),
  ]),
  thing("duck", "birds", "/media/birds/duck.webp", "Duck", [
    step("What is this?", "This is duck"),
    step("What color?", "Duck is white color"),
    step("What is duck?", "Duck is bird"),
  ]),

  /* ---------- Vehicles ---------- */
  thing("car", "vehicles", "/media/vehicles/car.webp", "Car", [
    step("What is this?", "This is car"),
    step("What color?", "Car is red color"),
    step("What is car?", "Car is vehicle"),
  ]),
  thing("bus", "vehicles", "/media/vehicles/bus.webp", "Bus", [
    step("What is this?", "This is bus"),
    step("What color?", "Bus is red color"),
    step("What is bus?", "Bus is vehicle"),
  ]),
  thing("taxi", "vehicles", "/media/vehicles/taxi.webp", "Taxi", [
    step("What is this?", "This is taxi"),
    step("What color?", "Taxi is white color"),
    step("What is taxi?", "Taxi is vehicle"),
  ]),
  thing("lorry", "vehicles", "/media/vehicles/lorry.webp", "Lorry", [
    step("What is this?", "This is lorry"),
    step("What color?", "Lorry is orange color"),
    step("What is lorry?", "Lorry is vehicle"),
  ]),
  thing("truck", "vehicles", "/media/vehicles/truck.webp", "Truck", [
    step("What is this?", "This is truck"),
    step("What color?", "Truck is blue color"),
    step("What is truck?", "Truck is vehicle"),
  ]),
  thing("mini-truck", "vehicles", "/media/vehicles/mini-truck.webp", "Mini truck", [
    step("What is this?", "This is mini truck"),
    step("What color?", "Mini truck is white color"),
    step("What is mini truck?", "Mini truck is vehicle"),
  ]),
  thing("bike", "vehicles", "/media/vehicles/bike.webp", "Bike", [
    step("What is this?", "This is bike"),
    step("What color?", "Bike is black color"),
    step("What is bike?", "Bike is vehicle"),
  ]),
  thing("scooter", "vehicles", "/media/vehicles/scooter.webp", "Scooter", [
    step("What is this?", "This is scooter"),
    step("What color?", "Scooter is red color"),
    step("What is scooter?", "Scooter is vehicle"),
  ]),
  thing("tricycle", "vehicles", "/media/vehicles/tricycle.webp", "Tricycle", [
    step("What is this?", "This is tricycle"),
    step("What color?", "Tricycle is green color"),
    step("What is tricycle?", "Tricycle is vehicle"),
  ]),
  thing("cycle", "vehicles", "/media/vehicles/cycle.webp", "Cycle", [
    step("What is this?", "This is cycle"),
    step("What color?", "Cycle is black color"),
    step("What is cycle?", "Cycle is vehicle"),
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

  /* ---------- Household: each where it is kept at home ---------- */
  thing("bottle", "household", "/media/household/at-home/bottle.webp", "Bottle", [
    step("What is this?", "This is bottle"),
    step("What color?", "Bottle is blue color"),
  ]),
  thing("plate", "household", "/media/household/at-home/plate.webp", "Plate", [
    step("What is this?", "This is plate"),
    step("What color?", "Plate is white color"),
  ]),
  thing("cup", "household", "/media/household/at-home/cup.webp", "Cup", [
    step("What is this?", "This is cup"),
    step("What color?", "Cup is white color"),
  ]),
  thing("spoon", "household", "/media/household/at-home/spoon.webp", "Spoon", [
    step("What is this?", "This is spoon"),
    step("What use?", "Spoon for eating"),
  ]),
  thing("pillow", "household", "/media/household/at-home/pillow.webp", "Pillow", [
    step("What is this?", "This is pillow"),
    step("What use?", "Pillow for sleeping"),
  ]),

  /* ---------- School: each where it is used at school ---------- */
  thing("book", "school", "/media/school/at-school/book.webp", "Book", [
    step("What is this?", "This is book"),
    step("What use?", "Book for reading"),
  ]),
  thing("notebook", "school", "/media/school/notebook.webp", "Notebook", [
    step("What is this?", "This is notebook"),
    step("What use?", "Notebook for writing"),
  ]),
  thing("pencil", "school", "/media/school/pencil.webp", "Pencil", [
    step("What is this?", "This is pencil"),
    step("What use?", "Pencil for writing"),
  ]),
  thing("pen", "school", "/media/school/pen.webp", "Pen", [
    step("What is this?", "This is pen"),
    step("What use?", "Pen for writing"),
  ]),
  thing("eraser", "school", "/media/school/eraser.webp", "Eraser", [
    step("What is this?", "This is eraser"),
  ]),
  thing("sharpener", "school", "/media/school/sharpener.webp", "Sharpener", [
    step("What is this?", "This is sharpener"),
    step("What use?", "Sharpener for pencil"),
  ]),
  thing("scale", "school", "/media/school/scale.webp", "Scale", [
    step("What is this?", "This is scale"),
    step("What use?", "Scale for drawing lines"),
  ]),
  thing("crayons", "school", "/media/school/crayons.webp", "Crayons", [
    step("What is this?", "This is crayons"),
    step("What use?", "Crayons for coloring"),
  ]),
  thing("pencil-box", "school", "/media/school/pencil-box.webp", "Pencil box", [
    step("What is this?", "This is pencil box"),
    step("What use?", "Pencil box for pencils"),
  ]),
  thing("school-bag", "school", "/media/school/at-school/bag.webp", "School bag", [
    step("What is this?", "This is bag"),
    step("What use?", "Bag for books"),
  ]),
  thing("lunch-box", "school", "/media/school/lunch-box.webp", "Lunch box", [
    step("What is this?", "This is lunch box"),
    step("What use?", "Lunch box for food"),
  ]),
  thing("blackboard", "school", "/media/school/blackboard.webp", "Blackboard", [
    step("What is this?", "This is blackboard"),
    step("What use?", "Blackboard for writing"),
  ]),

  /* ---------- Clothes ---------- */
  thing("t-shirt", "clothes", "/media/clothes/t-shirt.webp", "T-shirt", [
    step("What is this?", "This is t-shirt"),
    step("What color?", "T-shirt is blue color"),
  ]),
  thing("shirt", "clothes", "/media/clothes/shirt.webp", "Shirt", [
    step("What is this?", "This is shirt"),
    step("What color?", "Shirt is white color"),
  ]),
  thing("pant", "clothes", "/media/clothes/pant.webp", "Pant", [
    step("What is this?", "This is pant"),
    step("What color?", "Pant is blue color"),
  ]),
  thing("shorts", "clothes", "/media/clothes/shorts.webp", "Shorts", [
    step("What is this?", "This is shorts"),
    step("What color?", "Shorts is green color"),
  ]),
  thing("frock", "clothes", "/media/clothes/frock.webp", "Frock", [
    step("What is this?", "This is frock"),
    step("What color?", "Frock is pink color"),
  ]),
  thing("saree", "clothes", "/media/clothes/saree.webp", "Saree", [
    step("What is this?", "This is saree"),
    step("What color?", "Saree is red color"),
  ]),
  thing("dhoti", "clothes", "/media/clothes/dhoti.webp", "Dhoti", [
    step("What is this?", "This is dhoti"),
    step("What color?", "Dhoti is white color"),
  ]),
  thing("slippers", "clothes", "/media/clothes/slippers.webp", "Slippers", [
    step("What is this?", "This is slippers"),
    step("What color?", "Slippers is blue color"),
  ]),
  thing("shoes", "clothes", "/media/clothes/at-home/shoes.webp", "Shoes", [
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
  thing("rice", "everyday-food", "/media/food/rice.webp", "Rice", [
    step("What is this?", "This is rice"),
    step("What color?", "Rice is white color"),
    step("What is rice?", "Rice is food"),
  ]),
  thing("bread", "everyday-food", "/media/food/bread.webp", "Bread", [
    step("What is this?", "This is bread"),
    step("What is bread?", "Bread is food"),
  ]),
  thing("milk", "everyday-food", "/media/food/milk.webp", "Milk", [
    step("What is this?", "This is milk"),
    step("What color?", "Milk is white color"),
  ]),
  thing("egg", "everyday-food", "/media/food/egg.webp", "Egg", [
    step("What is this?", "This is egg"),
    step("What color?", "Egg is white color"),
    step("What is egg?", "Egg is food"),
  ]),
];
