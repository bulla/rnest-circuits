/** fontkit ships no types: the members the font's test uses, and nothing else (ADR 0013). */
declare module "fontkit" {
  interface Font {
    hasGlyphForCodePoint(codePoint: number): boolean;
  }
  export function create(buffer: Buffer): Font;
}
