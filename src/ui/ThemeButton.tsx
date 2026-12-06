import { Icon } from "./Icon";
import type { Appearance } from "./theme";

/**
 * The theme switch in the bar (ADR 0009): a moon while the site is dark, a sun while it is light,
 * the theme in force, as the language menu shows the language in force (ADR 0021). No tooltip
 * (ADR 0016): the label, for a screen reader, says the theme and what a click does.
 */
export function ThemeButton(props: { appearance: Appearance; darkNow: string; lightNow: string }) {
  const dark = () => props.appearance.theme() === "dark";
  return (
    <button
      type="button"
      onClick={() => props.appearance.toggle()}
      aria-label={dark() ? props.darkNow : props.lightNow}
      data-theme-switch={dark() ? "dark" : "light"}
      class="inline-flex size-9 shrink-0 items-center justify-center rounded-control text-title text-ink-muted transition-colors duration-(--duration-quick) ease-(--ease-swift) hover:bg-canvas hover:text-ink"
    >
      <Icon name={dark() ? "themeDark" : "themeLight"} />
    </button>
  );
}
