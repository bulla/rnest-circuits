import { describe, expect, it } from "bun:test";
import { folded, nameMatches, wordsOfSearch } from "./search";

describe("the search (ADR 0023)", () => {
  it("folds case, accents and the typographic apostrophe", () => {
    expect(folded("Lumière d’Été")).toBe("lumiere d'ete");
  });

  it("splits on any space, and drops the empty words", () => {
    expect(wordsOfSearch("  RGB\t led  ")).toEqual(["rgb", "led"]);
    expect(wordsOfSearch("   ")).toEqual([]);
  });

  it("finds a name holding every word, anywhere and in any order", () => {
    expect(nameMatches("RGB LED", "led rgb")).toBe(true);
    expect(nameMatches("RGB LED", "rg")).toBe(true);
    expect(nameMatches("Une lumière qui s’estompe", "lumiere s'estompe")).toBe(true);
  });

  it("refuses a name missing any one word", () => {
    expect(nameMatches("RGB LED", "rgb button")).toBe(false);
  });

  it("shows every name for an empty search", () => {
    expect(nameMatches("RGB LED", "")).toBe(true);
    expect(nameMatches("RGB LED", "  ")).toBe(true);
  });
});
