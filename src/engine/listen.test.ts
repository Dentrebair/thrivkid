import { describe, expect, it } from "vitest";
import { heardLetter, LETTER_SOUNDS } from "./listen";

describe("heardLetter", () => {
  it("knows a sound for every letter a to z", () => {
    expect(Object.keys(LETTER_SOUNDS).sort().join("")).toBe("abcdefghijklmnopqrstuvwxyz");
  });

  it("accepts what a recogniser writes for a lone letter", () => {
    expect(heardLetter("B", "b")).toBe(true);
    expect(heardLetter("Bee.", "b")).toBe(true);
    expect(heardLetter("you", "u")).toBe(true);
    expect(heardLetter("Yes", "s")).toBe(true);
    expect(heardLetter("double you", "w")).toBe(true);
    expect(heardLetter("zed", "z")).toBe(true);
  });

  it("finds the letter among other words", () => {
    expect(heardLetter("it's a bee", "b")).toBe(true);
  });

  it("does not take a different letter, or part of a word", () => {
    expect(heardLetter("you", "b")).toBe(false);
    expect(heardLetter("bus", "b")).toBe(false);
    expect(heardLetter("seed", "c")).toBe(false);
    expect(heardLetter("", "a")).toBe(false);
  });
});
