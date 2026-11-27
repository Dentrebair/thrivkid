#!/usr/bin/env node
// Lists media files the content uses that don't exist in public/ yet.
//   npm run media:check              report
//   npm run media:check -- --strict  exit 1 if any are missing
//   npm run media:check -- --json    full manifest as JSON
import { loadManifest } from "./media-manifest.mjs";

const manifest = await loadManifest();
if (process.argv.includes("--json")) {
  console.log(JSON.stringify(manifest, null, 2));
  process.exit(0);
}

const missing = manifest.filter((m) => !m.exists);
console.log(`Media used: ${manifest.length}   present: ${manifest.length - missing.length}   missing: ${missing.length}\n`);
let folder = "";
for (const m of missing) {
  const dir = m.src.slice(0, m.src.lastIndexOf("/"));
  if (dir !== folder) console.log(`public${(folder = dir)}/`);
  console.log(`  ${m.src.slice(dir.length + 1).padEnd(34)} ${m.alt}`);
}
if (missing.length && process.argv.includes("--strict")) process.exit(1);
