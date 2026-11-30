# ADR 0009: Let the reader choose the theme, kept on the device, dark by default

**Status:** Accepted · 2026-11-30

## Context

A ratsnest page is made in a dark or a light theme (ratsnest's ADR 0005), and nothing on it switches.
The owner wants a theme switch in the bar, dark by default.

## Decision

**A switch in the bar sets the theme, dark or light, and the device keeps it** in `localStorage`
under `rnest-theme`. A first visit is dark, whatever the system prefers. The theme is never in an
address. It sets `data-theme` on `<html>`, which the tokens read (ADR 0004), and picks which of a
circuit's pages the iframe shows (ADR 0011).

## Considered options

- **The reader's choice, on the device, dark first**: chosen. A theme is a preference, not part of
  what a link means.
- **The system's preference**: rejected. The owner chose dark by default.
- **The theme in the path or the query**: rejected. A link would carry one reader's preference to
  another.

## Consequences

- **A page whose storage is blocked** (a private window, cleared data) opens dark every time, and the
  switch works for as long as it is open. Every read and write of the theme is in a `try`.
- **Switching the theme loads the circuit's other page**, which keeps its scroll (ADR 0011).
- **A light page first paints dark** for a moment, until the script runs, unless the theme is set
  before the page draws. A few lines in `index.html` read it first.
