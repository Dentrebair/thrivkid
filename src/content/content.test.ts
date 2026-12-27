import { describe, expect, it } from "vitest";
import { resolveText } from "../engine/text";
import type { LessonItem, Media, TeachingText } from "../engine/types";
import { categories, items, modes } from "./index";
import { MY_WORDS, cleanWord } from "./myWords";
import { SPELL_COMPLEX, SPELL_SIMPLE } from "./items/spelling";
import { ODD_BASIC, ODD_COMPLEX, ODD_MEDIUM } from "./items/odd-one-out";
import { WRITE_COMPLEX, WRITE_SIMPLE } from "./items/writing";
import { BREAKDOWNS, SOUNDS, breakdownFor, parseBreakdown, spokenSyllable } from "./phonics";

function allMedia(item: LessonItem): Media[] {
  switch (item.kind) {
    case "recognition":
      return [item.image, ...item.learningSteps.flatMap((s) => (s.media ? [s.media] : []))];
    case "spatial":
      return [item.image];
    case "instruction":
    case "sequence":
      return [...(item.promptMedia ?? []), ...[item.demonstration].flat()];
    case "spelling":
      return item.image ? [item.image] : [];
    case "odd-one-out":
      return [...item.same, item.odd];
    case "writing":
      return [item.image];
  }
}

function allText(item: LessonItem): TeachingText[] {
  switch (item.kind) {
    case "recognition":
      return item.learningSteps.flatMap((s) => [s.question, s.answer]);
    case "spatial":
      return [item.question, item.answer];
    case "instruction":
      return [item.command];
    case "sequence":
      return [item.command, ...item.steps];
    case "spelling":
      return [item.word];
    case "odd-one-out":
      return [item.question, item.answer];
    case "writing":
      return [item.word];
  }
}

