import type { Category, SpellingItem } from "../../engine/types";
import { img } from "../helpers";

/*
 * Spelling uses the same photos as Learn Things, so the child spells the apple they already
 * know. Two levels, each with the same groups:
 *   Simple  — 3 to 5 letters (cup, mango, horse)
 *   Complex — 6 letters or more (banana, elephant, watermelon)
 * Words are lowercase and spelled the way they are taught at home ("auto", "pant", "tiffin").
 */

const F = "/media/fruits";
const V = "/media/vegetables";
const A = "/media/animals";
const B = "/media/birds";
const T = "/media/vehicles";
const H = "/media/household";
const HH = "/media/household/at-home";
const FU = "/media/furniture";
const S = "/media/school";
const C = "/media/clothes";
const FO = "/media/food";
const M = "/media/meals";
const CO = "/media/concepts";
const PL = "/media/places";
const OC = "/media/occupations";

export type Words = [word: string, src: string][];

/** Also used by Write it (items/writing.ts): the same words and photos. */
export const GROUPS: { id: string; title: string; simple: Words; complex: Words }[] = [
  {
    id: "fruits",
    title: "Fruits",
    simple: [
      ["apple", `${F}/apple.webp`],
      ["mango", `${F}/mango.webp`],
      ["lemon", `${F}/lemon.webp`],
      ["guava", `${F}/guava.webp`],
      ["dates", `${F}/dates.webp`],
      ["amla", `${F}/amla.webp`],
      ["fig", `${F}/fig.webp`],
      ["pear", `${F}/pear.webp`],
      ["plum", `${F}/plum.webp`],
      ["kiwi", `${F}/kiwi.webp`],
      ["peach", `${F}/peach.webp`],
      ["jamun", `${F}/jamun.webp`],
    ],
    complex: [
      ["banana", `${F}/banana.webp`],
      ["orange", `${F}/orange.webp`],
      ["grapes", `${F}/grapes.webp`],
      ["papaya", `${F}/papaya.webp`],
      ["coconut", `${F}/coconut.webp`],
      ["pineapple", `${F}/pineapple.webp`],
      ["watermelon", `${F}/watermelon.webp`],
      ["strawberry", `${F}/strawberry.webp`],
      ["pomegranate", `${F}/pomegranate.webp`],
      ["sapota", `${F}/sapota.webp`],
      ["jackfruit", `${F}/jackfruit.webp`],
      ["muskmelon", `${F}/muskmelon.webp`],
    ],
  },
  {
    id: "vegetables",
    title: "Vegetables",
    simple: [
      ["onion", `${V}/onion.webp`],
      ["corn", `${V}/corn.webp`],
      ["beans", `${V}/beans.webp`],
      ["peas", `${V}/peas.webp`],
      ["mint", `${V}/mint.webp`],
      ["okra", `${V}/ladies-finger.webp`],
      ["yam", `${V}/yam.webp`],
      ["gourd", `${V}/gourd.webp`],
    ],
    complex: [
      ["potato", `${V}/potato.webp`],
      ["tomato", `${V}/tomato.webp`],
      ["carrot", `${V}/carrot.webp`],
      ["radish", `${V}/radish.webp`],
      ["cabbage", `${V}/cabbage.webp`],
      ["pumpkin", `${V}/pumpkin.webp`],
      ["brinjal", `${V}/brinjal.webp`],
      ["cucumber", `${V}/cucumber.webp`],
      ["capsicum", `${V}/capsicum.webp`],
      ["cauliflower", `${V}/cauliflower.webp`],
      ["beetroot", `${V}/beetroot.webp`],
      ["garlic", `${V}/garlic.webp`],
      ["ginger", `${V}/ginger.webp`],
      ["chilli", `${V}/chilli.webp`],
      ["drumstick", `${V}/drumstick.webp`],
      ["spinach", `${V}/spinach.webp`],
      ["mushroom", `${V}/mushroom.webp`],
      ["coriander", `${V}/coriander.webp`],
      ["tapioca", `${V}/tapioca.webp`],
    ],
  },
  {
    id: "animals",
    title: "Animals & birds",
    simple: [
      ["dog", `${A}/dog.webp`],
      ["cat", `${A}/cat.webp`],
      ["cow", `${A}/cow.webp`],
      ["hen", `${A}/hen.webp`],
      ["goat", `${A}/goat.webp`],
      ["duck", `${B}/duck.webp`],
      ["fish", `${A}/fish.webp`],
      ["crow", `${B}/crow.webp`],
      ["frog", `${A}/frog.webp`],
      ["sheep", `${A}/sheep.webp`],
      ["horse", `${A}/horse.webp`],
      ["lion", `${A}/lion.webp`],
      ["tiger", `${A}/tiger.webp`],
    ],
    complex: [
      ["elephant", `${A}/elephant.webp`],
      ["monkey", `${A}/monkey.webp`],
      ["parrot", `${B}/parrot.webp`],
      ["rabbit", `${A}/rabbit.webp`],
      ["donkey", `${A}/donkey.webp`],
      ["peacock", `${B}/peacock.webp`],
      ["buffalo", `${A}/buffalo.webp`],
      ["squirrel", `${A}/squirrel.webp`],
      ["tortoise", `${A}/tortoise.webp`],
      ["butterfly", `${A}/butterfly.webp`],
    ],
  },
  {
    id: "vehicles",
    title: "Vehicles",
    simple: [
      ["bus", `${T}/bus.webp`],
      ["car", `${T}/car.webp`],
      ["auto", `${T}/auto-rickshaw.webp`],
      ["bike", `${T}/bike.webp`],
      ["taxi", `${T}/taxi.webp`],
      ["cycle", `${T}/cycle.webp`],
      ["lorry", `${T}/lorry.webp`],
      ["truck", `${T}/truck.webp`],
      ["train", `${T}/train.webp`],
      ["van", `${T}/van.webp`],
      ["jeep", `${T}/jeep.webp`],
      ["boat", `${T}/boat.webp`],
      ["ship", `${T}/ship.webp`],
      ["metro", `${T}/metro.webp`],
    ],
    complex: [
      ["scooter", `${T}/scooter.webp`],
      ["tricycle", `${T}/tricycle.webp`],
      ["aeroplane", `${T}/aeroplane.webp`],
      ["tractor", `${T}/tractor.webp`],
      ["ambulance", `${T}/ambulance.webp`],
      ["helicopter", `${T}/helicopter.webp`],
    ],
  },
  {
    id: "home",
    title: "Home things",
    simple: [
      ["cup", `${HH}/cup.webp`],
      ["bed", `${FU}/bed.webp`],
      ["box", `${HH}/box.webp`],
      ["ball", `${HH}/ball.webp`],
      ["sofa", `${FU}/sofa.webp`],
      ["door", `${H}/door.webp`],
      ["soap", `${HH}/soap.webp`],
      ["plate", `${HH}/plate.webp`],
      ["spoon", `${HH}/spoon.webp`],
      ["chair", `${FU}/chair.webp`],
      ["table", `${FU}/table.webp`],
      ["towel", `${HH}/towel.webp`],
      ["fan", `${H}/fan.webp`],
      ["mat", `${H}/mat.webp`],
      ["lamp", `${H}/lamp.webp`],
      ["comb", `${H}/comb.webp`],
      ["bowl", `${H}/bowl.webp`],
      ["clock", `${H}/clock.webp`],
      ["glass", `${H}/glass.webp`],
      ["broom", `${H}/broom.webp`],
    ],
    complex: [
      ["bottle", `${HH}/bottle.webp`],
      ["pillow", `${HH}/pillow.webp`],
      ["fridge", `${H}/fridge.webp`],
      ["basket", `${HH}/fruit-basket.webp`],
      ["cupboard", `${FU}/cupboard.webp`],
      ["bookshelf", `${FU}/bookshelf.webp`],
      ["bucket", `${H}/bucket.webp`],
      ["mirror", `${H}/mirror.webp`],
      ["window", `${H}/window.webp`],
      ["blanket", `${H}/blanket.webp`],
      ["tumbler", `${H}/tumbler.webp`],
      ["toothbrush", `${H}/toothbrush.webp`],
    ],
  },
  {
    id: "school",
    title: "School",
    simple: [
      ["pen", `${S}/pen.webp`],
      ["bag", `${S}/at-school/bag.webp`],
      ["book", `${S}/at-school/book.webp`],
      ["scale", `${S}/scale.webp`],
      ["desk", `${S}/desk.webp`],
      ["bell", `${S}/bell.webp`],
      ["glue", `${S}/glue.webp`],
      ["chalk", `${S}/chalk.webp`],
      ["map", `${S}/map.webp`],
      ["globe", `${S}/globe.webp`],
      ["slate", `${S}/slate.webp`],
      ["swing", `${S}/swing.webp`],
      ["slide", `${S}/slide.webp`],
    ],
    complex: [
      ["pencil", `${S}/pencil.webp`],
      ["eraser", `${S}/eraser.webp`],
      ["tiffin", `${S}/lunch-box.webp`],
      ["crayons", `${S}/crayons.webp`],
      ["notebook", `${S}/notebook.webp`],
      ["sharpener", `${S}/sharpener.webp`],
      ["blackboard", `${S}/blackboard.webp`],
      ["scissors", `${S}/scissors.webp`],
      ["uniform", `${S}/uniform.webp`],
      ["classroom", `${S}/classroom.webp`],
      ["playground", `${S}/playground.webp`],
      ["students", `${S}/students.webp`],
      ["teacher", `${OC}/teacher.webp`],
      ["library", `${S}/library.webp`],
      ["duster", `${S}/duster.webp`],
      ["computer", `${S}/computer.webp`],
    ],
  },
  {
    id: "clothes",
    title: "Clothes",
    simple: [
      ["cap", `${C}/cap.webp`],
      ["pant", `${C}/pant.webp`],
      ["shirt", `${C}/shirt.webp`],
      ["frock", `${C}/frock.webp`],
      ["saree", `${C}/saree.webp`],
      ["socks", `${C}/socks.webp`],
      ["shoes", `${C}/at-home/shoes.webp`],
      ["dhoti", `${C}/dhoti.webp`],
      ["belt", `${C}/belt.webp`],
      ["skirt", `${C}/skirt.webp`],
    ],
    complex: [
      ["shorts", `${C}/shorts.webp`],
      ["slippers", `${C}/slippers.webp`],
      ["sandals", `${C}/sandals.webp`],
      ["pyjama", `${C}/pyjama.webp`],
      ["sweater", `${C}/sweater.webp`],
      ["raincoat", `${C}/raincoat.webp`],
    ],
  },
  {
    id: "food",
    title: "Food",
    simple: [
      ["egg", `${FO}/egg.webp`],
      ["tea", `${FO}/tea.webp`],
      ["rice", `${FO}/rice.webp`],
      ["milk", `${FO}/milk.webp`],
      ["idli", `${M}/idli.webp`],
      ["dosa", `${M}/dosa.webp`],
      ["upma", `${M}/upma.webp`],
      ["curd", `${FO}/curd.webp`],
      ["bread", `${FO}/bread.webp`],
      ["poori", `${M}/poori.webp`],
      ["appam", `${M}/appam.webp`],
      ["rasam", `${FO}/rasam.webp`],
      ["vada", `${FO}/vada.webp`],
      ["ghee", `${FO}/ghee.webp`],
      ["juice", `${FO}/juice.webp`],
      ["laddu", `${FO}/laddu.webp`],
      ["honey", `${FO}/honey.webp`],
    ],
    complex: [
      ["pongal", `${M}/pongal.webp`],
      ["sundal", `${M}/sundal.webp`],
      ["chapati", `${M}/chapati.webp`],
      ["uthappam", `${M}/uthappam.webp`],
      ["idiyappam", `${M}/idiyappam.webp`],
      ["sambar", `${FO}/sambar.webp`],
      ["butter", `${FO}/butter.webp`],
      ["biscuit", `${FO}/biscuit.webp`],
      ["chutney", `${FO}/chutney.webp`],
      ["biryani", `${FO}/biryani.webp`],
      ["payasam", `${FO}/payasam.webp`],
      ["pickle", `${FO}/pickle.webp`],
      ["peanuts", `${FO}/peanuts.webp`],
    ],
  },
  {
    id: "shapes",
    title: "Shapes",
    simple: [
      ["star", `${CO}/star.webp`],
      ["heart", `${CO}/heart.webp`],
      ["oval", `${CO}/oval-plate.webp`],
    ],
    complex: [
      ["circle", `${CO}/circle-plate.webp`],
      ["square", `${CO}/square-box.webp`],
      ["triangle", `${CO}/triangle-sandwich.webp`],
      ["rectangle", `${CO}/rectangle-board.webp`],
      ["diamond", `${CO}/diamond-kite.webp`],
    ],
  },
  {
    id: "colours",
    title: "Colours",
    simple: [
      ["red", `${CO}/red-ball.webp`],
      ["blue", `${CO}/blue-bottle.webp`],
      ["green", `${CO}/green-leaf.webp`],
      ["pink", `${CO}/pink-ball.webp`],
      ["white", `${CO}/white-ball.webp`],
      ["black", `${CO}/black-ball.webp`],
      ["brown", `${CO}/brown-ball.webp`],
    ],
    complex: [
      ["yellow", `${CO}/yellow-banana.webp`],
      ["orange", `${CO}/orange-ball.webp`],
      ["purple", `${CO}/purple-ball.webp`],
    ],
  },
  {
    id: "places",
    title: "Places",
    simple: [
      ["park", `${PL}/park.webp`],
      ["shop", `${PL}/shop.webp`],
      ["hotel", `${PL}/hotel.webp`],
      ["bank", `${PL}/bank.webp`],
      ["lift", `${PL}/lift.webp`],
      ["tower", `${PL}/tower.webp`],
    ],
    complex: [
      ["cinema", `${PL}/cinema.webp`],
      ["hospital", `${PL}/hospital.webp`],
      ["school", `${PL}/school.webp`],
      ["bridge", `${PL}/bridge.webp`],
      ["airport", `${PL}/airport.webp`],
      ["supermarket", `${PL}/supermarket.webp`],
    ],
  },
];

