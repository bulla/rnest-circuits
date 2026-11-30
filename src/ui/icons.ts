/**
 * The icons, copied rather than depended on (ADR 0012): [Phosphor](https://phosphoricons.com)
 * in the fill weight, MIT, whose notice `ATTRIBUTION.md` carries.
 *
 * Adding one is a copy from Phosphor: take the `<svg>`'s children, keep `fill="currentColor"`
 * and the 256 viewBox, and say where it came from in `source`, `ph:` and its name, or `own:` for
 * one drawn here. `icons.test.ts` checks the viewBox and that every body parses.
 */

export interface IconArt {
  /** The `<svg>`'s children, with `fill="currentColor"` left in place. */
  readonly body: string;
  /** Phosphor draws on a 256 grid. Everything here shares it, and a test says so. */
  readonly viewBox: string;
  /** The Phosphor name this was copied from, so the copy stays auditable. */
  readonly source: string;
}

export const PHOSPHOR_VIEW_BOX = "0 0 256 256";

export const ICONS = {
  /** Back to the circuits, in the bar of a circuit's page (ADR 0011). */
  back: {
    body: '<path fill="currentColor" d="M224,128a8,8,0,0,1-8,8H120v64a8,8,0,0,1-13.66,5.66l-72-72a8,8,0,0,1,0-11.32l72-72A8,8,0,0,1,120,56v64h96A8,8,0,0,1,224,128Z"/>',
    viewBox: PHOSPHOR_VIEW_BOX,
    source: "ph:arrow-left-fill",
  },
  /** The other language (ADR 0008). */
  language: {
    body: '<path fill="currentColor" d="M160,129.89,175.06,160H144.94l6.36-12.7v0ZM224,48V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM207.16,188.42l-40-80a8,8,0,0,0-14.32,0L139.66,134.8a62.31,62.31,0,0,1-23.61-10A79.61,79.61,0,0,0,135.6,80H152a8,8,0,0,0,0-16H112V56a8,8,0,0,0-16,0v8H56a8,8,0,0,0,0,16h63.48a63.73,63.73,0,0,1-15.3,34.05,65.93,65.93,0,0,1-9-13.61,8,8,0,0,0-14.32,7.12,81.75,81.75,0,0,0,11.4,17.15A63.62,63.62,0,0,1,56,136a8,8,0,0,0,0,16,79.56,79.56,0,0,0,48.11-16.13,78.33,78.33,0,0,0,28.18,13.66l-19.45,38.89a8,8,0,0,0,14.32,7.16L136.94,176h46.12l9.78,19.58a8,8,0,1,0,14.32-7.16Z"/>',
    viewBox: PHOSPHOR_VIEW_BOX,
    source: "ph:translate-fill",
  },
  /** The light theme, offered while the site is dark (ADR 0009). */
  themeLight: {
    body: '<path fill="currentColor" d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"/>',
    viewBox: PHOSPHOR_VIEW_BOX,
    source: "ph:sun-fill",
  },
  /** The dark theme, offered while the site is light (ADR 0009). */
  themeDark: {
    body: '<path fill="currentColor" d="M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z"/>',
    viewBox: PHOSPHOR_VIEW_BOX,
    source: "ph:moon-fill",
  },
} as const satisfies Record<string, IconArt>;

export type IconName = keyof typeof ICONS;