describe("content", () => {
  it("has unique ids", () => {
    const dupes = (ids: string[]) => ids.filter((id, i) => ids.indexOf(id) !== i);
    expect(dupes(items.map((i) => i.id))).toEqual([]);
    expect(dupes(categories.map((c) => c.id))).toEqual([]);
    expect(dupes(modes.map((m) => m.id))).toEqual([]);
  });

  it("puts every category in a real mode and every item in a real category", () => {
    const modeIds = new Set(modes.map((m) => m.id));
    const categoryIds = new Set(categories.map((c) => c.id));
    expect(categories.filter((c) => !modeIds.has(c.modeId)).map((c) => c.id)).toEqual([]);
    // A category inside another one shares its parent's mode, and the parent is top level.
    const byId = new Map(categories.map((c) => [c.id, c]));
    for (const c of categories.filter((c) => c.parentId)) {
      const parent = byId.get(c.parentId!);
      expect(parent?.modeId, c.id).toBe(c.modeId);
      expect(parent?.parentId, c.id).toBeUndefined();
    }
    expect(items.filter((i) => !categoryIds.has(i.categoryId)).map((i) => i.id)).toEqual([]);
  });

  it("gives every category at least one item, or categories inside it", () => {
    const used = new Set(items.map((i) => i.categoryId));
    const parents = new Set(categories.map((c) => c.parentId).filter(Boolean));
    // "My words" is filled by the parent on the device.
    expect(categories.filter((c) => !used.has(c.id) && !parents.has(c.id) && c.id !== MY_WORDS).map((c) => c.id)).toEqual([]);
  });

  it("gives recognition items at least one step and sequences at least two", () => {
    for (const item of items) {
      if (item.kind === "recognition") expect(item.learningSteps.length, item.id).toBeGreaterThan(0);
      if (item.kind === "sequence") expect(item.steps.length, item.id).toBeGreaterThan(1);
    }
  });

  it("keeps media under /media with alt text", () => {
    for (const item of items) {
      for (const m of allMedia(item)) {
        expect(m.src, item.id).toMatch(/^\/media\//);
        expect(m.alt.trim(), item.id).not.toBe("");
      }
    }
  });

  it("demonstrations are a GIF/video or at least two still frames", () => {
    for (const item of items) {
      if (item.kind === "instruction" || item.kind === "sequence") {
        const demo = item.demonstration;
        if (Array.isArray(demo)) expect(demo.length, item.id).toBeGreaterThan(1);
        else expect(["gif", "video"], item.id).toContain(demo.type);
      }
    }
  });

  it("gives every demonstration photo a short phrase", () => {
    for (const item of items) {
      if ((item.kind === "instruction" || item.kind === "sequence") && Array.isArray(item.demonstration)) {
        for (const frame of item.demonstration) {
          expect(frame.label ? resolveText(frame.label, 1).trim() : "", frame.src).not.toBe("");
        }
      }
    }
  });

  it("gives sequences one frame per step when they use frames", () => {
    for (const item of items) {
      if (item.kind === "sequence" && Array.isArray(item.demonstration)) {
        expect(item.demonstration.length, item.id).toBe(item.steps.length);
      }
    }
  });

  it("has non-empty level1 text everywhere", () => {
    for (const item of items) {
      for (const text of allText(item)) expect(resolveText(text, 1).trim(), item.id).not.toBe("");
    }
  });

  it("highlights a position word that appears in the answer", () => {
    for (const item of items) {
      if (item.kind === "spatial") {
        expect(resolveText(item.answer, 1).toLowerCase(), item.id).toMatch(new RegExp(`\\b${item.concept}\\b`));
      }
    }
  });

  it("spells with lowercase letters a–z only, at the right level", () => {
    for (const item of items) {
      if (item.kind === "spelling" || item.kind === "writing") {
        expect(cleanWord(item.word), item.id).toBe(item.word);
        expect(item.word.length, item.id).toBeGreaterThan(1);
        // Simple: 3 to 5 letters. Complex: 6 or more.
        if (item.categoryId.startsWith(`${SPELL_SIMPLE}-`) || item.categoryId.startsWith(`${WRITE_SIMPLE}-`)) expect(item.word.length, item.id).toBeLessThanOrEqual(5);
        if (item.categoryId.startsWith(`${SPELL_COMPLEX}-`) || item.categoryId.startsWith(`${WRITE_COMPLEX}-`)) expect(item.word.length, item.id).toBeGreaterThanOrEqual(6);
      }
    }
  });

  // Every photo on disk, as "/public/media/fruits/banana.webp" (Vite lists them; nothing is loaded).
  const photosOnDisk = new Set(Object.keys(import.meta.glob("/public/media/**/*.webp")));

  it("builds odd-one-out sets the way their level says, from photos that exist", () => {
    const folder = (m: Media) => m.src.split("/")[2];
    const odd = items.filter((i) => i.kind === "odd-one-out");
    for (const level of [ODD_BASIC, ODD_MEDIUM, ODD_COMPLEX]) expect(odd.filter((i) => i.categoryId === level).length, level).toBeGreaterThanOrEqual(20);
    for (const item of odd) {
      expect(item.same.length, item.id).toBe(3);
      for (const m of [...item.same, item.odd]) expect(photosOnDisk.has(`/public${m.src}`), m.src).toBe(true);
      // The different one is never one of the three.
      expect(item.same.map((m) => m.src), item.id).not.toContain(item.odd.src);
      const sameSrcs = new Set(item.same.map((m) => m.src));
      const sameFolders = new Set(item.same.map(folder));
      if (item.categoryId === ODD_BASIC || item.categoryId === ODD_MEDIUM) expect(sameSrcs.size, item.id).toBe(1);
      if (item.categoryId === ODD_COMPLEX) {
        expect(sameSrcs.size, item.id).toBe(3);
        expect(sameFolders.size, item.id).toBe(1);
      }
      // Medium: the different one is from the same group. Basic and Complex: from another group.
      if (item.categoryId === ODD_MEDIUM) expect(folder(item.odd), item.id).toBe(folder(item.same[0]));
      else expect(folder(item.odd), item.id).not.toBe(folder(item.same[0]));
    }
  });
});

describe("phonics breakdowns (Write it)", () => {
  const words = [...new Set(items.filter((i) => i.kind === "writing").map((i) => (i as { word: string }).word))];

  it("covers every Write it word", () => {
    expect(words.filter((w) => !BREAKDOWNS[w])).toEqual([]);
  });

  it.each(Object.keys(BREAKDOWNS))("%s: letters spell the word, sounds are known", (word) => {
    const syllables = parseBreakdown(BREAKDOWNS[word]);
    expect(syllables.map((s) => s.text).join("")).toBe(word);
    for (const s of syllables) {
      expect(s.graphemes.length).toBeGreaterThan(0);
      for (const g of s.graphemes) {
        expect(g.letters).toMatch(/^[a-z]+$/);
        if (g.sound !== null) expect(SOUNDS, `${word}: ${g.letters}=${g.sound}`).toHaveProperty(g.sound);
      }
      expect(s.graphemes.some((g) => g.sound !== null), `${word}: "${s.text}" has no sound`).toBe(true);
    }
  });

  it("uses every sound at least once", () => {
    const used = new Set(Object.values(BREAKDOWNS).flatMap((b) => parseBreakdown(b).flatMap((s) => s.graphemes.map((g) => g.sound))));
    expect(Object.keys(SOUNDS).filter((id) => !used.has(id))).toEqual([]);
  });
});

describe("what the phone says for a syllable not recorded yet", () => {
  const say = (word: string) => breakdownFor(word)!.map(spokenSyllable);
  it("says it from its sounds, not its spelling", () => {
    expect(say("cycle")).toEqual(["sy", "kuhl"]); // not "clay"
    expect(say("triangle")).toEqual(["try", "an", "guhl"]);
    expect(say("potato")).toEqual(["poe", "tay", "toe"]);
  });
  it("keeps the spelling when a silent letter makes it read right", () => {
    expect(say("pineapple")[0]).toBe("pine");
  });
});
