import { MyWordsScreen } from "./screens/MyWordsScreen";
import { useState } from "react";
import { categoriesForMode, childCategories, getCategory, itemsForCategory } from "./content";
import { shuffle } from "./engine/shuffle";
import { navigate, useRoute } from "./router";
import { Home } from "./screens/Home";
import { LessonPlayer } from "./screens/LessonPlayer";
import { ModeScreen, NotFound } from "./screens/ModeScreen";
import { PracticeRun, PracticeSetup } from "./screens/Practice";
import { SettingsScreen } from "./screens/SettingsScreen";
import { CreditsScreen } from "./screens/CreditsScreen";
import { useSettings } from "./settings";

export function App() {
  const { segments, query } = useRoute();
  const [first, second, third] = segments;

  switch (first) {
    case undefined:
      return <Home />;
    case "mode":
      return <ModeScreen key={segments.join("/")} modeId={second ?? ""} parentId={third} />;
    case "learn": {
      // A folder category (Food) has no lessons of its own: show what is inside it.
      const folder = getCategory(second ?? "");
      if (folder && childCategories(folder.id).length) return <ModeScreen key={folder.id} modeId={folder.modeId} parentId={folder.id} />;
      return <CategoryRun key={second} categoryId={second ?? ""} />;
    }
    case "practice":
      return second === "run" ? (
        <PracticeRun key={query.get("modes")} modeIds={(query.get("modes") ?? "").split(",").filter(Boolean)} />
      ) : (
        <PracticeSetup />
      );
    case "settings":
      return <SettingsScreen />;
    case "credits":
      return <CreditsScreen />;
    case "my-words":
      return <MyWordsScreen />;
    default:
      return <NotFound />;
  }
}

/*
 * Each time the app is opened, every folder gets a new random order (user request,
 * 2026-12-27). The order is kept while the app stays open, so leaving a folder and coming
 * back finds the words where they were.
 */
const sessionOrder = new Map<string, string[]>();

function orderedForSession<T extends { id: string }>(categoryId: string, list: T[]): T[] {
  let ids = sessionOrder.get(categoryId);
  if (!ids || ids.length !== list.length) {
    ids = shuffle(list.map((item) => item.id));
    sessionOrder.set(categoryId, ids);
  }
  const byId = new Map(list.map((item) => [item.id, item]));
  return ids.map((id) => byId.get(id)).filter((item): item is T => item !== undefined);
}

function CategoryRun({ categoryId }: { categoryId: string }) {
  const { settings } = useSettings();
  const category = getCategory(categoryId);
  const build = () => {
    const list = itemsForCategory(categoryId);
    return settings.shuffleOnOpen ? orderedForSession(categoryId, list) : list;
  };
  const [run, setRun] = useState(() => ({ key: 0, items: build() }));

  if (!category) return <NotFound />;
  return (
    <LessonPlayer
      key={run.key}
      title={category.title}
      items={run.items}
      guideFirst
      onClose={() =>
        navigate(
          category.parentId
            ? `/mode/${category.modeId}/${category.parentId}`
            : categoriesForMode(category.modeId).length > 1
              ? `/mode/${category.modeId}`
              : "/",
        )
      }
      onRestart={() => setRun((r) => ({ key: r.key + 1, items: build() }))}
    />
  );
}

