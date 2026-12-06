import { describe, expect, it } from "bun:test";
import { WORDS, type Words } from "./words";

/** Every string a table holds, a function called with a sample name. */
function strings(words: Words): string[] {
  const out: string[] = [];
  const walk = (value: unknown) => {
    if (typeof value === "string") out.push(value);
    else if (typeof value === "function") out.push((value as (name: string) => string)("NAME"));
    else if (value && typeof value === "object") Object.values(value).forEach(walk);
  };
  walk(words);
  return out;
}

/**
 * What is meant to read the same in both: the site's name, the words French shares, and the names
 * of what the About page credits (ADR 0022).
 */
const SAME_IN_BOTH = new Set([
  "Rnest",
  "Circuits",
  "Source",
  "Licence",
  "ratsnest",
  "Nunito",
  "Phosphor Icons",
]);

describe("the words (ADR 0008)", () => {
  it("are translated, a French word the same as its English only where meant", () => {
    const en = strings(WORDS.en);
    const fr = strings(WORDS.fr);
    expect(fr.length).toBe(en.length);
    const same = en.filter((word, index) => word === fr[index] && !SAME_IN_BOTH.has(word));
    expect(same).toEqual([]);
  });

  it("are NFC, as every word ratsnest writes is", () => {
    for (const word of [...strings(WORDS.en), ...strings(WORDS.fr)]) {
      expect(word).toBe(word.normalize("NFC"));
    }
  });

  it("write French typography's space before : ; ? ! as a thin space (ADR 0013)", () => {
    for (const word of strings(WORDS.fr)) {
      expect(word).not.toMatch(/[   ][:;?!]/);
    }
  });
});
