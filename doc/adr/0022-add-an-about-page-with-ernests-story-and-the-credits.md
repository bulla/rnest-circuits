# ADR 0022: Add an About page, with Ernest's story and the credits

**Status:** Accepted · 2026-12-06 · Amends ADR-0016 (no About page) and ADR-0008 (the addresses)

## Context

ADR 0016 left the site with no About page. The owner now wants one, in the bar beside the Circuits
link (ADR 0019): Ernest's large picture first, then the short story under him in ratsnest's README,
then the credits the site owes, the Pico's drawing first. Until now those credits were in
`ATTRIBUTION.md` and in each wiring page's footer, and nowhere a reader of the site would look.

## Decision

**The site has an About page**, at `/about` in English and `/fr/about` in French: the same path in
both, so the language menu goes to the same page (ADR 0020). It is, in order:

1. **Ernest**, ratsnest's picture at its own size, 260 px wide, from ratsnest's `doc/ernest.webp`;
2. **his story**, ratsnest's README's paragraph, in English as written there and in French
   translated here;
3. **the credits**, a section of its own, one card for each: the drawing of the Pico and the
   breadboard (Raspberry Pi's datasheet figure, CC BY-SA 4.0, which the wiring pages are shared
   under), the photo Ernest was made from (Maaique's), ratsnest, Nunito, Phosphor's icons and
   scratchpi's pictures, each with its source and its licence linked, and Raspberry Pi's trademarks
   last.

**The bar's About link** follows the Circuits link, Phosphor's info icon and the word _About_,
marked `aria-current="page"` on the page, as the Circuits link is on the home page.

## Considered options

- **An About page with the credits**: chosen, by the owner.
- **No About page**, as ADR 0016 had it: replaced. The credits had no place a reader sees, and
  Ernest, the site's mark, no story.
- **The credits in a footer on every page**: rejected. A circuit's page fills the window under the
  bar (ADR 0011), and a footer would take height from it on every page to say the same thing.
- **A translated path, `/fr/a-propos`**: rejected. The language menu keeps the page by keeping the
  path (ADR 0008), and a path per language would need a table of them.

## Consequences

- **The About page loads ratsnest's 50 KB picture**, which ADR 0017 kept out of the bar. It loads
  only on this page.
- **The credits are said three times**: in `ATTRIBUTION.md`, in every wiring page's footer, and on
  this page. A change to one is a change to all three, by hand.
- **Ernest's photo is not this repository's to license** (Maaique's, under no published licence).
  `ATTRIBUTION.md` and the page say so; the MIT licence does not cover it.
- **The bar holds two links**, so on a phone their words are left to a screen reader and the icons
  alone show, below 640 px.
