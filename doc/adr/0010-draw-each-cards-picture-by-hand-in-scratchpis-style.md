# ADR 0010: Draw each card's picture by hand, in scratchpi's style

**Status:** Accepted · 2026-11-30

## Context

Each circuit is a card on the home page: a picture with its name under it. Two pictures were within
reach, and were measured on 2026-11-30:

- **ratsnest's own drawing of the board**, `rnest generate --format svg`, at 150 to 208 KB each,
  most of it the Nunito it carries. As a WebP (`--format webp`, not yet in a release), it is a
  lossless picture about 1500 px wide, 91 to 125 KB, and shrunk to 600 px at quality 80, 24 to
  43 KB: about 1.5 MB for fifty cards, and a browser on the build machine to draw it.
- **A drawing by hand, as scratchpi's circuit tiles are** (`src/circuits/pictures.tsx` there): a
  plain picture of the parts under the Pico's header, 1.4 to 3.8 KB each, 0.5 to 0.9 KB gzipped,
  about 30 KB for fifty, coloured by the theme's tokens.

## Decision

**Every card's picture is an SVG drawn by hand, in scratchpi's style**, in `thumbnails/`, named by
`thumbnail` in `circuits.json` (ADR 0005). The build inlines it into the page, so it takes its
colours from the theme's tokens (`var(--color-…)`) and switches with the theme at no cost. The first
are adapted from scratchpi's pictures: the header, the lamps, the switches, the RGB LED's lens.

A picture writes no colour of its own, only tokens, and no words: a picture is the same in every
language. Its `<title>` is the card's job, through the circuit's name.

## Considered options

- **By hand, in scratchpi's style**: chosen, by the owner. Fifty times lighter than the WebP, needs
  nothing to build, switches theme with no request, and is the owner's own drawing, not an adaptation
  of the Pico's pinout.
- **ratsnest's drawing as SVG**: rejected on weight, 200 KB a card.
- **ratsnest's drawing as a small WebP**: rejected. Thirty times heavier than a drawing, four files a
  circuit (two themes, two languages), a ratsnest release before it is possible at all, and a browser
  on Netlify to draw it.
- **A picture made from the circuit's parts**, a glyph per kind of part: rejected for now. No drawing
  per circuit, but two circuits with the same parts look the same, and every kind of part ratsnest
  learns needs its glyph before its first circuit can be shown.

## Consequences

- **Every circuit shown needs a picture first**, drawn by hand. A test fails on an entry whose
  `thumbnail` is not a file, and on a picture that writes a colour.
- **Nothing checks that a picture is true to its circuit.** It is a likeness, and two circuits of the
  same parts, laid out differently, can share one.
- **A picture is a 164 by 112 drawing**, scratchpi's tile, and is drawn to that box.
