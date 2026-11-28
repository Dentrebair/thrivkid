import { useState } from "react";
import { categoriesForMode, getCategory, itemsForCategory } from "./content";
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
  const [first, second] = segments;

  switch (first) {
    case undefined:
      return <Home />;
    case "mode":
      return <ModeScreen key={second} modeId={second ?? ""} />;
    case "learn":
      return <CategoryRun key={second} categoryId={second ?? ""} />;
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
    default:
      return <NotFound />;
  }
}

function CategoryRun({ categoryId }: { categoryId: string }) {
  const { settings } = useSettings();
  const category = getCategory(categoryId);
  const build = () => {
    const list = itemsForCategory(categoryId);
    return settings.shuffle ? shuffle(list) : list;
  };
  const [run, setRun] = useState(() => ({ key: 0, items: build() }));

  if (!category) return <NotFound />;
  return (
    <LessonPlayer
      key={run.key}
      title={category.title}
      items={run.items}
      guideFirst
      onClose={() => navigate(categoriesForMode(category.modeId).length > 1 ? `/mode/${category.modeId}` : "/")}
      onRestart={() => setRun((r) => ({ key: r.key + 1, items: build() }))}
    />
  );
}

