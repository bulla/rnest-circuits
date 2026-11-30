import { Icon } from "./Icon";
import type { Appearance } from "./theme";

/**
 * The theme switch in the bar (ADR 0009): a sun while the site is dark, a moon while it is light,
 * named by what it switches to. No tooltip (ADR 0016): the label is for a screen reader.
 */
export function ThemeButton(props: { appearance: Appearance; toLight: string; toDark: string }) {
  const dark = () => props.appearance.theme() === "dark";
  return (
    <button
      type="button"
      onClick={() => props.appearance.toggle()}
      aria-label={dark() ? props.toLight : props.toDark}
      class="inline-flex size-9 shrink-0 items-center justify-center rounded-control text-title text-ink-muted transition-colors duration-(--duration-quick) ease-(--ease-swift) hover:bg-canvas hover:text-ink"
    >
      <Icon name={dark() ? "themeLight" : "themeDark"} />
    </button>
  );
}
