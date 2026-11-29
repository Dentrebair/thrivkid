import { describe, expect, it } from "vitest";
import { resolveText } from "../engine/text";
import type { LessonItem, Media, TeachingText } from "../engine/types";
import { categories, items, modes } from "./index";
import { MY_WORDS, cleanWord } from "./myWords";
import { SPELL_COMPLEX, SPELL_SIMPLE } from "./items/spelling";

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
      if (item.kind === "spelling") {
        expect(cleanWord(item.word), item.id).toBe(item.word);
        expect(item.word.length, item.id).toBeGreaterThan(1);
        // Simple: 3 to 5 letters. Complex: 6 or more.
        if (item.categoryId.startsWith(`${SPELL_SIMPLE}-`)) expect(item.word.length, item.id).toBeLessThanOrEqual(5);
        if (item.categoryId.startsWith(`${SPELL_COMPLEX}-`)) expect(item.word.length, item.id).toBeGreaterThanOrEqual(6);
      }
    }
  });
});
