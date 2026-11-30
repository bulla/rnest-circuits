# ADR 0004: Style with Tailwind 4 and scratchpi's tokens

**Status:** Accepted · 2026-11-30

## Context

The site is to look like scratchpi: its bar, its tiles and its pictures, in its two scales. scratchpi
writes them in Tailwind 4 classes against one file of tokens, `tokens.css`, the only file allowed a
colour literal, with a test that fails on a literal anywhere else (scratchpi's ADR 0015) and the
dark scale chosen by a `data-theme` attribute (its ADR 0028).

## Decision

**Tailwind 4.3.5, through `bun-plugin-tailwind` 0.1.2**, and **scratchpi's `tokens.css`, cut to the
tokens the site uses**: the scales, the surfaces, the ink, the accent, the lines and the LED and
board colours its pictures draw with. `src/styles/tokens.css` is the only file with a colour
literal, and `src/styles/tokens.test.ts` fails on one in any other file under `src/`.

## Considered options

- **Tailwind with scratchpi's tokens**: chosen, by the owner. scratchpi's components and pictures
  come across with their classes as they are, and the theme switch recolours everything, the
  pictures included, by changing one attribute.
- **Plain CSS against the same tokens**: rejected. It is one dependency fewer, and every class
  copied from scratchpi rewritten by hand.
- **Tailwind through its command-line tool, run before Bun**: rejected. A second build step, where
  the plugin is the same compiler inside Bun's.

## Consequences

- **`bun-plugin-tailwind` is the least maintained piece of the chain**: 0.1.2 was published in
  October 2025. It worked with Bun 1.4.5 in the trial of ADR 0002, and if a Bun release breaks it,
  Tailwind's command-line tool is the way out.
- **A token cut from scratchpi's file is a colour the site cannot draw.** A picture that needs one
  brings it back to `tokens.css`, in both scales.
- **The pages in the iframe have their own colours** (ratsnest's `tokens.css`), so the bar and the
  page are two palettes, close but not the same.
