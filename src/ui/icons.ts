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
  /** The circuits, the bar's link to the home page (ADR 0019). */
  circuits: {
    body: '<path fill="currentColor" d="M88,111.31l48,48V220a4,4,0,0,1-4,4H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H68a4,4,0,0,1,4,4V153.38a24,24,0,1,0,16,0ZM80,184a8,8,0,1,0-8-8A8,8,0,0,0,80,184Zm104-80a8,8,0,1,0-8,8A8,8,0,0,0,184,104Zm24-72H156a4,4,0,0,0-4,4V68.69l13.66,13.66a24,24,0,1,1-11.31,11.31l-16-16A8,8,0,0,1,136,72V36a4,4,0,0,0-4-4H92a4,4,0,0,0-4,4V88.69l61.66,61.65A8,8,0,0,1,152,156v64a4,4,0,0,0,4,4h52a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Z"/>',
    viewBox: PHOSPHOR_VIEW_BOX,
    source: "ph:circuitry-fill",
  },
  /** The About page, the bar's link to it (ADR 0022). */
  about: {
    body: '<path fill="currentColor" d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm-4,48a12,12,0,1,1-12,12A12,12,0,0,1,124,72Zm12,112a16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40a8,8,0,0,1,0,16Z"/>',
    viewBox: PHOSPHOR_VIEW_BOX,
    source: "ph:info-fill",
  },
  /** A link that leaves the site, in the About page's credits (ADR 0022). */
  external: {
    body: '<path fill="currentColor" d="M192,136v72a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V80A16,16,0,0,1,48,64h72a8,8,0,0,1,0,16H48V208H176V136a8,8,0,0,1,16,0Zm32-96a8,8,0,0,0-8-8H152a8,8,0,0,0-5.66,13.66L172.69,72l-42.35,42.34a8,8,0,0,0,11.32,11.32L184,83.31l26.34,26.35A8,8,0,0,0,224,104Z"/>',
    viewBox: PHOSPHOR_VIEW_BOX,
    source: "ph:arrow-square-out-fill",
  },
  /** The home page's search box, before the words typed (ADR 0023). */
  search: {
    body: '<path fill="currentColor" d="M168,112a56,56,0,1,1-56-56A56,56,0,0,1,168,112Zm61.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88,88,0,1,1,11.32-11.31l50.06,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z"/>',
    viewBox: PHOSPHOR_VIEW_BOX,
    source: "ph:magnifying-glass-fill",
  },
  /** The language menu's caret, beside the flag (ADR 0020). */
  caret: {
    body: '<path fill="currentColor" d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z"/>',
    viewBox: PHOSPHOR_VIEW_BOX,
    source: "ph:caret-down-fill",
  },
  /** The light theme, shown while the site is light (ADR 0021). */
  themeLight: {
    body: '<path fill="currentColor" d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"/>',
    viewBox: PHOSPHOR_VIEW_BOX,
    source: "ph:sun-fill",
  },
  /** The dark theme, shown while the site is dark (ADR 0021). */
  themeDark: {
    body: '<path fill="currentColor" d="M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z"/>',
    viewBox: PHOSPHOR_VIEW_BOX,
    source: "ph:moon-fill",
  },
} as const satisfies Record<string, IconArt>;

export type IconName = keyof typeof ICONS;
