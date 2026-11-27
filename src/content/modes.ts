import type { Mode } from "../engine/types";
import { img } from "./helpers";

/** Home screen cards, in order. */
export const modes: Mode[] = [
  { id: "learn", title: "Learn Things", example: "This is potato", color: "#f4e3c3", cover: img("/media/vegetables/potato.webp", "Potato") },
  { id: "where", title: "Where Is It?", example: "Bottle under table", color: "#d9ead3", cover: img("/media/positions/under/bottle-under-table.webp", "Bottle under table") },
  { id: "put", title: "Put It", example: "Keep bottle on table", color: "#d6e4f0", cover: img("/media/positions/on/bottle-on-table.webp", "Bottle on table") },
  { id: "do", title: "Do This", example: "Keep bottle in bedroom", color: "#f3d9d2", cover: img("/media/rooms/bedroom.webp", "Bedroom") },
  { id: "people-places", title: "People & Places", example: "This is doctor", color: "#e6dcef", cover: img("/media/occupations/doctor.webp", "Doctor") },
  { id: "actions", title: "Actions", example: "Boy running", color: "#f6efc6", cover: img("/media/actions/boy-running.webp", "Boy running") },
];
