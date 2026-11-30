# ADR 0007: Make every page at one orientation, 90°

**Status:** Accepted · 2026-11-30

## Context

ratsnest draws a page at 0°, 90°, 180° or 270° (its ADR 0003), and `rnest check` holds every circuit
to all four, so none needs a particular one. The site makes its pages ahead of time (ADR 0006), and
every orientation it offers multiplies them. The owner's published pages are all at 90°.

## Decision

**Every page on the site is made at 90°**, named once, as `orientation` in `circuits.json`. The
reader cannot change it. Nothing in a circuit file says it, since a circuit says nothing about how it
looks.

## Considered options

- **One orientation for the site, 90°**: chosen, by the owner, for now. A board standing up reads
  down a phone's screen, and the page scrolls as it should.
- **One orientation per circuit**: rejected for now. It is one more value to keep for each circuit,
  and no circuit needs it, since every one is clean at all four. If one comes to look better turned,
  an `orientation` on its entry is the way, by a record.
- **The orientation chosen by the reader**: rejected. Four times the pages, for a choice the owner
  has already made.

## Consequences

- **Changing the orientation makes every page stale**, and `bun run pages` makes them all again.
- **The thumbnails are not turned**: they are drawings of their own (ADR 0010), not the board.
