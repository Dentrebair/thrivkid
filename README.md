# Visual Learning

A parent-controlled web app for teaching children with realistic pictures, very short sentences, positions, and instruction-following demonstrations.

The child sees **only the picture**. The parent asks the question out loud, the child answers, and the parent (or child) taps the **i** icon to show the sentence or play the demonstration; tapping **i** again hides it. **Next** moves on. Questions are never shown on screen. Nothing advances by itself.

The small buttons are icons: **←** goes back, **i** shows and hides the answer, the **speaker** says the word. Where the app can check the child's answer (Spelling, Odd One Out) there is no **i**: the app never gives the answer, and **Next** stays greyed out until the child gets it right. The phone's voice speaks slowly everywhere ("aaapple"), so the child catches every sound (see [`src/engine/speech.ts`](src/engine/speech.ts)).

Each category opens on a short **parent guide**: one worked example from that category (the questions to ask and the answers **i** will show). The **?** button in a lesson reopens it, and *Parent settings → Parent guide* turns the automatic opening off.

```bash
npm install
npm run dev          # http://localhost:5173
npm test             # content checks + text rules
npm run media:check  # which photos are still missing
npm run images       # generate the missing AI photos (needs an API key, see "Media")
npm run audio        # record the missing Write It voice clips (same key, see "Voice clips")
npm run build        # production build in dist/
```

How the app looks, and why, is in [DESIGN.md](DESIGN.md). Read it before changing styles.

Parent shortcuts on a keyboard: **Space**, **Enter** or **→** press the main button.

**Skip to** (next to the main button in every lesson) opens a strip of all the objects in the lesson. Swipe it, use ‹ › or the arrow keys, and tap one to jump straight to it. It shows photos and numbers only, so no answer is given away. **Escape** closes it.

---

## Teaching text is rendered exactly as written

`This is potato` · `Potato is brown color` · `Potato is vegetable`

These sentences are minimal on purpose. The app never adds articles, capitals or full stops, and never corrects grammar. Whatever string is in the data is what appears on screen. A test enforces this (`src/engine/text.test.ts`).

### Language levels

Any question, answer, command or step can be a plain string or a set of levels:

```ts
step("What color?", {
  level1: "Potato is brown color",   // Minimal (default)
  level2: "Potato is brown",         // Simple
  level3: "The potato is brown",     // Natural
  level4: "The potato is brown in color",
})
```

The parent picks the level in **Parent settings**. If an item has no sentence at the chosen level, the app uses the nearest lower level and finally `level1`. The child never sees this choice.

---

## Home screen → modes → categories → lessons

Each time the app is opened, the items in every folder come in a new random order. The order stays the same while the app is open, so leaving a folder and coming back finds the words where they were (Settings → Lesson order turns it off).

