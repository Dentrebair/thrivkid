import type { Category } from "../engine/types";
import { img } from "./helpers";
import { oddOneOutCategories } from "./items/odd-one-out";
import { spellingCategories } from "./items/spelling";
import { writingCategories } from "./items/writing";

/**
 * Add a category here, then add items with its id.
 * `modeId` decides which home card it appears under.
 */
export const categories: Category[] = [
  // Learn Things — Things
  { id: "vegetables", title: "Vegetables", modeId: "learn", group: "Things" },
  { id: "fruits", title: "Fruits", modeId: "learn", group: "Things" },
  { id: "animals", title: "Animals", modeId: "learn", group: "Things" },
  { id: "birds", title: "Birds", modeId: "learn", group: "Things" },
  { id: "vehicles", title: "Vehicles", modeId: "learn", group: "Things" },
  { id: "furniture", title: "Furniture", modeId: "learn", group: "Things" },
  { id: "household", title: "Household", modeId: "learn", group: "Things" },
  { id: "school", title: "School", modeId: "learn", group: "Things" },
  { id: "clothes", title: "Clothes", modeId: "learn", group: "Things" },
  { id: "food", title: "Food", modeId: "learn", group: "Things", cover: img("/media/meals/meals.webp", "Meals") },

  // Inside Food (the Food tile opens these, like a folder)
  { id: "everyday-food", title: "Everyday food", modeId: "learn", parentId: "food" },
  { id: "breakfast", title: "Breakfast", modeId: "learn", parentId: "food" },
  { id: "lunch", title: "Lunch", modeId: "learn", parentId: "food" },
  { id: "dinner", title: "Dinner", modeId: "learn", parentId: "food" },
  { id: "snacks", title: "Snacks", modeId: "learn", parentId: "food" },
  { id: "juices", title: "Juices", modeId: "learn", parentId: "food" },

  // Learn Things — Concepts
  { id: "colors", title: "Colors", modeId: "learn", group: "Concepts" },
  { id: "shapes", title: "Shapes", modeId: "learn", group: "Concepts" },
  { id: "size", title: "Size", modeId: "learn", group: "Concepts" },
  { id: "numbers", title: "Numbers", modeId: "learn", group: "Concepts" },

  // Positions: where things are, putting them there, and following instructions
  { id: "positions", title: "Where is it?", modeId: "positions" },
  { id: "put-it", title: "Put it", modeId: "positions" },
  { id: "sorting", title: "Sorting", modeId: "positions", group: "Do this" },
  { id: "go", title: "Go & Come", modeId: "positions", group: "Do this" },
  { id: "multi-step", title: "Two Steps", modeId: "positions", group: "Do this" },

  // People & Places
  { id: "people", title: "People", modeId: "people-places", group: "Environment" },
  { id: "occupations", title: "Occupations", modeId: "people-places", group: "Environment" },
  { id: "places", title: "Places", modeId: "people-places", group: "Environment" },
  { id: "rooms", title: "Rooms in House", modeId: "people-places", group: "Environment" },

  // Spelling: Simple and Complex folders (see items/spelling.ts), then the parent's own words
  ...spellingCategories,
  // Filled by the parent on this device (see myWords.ts).
  { id: "my-words", title: "My words", modeId: "spelling" },

  // Write it: Simple and Complex folders (see items/writing.ts)
  ...writingCategories,

  // Actions
  { id: "actions", title: "Actions", modeId: "actions" },

  // Odd One Out: Basic, Medium, Complex (see items/odd-one-out.ts)
  ...oddOneOutCategories,
];
