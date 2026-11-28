import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { SettingsProvider } from "./settings";
// Self-hosted faces (all OFL). Schibsted Grotesk for headings, Instrument Sans for the interface,
// Andika (SIL, made for beginning readers) only for the words the child reads.
import "@fontsource/schibsted-grotesk/latin-700.css";
import "@fontsource/instrument-sans/latin-400.css";
import "@fontsource/instrument-sans/latin-500.css";
import "@fontsource/andika/latin-400.css";
import "@fontsource/andika/latin-700.css";
import "./styles.css";

// Motion that hides content at rest (the demonstration reveal) only applies once scripting is confirmed.
document.documentElement.classList.add("js");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SettingsProvider>
      <App />
    </SettingsProvider>
  </StrictMode>,
);
