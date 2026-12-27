#!/usr/bin/env node
// Records the Write it voice clips with Gemini's voice model in a light Indian English voice:
//   public/media/audio/words/<word>.mp3          the whole word
//   public/media/audio/syllables/<word>-<n>.mp3  each syllable, as it sounds inside that word
//   public/media/audio/sounds/<id>.mp3           each phonics sound on its own
//
// Every clip is checked before it is kept: a separate Gemini model listens to it and must hear
// exactly what was asked for, with nothing else said. A clip that fails is recorded again (up to
// 4 tries); one that never passes is reported and not saved. What the checker heard is written
// to scripts/audio-checks.json so a person can review it.
//
//   npm run audio -- --dry-run              list what would be made
//   npm run audio                           make every missing clip
//   npm run audio -- --only sounds          only sound clips ("words" for words and syllables,
//                                           or a word / sound id; comma-separate several)
//   npm run audio -- --force --only carrot  record again even if present
//   npm run audio -- --limit 5              stop after 5 jobs
//
// Needs GEMINI_API_KEY in .env.local (never commit it) and ffmpeg on PATH.
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { runnerImport } from "vite";

const root = new URL("..", import.meta.url).pathname;
const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const opt = (name) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : undefined);

const VOICE_MODEL = process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-tts";
const CHECK_MODEL = process.env.GEMINI_CHECK_MODEL || "gemini-3.8-flash";
const VOICE = process.env.GEMINI_VOICE || "Leda";
const TRIES = 4;
/** Clips are slowed a little after recording (pitch unchanged), so every sound is easy to catch. */
const TEMPO = Number(process.env.AUDIO_TEMPO || 0.9);

/* ---------- key (from .env.local; value never printed) ---------- */
for (const line of existsSync(join(root, ".env.local")) ? readFileSync(join(root, ".env.local"), "utf8").split("\n") : []) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?([^"\n]*)"?\s*$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
}
const KEY = process.env.GEMINI_API_KEY;

/* ---------- jobs ---------- */
const { module: ph } = await runnerImport(join(root, "src/content/phonics.ts"));
const ipaOf = (syllable) => syllable.graphemes.map((g) => (g.sound ? ph.SOUNDS[g.sound].ipa : "")).join("");
const out = (src) => join(root, "public", src);

const jobs = [
  ...Object.entries(ph.SOUNDS).map(([id, s]) => ({ kind: "sound", key: id, id, sound: s, files: [ph.soundClip(id)] })),
  ...Object.keys(ph.BREAKDOWNS).map((word) => {
    const syllables = ph.breakdownFor(word);
    return { kind: "word", key: word, word, syllables, files: [ph.wordClip(word), ...syllables.map((_, i) => ph.syllableClip(word, i))] };
  }),
];
let todo = jobs
  .filter((j) => !opt("only") || opt("only").split(",").some((o) => o === j.key || (o === "sounds" && j.kind === "sound") || (o === "words" && j.kind === "word")))
  .filter((j) => flag("force") || j.files.some((f) => !existsSync(out(f))));
if (opt("limit")) todo = todo.slice(0, Number(opt("limit")));

console.log(`${jobs.length} jobs known, ${todo.length} to record with ${VOICE_MODEL} (voice ${VOICE}), checked by ${CHECK_MODEL}.`);
if (flag("dry-run")) {
  for (const j of todo) console.log(`  ${j.kind.padEnd(5)} ${j.key}${j.kind === "word" ? `  (${j.syllables.map((s) => s.text).join(" · ")})` : ""}`);
  process.exit(0);
}
if (!KEY) {
  console.error("\nNo GEMINI_API_KEY in .env.local.\n");
  process.exit(1);
}

/* ---------- prompts ---------- */
const NOTES = `# AUDIO PROFILE: Calm young woman recording a pronunciation list for a child's reading app
### DIRECTOR'S NOTES
Accent: light, clear Indian English, the way a kind teacher in India speaks.
Voice: soft, light and friendly. Every sound crisp and easy to copy.
Pace: slow.
Say ONLY the transcript lines, each exactly once. No commentary, no extra words.`;

/*
 * Extra direction for the sounds the voice finds hard on their own. Long sounds are held
 * ("rrr"); w and qu cannot be said without a tiny vowel, so the check allows a short one,
 * as a phonics teacher would say them.
 */
const SOUND_HINTS = {
  r: { voice: "Say one held growl, rrr, for about one second, like a tiger. Once only. No vowel before or after." },
  th: { voice: "Put the tongue gently between the teeth and blow softly: one held thhh, about one second, the start of \"thumb\" without \"umb\". Not t, not f, not s." },
  w: { voice: "Round the lips and say one short w, as at the start of \"web\", with only the smallest vowel.", lenient: true },
  kw: { voice: "Say one short kw, as at the start of \"queen\", with only the smallest vowel.", lenient: true },
  oa: { voice: "The long o of \"boat\" and \"go\", like saying the letter name O. Not oo, not aw.", also: "oʊ" },
  oob: { voice: "The short oo of \"book\" and \"foot\" (IPA ʊ), not the long oo of \"moon\". Short and relaxed." },
};

function soundPrompt(s, id) {
  return `${NOTES}
The transcript is ONE phonics sound, written in IPA: /${s.ipa}/, as heard in "${s.as}". Say only that pure sound, once, clearly.
Not the letter name and not the word "${s.as}". If it is a consonant, do not add a vowel after it.
${SOUND_HINTS[id]?.voice ?? ""}
#### TRANSCRIPT
/${s.ipa}/`;
}

function wordPrompt(word, syllables) {
  // A one-syllable word is said once; that take is also its syllable clip. Asking the voice
  // for "dog / dɒg / dog" made it spell the middle line out sound by sound.
  if (syllables.length === 1) {
    return `${NOTES}
Say the word "${word}" once, as one clear spoken word, the way it is said in India.
#### TRANSCRIPT
${word}.`;
  }
  const lines = [word, ...syllables.map((s) => `/${ipaOf(s)}/`), word];
  return `${NOTES}
Leave a long silent pause (about two seconds) after every line.
Lines 2 to ${lines.length - 1} are the syllables of "${word}" (${syllables.map((s) => s.text).join(" - ")}), written in IPA. Say each one as a clear spoken syllable, exactly as it sounds inside "${word}". Do not read out the slashes or letter names.
#### TRANSCRIPT
${lines.map((l) => `${l}.`).join("\n\n")}`;
}

/* ---------- Gemini calls, with waits when the quota says so ---------- */
async function gemini(model, body) {
  for (let attempt = 0; ; attempt++) {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "x-goog-api-key": KEY, "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const j = await r.json().catch(() => ({}));
    if (r.ok) return j;
    const retry = j.error?.details?.find((d) => d.retryDelay)?.retryDelay;
    const daily = JSON.stringify(j.error ?? "").includes("PerDay");
    if ((r.status === 429 || r.status >= 500) && !daily && attempt < 8) {
      const wait = retry ? parseFloat(retry) * 1000 + 1000 : 15000 * (attempt + 1);
      process.stdout.write(` (waiting ${Math.round(wait / 1000)}s)`);
      await new Promise((res) => setTimeout(res, wait));
      continue;
    }
    throw new Error(`${model} ${r.status}${daily ? " (daily quota used up, run again tomorrow)" : ""}: ${(j.error?.message ?? "").slice(0, 200)}`);
  }
}

async function record(prompt, wav) {
  const j = await gemini(VOICE_MODEL, {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } } },
  });
  const part = j.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
  if (!part) throw new Error("no audio returned");
  let data = Buffer.from(part.inlineData.data, "base64");
  if (data.subarray(0, 4).toString() !== "RIFF") data = wavFromPcm(data); // raw 24 kHz PCM
  writeFileSync(wav, data);
}

