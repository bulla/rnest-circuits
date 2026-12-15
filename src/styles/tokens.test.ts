import { describe, expect, it } from "bun:test";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { findColourLiterals } from "./colour-literals";
import { contrastRatio } from "./contrast";

const ROOT = join(import.meta.dir, "..", "..");
const TOKENS = join(import.meta.dir, "tokens.css");
const tokens = readFileSync(TOKENS, "utf8");

/** Every `--color-name: #hex` in one block of the token file. */
function colours(block: string): Map<string, string> {
  const found = new Map<string, string>();
  for (const match of block.matchAll(/--color-([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    found.set(match[1] ?? "", match[2] ?? "");
  }
  return found;
}

const darkStart = tokens.indexOf(':root[data-theme="dark"] {');
const LIGHT = colours(tokens.slice(0, darkStart));
const DARK = new Map([...LIGHT, ...colours(tokens.slice(darkStart))]);
const SCALES = { light: LIGHT, dark: DARK };

function colour(scale: Map<string, string>, name: string): string {
  const value = scale.get(name);
  if (!value) throw new Error(`tokens.css has no --color-${name}`);
  return value;
}

/** Every file a colour could be written in: the site's code and styles, and the pictures. */
function filesUnder(folder: string): string[] {
  return readdirSync(folder).flatMap((name) => {
    const path = join(folder, name);
    if (statSync(path).isDirectory()) return filesUnder(path);
    return /\.(ts|tsx|css|svg)$/.test(name) && !name.endsWith(".test.ts") ? [path] : [];
  });
}

describe("the colour literal rule (ADR 0004)", () => {
  it("finds the palette where it is supposed to be", () => {
    expect(findColourLiterals(tokens, "css").length).toBeGreaterThan(10);
  });

  it("finds it nowhere else", () => {
    const files = [...filesUnder(join(ROOT, "src")), ...filesUnder(join(ROOT, "thumbnails"))];
    expect(files.length).toBeGreaterThan(10);
    const offending = files
      .filter((file) => file !== TOKENS && !file.endsWith("colour-literals.ts"))
      .flatMap((file) =>
        findColourLiterals(readFileSync(file, "utf8"), file.endsWith(".css") ? "css" : "code").map(
          (literal) => `${relative(ROOT, file)}:${literal.line} ${literal.text}`,
        ),
      );
    expect(offending).toEqual([]);
  });
});

describe("a card's picture (ADR 0010)", () => {
  const pictures = filesUnder(join(ROOT, "thumbnails"));

  it("paints only with tokens, so the theme colours it", () => {
    expect(pictures.length).toBeGreaterThan(0);
    for (const file of pictures) {
      const svg = readFileSync(file, "utf8");
      for (const match of svg.matchAll(/\b(fill|stroke|color|stop-color)="([^"]*)"/g)) {
        expect(`${relative(ROOT, file)} ${match[1]}="${match[2]}"`).toMatch(
          /="(none|currentColor|var\(--color-[a-z0-9-]+\))"$/,
        );
      }
    }
  });

  it("names only tokens tokens.css has", () => {
    for (const file of pictures) {
      for (const match of readFileSync(file, "utf8").matchAll(/var\(--color-([a-z0-9-]+)\)/g)) {
        expect(LIGHT.has(match[1] ?? "")).toBe(true);
      }
    }
  });

  it("writes no words, so it is the same in every language", () => {
    for (const file of pictures) expect(readFileSync(file, "utf8")).not.toMatch(/<text\b/);
  });
});

describe("the palette's contrast, in both scales", () => {
  for (const [name, scale] of Object.entries(SCALES)) {
    it(`writes text that reads on both surfaces, ${name}`, () => {
      for (const surface of ["surface", "canvas"]) {
        for (const ink of ["ink", "ink-muted", "accent"]) {
          expect(contrastRatio(colour(scale, ink), colour(scale, surface))).toBeGreaterThanOrEqual(
            4.5,
          );
        }
        expect(contrastRatio(colour(scale, "line"), colour(scale, surface))).toBeGreaterThanOrEqual(
          3,
        );
      }
    });
  }
});

describe("the dark scale", () => {
  it("only redeclares names the light scale already has", () => {
    for (const name of colours(tokens.slice(darkStart)).keys()) expect(LIGHT.has(name)).toBe(true);
  });

  it("leaves the board, the lights, the flags and the switch alone, because an object's colour is not a theme", () => {
    for (const name of colours(tokens.slice(darkStart)).keys()) {
      expect(/^(led-|board|flag-|switch-)/.test(name)).toBe(false);
    }
  });
});
