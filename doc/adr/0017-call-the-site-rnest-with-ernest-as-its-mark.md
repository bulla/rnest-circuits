# ADR 0017: Call the site Rnest, with Ernest as its mark

**Status:** Accepted · 2026-11-30

## Context

The site is the one ratsnest's roadmap had under _Later_, and needs a name for its bar, its tab and
its address. ratsnest's command is `rnest`, a shorter name for `ratsnest` (its ADR 0029), and its
README opens on Ernest, a grey rat holding a bundle of jumper wires (`doc/ernest.webp` there).

## Decision

**The site is called Rnest**, at `rnest.bulla.io` (ADR 0014), and **Ernest is its mark**, at the
start of the bar, a small copy of ratsnest's picture in `src/ui/`. The tab's title is `Rnest` on the
home page and the circuit's name, then `Rnest`, on a circuit's.

## Considered options

- **Rnest, with Ernest**: chosen, by the owner. The command's name, and ratsnest's own mascot.
- **ratsnest, at `ratsnest.bulla.io`**: proposed, and turned down by the owner.

## Consequences

- **Ernest is drawn small**, about 32 px high in the bar, so the picture is cut to that size, at twice
  it for sharp screens, rather than shipping ratsnest's 50 KB file.
