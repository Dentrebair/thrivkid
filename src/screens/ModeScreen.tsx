import { CoverImage } from "../components/MediaView";
import { categoriesForMode, getMode, itemsForCategory } from "../content";
import type { Category, LessonItem, Media } from "../engine/types";
import { navigate } from "../router";

function firstMedia(item?: LessonItem): Media | undefined {
  if (!item) return undefined;
  if (item.kind === "recognition" || item.kind === "spatial") return item.image;
  return item.promptMedia?.[0];
}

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
    <div className="page">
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
                <button key={c.id} type="button" className="tile" style={{ background: mode.color }} onClick={() => navigate(`/learn/${c.id}`)}>
                  <CoverImage media={c.cover ?? firstMedia(items[0])} />
                  <span className="tile-body">
                    <span className="tile-title">{c.title}</span>
                    <span className="tile-example">{items.length} lessons</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export function NotFound() {
  return (
    <div className="page">
      <p className="teach teach-question">Not found</p>
      <button type="button" className="btn btn-primary" onClick={() => navigate("/")}>
        Home
      </button>
    </div>
  );
}
