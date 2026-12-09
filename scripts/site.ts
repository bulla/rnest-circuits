import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Circuit, Setup } from "ratsnest";
import { circuitPath, ROOT, readManifest } from "./manifest";

/**
 * What the site needs of `circuits.json`, worked out when the site is bundled: a Bun macro, so
 * that the browser receives each circuit's address, its name in English and French, and its
 * picture's SVG, and never the circuit files (ADR 0005, ADR 0010). `src/circuits.ts` imports it
 * `with { type: "macro" }`; anything it returns has to be JSON.
 */
/**
 * The board a circuit starts from, as its card names it under its name (ADR 0024): a Pico, a
 * Zero, or a supply in the Pico's place, by its voltage. The rest of `setup` is the page's.
 */
export type Board = { kind: "pico" } | { kind: "zero" } | { kind: "supply"; volts: number };

export interface SiteCircuit {
  /** Its address on the site, and its file in `circuits/` without `.ts`. */
  circuit: string;
  name: { en: string; fr: string };
  /** The board it starts from (ADR 0024). */
  board: Board;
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
      board: boardOf(circuit.setup),
      picture: readFileSync(join(ROOT, entry.thumbnail), "utf8")
        .replace(/<!--[\s\S]*?-->\s*/g, "")
        .trim(),
    };
  });
  return { orientation: manifest.orientation, circuits };
}

/** A circuit's setup, cut to what its card says of it (ADR 0024). */
export function boardOf(setup: Setup): Board {
  return setup.kind === "supply" ? { kind: "supply", volts: setup.volts } : { kind: setup.kind };
}
