import { useMemo, useState } from "react";
import { CoverImage } from "../components/MediaView";
import { categories, items } from "../content";
import { cleanWord, loadMyWords, saveMyWords, type MyWord } from "../content/myWords";
import type { Media } from "../engine/types";
import { navigate } from "../router";

/** Every Learn Things photo, once each, to pick from. */
function libraryPhotos(): Media[] {
  const learn = new Set(categories.filter((c) => c.modeId === "learn").map((c) => c.id));
  const seen = new Map<string, Media>();
  for (const i of items) {
    if (i.kind === "recognition" && learn.has(i.categoryId) && !seen.has(i.image.src)) seen.set(i.image.src, i.image);
  }
  return [...seen.values()];
}

/**
 * For the parent: the child's own spelling words. Type a word, pick a photo from the app's
 * library (or none: the word is then spelled from the sound), add. Kept on this device only.
 */
export function MyWordsScreen() {
  const [list, setList] = useState<MyWord[]>(loadMyWords);
  const [draft, setDraft] = useState("");
  const [photo, setPhoto] = useState<Media | null>(null);
  const [picked, setPicked] = useState(false);
  const photos = useMemo(libraryPhotos, []);

  const word = cleanWord(draft);
  // Until the parent picks one, suggest the photo whose name matches the word.
  const suggested = photos.find((p) => cleanWord(p.alt) === word) ?? null;
  const chosen = picked ? photo : suggested;
  const matches = word ? photos.filter((p) => cleanWord(p.alt).includes(word) || word.includes(cleanWord(p.alt))) : [];
  const shown = matches.length ? matches : photos;
  const exists = list.some((w) => w.word === word);

  const save = (next: MyWord[]) => {
    setList(next);
    saveMyWords(next);
  };
  const add = () => {
    if (word.length < 2 || exists) return;
    save([...list, { word, ...(chosen ? { image: chosen } : {}) }]);
    setDraft("");
    setPhoto(null);
    setPicked(false);
  };

  return (
    <main className="page page-narrow">
      <header className="page-header">
        <button type="button" className="link-btn" onClick={() => (history.length > 1 ? history.back() : navigate("/mode/spelling"))}>
          ‹ Back
        </button>
        <h1 className="page-title">My spelling words</h1>
      </header>

      <form
        className="setting my-words-add"
        onSubmit={(e) => {
          e.preventDefault();
          add();
        }}
      >
        <label className="field">
          <span className="setting-label">Word</span>
          <input
            className="text-input"
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              setPicked(false);
            }}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            inputMode="text"
            maxLength={14}
            placeholder="e.g. idli"
          />
        </label>
        <p className="hint">{exists ? "That word is already in the list." : "Small letters a to z only. Spaces and other marks are left out."}</p>

        <p className="setting-label">{chosen ? `Photo: ${chosen.alt}` : "Photo: none (the word will be said aloud instead)"}</p>
        <div className="photo-pick" role="group" aria-label="Pick a photo">
          <button
            type="button"
            className={`photo-choice photo-none${picked && !photo ? " on" : ""}`}
            aria-pressed={picked && !photo}
            onClick={() => {
              setPhoto(null);
              setPicked(true);
            }}
          >
            No photo
          </button>
          {shown.map((p) => (
            <button
              key={p.src}
              type="button"
              className={`photo-choice${chosen?.src === p.src ? " on" : ""}`}
              aria-pressed={chosen?.src === p.src}
              aria-label={p.alt}
              onClick={() => {
                setPhoto(p);
                setPicked(true);
              }}
            >
              <CoverImage media={p} />
            </button>
          ))}
        </div>

        <button type="submit" className="btn btn-primary" disabled={word.length < 2 || exists}>
          Add {word || "word"}
        </button>
      </form>

      <section className="setting">
        <h2 className="setting-label">{list.length ? `${list.length} ${list.length === 1 ? "word" : "words"}` : "No words yet"}</h2>
        <ul className="my-words-list">
          {list.map((w) => (
            <li key={w.word}>
              <span className="my-word-photo">{w.image && <CoverImage media={w.image} />}</span>
              <span className="my-word">{w.word}</span>
              <button type="button" className="link-btn" onClick={() => save(list.filter((x) => x.word !== w.word))} aria-label={`Remove ${w.word}`}>
                Remove
              </button>
            </li>
          ))}
        </ul>
        {list.length > 0 && (
          <button type="button" className="btn btn-secondary" onClick={() => navigate("/learn/my-words")}>
            Practise my words
          </button>
        )}
        <p className="hint">These words stay on this phone or tablet only. Clearing the browser's data removes them.</p>
      </section>
    </main>
  );
}
