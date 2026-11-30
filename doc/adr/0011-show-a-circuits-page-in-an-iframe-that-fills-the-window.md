# ADR 0011: Show a circuit's page in an iframe that fills the window

**Status:** Accepted · 2026-11-30

## Context

A ratsnest page is one self-contained document, with its own stylesheet, its one script and its
font, made to be opened on its own (ratsnest's ADR 0004). The owner wants it shown inside the site,
under the bar, with a way back to the circuits, and in the reader's language and theme.

## Decision

**A circuit's route shows its page in an `<iframe>` that fills the window under the bar** and
scrolls on its own. The bar stays where it is, with a link back to the circuits in it. The iframe's
address is the page in `pages/` that the path's language and the reader's theme pick (ADR 0006,
ADR 0008, ADR 0009).

**Switching the language or the theme keeps the reader's place.** The page is on the site's own
origin, so before the switch the app reads how far it is scrolled, as a share of its height, and
scrolls the new page there once it loads.

## Considered options

- **An iframe filling the window, its scroll kept**: chosen, by the owner. The page works exactly as
  it does alone, its script included, and the frame takes one line of CSS.
- **An iframe as tall as its page**, the window scrolling as one document: rejected. It needs the
  page's height measured, and measured again whenever a step opens, and a wrong measure cuts off the
  page's footer, which carries its drawing's licence.
- **The page's HTML put into the app's own DOM**: rejected. Its stylesheet and script would meet the
  app's, and the page stops being the file ratsnest made.
- **A plain link to the page**: rejected. The reader leaves the site, and the bar with them.

## Consequences

- **Two scrollbars are possible** on a page shorter than the window: none shows, since the frame is
  exactly the window's height less the bar's.
- **The scroll is kept as a share, not in pixels**, since the two languages wrap their words
  differently. It lands near the same place, not on the same word.
- **A page must stay on the site's origin** for its scroll to be read. A page served from elsewhere
  would show, and lose its place on a switch.
