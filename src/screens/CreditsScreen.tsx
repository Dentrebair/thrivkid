import { useEffect, useState } from "react";
import { assetUrl } from "../engine/url";
import { navigate } from "../router";

interface Credit {
  file: string;
  title: string;
  author: string;
  license: string;
  licenseUrl?: string;
  source: string;
}

/** Attribution for openly licensed photos (public/media/credits.json). */
export function CreditsScreen() {
  const [credits, setCredits] = useState<Credit[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(assetUrl("/media/credits.json"))
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .then(setCredits)
      .catch(() => setFailed(true));
  }, []);

  return (
    <main className="page page-narrow">
      <header className="page-header">
        <button type="button" className="link-btn" onClick={() => navigate("/settings")}>
          ‹ Settings
        </button>
        <h1 className="page-title">Photo credits</h1>
      </header>
      <p className="hint">Real photos from Wikimedia Commons, resized and compressed. Pictures not listed here were generated for this app.</p>
      {failed ? (
        <p className="hint" role="alert">Could not load the credits list. Check the connection and open this page again.</p>
      ) : credits === null ? (
        <p className="hint">Loading credits…</p>
      ) : credits.length === 0 ? (
        <p className="hint">No photos need credit.</p>
      ) : (
        <ul className="credits">
          {credits.map((c) => (
            <li key={c.file}>
              <span className="credit-file">{c.file.replace("/media/", "")}</span>
              <a href={c.source} target="_blank" rel="noreferrer">
                {c.title}
              </a>
              <span className="credit-meta">
                {c.author} ·{" "}
                {c.licenseUrl ? (
                  <a href={c.licenseUrl} target="_blank" rel="noreferrer">
                    {c.license}
                  </a>
                ) : (
                  c.license
                )}
              </span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
