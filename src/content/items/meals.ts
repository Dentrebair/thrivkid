import type { RecognitionItem } from "../../engine/types";
import { img, step } from "../helpers";

/*
 * South Indian meals, one dish per photo. Teaching sentences stay minimal:
 * "This is idli" → "Idli is breakfast". Snacks are home snacks, nothing fried or packaged.
 */

const dish = (id: string, categoryId: string, name: string, meal: string): RecognitionItem => ({
  kind: "recognition",
  id,
  categoryId,
  image: img(`/media/meals/${id}.webp`, name),
  learningSteps: [step("What is this?", `This is ${name.toLowerCase()}`), step(`What is ${name.toLowerCase()}?`, `${name} is ${meal}`)],
});

const juice = (id: string, name: string, color: string): RecognitionItem => ({
  kind: "recognition",
  id,
  categoryId: "juices",
  image: img(`/media/meals/${id}.webp`, name),
  learningSteps: [
    step("What is this?", `This is ${name.toLowerCase()}`),
    step("What color?", `${name} is ${color} color`),
    step(`What is ${name.toLowerCase()}?`, `${name} is drink`),
  ],
});

export const mealItems: RecognitionItem[] = [
  /* ---------- Breakfast ---------- */
  dish("idli", "breakfast", "Idli", "breakfast"),
  dish("dosa", "breakfast", "Dosa", "breakfast"),
  dish("pongal", "breakfast", "Pongal", "breakfast"),
  dish("upma", "breakfast", "Upma", "breakfast"),
  dish("poori", "breakfast", "Poori", "breakfast"),
  dish("appam", "breakfast", "Appam", "breakfast"),

  /* ---------- Lunch ---------- */
  dish("meals", "lunch", "Meals", "lunch"),
  dish("sambar-rice", "lunch", "Sambar rice", "lunch"),
  dish("curd-rice", "lunch", "Curd rice", "lunch"),
  dish("lemon-rice", "lunch", "Lemon rice", "lunch"),

  /* ---------- Dinner ---------- */
  dish("chapati", "dinner", "Chapati", "dinner"),
  dish("idiyappam", "dinner", "Idiyappam", "dinner"),
  dish("ragi-mudde", "dinner", "Ragi ball", "dinner"),
  dish("uthappam", "dinner", "Uthappam", "dinner"),

  /* ---------- Snacks (healthy, home-made) ---------- */
  dish("sundal", "snacks", "Sundal", "snack"),
  dish("boiled-peanuts", "snacks", "Boiled peanuts", "snack"),
  dish("roasted-corn", "snacks", "Roasted corn", "snack"),
  dish("sprouts", "snacks", "Sprouts", "snack"),

  /* ---------- Juices ---------- */
  juice("orange-juice", "Orange juice", "orange"),
  juice("watermelon-juice", "Watermelon juice", "red"),
  juice("mango-juice", "Mango juice", "yellow"),
  juice("grape-juice", "Grape juice", "purple"),
];
