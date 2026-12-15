import { type Language, pathIn, pathWithoutLanguage } from "../language/language";
import { wordsOf } from "../language/words";
import { Ernest } from "./Ernest";
import { Icon } from "./Icon";
import type { IconName } from "./icons";
import { LanguageMenu } from "./LanguageMenu";
import { ThemeSwitch } from "./ThemeSwitch";
import type { Appearance } from "./theme";

/**
 * The bar over every page: Ernest and the site's name, home in the path's language (ADR 0017);
 * the links to the circuits (ADR 0019) and the About page (ADR 0022), on every page, each marked
 * where it is the page shown; and at the end the language menu, at the same page (ADR 0020), and
 * the theme's switch (ADR 0021, ADR 0025).
 */
export function TopBar(props: {
  path: () => string;
  language: () => Language;
  appearance: Appearance;
}) {
  const words = () => wordsOf(props.language()).bar;
  const onHome = () => pathWithoutLanguage(props.path()) === "/";
  const onAbout = () => pathWithoutLanguage(props.path()) === "/about";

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

      <nav aria-label={words().label} class="flex min-w-0 items-center gap-0.5 sm:gap-1">
        <BarLink
          href={pathIn(props.language(), "/")}
          current={onHome()}
          icon="circuits"
          label={words().circuits}
          data="circuits"
        />
        <BarLink
          href={pathIn(props.language(), "/about")}
          current={onAbout()}
          icon="about"
          label={words().about}
          data="about"
        />
      </nav>

      <div class="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1">
        <LanguageMenu path={props.path} language={props.language} />
        <ThemeSwitch
          appearance={props.appearance}
          darkNow={words().darkNow}
          lightNow={words().lightNow}
        />
      </div>
    </header>
  );
}

/**
 * One of the bar's links, its icon and its word. Below 640 px the word is left to a screen reader,
 * so that both links and the controls fit a phone (ADR 0022).
 */
function BarLink(props: {
  href: string;
  current: boolean;
  icon: IconName;
  label: string;
  data: "circuits" | "about";
}) {
  return (
    <a
      href={props.href}
      aria-current={props.current ? "page" : undefined}
      data-circuits={props.data === "circuits" ? "" : undefined}
      data-about={props.data === "about" ? "" : undefined}
      class={`flex h-9 min-w-0 items-center gap-1.5 rounded-control px-2.5 text-label font-bold hover:bg-canvas ${props.current ? "text-accent" : "text-ink-muted hover:text-ink"}`}
    >
      <Icon name={props.icon} class="size-4.5 shrink-0" />
      <span class="sr-only truncate sm:not-sr-only">{props.label}</span>
    </a>
  );
}
