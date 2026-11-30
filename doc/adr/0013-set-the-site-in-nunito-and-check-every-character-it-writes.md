# ADR 0013: Set the site in Nunito, and check every character it writes

**Status:** Accepted · 2026-11-30

## Context

Every ratsnest page is set in Nunito and carries it (ratsnest's ADR 0012), so everything in the
iframe is Nunito. scratchpi loads no font: it asks for `ui-rounded, "Nunito", "Segoe UI",
system-ui`, and shows Nunito only where it is installed, which is rare. The bar would then be in one
font above a page in another.

ratsnest's Latin file, `nunito-latin.woff2`, is 44 KB, cut by Google's subsetter to ratsnest's
characters. ratsnest found that Nunito has no `←`, no `→` and no narrow no-break space, and that a
browser draws a character its font lacks from another font, at another width, without a word.

## Decision

**The site loads `fonts/nunito-latin.woff2`, copied from ratsnest with its `OFL.txt`**, under the
family name `Rnest Nunito`, and sets everything in it. English and French need no other file.

**A test reads the font with `fontkit` 3.0.0** (ratsnest's pinned version, a development dependency)
and fails on any character in the site's words that the font lacks. Arrows are icons (ADR 0012),
and French writes U+2009 where its typography wants U+202F (ADR 0008).

## Considered options

- **ratsnest's Nunito, with the test**: chosen, by the owner. The bar matches the page, for 44 KB
  fetched once.
- **scratchpi's list of system fonts**: rejected. Nothing to load, and a bar visibly unlike its page
  on most machines.
- **Nunito without the test**: rejected. The first `←` or French `?` would come out in another font,
  and nothing would say so.

## Consequences

- **A word with a character the file lacks fails the tests** until the font is fetched again with it,
  through ratsnest's `bun run fonts`, and copied here.
- **`fontkit` ships no types**: `src/fontkit.d.ts` declares the few members the test uses.
- **The page in the iframe loads its own Nunito**, inlined, so the font is fetched twice on a circuit's
  page, once by the site and once inside the page.
