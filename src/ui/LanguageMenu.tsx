import { createEffect, createSignal, createUniqueId, For } from "solid-js";
import { type Language, pathIn, pathWithoutLanguage } from "../language/language";
import { wordsOf } from "../language/words";
import { Flag } from "./Flag";
import { Icon } from "./Icon";

/** The languages the menu offers, in the owner's order (ADR 0020). */
export const MENU_LANGUAGES: readonly Language[] = ["fr", "en"];

/**
 * The language menu in the bar (ADR 0020): a button with the flag of the language in force, over a
 * list of the languages, each its flag and its own name, a link to the same page in it (ADR 0008).
 *
 * A disclosure, not an ARIA `menu`, since it holds links. It closes on a choice, on Escape, on a
 * click outside it and when focus leaves it.
 */
export function LanguageMenu(props: { path: () => string; language: () => Language }) {
  const [open, setOpen] = createSignal(false);
  const list = createUniqueId();
  let root: HTMLDivElement | undefined;
  let button: HTMLButtonElement | undefined;

  const close = (focusButton = false) => {
    setOpen(false);
    if (focusButton) button?.focus();
  };

  // While open, a press or focus anywhere outside the menu closes it, and so does Escape, which
  // gives the focus back to the button.
  createEffect(open, (isOpen) => {
    if (!isOpen) return;
    const outside = (event: Event) => {
      if (root && !root.contains(event.target as Node)) close();
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      close(true);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", onEscape);
    };
  });

  return (
    <div
      ref={(element) => {
        root = element;
      }}
      class="relative"
    >
      <button
        ref={(element) => {
          button = element;
        }}
        type="button"
        aria-expanded={open() ? "true" : "false"}
        aria-controls={list}
        aria-label={wordsOf(props.language()).bar.language}
        data-language-menu={props.language()}
        onClick={() => setOpen(!open())}
        class="flex h-9 shrink-0 items-center gap-1 rounded-control px-2 text-ink-muted transition-colors duration-(--duration-quick) ease-(--ease-swift) hover:bg-canvas hover:text-ink aria-expanded:bg-canvas aria-expanded:text-ink"
      >
        <Flag language={props.language()} class="text-[0.6875rem]" />
        <Icon
          name="caret"
          class={`size-3 shrink-0 transition-transform duration-(--duration-quick) ease-(--ease-swift) ${open() ? "rotate-180" : ""}`}
        />
      </button>

      <ul
        id={list}
        hidden={!open()}
        class="absolute top-full right-0 z-10 mt-1 flex min-w-40 flex-col gap-0.5 rounded-control border border-line/40 bg-surface p-1 shadow-panel"
      >
        <For each={MENU_LANGUAGES}>
          {(language) => {
            const current = () => language === props.language();
            return (
              <li>
                <a
                  href={pathIn(language, pathWithoutLanguage(props.path()))}
                  hreflang={language}
                  lang={language}
                  aria-current={current() ? "true" : undefined}
                  data-language={language}
                  onClick={() => close()}
                  class={`flex h-9 items-center gap-2.5 rounded-field px-2.5 text-label font-bold hover:bg-canvas ${current() ? "text-accent" : "text-ink-muted hover:text-ink"}`}
                >
                  <Flag language={language} class="text-[1rem]" />
                  <span>{wordsOf(language).name}</span>
                </a>
              </li>
            );
          }}
        </For>
      </ul>
    </div>
  );
}
