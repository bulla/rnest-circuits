/**
 * The home page's search (ADR 0023): which names hold every word a reader typed. Imports nothing,
 * so that a test asks it alone.
 */

/** A text as the search compares it: lower case, accents taken off, `’` read as `'`. */
export function folded(text: string): string {
  return text.normalize("NFD").replace(/\p{M}/gu, "").replace(/[‘’]/g, "'").toLowerCase();
}

/** The words of a search, folded, the empty ones dropped. */
export function wordsOfSearch(search: string): string[] {
  return folded(search)
    .split(/\s+/)
    .filter((word) => word !== "");
}

/** Whether a name holds every word of a search, anywhere and in any order. An empty one holds. */
export function nameMatches(name: string, search: string): boolean {
  const shown = folded(name);
  return wordsOfSearch(search).every((word) => shown.includes(word));
}
