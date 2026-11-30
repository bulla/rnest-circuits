import { ICONS, type IconName } from "./icons";

export interface IconProps {
  name: IconName;
  /**
   * The accessible name. Left out for an icon beside a word that already says it; given for an
   * icon that is the control, since nothing else names it (there are no tooltips, ADR 0016).
   */
  label?: string;
  class?: string;
}

/**
 * One icon (ADR 0012). It takes its size from the font size and its colour from
 * `currentColor`, so an icon inside a link is styled by styling the link.
 */
export function Icon(props: IconProps) {
  return (
    <svg
      viewBox={ICONS[props.name].viewBox}
      width="1em"
      height="1em"
      fill="currentColor"
      class={props.class}
      role={props.label ? "img" : undefined}
      aria-label={props.label}
      aria-hidden={props.label ? undefined : "true"}
      // The body is a constant copied from Phosphor, never anything a reader typed.
      innerHTML={ICONS[props.name].body}
    />
  );
}
