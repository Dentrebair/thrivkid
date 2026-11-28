import type { Mode } from "../engine/types";
import { img } from "./helpers";

/** Home screen cards, in order. */
export const modes: Mode[] = [
  { id: "learn", title: "Learn Things", example: "This is potato", cover: img("/media/vegetables/potato.webp", "Potato") },
  { id: "where", title: "Where Is It?", example: "Bottle under table", cover: img("/media/positions/under/bottle-under-table.webp", "Bottle under table") },
  { id: "put", title: "Put It", example: "Keep bottle on table", cover: img("/media/positions/on/bottle-on-table.webp", "Bottle on table") },
  { id: "do", title: "Do This", example: "Keep bottle in bedroom", cover: img("/media/rooms/bedroom.webp", "Bedroom") },
  { id: "people-places", title: "People & Places", example: "This is doctor", cover: img("/media/occupations/doctor.webp", "Doctor") },
  { id: "actions", title: "Actions", example: "Boy running", cover: img("/media/actions/boy-running.webp", "Boy running") },
];
