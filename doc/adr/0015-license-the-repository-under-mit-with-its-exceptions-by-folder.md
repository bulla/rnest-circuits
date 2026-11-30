# ADR 0015: License the repository under MIT, with its exceptions by folder

**Status:** Accepted · 2026-11-30

## Context

`rnest-circuits` has been public with no licence, which reserves every right. It now holds the
owner's circuits and the site's code and pictures, and three things that are not theirs to license
as they like:

- **the pages in `pages/`**, whose drawing adapts Raspberry Pi's Pico 2 W pinout under CC BY-SA 4.0,
  as each page's footer says (ratsnest's ADR 0018);
- **Phosphor's icons**, under MIT (ADR 0012);
- **Nunito**, under the SIL Open Font License 1.1 (ADR 0013).

## Decision

**`LICENSE` is MIT, held by bulla**, for the circuits, the site's code and the pictures in
`thumbnails/`. **`ATTRIBUTION.md` names the exceptions by folder**: `pages/` is CC BY-SA 4.0, the
icons in `src/ui/icons.ts` are Phosphor's under MIT, and `fonts/` is Nunito under the OFL, its
licence beside it.

## Considered options

- **MIT, the exceptions by folder**: chosen, by the owner. It is ratsnest's shape, so nothing new to
  learn, and the ShareAlike stays in the folder that needs it.
- **CC BY-SA for everything**: rejected. It is a licence for works, not code, and would bind the
  site's code for the sake of a drawing it never touches.
- **No licence**: rejected. A public repository nobody may reuse.

## Consequences

- **The licence follows the folder.** A page moved out of `pages/` takes its CC BY-SA with it, and
  the site's code never copies from a page.
- **The pictures adapted from scratchpi are the owner's own drawings**, so they come under MIT here.
