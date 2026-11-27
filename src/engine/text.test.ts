import { describe, expect, it } from "vitest";
import { resolveText, splitOnWord } from "./text";

describe("resolveText", () => {
  it("returns a plain string exactly as written at every level", () => {
    for (const level of [1, 2, 3, 4] as const) {
      expect(resolveText("This is potato", level)).toBe("This is potato");
    }
  });

  it("never adds articles or punctuation", () => {
    expect(resolveText("Potato is brown color", 3)).toBe("Potato is brown color");
  });

  it("defaults to level1 and picks the requested level when present", () => {
    const text = { level1: "Potato is brown color", level2: "Potato is brown", level3: "The potato is brown" };
    expect(resolveText(text, 1)).toBe("Potato is brown color");
    expect(resolveText(text, 2)).toBe("Potato is brown");
    expect(resolveText(text, 3)).toBe("The potato is brown");
  });

  it("falls back to the nearest lower level", () => {
    const text = { level1: "Potato is vegetable", level3: "A potato is a vegetable" };
    expect(resolveText(text, 2)).toBe("Potato is vegetable");
    expect(resolveText(text, 4)).toBe("A potato is a vegetable");
  });
});

describe("splitOnWord", () => {
  it("finds a whole word, case-insensitively", () => {
    expect(splitOnWord("Bottle on table", "on")).toEqual(["Bottle ", "on", " table"]);
    expect(splitOnWord("On table", "on")).toEqual(["", "On", " table"]);
  });

  it("does not match inside other words", () => {
    expect(splitOnWord("Bottle left of table", "on")).toBeNull();
    expect(splitOnWord("Bottle inside box", "side")).toBeNull();
  });
});
