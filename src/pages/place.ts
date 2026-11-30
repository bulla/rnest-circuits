/**
 * How far down a circuit's page the reader is, kept across a switch of language or theme
 * (ADR 0011). A switch loads another page into the frame, or another frame altogether when the
 * language changes the route, so the share is kept here, outside both, as the reader scrolls.
 *
 * A share of the page's height and not pixels: the two languages wrap differently, so the same
 * share lands near the same place.
 */
let kept: { circuit: string; share: number } | undefined;

/** The share of the way down `window` is scrolled: 0 at the top, 1 at the bottom. */
export function shareOf(scrolled: number, height: number, visible: number): number {
  const room = height - visible;
  return room > 0 ? Math.min(1, Math.max(0, scrolled / room)) : 0;
}

/** Where to scroll to, for a share of the way down. */
export function scrollFor(share: number, height: number, visible: number): number {
  return Math.round(share * Math.max(0, height - visible));
}

export function remember(circuit: string, share: number): void {
  kept = { circuit, share };
}

/** The share kept for this circuit, if the last page shown was its. */
export function recall(circuit: string): number | undefined {
  return kept?.circuit === circuit ? kept.share : undefined;
}

/** Leaving the circuits' pages: the next one opened starts at its top. */
export function forget(): void {
  kept = undefined;
}
