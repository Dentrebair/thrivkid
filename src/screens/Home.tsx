import { CoverImage } from "../components/MediaView";
import { categoriesForMode, modes } from "../content";
import { navigate } from "../router";

export function Home() {
  const open = (modeId: string) => {
    const cats = categoriesForMode(modeId);
    navigate(cats.length === 1 ? `/learn/${cats[0].id}` : `/mode/${modeId}`);
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="app-title">Visual Learning</h1>
        <button type="button" className="link-btn" onClick={() => navigate("/settings")}>
          Parent settings
        </button>
      </header>

      <div className="tiles tiles-modes">
        {modes.map((mode) => (
          <button key={mode.id} type="button" className="tile" style={{ background: mode.color }} onClick={() => open(mode.id)}>
            <CoverImage media={mode.cover} />
            <span className="tile-body">
              <span className="tile-title">{mode.title}</span>
              <span className="tile-example">{mode.example}</span>
            </span>
          </button>
        ))}
        <button type="button" className="tile tile-practice" onClick={() => navigate("/practice")}>
          <span className="tile-body">
            <span className="tile-title">Random Practice</span>
            <span className="tile-example">Mixed lessons</span>
          </span>
        </button>
      </div>
    </div>
  );
}
