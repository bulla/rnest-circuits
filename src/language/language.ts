/**
 * The languages the site speaks, and where each lives in a path (ADR 0008). English is at the
 * root and French under `/fr`. Imports nothing.
 */
export type Language = "en" | "fr";

export const LANGUAGES: readonly Language[] = ["en", "fr"];

export const DEFAULT_LANGUAGE: Language = "en";

/** The path's language: `/fr` and everything under it is French, everything else English. */
export function languageOfPath(path: string): Language {
  return path === "/fr" || path.startsWith("/fr/") ? "fr" : "en";
}

/** The path without its language, always starting with `/`. */
export function pathWithoutLanguage(path: string): string {
  if (languageOfPath(path) === "en") return path;
  const rest = path.slice("/fr".length);
  return rest === "" ? "/" : rest;
}

/** A path of the site's, in a language. Every link the site writes goes through this. */
export function pathIn(language: Language, path: string): string {
  if (language === "en") return path;
  return path === "/" ? "/fr" : `/fr${path}`;
}