export const SPELL_SIMPLE = "spell-simple";
export const SPELL_COMPLEX = "spell-complex";

/** Simple and Complex open like folders; each holds the same groups. */
export const spellingCategories: Category[] = [
  { id: SPELL_SIMPLE, title: "Simple", modeId: "spelling", cover: img(`${F}/apple.webp`, "Apple") },
  { id: SPELL_COMPLEX, title: "Complex", modeId: "spelling", cover: img(`${F}/watermelon.webp`, "Watermelon") },
  ...GROUPS.map((g) => ({ id: `${SPELL_SIMPLE}-${g.id}`, title: g.title, modeId: "spelling", parentId: SPELL_SIMPLE })),
  ...GROUPS.map((g) => ({ id: `${SPELL_COMPLEX}-${g.id}`, title: g.title, modeId: "spelling", parentId: SPELL_COMPLEX })),
];

const list = (categoryId: string, words: Words): SpellingItem[] =>
  words.map(([word, src]) => ({ kind: "spelling", id: `${categoryId}-${word}`, categoryId, word, image: img(src, word) }));

export const spellingItems: SpellingItem[] = [
  ...GROUPS.flatMap((g) => list(`${SPELL_SIMPLE}-${g.id}`, g.simple)),
  ...GROUPS.flatMap((g) => list(`${SPELL_COMPLEX}-${g.id}`, g.complex)),
];
