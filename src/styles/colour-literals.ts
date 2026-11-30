/**
 * Finds colour literals in a source file, as scratchpi does. ADR 0004 allows them in exactly
 * one place, src/styles/tokens.css, and src/styles/tokens.test.ts walks the tree with this to
 * keep it that way.
 *
 * Comments count. A hex value in a comment is a colour that someone will copy
 * into a rule, and a rule with an exception is a rule nobody can apply from
 * memory.
 */

export type ColourLiteralKind = "hex" | "function" | "named" | "utility";

export interface ColourLiteral {
  kind: ColourLiteralKind;
  text: string;
  line: number;
}

/** A hash followed by three, four, six or eight hex digits. */
const HEX = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![0-9a-fA-F])/g;

/** CSS colour functions, from the sRGB pair to the perceptual spaces and color-mix. */
const FUNCTION = /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix|color)\(/g;

/**
 * Tailwind's own palette, reached through a utility class. `--color-*: initial`
 * in tokens.css already stops these resolving, so this catches the mistake with
 * a name rather than with a silently unstyled element.
 */
const TAILWIND_HUES =
  "slate gray zinc neutral stone red orange amber yellow lime green emerald teal cyan sky blue indigo violet purple fuchsia pink rose";
const TAILWIND_PREFIXES =
  "bg text border ring outline fill stroke decoration shadow accent caret divide placeholder from via to";
const UTILITY = new RegExp(
  String.raw`\b(?:${TAILWIND_PREFIXES.split(" ").join("|")})-(?:(?:${TAILWIND_HUES.split(" ").join(
    "|",
  )})-(?:50|100|200|300|400|500|600|700|800|900|950)|white|black)\b`,
  "g",
);

/** The CSS named colours. `transparent` and `currentColor` are not colours in this sense. */
const CSS_NAMED_COLOURS =
  "aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen";
const NAMED = new RegExp(
  String.raw`:[^;{}]*?\b(?:${CSS_NAMED_COLOURS.split(" ").join("|")})\b`,
  "gi",
);

function lineOf(source: string, index: number): number {
  let line = 1;
  for (let i = 0; i < index; i++) if (source.charCodeAt(i) === 10) line++;
  return line;
}

function collect(
  source: string,
  pattern: RegExp,
  kind: ColourLiteralKind,
  found: ColourLiteral[],
): void {
  pattern.lastIndex = 0;
  for (const match of source.matchAll(pattern)) {
    found.push({ kind, text: match[0], line: lineOf(source, match.index) });
  }
}

/**
 * @param source the file's text
 * @param dialect `css` also looks for named colours in declaration values, which
 *   would be far too noisy in TypeScript: `props.red` is not a colour.
 */
export function findColourLiterals(source: string, dialect: "css" | "code"): ColourLiteral[] {
  const found: ColourLiteral[] = [];
  collect(source, HEX, "hex", found);
  collect(source, FUNCTION, "function", found);
  collect(source, UTILITY, "utility", found);
  if (dialect === "css") collect(source, NAMED, "named", found);
  return found.sort((a, b) => a.line - b.line);
}
