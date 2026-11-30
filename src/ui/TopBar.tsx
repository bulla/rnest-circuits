import { Show } from "solid-js";
import { type Language, pathIn, pathWithoutLanguage } from "../language/language";
import { wordsOf } from "../language/words";
import { Ernest } from "./Ernest";
import { Icon } from "./Icon";
import { ThemeButton } from "./ThemeButton";
import type { Appearance } from "./theme";

/**
 * The bar over every page: Ernest and the site's name, home in the path's language (ADR 0017);
 * on a circuit's page, the way back to the circuits (ADR 0011); and at the end the other
 * language, at the same page (ADR 0008), and the theme (ADR 0009).
 */
export function TopBar(props: {
  path: () => string;
  language: () => Language;
  appearance: Appearance;
}) {
  const words = () => wordsOf(props.language()).bar;
  const other = (): Language => (props.language() === "en" ? "fr" : "en");
  const onCircuit = () => pathWithoutLanguage(props.path()).startsWith("/circuits/");

  return (
    <header class="flex h-nav shrink-0 items-center gap-1 border-b border-line/25 bg-surface px-2 sm:gap-2 sm:px-3">
      <a
        href={pathIn(props.language(), "/")}
        aria-label={words().home}
        class="flex shrink-0 items-center gap-2 rounded-control pr-1"
      >
        <Ernest />
        <span class="text-title font-extrabold tracking-tight text-ink">
          {wordsOf(props.language()).site}
        </span>
      </a>

      <Show when={onCircuit()}>
        <a
          href={pathIn(props.language(), "/")}
          data-back=""
          class="flex h-9 min-w-0 items-center gap-1.5 rounded-control px-2.5 text-label font-bold text-ink-muted hover:bg-canvas hover:text-ink"
        >
          <Icon name="back" class="size-4 shrink-0" />
          <span class="truncate">{words().back}</span>
        </a>
      </Show>

      <div class="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1">
        <a
          href={pathIn(other(), pathWithoutLanguage(props.path()))}
          hreflang={other()}
          lang={other()}
          aria-label={words().otherLanguage}
          data-language={other()}
          class="flex h-9 items-center gap-1.5 rounded-control px-2.5 text-label font-bold text-ink-muted hover:bg-canvas hover:text-ink"
        >
          <Icon name="language" class="size-4.5 shrink-0" />
          <span>{words().otherLanguageShort}</span>
        </a>
        <ThemeButton
          appearance={props.appearance}
          toLight={words().toLight}
          toDark={words().toDark}
        />
      </div>
    </header>
  );
}
