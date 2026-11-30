# ADR 0006: Track the pages, and remake only the stale ones

**Status:** Accepted · 2026-11-30

## Context

Each circuit has a wiring page per theme and language (ADR 0007, ADR 0008, ADR 0009), made by
`rnest generate`. Until now `pages/` was gitignored and made again on demand, and the site could make
them on every build. That would need ratsnest, at the version `ratsnest.json` names, on Netlify.

A page is a pure function of its circuit, its four inputs and the ratsnest that made it: the same
inputs make the same file, byte for byte (ratsnest's ADR 0004), which a trial confirmed on
2026-11-30. Making one takes about a third of a second.

## Decision

**`pages/` is tracked**, and holds exactly the pages of the circuits in `circuits.json`: for each,
`<circuit>.<orientation>.<theme>.<language>.html` in `dark` and `light`, in `en` and `fr`.

**`bun run pages` makes the pages that are missing or stale**, and only those. A circuit's pages are
stale when its file's SHA-1, or the ratsnest version in `ratsnest.json`, is not what its `generated`
says in `circuits.json` (ADR 0005), or when the orientation changed. It refuses to run when the
installed `rnest` is not the version `ratsnest.json` names, removes the pages no entry asks for, and
writes `generated` for every circuit it made.

**`bun run test` checks the set without ratsnest**: every entry's four pages are there, nothing else
is, and every entry's `generated` matches its circuit file's SHA-1 and `ratsnest.json`. A circuit
edited, or a ratsnest updated, without `bun run pages` fails the tests.

## Considered options

- **Pages tracked, made by a script, their freshness checked from the manifest**: chosen, by the
  owner. Netlify needs no ratsnest, pages are added as circuits are, and a forgotten run fails a test
  rather than shipping.
- **Pages made on every build**: rejected. Netlify would need ratsnest at the project's version, and
  every deploy would make two hundred pages to change a word in the bar.
- **A GitHub Actions check that makes every page again and compares**: proposed, and turned down by
  the owner. It is the one check that compares the pages themselves, at the cost of a workflow and
  ratsnest installed on every pull request.
- **Making every page again on every run, and letting git see what changed**: rejected for the
  manifest. It needs no record, but tells nothing until it is run.

## Consequences

- **The manifest is trusted, not the pages.** A page edited by hand, or made by another ratsnest
  outside the script, passes the test as long as the manifest says the right thing. Only the script
  writes `generated`, and nothing should write `pages/` but the script.
- **The repository grows with every new ratsnest.** A page is about 230 KB, so fifty circuits are
  about 45 MB of pages, and each update that changes them adds as much again to the history.
- **The `circuit` skill also writes into `pages/`**, for pages it publishes as Artifacts, in any
  orientation, theme or language. Those are not the site's, and the test fails on them until they are
  removed or `bun run pages` removes them.
- **A circuit with a Russian page on the site** needs a third language (ADR 0008), and the script and
  the test change with it.
