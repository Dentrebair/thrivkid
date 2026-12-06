import type { Mode } from "../engine/types";
import { img } from "./helpers";

/** Home screen cards, in order. */
export const modes: Mode[] = [
  { id: "learn", title: "Learn Things", example: "This is potato", cover: img("/media/vegetables/potato.webp", "Potato") },
  // Where is it?, Put it and Do this, together: all about where things are and where they go.
  { id: "positions", title: "Positions", example: "Bottle under table", cover: img("/media/positions/under/bottle-under-table.webp", "Bottle under table") },
  { id: "people-places", title: "People & Places", example: "This is doctor", cover: img("/media/occupations/doctor.webp", "Doctor") },
  { id: "spelling", title: "Spelling", example: "apple", cover: img("/media/fruits/apple.webp", "Apple") },
  { id: "write", title: "Write It", example: "mango", cover: img("/media/fruits/mango.webp", "Mango") },
  { id: "actions", title: "Actions", example: "Boy running", cover: img("/media/actions/boy-running.webp", "Boy running") },
  { id: "odd-one-out", title: "Odd One Out", example: "Which one is different?", cover: img("/media/fruits/banana.webp", "Banana") },
];
