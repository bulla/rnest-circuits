# ADR 0023: Filter the cards by name from a search box

**Status:** Accepted · 2026-12-07 · Amends ADR-0016 (no search, no filter)

## Context

ADR 0016 gave the home page no search and no filter, when it had two circuits. It has twenty-five
now, ratsnest's examples among them (M7), and the owner asks for a search box that filters the
circuits by their names. ADR 0016 foresaw sections past about thirty cards; a search is the cheaper
of the two, needing nothing in `circuits.json`, and does not rule sections out.

## Decision

**The home page has a search box between its line and the cards, and the cards shown are those
whose name holds every word typed.** The rest of ADR 0016 stands: the cards keep their order, their
picture and their name, and nothing on hover.

- **By name alone, in the page's language**: the name is all a card says (ADR 0016), and what a
  reader sees is what they search. A French reader types French.
- **Every word, anywhere in the name, in any order**, case and accents folded, and `’` read as `'`:
  `led rgb` finds _RGB LED_, and `lumiere` finds a _lumière_.
- **As the reader types**, with no button. An empty box shows every card.
- **The words are kept in the address**, as `?q=`, replacing the entry rather than adding one: back
  from a circuit's page finds the same cards, and a filtered list can be linked. The language menu
  drops them, since a circuit's name differs between the two languages.
- **When no card is left, a line says so**, in a live region, so a screen reader hears it too.
- **Phosphor's magnifying glass** marks the box (ADR 0012), and its name is said to a screen reader
  rather than in a tooltip.

## Considered options

- **A search box over the names**: chosen, by the owner.
- **Over the descriptions too**: rejected. A match a reader cannot see on the card, from sixty
  words they have not read, looks like a wrong result.
- **Over both languages' names**: rejected. An English word would bring up a French page's card
  under a name that does not hold it.
- **The words in the component alone**: rejected. Back from a circuit's page would lose them, and
  the reader would type them again to pick the next circuit.
- **Sections first** (ADR 0016's deferred option): left for later. They need a field in
  `circuits.json` and a decision on what a circuit teaches; a search needs neither.

## Consequences

- **Names have to hold the words a reader would search by**, as they already have to tell circuits
  apart (ADR 0016).
- **A word in the address is one more thing a reader can share**, and one a router change has to
  keep: the setter replaces the entry, and turns off the router's scroll.
- **The home page is no longer only a heading, a line and the cards**, and the next control asked
  for there is weighed against a page that already has one.
