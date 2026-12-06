# ADR 0008: Offer English and French, the language in the path

**Status:** Accepted · 2026-11-30 · Amended by ADR-0020 (the language is chosen from a menu), ADR-0022 (`/about`)

## Context

The circuits are written in English, French and Russian, and a page is made only in a language its
circuit has (ratsnest's ADR 0010). The owner wants the site in English and French for now, English by
default, with a switch in the bar. scratchpi puts the language in the path, `/fr` and everything
under it French (its ADR 0091), and remembers the last one for `/`.

## Decision

**The site speaks English and French, and the path says which**:

| Address               | What                         |
| --------------------- | ---------------------------- |
| `/`                   | The circuits, in English     |
| `/fr`                 | The circuits, in French      |
| `/circuits/<file>`    | A circuit's page, in English |
| `/fr/circuits/<file>` | A circuit's page, in French  |

`<file>` is the circuit's file name without `.ts`, as in `circuits.json`. The switch goes to the same
page in the other language. `/` is always English: nothing is remembered.

Every word the site writes is in a typed table per language (`src/language/`), as in scratchpi, with
no i18n library. A circuit listed in `circuits.json` must have both languages, which the tests check.

## Considered options

- **The language in the path, `/` English**: chosen. A link opens in the language it was shared in,
  each language is a page of its own to a search engine, and there is no state to keep.
- **scratchpi's remembered language for `/`**: rejected. It is state, and the owner made English the
  default.
- **The language kept on the device, as the theme is**: rejected. A French reader's link would open
  in English for the next person.
- **The circuit's English name as its address**, as scratchpi's pages are: rejected. A name can
  change and two can be alike, and the file name is already unique and already what ratsnest names
  pages by.

## Consequences

- **Every link the site writes goes through one function** that puts `/fr` in front, or a French
  page links to English ones. A test mounts the French home and looks for English words on it.
- **Russian, though the circuits have it, is not on the site.** A third language is a column in
  every table, a third set of pages, and a record.
- **French typography needs U+202F before `:`, `;`, `?` and `!`**, which Nunito lacks (ADR 0013): the
  site writes U+2009, held to its neighbours, as ratsnest does.
