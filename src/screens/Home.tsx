import { CoverImage } from "../components/MediaView";
import { categoriesForMode, modes } from "../content";
import { navigate } from "../router";

export function Home() {
  const open = (modeId: string) => {
    const cats = categoriesForMode(modeId);
    navigate(cats.length === 1 ? `/learn/${cats[0].id}` : `/mode/${modeId}`);
  };

  return (
    <main className="page">
      <header className="page-header">
        <h1 className="app-title">Visual Learning</h1>
        <button type="button" className="link-btn" onClick={() => navigate("/settings")}>
          Parent settings
        </button>
      </header>

      <div className="tiles tiles-modes">
        {modes.map((mode) => (
          <button key={mode.id} type="button" className="tile" onClick={() => open(mode.id)}>
            <span className="tile-photo">
              <CoverImage media={mode.cover} />
            </span>
            <span className="tile-body">
              <span className="tile-title">{mode.title}</span>
              <span className="tile-example">{mode.example}</span>
            </span>
          </button>
        ))}
      </div>

      <button type="button" className="practice-row" onClick={() => navigate("/practice")}>
        <span className="practice-title">Random practice</span>
        <span className="practice-sub">A mixed set of lessons from the modes you pick</span>
      </button>
    </main>
  );
}
