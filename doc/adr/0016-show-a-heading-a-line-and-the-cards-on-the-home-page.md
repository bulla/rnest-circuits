# ADR 0016: Show a heading, a line and the cards on the home page

**Status:** Accepted · 2026-11-30 · Amended by ADR-0022 (an About page), ADR-0023 (a search box) and ADR-0024 (the board under the name)

## Context

The home page lists every circuit in `circuits.json` (ADR 0005), forty to fifty of them before long.
scratchpi's Circuits page is a heading, one line under it, and a grid of tiles: a picture, and the
circuit's name under it. The owner first asked for each card's description as a tooltip on hover,
then dropped it: a touch screen has no hover, the descriptions run to sixty words, and scratchpi
rules tooltips out (its ADR 0064).

## Decision

**The home page is a heading, one line, and the grid of cards** in `circuits.json`'s order, as
scratchpi's Circuits page is. A card is a link to the circuit's page: its picture (ADR 0010) above
its name, and nothing on hover. No search, no filter, no sections, no About page.

## Considered options

- **Heading, line, grid**: chosen, by the owner.
- **The description as a tooltip**: dropped by the owner, for the reasons above.
- **The description written on the card**: rejected. Sixty words on fifty cards is a page of reading
  before the first picture.
- **Sections**, by what a circuit teaches: deferred. The first thing likely to be wanted past thirty
  cards, and a field in `circuits.json` when it is, by a record.

## Consequences

- **A card says only the circuit's name**, so names have to tell circuits apart.
- **The description is on the circuit's page**, where ratsnest writes it, and in the page's
  `<meta name="description">`.
