import type { Category } from "../engine/types";

/**
 * Add a category here, then add items with its id.
 * `modeId` decides which home card it appears under.
 */
export const categories: Category[] = [
  // Learn Things — Things
  { id: "vegetables", title: "Vegetables", modeId: "learn", group: "Things" },
  { id: "fruits", title: "Fruits", modeId: "learn", group: "Things" },
  { id: "animals", title: "Animals", modeId: "learn", group: "Things" },
  { id: "vehicles", title: "Vehicles", modeId: "learn", group: "Things" },
  { id: "furniture", title: "Furniture", modeId: "learn", group: "Things" },
  { id: "household", title: "Household", modeId: "learn", group: "Things" },
  { id: "school", title: "School", modeId: "learn", group: "Things" },
  { id: "clothes", title: "Clothes", modeId: "learn", group: "Things" },
  { id: "food", title: "Food", modeId: "learn", group: "Things" },

  // Learn Things — Meals (South Indian)
  { id: "breakfast", title: "Breakfast", modeId: "learn", group: "Meals" },
  { id: "lunch", title: "Lunch", modeId: "learn", group: "Meals" },
  { id: "dinner", title: "Dinner", modeId: "learn", group: "Meals" },
  { id: "snacks", title: "Snacks", modeId: "learn", group: "Meals" },
  { id: "juices", title: "Juices", modeId: "learn", group: "Meals" },

  // Learn Things — Concepts
  { id: "colors", title: "Colors", modeId: "learn", group: "Concepts" },
  { id: "shapes", title: "Shapes", modeId: "learn", group: "Concepts" },
  { id: "size", title: "Size", modeId: "learn", group: "Concepts" },
  { id: "numbers", title: "Numbers", modeId: "learn", group: "Concepts" },

  // Where Is It?
  { id: "positions", title: "Positions", modeId: "where" },

  // Put It
  { id: "put-it", title: "Put It", modeId: "put" },

  // Do This
  { id: "keep", title: "Keep at Home", modeId: "do", group: "Instruction Following" },
  { id: "sorting", title: "Sorting", modeId: "do", group: "Instruction Following" },
  { id: "bring", title: "Bring", modeId: "do", group: "Instruction Following" },
  { id: "give", title: "Give", modeId: "do", group: "Instruction Following" },
  { id: "take", title: "Take", modeId: "do", group: "Instruction Following" },
  { id: "go", title: "Go & Come", modeId: "do", group: "Instruction Following" },
  { id: "multi-step", title: "Two Steps", modeId: "do", group: "Instruction Following" },

  // People & Places
  { id: "people", title: "People", modeId: "people-places", group: "Environment" },
  { id: "occupations", title: "Occupations", modeId: "people-places", group: "Environment" },
  { id: "places", title: "Places", modeId: "people-places", group: "Environment" },
  { id: "rooms", title: "Rooms in House", modeId: "people-places", group: "Environment" },

  // Actions
  { id: "actions", title: "Actions", modeId: "actions" },
];
