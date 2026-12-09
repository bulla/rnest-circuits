# ADR 0024: Name the board a circuit starts from under its name

**Status:** Accepted · 2026-12-09 · Amends ADR-0016 (a card says only the circuit's name)

## Context

ADR 0016 gave a card its picture and its name, and nothing else. There are twenty-nine circuits now,
on three starts: a Pico 2 W, a Zero 2 W, or a supply in the Pico's place (ratsnest's ADR 0032,
ADR 0037). The picture shows a Pico's green bar or a supply's cells, but a Zero's card and a Pico's
look alike at a glance, and a supply's voltage is in no picture. The owner asks for the board a
circuit starts from, in small type under its name: "Pico, RPi5, battery supply".

## Decision

**Each card names, under the circuit's name and in smaller, muted type, what its circuit starts
from**, read from the circuit's `setup` when the site is bundled:

- **A board by its short name**, `Pico 2 W` or `Zero 2 W`, the same in both languages. The full
  _Raspberry Pi_ is on the circuit's page and in the About page's trademark line.
- **A supply by what it is and its voltage**, as the language writes a number: _Battery supply,
  4.5 V_ and _Batterie, 4,5 V_ for batteries or a Li-Po cell, and _USB supply, 5 V_ and
  _Alimentation USB, 5 V_ at 5 V, which ratsnest gives a USB charger. No circuit is at 5 V yet.
- **One line**, cut short rather than wrapped, so the cards in a row keep their names level.
- **Not searched.** The box still looks at the name alone (ADR 0023).

## Considered options

- **A line of text under the name**: chosen, by the owner.
- **The full name, _Raspberry Pi Pico 2 W_**: rejected. It is twice as long on fifty cards, and the
  short name is what a reader holding the board calls it.
- **A badge or an icon on the picture**: rejected. It is drawn over the picture, which is the
  owner's by hand (ADR 0010), and an icon for a supply says nothing of its voltage.
- **The board searched with the name**: rejected for now. `zero` would find every Zero, but `pico`
  would bring up almost every card, and ADR 0023 keeps the search to what a card's name says.

## Consequences

- **A new kind of start in ratsnest needs words here**: `boardOf` in `scripts/site.ts` and
  `sayBoard` in `src/language/words.ts` read `setup.kind`, and a kind they do not know fails the
  type check rather than drawing nothing.
- **A card is taller by a line**, about 18 px, on every card.
- **A supply's voltage is written by the site**, not by ratsnest, so the two must write it the same
  way: a no-break space before the `V`, and a comma in French.
