import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { create } from "fontkit";
import { SITE } from "../circuits";
import { sayBoard, WORDS } from "./words";

/**
 * Every character the site writes is in the Nunito it carries (ADR 0013). A browser draws one the
 * font lacks from another font, at another width, and says nothing.
 */
const font = create(readFileSync(join(import.meta.dir, "..", "..", "fonts", "nunito-latin.woff2")));

function written(): string {
  const out: string[] = [];
  const walk = (value: unknown) => {
    if (typeof value === "string") out.push(value);
    else if (typeof value === "function") out.push((value as (name: string) => string)("x"));
    else if (value && typeof value === "object") Object.values(value).forEach(walk);
  };
  walk(WORDS);
  for (const circuit of SITE.circuits) {
    out.push(circuit.name.en, circuit.name.fr);
    out.push(sayBoard("en", circuit.board), sayBoard("fr", circuit.board));
  }
  return out.join("");
}

describe("the font (ADR 0013)", () => {
  it("has every character the site writes", () => {
    const missing = [...new Set(written())].filter(
      (character) => !font.hasGlyphForCodePoint(character.codePointAt(0) ?? 0),
    );
    expect(missing.map((character) => `U+${character.codePointAt(0)?.toString(16)}`)).toEqual([]);
  });

  it("is asked for what it lacks, so the test can fail", () => {
    expect(font.hasGlyphForCodePoint(0x2190)).toBe(false);
  });
});
