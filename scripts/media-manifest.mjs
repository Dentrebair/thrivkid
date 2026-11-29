// Loads the real content (TypeScript) through Vite and lists every media file it uses.
import { runnerImport } from "vite";
import { existsSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;

export async function loadManifest() {
  const { module } = await runnerImport(join(root, "src/content/index.ts"));
  const { items, modes, categories } = module;
  const map = new Map(); // src -> { src, type, alt, usedBy: [] }
  const add = (m, usedBy) => {
    if (!m) return;
    const entry = map.get(m.src) ?? { src: m.src, type: m.type, alt: m.alt, usedBy: [] };
    if (!entry.usedBy.includes(usedBy)) entry.usedBy.push(usedBy);
    map.set(m.src, entry);
  };
  for (const mode of modes) add(mode.cover, `mode:${mode.id}`);
  for (const c of categories) add(c.cover, `category:${c.id}`);
  for (const item of items) {
    const tag = `${item.kind}:${item.id}`;
    if (item.kind === "recognition") {
      add(item.image, tag);
      item.learningSteps.forEach((s) => add(s.media, tag));
    } else if (item.kind === "spatial" || item.kind === "spelling") {
      add(item.image, tag);
    } else {
      (item.promptMedia ?? []).forEach((m) => add(m, tag));
      [item.demonstration].flat().forEach((m) => add(m, `${tag}:demo`));
    }
  }
  return [...map.values()]
    .map((e) => ({ ...e, exists: existsSync(join(root, "public", e.src)) }))
    .sort((a, b) => a.src.localeCompare(b.src));
}
