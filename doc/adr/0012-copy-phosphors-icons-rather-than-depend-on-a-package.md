# ADR 0012: Copy Phosphor's icons rather than depend on a package

**Status:** Accepted · 2026-11-30

## Context

The bar needs a few icons: the back link's arrow, the theme's sun and moon, the language. The owner
wants them as scratchpi has them: the paths of [Phosphor](https://phosphoricons.com), MIT, in the
fill weight, copied into one record with the name of each one's original (scratchpi's ADR 0029).

## Decision

**`src/ui/icons.ts` holds each icon's SVG body, its 256 by 256 `viewBox` and its `source`**, the
Phosphor name it was copied from (`ph:sun-fill`), or `own:` for one drawn here. `Icon.tsx` draws one
in `currentColor`. A test checks that every icon parses and carries Phosphor's `viewBox`.
`ATTRIBUTION.md` carries Phosphor's notice.

## Considered options

- **Paths copied into one record**: chosen. A dozen strings, no dependency, and an audit trail.
- **A package of Phosphor's icons**: rejected. Thousands of icons to ship a handful, and a
  dependency to keep in step with Solid.
- **Emoji**: rejected. They draw differently on every system and take no colour.

## Consequences

- **Adding an icon is a copy by hand** from Phosphor's site, its `source` with it.
- **An icon that is not Phosphor's says `own:`**, so no one looks for its original.