function wavFromPcm(pcm) {
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + pcm.length, 4); h.write("WAVEfmt ", 8); h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(24000, 24); h.writeUInt32LE(48000, 28);
  h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write("data", 36); h.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([h, pcm]);
}

/** Asks the checker model what it hears; returns its parsed JSON answer. */
async function check(wav, question) {
  const j = await gemini(CHECK_MODEL, {
    contents: [{ parts: [{ inlineData: { mimeType: "audio/wav", data: readFileSync(wav).toString("base64") } }, { text: question }] }],
    generationConfig: { responseMimeType: "application/json" },
  });
  const text = j.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
  try {
    return JSON.parse(text);
  } catch {
    return { ok: false, heard: text.slice(0, 200) };
  }
}

/* ---------- audio tools ---------- */
const ff = (...a) => execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...a]);

/** Stretches of speech in a file, found from the silences between them. */
function speechSpans(wav, minSilence = 0.45) {
  const text = spawnSync("ffmpeg", ["-hide_banner", "-i", wav, "-af", `silencedetect=n=-42dB:d=${minSilence}`, "-f", "null", "-"], {
    encoding: "utf8",
  }).stderr;
  const duration = Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav]).toString());
  const starts = [...text.matchAll(/silence_start: ([\d.]+)/g)].map((m) => Number(m[1]));
  const ends = [...text.matchAll(/silence_end: ([\d.]+)/g)].map((m) => Number(m[1]));
  const spans = [];
  let cursor = 0;
  for (let i = 0; i < starts.length; i++) {
    if (starts[i] - cursor > 0.08) spans.push([cursor, starts[i]]);
    cursor = ends[i] ?? duration;
  }
  if (duration - cursor > 0.08) spans.push([cursor, duration]);
  return spans;
}

/** Cuts [from, to] out of a wav, pads it, slows it a touch, evens the loudness, saves as mp3. */
function saveMp3(wav, [from, to], file) {
  mkdirSync(dirname(file), { recursive: true });
  const a = Math.max(0, from - 0.06);
  const b = to + 0.1;
  ff("-ss", a.toFixed(3), "-to", b.toFixed(3), "-i", wav, "-af",
    `atempo=${TEMPO},loudnorm=I=-16:TP=-1.5:LRA=7,adelay=120,apad=pad_dur=0.15`, "-ar", "24000", "-ac", "1",
    "-c:a", "libmp3lame", "-b:a", "48k", file);
}