| Home card | Engine | Example |
|---|---|---|
| Learn Things | `RecognitionLesson` | potato → *This is potato* → *Potato is brown color* → *Potato is vegetable*. Birds: crow, parrot, duck (*Crow is bird*). **Food** opens like a folder: Everyday food, Breakfast, Lunch, Dinner, Snacks, Juices |
| Positions | `SpatialLesson`, `InstructionLesson`, `SequenceLesson` | **Where is it?** picture → i → *Bottle under table* (position word highlighted) · **Put it** *Keep bottle on table* · **Do this** *Keep cup in kitchen*, *Keep towel in bathroom*, *Take clothes and keep in cupboard* |
| People & Places | `RecognitionLesson` | *This is doctor* → *Doctor works hospital* → *Who is giving medicine?* → *Doctor is giving medicine* |
| Write It | `WritingLesson` | apple photo → the child writes *apple* on paper → the parent taps **Next** (greyed out for the first 7 seconds). **i** shows the word and hides it again; the speaker says it slowly. The **three-block** button is one on/off switch for the folder: it starts off each time a folder is opened, and once tapped on, every word stays split into syllables (*car · rot*) and is said as soon as it appears, until the button is tapped off. While it is on, the speaker says the word, each syllable with a half-second gap, then the word again; tapping a syllable says its sounds one at a time (/k/ /ar/), then the syllable; and Next works straight away, with no 7-second wait. Silent letters are drawn faint. Same words, photos and **Simple** / **Complex** folders as Spelling |
| Spelling | `SpellingLesson` | apple photo → build *apple* from mixed letter tiles → type it with no clues. **Simple** (3–5 letters) and **Complex** (6 or more) open like folders, each with Fruits, Vegetables, Animals & birds, Vehicles, Home things, School, Clothes, Food, Shapes, Colours and Places; plus **My words** (the parent's own, kept on the device). The **three-block** button is the same section-wide switch: the empty boxes are grouped by syllable (□□ □□ □□ for *potato*), tapping a group says its sounds then the syllable, and the speaker says the word and its syllables. Each letter appears in its box as its sound is said (in black, like every letter). While the switch is on, the letter tiles and the phone keyboard are hidden and the word is one listening step, with Next working at any time. With it off, nothing is shown, both steps come back, and Next waits until the word is spelled. |
| Actions | `RecognitionLesson` | GIF → *What doing?* → *Boy running* |
| Odd One Out | `OddOneOutLesson` | four photos → *Which one is different?* → the child taps one → *Ball is different*. **Basic**: the same photo three times and one from a far-off group (banana ×3, ball). **Medium**: the same photo three times and one from the same group (apple ×3, mango). **Complex**: three different things of one group and one from another (apple, banana, grapes, bus) |
| Random Practice | any | a shuffled mix from the modes you pick |

A mode with one category opens that lesson directly. A category with `parentId` sits inside another tile instead of on the mode screen (Food → Breakfast).

On every screen the sentence sits **above** the picture (its space is kept while hidden, so the picture doesn't jump), and each demonstration phrase sits above its photo (beside it on a phone held upright).

Occupations always follow the same pattern: name the profession (*This is nurse*), where they work, with the person at that place (*Where work?* → *Nurse works hospital*), then who is doing the job in the picture (*Who is checking temperature?* → *Nurse is checking temperature*). Only jobs a child in Chennai sees in everyday life. People in commands are *man* and *woman* (*Come to man*), not family names.

## The seven engines

Each item has a `kind`, and that alone picks the engine. There is no component per topic.

- **recognition**: picture, then any number of `learningSteps` (parent asks the question → i shows the answer, i again hides it → Next). A step can swap the picture with `media`.
- **spatial**: picture, one question (asked aloud, listed in the guide), one answer, with `concept` (e.g. `"under"`) highlighted in colour. The highlight only changes colour; the text stays as written.
- **instruction**: optional `promptMedia` (the object and destination); the parent says the command. **i** reveals the command and the `demonstration`: 2–3 still photos that appear one after another with arrows, each with a short phrase ("Take cup" → "Go to kitchen" → "Keep cup on counter"), or a single GIF/video. **Again** replays it.
- **sequence**: like instruction, but while **i** is on the parent steps through `steps` one at a time (first → next → last), with one demonstration photo per step.
- **odd-one-out**: `same` (three photos: one photo three times, or three of one group) and `odd` (the different one). The app shows and says *Which one is different?* and shuffles the four into a new order each time (a row of four on a wide screen, two by two on an upright phone). Tapping the different one rings it, fades the other three and says the `answer` (*Ball is different*); a wrong tap changes nothing on screen and the question is just asked again (no red, no buzzer, no timer). The app never gives the answer: **Next** stays greyed out until the child has tapped the different one, then works at once. Only photos already in Learn Things are used; see [`src/content/items/odd-one-out.ts`](src/content/items/odd-one-out.ts).
- **writing**: a `word` and its photo (the same lists as Spelling). The child writes the word on paper. **Next** is greyed out for the first 7 seconds (`WRITE_WAIT_MS`, counted only while the lesson is on screen, not while the parent guide covers it), then the parent taps it once the word is written. **i** shows the word (capitals if that setting is on) and hides it again; the **speaker** says it slowly.
- **spelling**: a `word` (lowercase a–z) and an optional photo. Two steps on the same photo (or from the sound when there is no photo): **build it** (mixed letter tiles: the word's letters plus a few others; the child picks the right ones), then **type it** (only the empty boxes; the child types on the device's own keyboard: the phone keyboard opens when the step starts, or by tapping the boxes; there is no on-screen keyboard). Letters are never pre-filled. A computer keyboard works in both steps. Only the right next letter stays; a wrong one wiggles, with no cross, buzzer or timer. **Next** stays greyed out and does nothing until the child has spelled the whole word; then it works at once. The phone's own voice (Indian English when installed) says each letter by its name ("ay", "bee": never "capital A") and then the word, slowly; the **speaker** icon repeats it. A word with a wrong letter on the last step counts as missed, and the end screen offers **Practise missed words**. Parent settings: extra letters on the tiles (0/2/4), both steps or type it only (a quick test), voice on/off, capital letters. **Say first** (Parent settings, off by default): on the type step a microphone button appears under the boxes. While it says *Listening*, each box opens only after the app hears the child say that letter (the browser's own speech recognition, Safari or Chrome, needs internet; sound-alikes such as "yes" for s and "you" for u count; the app's own voice never does). Tap it to *Not listening* while the parent talks or when the child spells alone, and typing works as usual. See [`src/engine/listen.ts`](src/engine/listen.ts). **My words** (Parent settings → My spelling words, or Spelling → Edit my words): type a word, pick a photo from the app's library or none; stored in this browser only.

The only code that branches on `kind` is [`src/lessons/LessonEngine.tsx`](src/lessons/LessonEngine.tsx).

---

## Adding content

All content lives in [`src/content/`](src/content/), typed by [`src/engine/types.ts`](src/engine/types.ts).

**New item in an existing category:** add an object to the right file in `src/content/items/`.

```ts
{
  kind: "recognition",
  id: "brinjal",
  categoryId: "vegetables",
  image: { type: "image", src: "/media/vegetables/brinjal.jpg", alt: "Brinjal" },
  learningSteps: [
    { question: "What is this?", answer: "This is brinjal" },
    { question: "What color?", answer: "Brinjal is purple color" },
    { question: "What is brinjal?", answer: "Brinjal is vegetable" },
  ],
}
```

```ts
instr("keep-cup-in-kitchen", "go", "Keep cup in kitchen", [M.cup, M.kitchen], `${I}/kitchen/cup-kitchen`, [
  // [phrase shown under the photo, description used to generate the photo]
  ["Take cup", "Child holding the white cup with both hands"],        // → cup-kitchen-1.webp
  ["Go to kitchen", "Child walking into kitchen holding the cup"],     // → cup-kitchen-2.webp
  ["Keep cup on counter", "Child keeping the cup on kitchen counter"], // → cup-kitchen-3.webp
])
```

Each entry is one demonstration photo. The short phrase appears under the photo once **i** is tapped (exactly as written, like all teaching text). `npm run images` turns the description into the prompt and uses the lesson's own pictures (cup, kitchen) plus the child as reference images.

**New category:** add one line to [`categories.ts`](src/content/categories.ts) with a `modeId`, then add items with that `categoryId`.

**New content file:** export an array and spread it into `items` in [`src/content/index.ts`](src/content/index.ts).

**Shared object photos:** [`src/content/media.ts`](src/content/media.ts) holds one photo per real object (`M.bottle`, `M.table`, and so on). This way the child sees the same bottle in Learn Things, Put It and Do This.

`npm test` checks for unique ids, categories that exist, empty categories, missing alt text, demonstrations with fewer than two photos, and sequences whose photo count does not match their steps.


---

## Media

Files go in `public/media/…` at the exact path the content names, as **WebP, 1200 px long side at most, about 110 KB or less**. Until a file exists, the lesson shows a quiet **Photo missing** placeholder. Until **i** is tapped, it never shows the answer.

There are two sources:

1. **Real photos from Wikimedia Commons** for the elephant (in the wild at Bandipur) and the green leaf (the colour lesson needs it on its own). Each was checked by eye, including that its colour matches the sentence. Authors and licenses are in [`public/media/credits.json`](public/media/credits.json) and on the in-app **Parent settings → Photo credits** page. Keep that file when you ship the app, since CC BY and CC BY-SA require attribution.
2. **AI-generated photos** for the later vegetables and fruits, and for everything that must look the same across lessons: the child, the man and woman, the blue bottle, the table, the box, the rooms, the position scenes and every demonstration photo. The prompts are in [`scripts/image-specs.mjs`](scripts/image-specs.mjs). Anchor images (the child, the bottle, the table…) are made first, then passed as reference images into every scene that uses them, so the child sees the *same* bottle in every lesson. Each generated file's prompt is recorded in `public/media/generated.json`.

```bash
# .env.local (git-ignored). Either key works; Gemini is used if both are set.
GEMINI_API_KEY=...
# OPENAI_API_KEY=...

npm run images -- --dry-run          # list what will be made
npm run images -- --limit 5          # try a few first and look at them
npm run images                       # make everything still missing
npm run images -- --force --only bottle-on-table   # redo one you don't like
```

The script needs `cwebp` (`brew install webp`). Raw PNGs are kept in `.media-raw/` (git-ignored) so you can re-compress without paying again.

### Voice clips (Write It)

Every Write It word is split by hand in [`src/content/phonics.ts`](src/content/phonics.ts): syllables, and inside each one the letters that make one sound (`"c=k ar | r o t"`). The tests check that the letters spell the word and that every sound is known. Words are said the Indian English way, as at home (the s in *eraser* is /s/), and unstressed vowels use the letter's own sound so the child can spell them (*lem-on*).

`npm run audio` records the clips with Gemini's voice model (voice *Leda*, light Indian English) into `public/media/audio/`: `words/`, `syllables/` (per word, so *na* in banana sounds as it does in banana) and `sounds/` (one per phonics sound). A word and its syllables are recorded in one take and cut at the pauses. Each take is checked by a second Gemini model that listens and must hear exactly what was asked, with nothing extra; a take that fails is recorded again, and what the checker heard goes to `scripts/audio-checks.json`. Clips are slowed to 0.9 speed and evened in loudness. A clip that is missing falls back to the phone's own voice (sounds stay silent, since the phone's voice can only say letter names). A missing syllable is said from its sounds, spelled the way the phone reads them (`spokenSyllable` in phonics.ts: *cle* in cycle → "kuhl", not "clay"); a one-syllable word is said as the word.

```bash
npm run audio -- --dry-run            # list what will be made
npm run audio                         # make every missing clip (stops at the daily quota; run again later)
npm run audio -- --force --only carrot   # redo one word you don't like (or a sound id: --only th)
```

The script needs `ffmpeg` (`brew install ffmpeg`). Listen to the clips before relying on them: the checker is a model, not a person.

### Realism rules

**Everything must look South Indian** (Tamil Nadu, Kerala, Karnataka): people and clothes, homes, food (rice on a banana leaf, milk in a steel tumbler), vehicles (Indian Railways coaches, a black roadster cycle), shops, schools and streets. The child should recognise what they see at home and outside. Stock photos of foreign scenes (chopsticks, Western loaves, foreign buses, signs in other scripts) do not belong. The shared `STYLE` in `scripts/image-specs.mjs` asks for this on every generated photo.

Use real or photorealistic images only. Do not use cartoons, anime, 3D characters or illustrations. The goal is *screen object → real-world recognition*. Use one subject and one action per picture, with the whole body in frame when movement matters. **Vehicles, animals, workers and people stand in their real Chennai surroundings**, not against a plain wall. The subject is large, sharp and near the centre, and the street or room around it is softly out of focus. Vehicles look the way they do on the road: a bus in service with its driver and passengers, a taxi driving straight in its lane, a cycle parked on its stand by the wall. Nothing of the same kind sits close by (no second bus beside the bus), and other traffic or people are small and far behind. `INPLACE()` and `HERO` in `scripts/image-specs.mjs` add this to a prompt. **Every object is shown the way it really is at home: in the place it belongs, resting naturally, in a natural amount.** Vegetables lie on the kitchen counter, fruits on the dining table, a pumpkin, watermelon or jackfruit on the kitchen floor, a comb on the dressing table, a towel on the bathroom rail (`PRODUCE()`, `ON()`). Things rest the way they settle when put down: a cabbage or brinjal on its side, never balanced upright on a stalk or a point (`SETTLED`). Small things a family keeps several of come as two or three (three onions, three tomatoes); big things come as one (one cabbage, one watermelon). Nothing else sits beside the object, and the room behind is softly out of focus. **Several pieces of one thing lie the way a hand really puts them down:** beans, chillies, chalk or fruit in a loose little heap, touching and overlapping a little, never lined up in a neat row or evenly spaced like a product shot, and never with other things around them (`NATURAL`). **Things are seen the way a person sees them, where they are normally found** (2026-12-30): a cup, plate, glass or bowl on the dining table, a bucket under the bathroom tap, a toothbrush in its holder on the washbasin, a pillow and blanket on the bed, a mat rolled out on the living-room floor, food served at the dining table. The camera is at the height of a person sitting or standing nearby, at a gentle angle from the side, never straight down: from above, a bowl looks like a ball and a glass of tea is only a brown circle. Bread lies on a plate, never loose. The room is softly out of focus and nothing else sits next to the object (`IN_PLACE()`, `AT_TABLE()`). School words are shown at school: the slate on a classroom desk, the swing and slide in the playground. Things on a wall (blackboard, clock, mirror) are shot straight on against a plain wall with nothing beside them; the desk stands alone. The objects that instruction lessons reuse (bottle, ball, box, plate, bag, book, baskets, shoes and others, listed in `KEEP_BACKDROP`) keep a plain-backdrop photo, but only as the picture card of a "Do this" lesson, so the demonstration frames still match them. Everywhere else the child sees the same object in its real place, made from that photo: Learn Things, Spelling, Write It and Odd One Out use `household/at-home/`, `school/at-school/` and `clothes/at-home/`. The colour, shape and counting photos sit on a real table or floor too, and counted apples are loosely spread but kept apart so each one can be counted. No photo the child sees floats on a blank grey or white backdrop. **Places are the exception:** they look as they do on a normal day, with a few calm people doing what the place is for (students in the school yard, traffic on the hospital road, a customer at the shop). "Who works?" and "Where work?" show the worker at the place, with the place clearly in the picture (the doctor at the hospital gate), and the "doing" step shows the job (the doctor giving medicine). Room photos stay empty because "Go to bedroom" uses them as destinations, and the "for sleeping / cooking / sitting" step shows the room in use. `LIVED` and `NO_SIGNS` in `scripts/image-specs.mjs` add this to a prompt. Demonstrations and position scenes are the exception: they show exactly the objects the sentence names (bottle and table), and nothing more. `ONLY` adds this rule to a prompt. The object and the destination must both be clearly visible.

`video` (autoplay, muted, looped) and `audio` media types already render, so a filmed clip can replace a set of photos later without engine changes.

---

## Future: speech recognition

Not in the MVP. The seams are already in place:

- `LearningStep.expected?: string[]` can hold accepted spoken words (e.g. `["potato"]`). The `potato` and `brinjal` items already have it.
- Engines reveal answers through a single `primary()` action. A recogniser could call the same action when it hears an `expected` word, and the parent's tap would still work as an override.

## Project layout

```text
src/
  engine/      types, text resolution, shuffle, keyboard + fullscreen hooks
  content/     modes, categories, shared media, items/*.ts
  lessons/     RecognitionLesson, SpatialLesson, InstructionLesson, SequenceLesson, SpellingLesson, OddOneOutLesson, WritingLesson
  components/  MediaView (all media types + placeholder), LessonStage (the one layout)
  screens/     Home, ModeScreen, LessonPlayer, Practice, SettingsScreen
scripts/
  check-media.mjs      which media files are missing
  media-manifest.mjs   every media file the content uses (loaded through Vite)
  image-specs.mjs      prompts for AI photos
  generate-images.mjs  generate + compress missing AI photos
  generate-audio.mjs   record + check the Write It voice clips
```

Settings are saved in `localStorage` on the device.
