# Architecture decision records

One record per decision. A record says what was decided, what it was decided _against_, and what
the decision costs, so that the next person to question a choice finds the argument already made
rather than having to reconstruct it.

## Why bother

Most of the expensive mistakes in a small project are re-litigated decisions: something was settled
carefully, the reasoning evaporated, and six weeks later the same question gets a different answer
for worse reasons. A record is cheap insurance against that. It is also the honest place to write
down what a decision _costs_, a claim that rarely survives in code comments.

## The rules

- **One decision per record.** If a record needs the word "also", it is two records.
- **Never rewrite a record in place.** A decision that reverses an earlier one gets a new record,
  and the old one is marked `Superseded by ADR-00NN` at the top. Editing a record to say what you
  now believe erases the reasoning someone may be relying on.
- **A record that is only partly reversed is `Amended by`, not superseded.** Marking a record
  superseded when most of it still holds sends the next reader away from a decision that is still in
  force. The amending record says which clause it takes over, and the amended one is otherwise left
  exactly as it was. A record that needs a second amendment was probably two records to begin with.
- **Fixing a typo is fine.** Changing what a record decided is not.
- **Record the rejected options.** The `Considered options` section is the part that gets read
  later. A record with only a decision is a note; a record with the alternatives and why they lost
  is an argument.
- **Say what it costs.** `Consequences` includes the bad news. If a decision has no downside, it was
  not a decision.
- **Number sequentially, never reuse a number.** Filename is `NNNN-a-short-imperative-title.md`.
- **Write it when the decision is made**, not when the code lands. A record that waits for the
  implementation becomes a description of the implementation.

## Status values

| Status                   | Meaning                                                                          |
| ------------------------ | -------------------------------------------------------------------------------- |
| `Proposed`               | Argued, not yet agreed.                                                          |
| `Accepted`               | Agreed. May not be built yet: say so in Consequences.                            |
| `Superseded by ADR-00NN` | Reversed by a later record. Left in place, unedited.                             |
| `Amended by ADR-00NN`    | One clause replaced by a later record; the rest stands. Left in place, unedited. |

## Format

```markdown
# ADR 00NN: Title in the imperative

**Status:** Accepted · YYYY-MM-DD

## Context

What forced a choice.

## Decision

What was chosen, stated plainly.

## Considered options

- **The one chosen**: why it won.
- **The others**: why they lost.

## Consequences

What this makes easy, what it makes hard, and what it rules out.
```

## The records

| #                                                                                  | Title                                                                |
| ---------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| [0001](0001-build-the-site-at-the-root-of-the-circuits-project.md)                 | Build the site at the root of the circuits project                   |
| [0002](0002-build-serve-and-test-the-site-with-bun-alone.md)                       | Build, serve and test the site with Bun alone                        |
| [0003](0003-compile-solid-2-with-its-own-compiler-through-a-bun-plugin.md)         | Compile Solid 2 with its own compiler, through a Bun plugin          |
| [0004](0004-style-with-tailwind-4-and-scratchpis-tokens.md)                        | Style with Tailwind 4 and scratchpi's tokens                         |
| [0005](0005-list-the-circuits-the-site-shows-in-order-in-circuits-json.md)         | List the circuits the site shows, in order, in `circuits.json`       |
| [0006](0006-track-the-pages-and-remake-only-the-stale-ones.md)                     | Track the pages, and remake only the stale ones                      |
| [0007](0007-make-every-page-at-one-orientation-90.md)                              | Make every page at one orientation, 90°                              |
| [0008](0008-offer-english-and-french-the-language-in-the-path.md)                  | Offer English and French, the language in the path                   |
| [0009](0009-let-the-reader-choose-the-theme-kept-on-the-device-dark-by-default.md) | Let the reader choose the theme, kept on the device, dark by default |
| [0010](0010-draw-each-cards-picture-by-hand-in-scratchpis-style.md)                | Draw each card's picture by hand, in scratchpi's style               |
| [0011](0011-show-a-circuits-page-in-an-iframe-that-fills-the-window.md)            | Show a circuit's page in an iframe that fills the window             |
| [0012](0012-copy-phosphors-icons-rather-than-depend-on-a-package.md)               | Copy Phosphor's icons rather than depend on a package                |
| [0013](0013-set-the-site-in-nunito-and-check-every-character-it-writes.md)         | Set the site in Nunito, and check every character it writes          |
| [0014](0014-host-the-site-on-netlify-at-rnest-bulla-io-from-develop.md)            | Host the site on Netlify, at rnest.bulla.io, from `develop`          |
| [0015](0015-license-the-repository-under-mit-with-its-exceptions-by-folder.md)     | License the repository under MIT, with its exceptions by folder      |
| [0016](0016-show-a-heading-a-line-and-the-cards-on-the-home-page.md)               | Show a heading, a line and the cards on the home page                |
| [0017](0017-call-the-site-rnest-with-ernest-as-its-mark.md)                        | Call the site Rnest, with Ernest as its mark                         |
| [0018](0018-name-the-netlify-site-rnest-circuits.md)                               | Name the Netlify site `rnest-circuits`                               |
| [0019](0019-keep-the-circuits-link-in-the-bar-on-every-page.md)                    | Keep the Circuits link in the bar on every page                      |
| [0020](0020-choose-the-language-from-a-menu-each-marked-by-its-flag.md)            | Choose the language from a menu, each marked by its flag             |
| [0021](0021-show-the-theme-in-force-on-its-switch.md)                              | Show the theme in force on its switch                                |
| [0022](0022-add-an-about-page-with-ernests-story-and-the-credits.md)               | Add an About page, with Ernest's story and the credits               |
| [0023](0023-filter-the-cards-by-name-from-a-search-box.md)                         | Filter the cards by name from a search box                           |
| [0024](0024-name-the-board-a-circuit-starts-from-under-its-name.md)                | Name the board a circuit starts from under its name                  |
| [0025](0025-draw-the-theme-switch-as-uiverses-day-and-night-sky.md)                | Draw the theme switch as Uiverse's day and night sky                 |
