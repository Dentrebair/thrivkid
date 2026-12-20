import type { Category, Media, OddOneOutItem } from "../../engine/types";
import { img } from "../helpers";

/*
 * Odd one out, built only from photos already used in Learn Things, so the child sees the
 * same banana here as everywhere else. Three levels, easiest first:
 *
 * Basic   the same photo three times + one thing from a far-off group (banana banana banana ball)
 * Medium  the same photo three times + one thing from the SAME group   (apple apple apple mango)
 * Complex three different things of one group + one from another group (apple banana grapes bus)
 *
 * Basic and Medium only ask the child to see which picture differs; Complex asks him to know
 * that things belong together, so it comes last. The engine shuffles the four each time.
 */

export const ODD_BASIC = "odd-basic";
export const ODD_MEDIUM = "odd-medium";
export const ODD_COMPLEX = "odd-complex";

export const oddOneOutCategories: Category[] = [
  { id: ODD_BASIC, title: "Basic", modeId: "odd-one-out" },
  { id: ODD_MEDIUM, title: "Medium", modeId: "odd-one-out", cover: img("/media/vehicles/car.webp", "Car") },
  { id: ODD_COMPLEX, title: "Complex", modeId: "odd-one-out" },
];

/**
 * These objects also have a plain-backdrop photo (the picture card of a "Do this" lesson);
 * the child sees the one in its real place at home or school, as in Learn Things.
 */
const IN_PLACE: Record<string, string> = {
  "household/bottle": "household/at-home/bottle",
  "household/cup": "household/at-home/cup",
  "household/plate": "household/at-home/plate",
  "household/spoon": "household/at-home/spoon",
  "household/pillow": "household/at-home/pillow",
  "household/ball": "household/at-home/ball",
  "school/book": "school/at-school/book",
  "school/bag": "school/at-school/bag",
  "clothes/shoes": "clothes/at-home/shoes",
};

/** "vehicles/auto-rickshaw" → the photo, named "Auto rickshaw". */
function photo(path: string): Media {
  const name = path.split("/")[1].replace(/-/g, " ");
  return img(`/media/${IN_PLACE[path] ?? path}.webp`, name[0].toUpperCase() + name.slice(1));
}

function set(categoryId: string, same: string[], odd: string): OddOneOutItem {
  const oddPhoto = photo(odd);
  const name = oddPhoto.alt;
  return {
    kind: "odd-one-out",
    id: `${categoryId}-${same.map((s) => s.split("/")[1]).join("-")}-${odd.split("/")[1]}`,
    categoryId,
    // The same photo three times (Basic, Medium) when only one is given.
    same: (same.length === 1 ? [same[0], same[0], same[0]] : same).map(photo),
    odd: oddPhoto,
    question: "Which one is different?",
    answer: { level1: `${name} is different`, level3: `The ${name.toLowerCase()} is different` },
  };
}

const basic = (same: string, odd: string) => set(ODD_BASIC, [same], odd);
const medium = (same: string, odd: string) => set(ODD_MEDIUM, [same], odd);
const complex = (same: [string, string, string], odd: string) => set(ODD_COMPLEX, same, odd);

export const oddOneOutItems: OddOneOutItem[] = [
  /* ---------- Basic: three the same + something from a far-off group ---------- */
  basic("fruits/banana", "household/ball"),
  basic("household/cup", "animals/cat"),
  basic("vehicles/bus", "fruits/apple"),
  basic("vegetables/carrot", "furniture/chair"),
  basic("clothes/shoes", "fruits/watermelon"),
  basic("household/spoon", "animals/elephant"),
  basic("vegetables/tomato", "school/book"),
  basic("animals/cow", "household/bottle"),
  basic("school/pencil", "fruits/orange"),
  basic("vehicles/car", "fruits/mango"),
  basic("vegetables/brinjal", "household/clock"),
  basic("household/bucket", "birds/parrot"),
  basic("school/bag", "vegetables/cabbage"),
  basic("food/egg", "vehicles/cycle"),
  basic("clothes/cap", "birds/duck"),
  basic("furniture/sofa", "food/biscuit"),
  basic("school/scissors", "animals/elephant"),
  basic("household/toothbrush", "animals/tortoise"),
  basic("fruits/pineapple", "vehicles/auto-rickshaw"),
  basic("household/pillow", "vehicles/tractor"),

  /* ---------- Medium: three the same + something from the same group ---------- */
  medium("fruits/apple", "fruits/mango"),
  medium("vehicles/car", "vehicles/bus"),
  medium("household/spoon", "household/plate"),
  medium("animals/dog", "animals/cat"),
  medium("vegetables/potato", "vegetables/carrot"),
  medium("clothes/shirt", "clothes/socks"),
  medium("furniture/chair", "furniture/bed"),
  medium("school/pen", "school/book"),
  medium("fruits/banana", "fruits/grapes"),
  medium("animals/cow", "animals/hen"),
  medium("vegetables/brinjal", "vegetables/cauliflower"),
  medium("birds/crow", "birds/parrot"),
  medium("household/cup", "household/bucket"),
  medium("vehicles/bike", "vehicles/train"),
  medium("school/scissors", "school/bag"),
  medium("food/egg", "food/bread"),
  medium("clothes/cap", "clothes/shoes"),
  medium("furniture/table", "furniture/sofa"),
  medium("animals/elephant", "animals/rabbit"),
  medium("fruits/pineapple", "fruits/strawberry"),

  /* ---------- Complex: three of one group + one from another group ---------- */
  complex(["fruits/apple", "fruits/banana", "fruits/grapes"], "vehicles/bus"),
  complex(["clothes/shirt", "clothes/frock", "clothes/socks"], "animals/cow"),
  complex(["school/pen", "school/pencil", "school/book"], "vegetables/tomato"),
  complex(["vehicles/car", "vehicles/bus", "vehicles/auto-rickshaw"], "fruits/banana"),
  complex(["animals/cow", "animals/dog", "animals/cat"], "furniture/chair"),
  complex(["vegetables/carrot", "vegetables/potato", "vegetables/tomato"], "clothes/shoes"),
  complex(["household/cup", "household/plate", "household/spoon"], "animals/elephant"),
  complex(["fruits/mango", "fruits/orange", "fruits/watermelon"], "school/pencil"),
  complex(["furniture/bed", "furniture/chair", "furniture/table"], "animals/fish"),
  complex(["clothes/cap", "clothes/shoes", "clothes/t-shirt"], "fruits/apple"),
  complex(["birds/crow", "birds/parrot", "birds/peacock"], "household/bucket"),
  complex(["vehicles/bike", "vehicles/cycle", "vehicles/train"], "vegetables/cabbage"),
  complex(["school/scissors", "school/bag", "school/crayons"], "animals/rabbit"),
  complex(["food/bread", "food/egg", "food/biscuit"], "vehicles/car"),
  complex(["household/bucket", "household/broom", "household/clock"], "fruits/pineapple"),
  complex(["vegetables/brinjal", "vegetables/cabbage", "vegetables/cauliflower"], "school/bag"),
  complex(["animals/elephant", "animals/lion", "animals/horse"], "household/comb"),
  complex(["clothes/sweater", "clothes/cap", "clothes/frock"], "vehicles/aeroplane"),
  complex(["fruits/pineapple", "fruits/strawberry", "fruits/papaya"], "furniture/sofa"),
  complex(["furniture/sofa", "furniture/cupboard", "furniture/table"], "birds/peacock"),
];
