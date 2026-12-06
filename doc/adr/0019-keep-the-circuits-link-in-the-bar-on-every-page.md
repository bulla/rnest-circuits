# ADR 0019: Keep the Circuits link in the bar on every page

**Status:** Accepted · 2026-12-06

## Context

The bar showed a link back to the circuits only on a circuit's page (ADR 0011), and on the home page
the only way home was Ernest and the site's name (ADR 0017). The owner wants a Circuits link in the
bar always, going to the home page, as a menu entry rather than a way back.

## Decision

**The bar always holds a Circuits link**, after the mark, to the home page in the path's language:
Phosphor's circuitry icon and the word _Circuits_. On the home page it is the page shown, marked
`aria-current="page"` and in the accent colour; on any other page it is the way back.

## Considered options

- **The link on every page, marked where it is current**: chosen, by the owner. The bar is the same
  on every page, so nothing moves under the reader's hand when they open a circuit.
- **The link on a circuit's page alone, an arrow back**: what was built in M4, and replaced. On the
  home page the bar then had nothing to say where the reader was.
- **A menu of the circuits themselves**, in the bar: rejected. Forty to fifty names (ADR 0016) is a
  second home page in a dropdown.

## Consequences

- **The bar goes home twice**, by the mark and by the link. The mark stays: it is the site's name,
  and where a reader expects to click to go home.
- **The arrow back is gone**, so the link no longer says "back" on a circuit's page. Its name,
  _Circuits_, is the same in both languages, and the bar is about 100 px wider on the home page than
  it was, which a phone of 360 px still holds.
