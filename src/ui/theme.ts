import { createSignal } from "solid-js";

/**
 * Which of the token layer's two scales is in force, and which of a circuit's pages the frame
 * shows (ADR 0009).
 */
export type Theme = "dark" | "light";

export const THEMES: readonly Theme[] = ["dark", "light"];

/** Dark, whatever the system prefers, until the reader says otherwise (ADR 0009). */
export const DEFAULT_THEME: Theme = "dark";

/** Where the device keeps the reader's choice. `index.html` reads the same key. */
export const THEME_KEY = "rnest-theme";

export function isTheme(value: unknown): value is Theme {
  return value === "dark" || value === "light";
}

export interface Appearance {
  theme(): Theme;
  set(theme: Theme): void;
  toggle(): void;
}

/**
 * The theme, read from the device once, set on `<html data-theme>`, and kept on the device when
 * it changes. Storage can be refused (a private window, cleared data), so every read and write
 * is in a `try`: the site is then dark on every visit, and the switch still works while it is
 * open.
 *
 * The current theme is kept in a plain variable beside the signal: Solid 2 settles a write on a
 * microtask, so `toggle` reading the signal straight after a `set` would decide from the old one.
 */
export function createTheme(root: () => HTMLElement = () => document.documentElement): Appearance {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(THEME_KEY);
  } catch {
    stored = null;
  }
  let current: Theme = isTheme(stored) ? stored : DEFAULT_THEME;
  const [theme, setTheme] = createSignal<Theme>(current);
  root().dataset.theme = current;

  const set = (next: Theme) => {
    current = next;
    setTheme(next);
    root().dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // A choice that cannot be kept is still the one in force while the page is open.
    }
  };

  return {
    theme,
    set,
    toggle: () => set(current === "dark" ? "light" : "dark"),
  };
}