function cutWav(wav, [from, to], piece) {
  ff("-ss", Math.max(0, from - 0.06).toFixed(3), "-to", (to + 0.1).toFixed(3), "-i", wav, piece);
}

/* ---------- run ---------- */
const checksFile = join(root, "scripts/audio-checks.json");
const checks = existsSync(checksFile) ? JSON.parse(readFileSync(checksFile, "utf8")) : {};
const tmp = join(tmpdir(), `thrivkid-audio-${process.pid}`);
mkdirSync(tmp, { recursive: true });
const failed = [];

async function doSound(job) {
  const s = job.sound;
  for (let t = 1; t <= TRIES; t++) {
    const wav = join(tmp, `${job.id}-${t}.wav`);
    await record(soundPrompt(s, job.id), wav);
    const spans = speechSpans(wav, 0.35);
    if (spans.length !== 1) {
      process.stdout.write(` [try ${t}: ${spans.length} parts]`);
      continue;
    }
    const piece = join(tmp, `${job.id}-${t}-cut.wav`);
    cutWav(wav, spans[0], piece);
    const len = spans[0][1] - spans[0][0];
    const verdict = await check(
      piece,
      `This should be ONE isolated English phonics sound: /${s.ipa}/, the sound heard in "${s.as}".
It must not be a whole word, not the letter's name, and nothing else may be spoken. ${SOUND_HINTS[job.id]?.lenient ? "This sound may end in a very short, light vowel (as phonics teachers say it), but not a long one." : "A consonant may carry only a very slight breath, not a full vowel."}
Reply as JSON: {"heard": "<what you hear, in IPA between slashes>", "ok": <true only if it is clearly /${s.ipa}/${SOUND_HINTS[job.id]?.also ? ` or /${SOUND_HINTS[job.id].also}/` : ""} alone>, "why": "<short reason>"}`,
    );
    if (verdict.ok && len < 2.5) {
      saveMp3(wav, spans[0], out(ph.soundClip(job.id)));
      checks[`sound:${job.id}`] = { heard: verdict.heard, tries: t, seconds: +len.toFixed(2) };
      return;
    }
    process.stdout.write(` [try ${t}: heard ${verdict.heard ?? "?"}${len >= 2.5 ? ", too long" : ""}]`);
  }
  failed.push(`sound ${job.id}`);
}

async function doWord(job) {
  const { word, syllables } = job;
  const single = syllables.length === 1;
  const expected = single ? [word] : [word, ...syllables.map((s) => s.text), word];
  for (let t = 1; t <= TRIES; t++) {
    const wav = join(tmp, `${word}-${t}.wav`);
    await record(wordPrompt(word, syllables), wav);
    const spans = speechSpans(wav);
    if (spans.length !== expected.length) {
      process.stdout.write(` [try ${t}: ${spans.length} parts, wanted ${expected.length}]`);
      continue;
    }
    const verdict = await check(
      wav,
      `This recording should contain exactly these ${expected.length} items, in order, separated by pauses, and nothing else:
${expected.map((e, i) => `${i + 1}. ${single || i === 0 || i === expected.length - 1 ? `the word "${word}", pronounced /${ipaOf(syllables[0])}/` : `the syllable "${e}" of "${word}", pronounced /${ipaOf(syllables[i - 1])}/`}`).join("\n")}
An Indian English accent is expected, and natural Indian English sounds count as correct (for example /s/ where British English has /z/, retroflex t and d, a clear r, /ʋ/ for v or w). Fail it if any item is wrong, missing, cut off or unclear, or if anything else is spoken.
Reply as JSON: {"heard": ["<item 1 as heard>", "..."], "ok": <true or false>, "why": "<short reason>"}`,
    );
    if (verdict.ok) {
      saveMp3(wav, spans[0], out(ph.wordClip(word)));
      syllables.forEach((_, i) => saveMp3(wav, spans[single ? 0 : i + 1], out(ph.syllableClip(word, i))));
      checks[`word:${word}`] = { heard: verdict.heard, tries: t };
      return;
    }
    process.stdout.write(` [try ${t}: ${verdict.why ?? JSON.stringify(verdict.heard)}]`);
  }
  failed.push(`word ${word}`);
}

for (const [n, job] of todo.entries()) {
  process.stdout.write(`${String(n + 1).padStart(3)}/${todo.length} ${job.kind} ${job.key}`);
  try {
    await (job.kind === "sound" ? doSound(job) : doWord(job));
    console.log(failed.at(-1)?.endsWith(` ${job.key}`) ? "  FAILED" : "  ok");
  } catch (e) {
    console.log(`  error: ${e.message}`);
    failed.push(`${job.kind} ${job.key}`);
    if (e.message.includes("daily quota")) break;
  } finally {
    writeFileSync(checksFile, `${JSON.stringify(checks, null, 2)}\n`);
  }
}
rmSync(tmp, { recursive: true, force: true });
console.log(failed.length ? `\nNot made (${failed.length}): ${failed.join(", ")}` : "\nAll clips made and checked.");
process.exit(failed.length ? 1 : 0);
