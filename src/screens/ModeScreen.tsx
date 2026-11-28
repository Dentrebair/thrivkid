import { CoverImage } from "../components/MediaView";
import { categoriesForMode, getMode, itemsForCategory } from "../content";
import { itemPicture } from "../engine/picture";
import type { Category } from "../engine/types";
import { navigate } from "../router";

export function ModeScreen({ modeId }: { modeId: string }) {
  const mode = getMode(modeId);
  if (!mode) return <NotFound />;

  const cats = categoriesForMode(modeId);
  const groups = new Map<string, Category[]>();
  for (const c of cats) {
    const g = c.group ?? "";
    groups.set(g, [...(groups.get(g) ?? []), c]);
  }
  const showHeadings = groups.size > 1;

  return (
    <main className="page">
      <header className="page-header">
        <button type="button" className="link-btn" onClick={() => navigate("/")}>
          ‹ Home
        </button>
        <h1 className="page-title">{mode.title}</h1>
      </header>

      {[...groups].map(([group, list]) => (
        <section key={group}>
          {showHeadings && group && <h2 className="group-title">{group}</h2>}
          <div className="tiles">
            {list.map((c) => {
              const items = itemsForCategory(c.id);
              return (
                <button key={c.id} type="button" className="tile" onClick={() => navigate(`/learn/${c.id}`)}>
                  <span className="tile-photo">
                    <CoverImage media={c.cover ?? itemPicture(items[0])} />
                  </span>
                  <span className="tile-body">
                    <span className="tile-title">{c.title}</span>
                    <span className="tile-count">{items.length} lessons</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}

export function NotFound() {
  return (
    <main className="page">
      <h1 className="app-title">Page not found</h1>
      <p className="hint">This link does not match any lesson.</p>
      <button type="button" className="btn btn-primary" onClick={() => navigate("/")}>
        Home
      </button>
    </main>
  );
}
