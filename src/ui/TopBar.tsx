import { type Language, pathIn, pathWithoutLanguage } from "../language/language";
import { wordsOf } from "../language/words";
import { Ernest } from "./Ernest";
import { Icon } from "./Icon";
import { LanguageMenu } from "./LanguageMenu";
import { ThemeButton } from "./ThemeButton";
import type { Appearance } from "./theme";

/**
 * The bar over every page: Ernest and the site's name, home in the path's language (ADR 0017);
 * the link to the circuits, on every page, current on the home page (ADR 0019); and at the end the
 * language menu, at the same page (ADR 0020), and the theme (ADR 0021).
 */
export function TopBar(props: {
  path: () => string;
  language: () => Language;
  appearance: Appearance;
}) {
  const words = () => wordsOf(props.language()).bar;
  const onHome = () => pathWithoutLanguage(props.path()) === "/";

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

      <nav aria-label={words().label} class="min-w-0">
        <a
          href={pathIn(props.language(), "/")}
          aria-current={onHome() ? "page" : undefined}
          data-circuits=""
          class={`flex h-9 min-w-0 items-center gap-1.5 rounded-control px-2.5 text-label font-bold hover:bg-canvas ${onHome() ? "text-accent" : "text-ink-muted hover:text-ink"}`}
        >
          <Icon name="circuits" class="size-4.5 shrink-0" />
          <span class="truncate">{words().circuits}</span>
        </a>
      </nav>

      <div class="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1">
        <LanguageMenu path={props.path} language={props.language} />
        <ThemeButton
          appearance={props.appearance}
          darkNow={words().darkNow}
          lightNow={words().lightNow}
        />
      </div>
    </header>
  );
}
