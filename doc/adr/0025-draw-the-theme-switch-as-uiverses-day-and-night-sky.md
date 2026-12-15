# ADR 0025: Draw the theme switch as Uiverse's day and night sky

**Status:** Accepted · 2026-12-15

## Context

The theme's switch in the bar (ADR 0009) was a button with one of Phosphor's icons on it, a moon
while the site was dark and a sun while it was light (ADR 0021). The owner asks for it to be
replaced by a switch from Uiverse, RiccardoRapelli's _jolly-chicken-91_: a slider whose sky is blue
with a sun and drifting clouds by day, and black with a cratered moon and twinkling stars by night.
It is plain HTML and CSS under the MIT licence, with generic class names, ids, and colours written
as literals.

## Decision

**The theme's switch is Uiverse's day and night switch**, adapted and kept as it looks and moves:

- **A checkbox inside a label**, checked while the site is dark, so the night sky shows the theme in
  force as the moon did (ADR 0021 holds). A click anywhere on the sky switches it, and a keyboard
  reaches it and flips it with Space. Its name, to a screen reader, is the one the button had.
- **Its classes scoped under `theme-switch`**, its ids made classes and its keyframes renamed, in
  `src/ui/theme-switch.css`, which `index.css` imports. The switch is too many positioned pieces to
  read well as utility classes.
- **Its colours as tokens**, `--color-switch-*` in `tokens.css` (ADR 0004), the same in both scales:
  the switch is a picture of the sky, an object like the board and the flags.
- **Its sizes, positions, timings and animations as the original has them**, 60 × 34 px. Its
  `rotate-center` animation named keyframes the original never defined, so it never ran, and it is
  left out.
- **Two additions**: a ring in the accent colour on keyboard focus, since the original's focus
  shadow is a 1 px blur of its own blue, and the clouds and stars held still for a reader who asks
  for reduced motion.
- **The credit** at the top of both files, and in `ATTRIBUTION.md` (ADR 0015).

## Considered options

- **Uiverse's switch, as it looks**: chosen, by the owner.
- **The same switch written in Tailwind's utilities**: rejected. Twenty-odd absolutely positioned
  pieces, each of their states reached through `group-has-checked:`, read worse than the CSS they
  came from, and drift from it with every edit.
- **The switch with the site's own colours**, its sky in the surface and its sun in the accent:
  rejected. It is the switch's look the owner asked for.

## Consequences

- **The switch is wider than the button was**, 60 px against 36, in a bar that already has little
  room on a phone. At 360 px it fits, beside the links' icons and the language menu.
- **The sun and moon icons left `icons.ts`**, which now holds only what the bar's other controls
  draw.
- **The clouds and stars move all the time**, in the bar's corner on every page, unless the reader
  asked for reduced motion.
- **Nine colours more in `tokens.css`** that no theme changes, and a credit to keep with the files.
