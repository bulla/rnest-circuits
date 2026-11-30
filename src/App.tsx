import { wordsOf } from "./language/words";
import { ThemeButton } from "./ui/ThemeButton";
import type { Appearance } from "./ui/theme";

/** The site: the bar, and under it the page. */
export function App(props: { appearance: Appearance }) {
  const words = wordsOf("en");
  return (
    <div class="flex h-full flex-col">
      <header class="flex h-nav shrink-0 items-center gap-2 border-b border-line/25 bg-surface px-3">
        <span class="text-title font-extrabold text-ink">{words.site}</span>
        <div class="ml-auto flex items-center">
          <ThemeButton
            appearance={props.appearance}
            toLight={words.bar.toLight}
            toDark={words.bar.toDark}
          />
        </div>
      </header>
      <main class="min-h-0 flex-1 overflow-auto p-gutter">
        <h1 class="text-title font-extrabold text-ink">{words.home.title}</h1>
      </main>
    </div>
  );
}
