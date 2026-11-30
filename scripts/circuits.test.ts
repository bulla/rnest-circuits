import { describe, expect, it } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  expectedPages,
  expectedRatsnest,
  loadCircuit,
  MANIFEST,
  manifestText,
  PAGES,
  pagesOnDisk,
  ROOT,
  readManifest,
  staleness,
} from "./manifest";

/**
 * `circuits.json` and `pages/` held together, with no ratsnest (ADR 0005, ADR 0006). A circuit
 * edited, or a ratsnest updated, without `bun run pages` fails here.
 */
const manifest = readManifest();

describe("circuits.json (ADR 0005)", () => {
  it("lists at least one circuit, each once", () => {
    const names = manifest.circuits.map((entry) => entry.circuit);
    expect(names.length).toBeGreaterThan(0);
    expect(new Set(names).size).toBe(names.length);
  });

  it("makes every page at one of ratsnest's four orientations (ADR 0007)", () => {
    expect([0, 90, 180, 270]).toContain(manifest.orientation);
  });

  it("names circuits that are in circuits/, by an address a path can carry", () => {
    for (const entry of manifest.circuits) {
      expect(entry.circuit).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(existsSync(join(ROOT, "circuits", `${entry.circuit}.ts`))).toBe(true);
    }
  });

  it("gives every circuit a picture that is there (ADR 0010)", () => {
    for (const entry of manifest.circuits) {
      expect(entry.thumbnail).toMatch(/^thumbnails\/[a-z0-9-]+\.svg$/);
      expect(existsSync(join(ROOT, entry.thumbnail))).toBe(true);
    }
  });

  it("lists only circuits written in English and French (ADR 0008)", async () => {
    for (const entry of manifest.circuits) {
      const circuit = await loadCircuit(entry.circuit);
      expect([entry.circuit, circuit.name.en, circuit.name.fr].every(Boolean)).toBe(true);
    }
  });

  it("is written as bun run pages writes it", () => {
    expect(readFileSync(MANIFEST, "utf8")).toBe(manifestText(manifest));
  });
});

describe("the pages (ADR 0006)", () => {
  it("are fresh: made from each circuit as it is, by the ratsnest ratsnest.json names", () => {
    const stale = manifest.circuits.flatMap((entry) =>
      staleness(entry, manifest.orientation).map((reason) => `${entry.circuit}: ${reason}`),
    );
    expect(stale, "run `bun run pages`").toEqual([]);
  });

  it("are exactly the ones the manifest asks for", () => {
    expect(pagesOnDisk().sort(), "run `bun run pages`").toEqual(
      [...expectedPages(manifest)].sort(),
    );
  });

  it("each say the four inputs their name says", () => {
    for (const name of expectedPages(manifest)) {
      const [circuit, orientation, theme, language] = name.replace(/\.html$/, "").split(".");
      const page = readFileSync(join(PAGES, name), "utf8");
      expect(page).toContain(
        `<meta name="ratsnest" content="circuit=${circuit};orientation=${orientation};theme=${theme};language=${language}">`,
      );
    }
  });

  it("know the ratsnest they were made by", () => {
    for (const entry of manifest.circuits) {
      expect(entry.generated?.ratsnest).toBe(expectedRatsnest());
    }
  });
});
