import { describe, expect, it } from "bun:test";
import { sayBoard, WORDS, type Words } from "./words";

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
  "Pico 2 W",
  "Zero 2 W",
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

describe("the board on a card (ADR 0024)", () => {
  it("names a Pico and a Zero the same in both languages", () => {
    expect(sayBoard("en", { kind: "pico" })).toBe("Pico 2 W");
    expect(sayBoard("fr", { kind: "zero" })).toBe("Zero 2 W");
  });

  it("says a supply by what it is and its voltage, as each language writes a number", () => {
    expect(sayBoard("en", { kind: "supply", volts: 4.5 })).toBe("Battery supply, 4.5\u00a0V");
    expect(sayBoard("fr", { kind: "supply", volts: 4.5 })).toBe("Batterie, 4,5\u00a0V");
    expect(sayBoard("en", { kind: "supply", volts: 5 })).toBe("USB supply, 5\u00a0V");
    expect(sayBoard("fr", { kind: "supply", volts: 3.7 })).toBe("Batterie, 3,7\u00a0V");
  });
});
