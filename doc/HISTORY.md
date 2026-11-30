# History

What the site has become, milestone by milestone, and the log of how it got there. Each milestone
below carries the paragraph that summed it up and the items it finished; the items it left open went
to [`ROADMAP.md`](ROADMAP.md). Why each thing is the way it is lives in [`adr/`](adr/).

When a piece of work lands, its checklist moves here under a heading of its own, its open items go to
the roadmap's Open points or Backlog, and the Log below gets an entry.

## Milestones

### M0: Design

The site was argued by interview on 2026-11-30, one question at a time, before any code: where it
lives, what it is built with, how its circuits are listed and their pages kept, what a card shows,
and where it is hosted. Each answer is a record.

- [x] ADR 0001 to ADR 0017
- [x] `CLAUDE.md`, this file and the roadmap
- [x] A trial of the toolchain before the records were written: Solid 2.0.4 and Tailwind 4.3.5
      built by Bun 1.4.5, served by its development server, and a click passed in jsdom and in
      Chromium

## Log

- **2026-11-30, M0.** `rnest-circuits` was a circuits project with two circuits. The owner asked
  for a site beside them, the one ratsnest's roadmap kept under _Later_, in Solid 2 on Bun with no
  Node. The interview moved it from a subfolder to the root, and the cards' pictures from ratsnest's
  drawing to drawings by hand once the weights were measured: about 200 KB an SVG, 25 to 45 KB a
  WebP cut to 600 px, and 0.6 KB gzipped for one of scratchpi's pictures. The owner proposed
  `circuits.json`, which keeps the order and what made each circuit's pages, in place of a check
  in GitHub Actions. `main` was renamed `develop` by the owner, since this session could not.
