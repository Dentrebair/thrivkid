# Design direction

Read this before changing how the app looks. Every visual choice below has a one-line reason; a change that cannot give one should not go in.

**Who it is for:** a parent teaching an autistic child, on a phone or tablet held between them. The child looks at a real photo and hears one short sentence. Everything else on screen is for the parent and stays quiet.

**System:** Hallmark theme **Dose** (calm family care: warm paper, green-black ink, one green, moulded controls), restyled for a low sensory load. Tokens live in [`src/tokens.css`](src/tokens.css) (theme) and the `:root` block at the top of [`src/styles.css`](src/styles.css) (this app). No colour or font appears anywhere else.

## Low sensory load (why parts of Dose are left out)

- **No paper grain, no drifting window light, no tinted plastic bands.** Texture and moving light are things to look at instead of the photo.
- **One colour does every signal:** the green. No second brand colour, no amber. **One exception, asked for by the user (2026-12-20):** in Write it, the first letter of the word and of each syllable is red (`--color-first-letter`), so the child sees where each part starts. It is never used to mean "wrong".
- **Motion is the lesson or nothing:** the demonstration photos fade in one by one, and buttons press down 3px. All of it stops under `prefers-reduced-motion`.
- **Same layout on every lesson screen:** the sentence, the photo under it, the buttons at the bottom. A child learns faster when nothing moves around between items.

## Type (three families, each with one job)

| Face | Used for | Reason |
|---|---|---|
| **Andika** 400, 700 | Every word the child reads: lesson sentences, demonstration phrases, examples on tiles and in the guide | Drawn by SIL for beginning readers: single-storey *a*, distinct *I*, *l* and *1*. It also tells the parent "this is teaching text" |
| **Schibsted Grotesk** 700 | Page titles, tile titles, section heads | Dose's display face: firm and plain, premium without decoration |
| **Instrument Sans** 400, 500 | Buttons, labels, settings, the top bar | Quiet and very legible at small sizes, so the interface steps back |

All three are self-hosted through `@fontsource` (no requests to other sites).

## Colour

| Role | Token | Reason |
|---|---|---|
| Paper | `--color-paper` warm off-white | Calm behind photos shot on light backgrounds |
| Surface | `--color-surface` | Tiles, options and the guide card: white on paper with a hairline rim |
| Ink | `--color-ink` green-black | Large sentences at very high contrast |
| Green | `--color-accent` | The one colour for "tap here": the main button, focus, selection |
| Mint | `--color-accent-soft` | "This one": the key word in a position sentence (*Bottle **on** table*), selected chips, the step numbers |

All text meets WCAG AA. Hallmark's linter checks it on every run.

## Shape and depth

- **The main button is the only raised thing:** green with a hard lower rim that presses down. The parent taps it without looking, and the press confirms the tap. Secondary buttons are outlined and never compete with it.
- **Tiles, options and cards are flat:** white with a hairline rim, no shadow. They sit side by side at one level.
- **Radius:** 10px controls, 14px cards, 12px photos, round chips. Chips are on/off keys, and the round shape sets them apart.
- **Tiles show the photo whole**, with the title and sentence underneath. Nothing is laid over the photo, because the photo is what the child meets in the lesson.

## Layout

- Lesson: the sentence above, the photo directly under it, buttons at the bottom edge where the parent's thumb is. The sentence keeps its space while hidden, so the photo never jumps on **Show**.
- Phones show two tiles per row, so all six modes fit on about one screen.
- **Random practice** is a row under the mode tiles, not another tile, because it is a mix rather than one mode.

## Theme

Light only. The photos are shot on light backgrounds and read as "real objects at home". A dark frame changes how they look to the child.

## Before you ship a visual change

Run Hallmark's linter against the dev server; it must stay at 0 FAIL and 0 REFLEX:

```bash
node ~/.claude/skills/hallmark/scripts/sloplint.mjs src/styles.css --genre modern-minimal --scope app \
  --url http://localhost:5173/ --url "http://localhost:5173/#/learn/positions" --url "http://localhost:5173/#/settings"
```

- No em dashes in UI text. No eyebrows or tracked-caps labels.
- No new colours or fonts outside the token blocks.
- Every control has hover, active, focus-visible and disabled states.
- Check it on a 390px-wide phone and on a desktop, and click every control you touched.
