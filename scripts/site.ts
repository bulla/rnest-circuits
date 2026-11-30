import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Circuit } from "ratsnest";
import { circuitPath, ROOT, readManifest } from "./manifest";

/**
 * What the site needs of `circuits.json`, worked out when the site is bundled: a Bun macro, so
 * that the browser receives each circuit's address, its name in English and French, and its
 * picture's SVG, and never the circuit files (ADR 0005, ADR 0010). `src/circuits.ts` imports it
 * `with { type: "macro" }`; anything it returns has to be JSON.
 */
export interface SiteCircuit {
  /** Its address on the site, and its file in `circuits/` without `.ts`. */
  circuit: string;
  name: { en: string; fr: string };
  /** Its card's picture, as SVG, inlined so the theme's tokens colour it. */
  picture: string;
}

export interface Site {
  orientation: number;
  circuits: SiteCircuit[];
}

export function site(): Site {
  const manifest = readManifest();
  const circuits = manifest.circuits.map((entry) => {
    // Required rather than imported, so the macro stays synchronous and TypeScript sees a
    // `Site` where it is used, and through `import.meta`, since a macro run by the bundler has
    // no `require` of its own. A circuit file only declares (ADR 0005).
    const circuit = (import.meta.require(circuitPath(entry.circuit)) as { default: Circuit })
      .default;
    return {
      circuit: entry.circuit,
      name: { en: circuit.name.en ?? entry.circuit, fr: circuit.name.fr ?? entry.circuit },
      picture: readFileSync(join(ROOT, entry.thumbnail), "utf8")
        .replace(/<!--[\s\S]*?-->\s*/g, "")
        .trim(),
    };
  });
  return { orientation: manifest.orientation, circuits };
}
