import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Circuit } from "ratsnest";

/**
 * `circuits.json`, the circuits the site shows, in order, and what made their pages (ADR 0005),
 * and what follows from it: each circuit's SHA-1, the pages it should have, and whether they are
 * stale (ADR 0006). Read by `bun run pages`, which writes `generated`, by the tests, which need
 * no ratsnest, and by the site's build, through `src/circuits.ts`.
 */

export const ROOT = join(import.meta.dir, "..");
export const MANIFEST = join(ROOT, "circuits.json");
export const PAGES = join(ROOT, "pages");

/** The themes and languages every circuit has a page in (ADR 0008, ADR 0009). */
export const PAGE_THEMES = ["dark", "light"] as const;
export const PAGE_LANGUAGES = ["en", "fr"] as const;

/** What made a circuit's pages: its file's SHA-1, and the ratsnest that ran. */
export interface Generated {
  sha1: string;
  ratsnest: string;
}

export interface Entry {
  /** A file in `circuits/`, without `.ts`, and the circuit's address on the site. */
  circuit: string;
  /** Its card's picture, a path from the root (ADR 0010). */
  thumbnail: string;
  /** Written by `bun run pages` and nothing else. */
  generated?: Generated;
}

export interface Manifest {
  orientation: 0 | 90 | 180 | 270;
  circuits: Entry[];
}

export function readManifest(path = MANIFEST): Manifest {
  return JSON.parse(readFileSync(path, "utf8")) as Manifest;
}

/** Written with two spaces and a final newline, as Biome would leave it. */
export function manifestText(manifest: Manifest): string {
  return `${JSON.stringify(manifest, null, 2)}\n`;
}

export function circuitPath(circuit: string): string {
  return join(ROOT, "circuits", `${circuit}.ts`);
}

/** The SHA-1 of a circuit file's bytes, as `generated.sha1` holds it. */
export function sha1Of(circuit: string): string {
  return new Bun.CryptoHasher("sha1").update(readFileSync(circuitPath(circuit))).digest("hex");
}

/** The ratsnest the project expects, from `ratsnest.json`. */
export function expectedRatsnest(): string {
  const project = JSON.parse(readFileSync(join(ROOT, "ratsnest.json"), "utf8")) as {
    ratsnest: string;
  };
  return project.ratsnest;
}

/** A page's file name: ratsnest's own, from its four inputs. */
export function pageName(
  circuit: string,
  orientation: number,
  theme: (typeof PAGE_THEMES)[number],
  language: (typeof PAGE_LANGUAGES)[number],
): string {
  return `${circuit}.${orientation}.${theme}.${language}.html`;
}

/** The pages an entry should have, in `pages/`. */
export function pagesOf(entry: Entry, orientation: number): string[] {
  return PAGE_THEMES.flatMap((theme) =>
    PAGE_LANGUAGES.map((language) => pageName(entry.circuit, orientation, theme, language)),
  );
}

/** Every page the manifest asks for. */
export function expectedPages(manifest: Manifest): Set<string> {
  return new Set(manifest.circuits.flatMap((entry) => pagesOf(entry, manifest.orientation)));
}

/** What is in `pages/` now. */
export function pagesOnDisk(): string[] {
  return existsSync(PAGES) ? readdirSync(PAGES).filter((name) => !name.startsWith(".")) : [];
}

/**
 * Why an entry's pages must be made again, or nothing when they are fresh: a page missing, the
 * circuit file changed since, or another ratsnest expected.
 */
export function staleness(
  entry: Entry,
  orientation: number,
  ratsnest = expectedRatsnest(),
): string[] {
  const reasons: string[] = [];
  const missing = pagesOf(entry, orientation).filter((name) => !existsSync(join(PAGES, name)));
  if (missing.length > 0) reasons.push(`missing ${missing.join(", ")}`);
  if (!entry.generated) {
    reasons.push("never generated");
    return reasons;
  }
  if (entry.generated.sha1 !== sha1Of(entry.circuit)) reasons.push("its circuit file changed");
  if (entry.generated.ratsnest !== ratsnest) {
    reasons.push(`made by ratsnest ${entry.generated.ratsnest}, not ${ratsnest}`);
  }
  return reasons;
}

/** A circuit file, run as the module it is: it only declares (ADR 0005). */
export async function loadCircuit(circuit: string): Promise<Circuit> {
  const module = (await import(circuitPath(circuit))) as { default: Circuit };
  return module.default;
}
