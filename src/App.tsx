import { createRouter, defineRoutes, type RouterHistory } from "@solidjs/router";
import type { JSX } from "@solidjs/web";
import { createEffect } from "solid-js";
import { type Language, languageOfPath } from "./language/language";
import { Home } from "./pages/Home";
import { Missing } from "./pages/Missing";
import { TopBar } from "./ui/TopBar";
import type { Appearance } from "./ui/theme";

/** The site's routes (ADR 0008): each page in English at its path, and in French under `/fr`. */
function routes() {
  const pagesIn = (language: Language, prefix: string) => [
    { path: prefix || "/", component: () => <Home language={language} /> },
    { path: `${prefix}/*`, component: () => <Missing language={language} /> },
  ];
  return defineRoutes([...pagesIn("en", ""), ...pagesIn("fr", "/fr")]);
}

/**
 * The site: the bar over every page, and the page the path names. `history` is for a test, which
 * hands one in memory; the site uses the browser's.
 */
export function App(props: { appearance: Appearance; history?: RouterHistory }) {
  const Router = createRouter({
    routes: routes(),
    ...(props.history ? { history: props.history } : {}),
  });
  return (
    <Router>
      {(route) => (
        <Chrome path={() => route.location.pathname} appearance={props.appearance}>
          {route.children}
        </Chrome>
      )}
    </Router>
  );
}

/** The bar and the page under it, and what the path's language says to the document. */
function Chrome(props: { path: () => string; appearance: Appearance; children?: JSX.Element }) {
  const language = () => languageOfPath(props.path());

  // So a screen reader reads French in French. Each page sets the tab's title itself.
  createEffect(language, (shown) => {
    document.documentElement.lang = shown;
  });

  return (
    <div class="flex h-dvh flex-col overflow-hidden">
      <TopBar path={props.path} language={language} appearance={props.appearance} />
      <main class="min-h-0 flex-1 overflow-auto">{props.children}</main>
    </div>
  );
}
