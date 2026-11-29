import { CoverImage } from "../components/MediaView";
import { categoriesForMode, childCategories, getCategory, getMode, itemsUnder } from "../content";
import { MY_WORDS } from "../content/myWords";
import { itemPicture } from "../engine/picture";
import type { Category } from "../engine/types";
import { navigate } from "../router";

/**
 * The categories of a mode, grouped under headings. With `parentId` it shows the categories
 * inside one tile instead (Learn Things → Food → Breakfast, Lunch…).
 */
export function ModeScreen({ modeId, parentId }: { modeId: string; parentId?: string }) {
  const mode = getMode(modeId);
  const parent = parentId ? getCategory(parentId) : undefined;
  if (!mode || (parentId && parent?.modeId !== modeId)) return <NotFound />;

  const cats = parent ? childCategories(parent.id) : categoriesForMode(modeId);
  const groups = new Map<string, Category[]>();
  for (const c of cats) {
    const g = c.group ?? "";
    groups.set(g, [...(groups.get(g) ?? []), c]);
  }
  const showHeadings = groups.size > 1;

  return (
    <main className="page">
      <header className="page-header">
        <button type="button" className="link-btn" onClick={() => navigate(parent ? `/mode/${modeId}` : "/")}>
          ‹ {parent ? mode.title : "Home"}
        </button>
        <h1 className="page-title">{parent ? parent.title : mode.title}</h1>
        {modeId === "spelling" && (
          <button type="button" className="link-btn" onClick={() => navigate("/my-words")}>
            Edit my words
          </button>
        )}
      </header>

      {[...groups].map(([group, list]) => (
        <section key={group}>
          {showHeadings && group && <h2 className="group-title">{group}</h2>}
          <div className="tiles">
            {list.map((c) => {
              const items = itemsUnder(c.id);
              const opensFolder = childCategories(c.id).length > 0;
              return (
                <button
                  key={c.id}
                  type="button"
                  className="tile"
                  // An empty "My words" opens the list to fill instead of an empty lesson.
                  onClick={() =>
                    navigate(opensFolder ? `/mode/${modeId}/${c.id}` : c.id === MY_WORDS && !items.length ? "/my-words" : `/learn/${c.id}`)
                  }
                >
                  <span className="tile-photo">
                    <CoverImage media={c.cover ?? itemPicture(items[0])} />
                  </span>
                  <span className="tile-body">
                    <span className="tile-title">{c.title}</span>
                    <span className="tile-count">
                      {c.id === MY_WORDS && !items.length ? "Add words" : items.length === 1 ? "1 lesson" : `${items.length} lessons`}
                    </span>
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
