#!/usr/bin/env node
// Generates the AI photos listed in scripts/image-specs.mjs plus every demonstration frame
// in the lesson content, then compresses each to WebP (<= ~110 KB, long side <= 1200 px).
//
//   npm run images -- --dry-run          list what would be generated
//   npm run images                       generate every missing file
//   npm run images -- --only positions   only files whose path contains "positions" (comma-separate several)
//   npm run images -- --force --only bottle-on-table   regenerate even if present
//   npm run images -- --limit 5          stop after 5 images (good for a first test)
//
// Needs GEMINI_API_KEY or OPENAI_API_KEY in .env.local (never commit it), and `cwebp` on PATH.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { runnerImport } from "vite";
import { SPECS, STYLE, frameSpec } from "./image-specs.mjs";

const root = new URL("..", import.meta.url).pathname;
const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const opt = (name) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : undefined);
const LIMIT_BYTES = 110 * 1024;

/* ---------- key (from .env.local; value never printed) ---------- */
function loadEnv() {
  const file = join(root, ".env.local");
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?([^"\n]*)"?\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
  }
}
loadEnv();
const provider = process.env.GEMINI_API_KEY ? "gemini" : process.env.OPENAI_API_KEY ? "openai" : null;
const GEMINI_MODEL = process.env.GEMINI_IMAGE_MODEL || "gemini-2.5-flash-image";
const OPENAI_MODEL = process.env.OPENAI_IMAGE_MODEL || "gpt-image-1";

/* ---------- jobs ---------- */
const { module: content } = await runnerImport(join(root, "src/content/index.ts"));
const jobs = new Map(SPECS.map((s) => [s.src, s]));
for (const item of content.items) {
  if ((item.kind === "instruction" || item.kind === "sequence") && Array.isArray(item.demonstration)) {
    for (const frame of item.demonstration) if (!jobs.has(frame.src)) jobs.set(frame.src, frameSpec(frame, item.promptMedia ?? []));
  }
}
const exists = (src) => existsSync(join(root, "public", src));
let todo = [...jobs.values()]
  .filter((j) => !opt("only") || opt("only").split(",").some((part) => j.src.includes(part)))
  .filter((j) => flag("force") || !exists(j.src))
  .sort((a, b) => a.tier - b.tier || a.src.localeCompare(b.src));
if (opt("limit")) todo = todo.slice(0, Number(opt("limit")));

console.log(`${jobs.size} generated files known, ${todo.length} to make${provider ? ` with ${provider}` : ""}.`);
if (flag("dry-run")) {
  for (const j of todo) console.log(`  [t${j.tier}] ${j.src}${j.refs ? `  refs: ${j.refs.map((r) => r.split("/").pop()).join(", ")}` : ""}`);
  process.exit(0);
}
if (!provider) {
  console.error("\nNo GEMINI_API_KEY or OPENAI_API_KEY found. Add one to .env.local, e.g.\n  GEMINI_API_KEY=...\n");
  process.exit(1);
}

/* ---------- providers ---------- */
const ASPECT_SIZE = { "1:1": "1024x1024", "4:3": "1536x1024", "3:4": "1024x1536" };

async function generateGemini(prompt, refs, aspect) {
  const parts = [{ text: prompt }];
  for (const r of refs) parts.push({ inline_data: { mime_type: "image/webp", data: readFileSync(join(root, "public", r)).toString("base64") } });
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
    body: JSON.stringify({
      contents: [{ role: "user", parts }],
      generationConfig: { responseModalities: ["IMAGE"], imageConfig: { aspectRatio: aspect } },
    }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Gemini ${res.status}: ${body.error?.message ?? "unknown error"}`);
  const img = body.candidates?.[0]?.content?.parts?.find((p) => p.inlineData || p.inline_data);
  if (!img) throw new Error(`Gemini returned no image (finishReason: ${body.candidates?.[0]?.finishReason ?? "?"})`);
  return Buffer.from((img.inlineData ?? img.inline_data).data, "base64");
}

async function generateOpenAI(prompt, refs, aspect) {
  const headers = { authorization: `Bearer ${process.env.OPENAI_API_KEY}` };
  let res;
  if (refs.length) {
    const form = new FormData();
    form.append("model", OPENAI_MODEL);
    form.append("prompt", prompt);
    form.append("size", ASPECT_SIZE[aspect]);
    form.append("quality", "medium");
    for (const r of refs) form.append("image[]", new Blob([readFileSync(join(root, "public", r))], { type: "image/webp" }), r.split("/").pop());
    res = await fetch("https://api.openai.com/v1/images/edits", { method: "POST", headers, body: form });
  } else {
    res = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: { ...headers, "content-type": "application/json" },
      body: JSON.stringify({ model: OPENAI_MODEL, prompt, size: ASPECT_SIZE[aspect], quality: "medium" }),
    });
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${body.error?.message ?? "unknown error"}`);
  const b64 = body.data?.[0]?.b64_json;
  if (!b64) throw new Error("OpenAI returned no image");
  return Buffer.from(b64, "base64");
}

/* ---------- compress ---------- */
function compress(rawPath, outPath) {
  mkdirSync(dirname(outPath), { recursive: true });
  for (const [side, qs] of [[1200, [75, 66, 58]], [1000, [66, 56]], [860, [60, 50, 42]]]) {
    for (const q of qs) {
      execFileSync("cwebp", ["-quiet", "-m", "6", "-metadata", "none", "-sharp_yuv", "-resize", String(side), "0", "-q", String(q), rawPath, "-o", outPath]);
      if (statSync(outPath).size <= LIMIT_BYTES) return statSync(outPath).size;
    }
  }
  return statSync(outPath).size;
}

/* ---------- run ---------- */
const rawDir = join(root, ".media-raw");
const logFile = join(root, "public/media/generated.json");
const log = existsSync(logFile) ? JSON.parse(readFileSync(logFile, "utf8")) : {};
let made = 0;
let failed = 0;

for (const job of todo) {
  const refs = (job.refs ?? []).filter(exists);
  const missingRefs = (job.refs ?? []).filter((r) => !exists(r));
  if (missingRefs.length) {
    console.log(`  skip ${job.src} (reference not made yet: ${missingRefs.join(", ")})`);
    failed++;
    continue;
  }
  const prompt = `${job.prompt}\n\n${STYLE}`;
  const aspect = job.aspect ?? "4:3";
  let png;
  for (let attempt = 1; attempt <= 3 && !png; attempt++) {
    try {
      png = provider === "gemini" ? await generateGemini(prompt, refs, aspect) : await generateOpenAI(prompt, refs, aspect);
    } catch (e) {
      console.log(`  ! ${job.src} attempt ${attempt}: ${e.message}`);
      if (attempt < 3) await new Promise((r) => setTimeout(r, 5000 * attempt));
    }
  }
  if (!png) {
    failed++;
    continue;
  }
  const rawPath = join(rawDir, job.src.replace(/\.webp$/, ".png"));
  mkdirSync(dirname(rawPath), { recursive: true });
  writeFileSync(rawPath, png);
  const size = compress(rawPath, join(root, "public", job.src));
  log[job.src] = { provider, model: provider === "gemini" ? GEMINI_MODEL : OPENAI_MODEL, prompt: job.prompt, refs, date: new Date().toISOString().slice(0, 10) };
  writeFileSync(logFile, JSON.stringify(log, null, 1));
  made++;
  console.log(`  ${String(Math.round(size / 1024)).padStart(4)} KB  ${job.src}`);
}

console.log(`\nDone: ${made} made, ${failed} failed or skipped.`);
if (failed) process.exitCode = 1;
