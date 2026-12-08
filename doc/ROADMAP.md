# Roadmap

What is left to do, and what comes next. What was built, and how it went, is in
[`HISTORY.md`](HISTORY.md); why each thing is the way it is, in [`adr/`](adr/).

**How to keep it.** Work in flight goes under **Next** as a checklist. When it lands, the checklist
moves to `HISTORY.md` under a heading of its own, a line goes into **Done** below, the Log in
`HISTORY.md` gets an entry, and whatever it leaves open is sorted into the sections here. A judgement
the owner has to make goes in **Open points**, and comes out once they sign it off.

## Next

The site is built; what it waits on is under Open points.

### M9: the SR latch

The first circuit from the owner's video, "fun with transistors": two 2N3904s, crosswise, on three
AA batteries, SET lighting a green LED and RESET a red one, each staying lit once its button is let
go. ratsnest learns the latch in its pull request #67 (its ADR 0066), so the circuit waits here as a
draft, in `circuits/` but not in `circuits.json`, until a release of ratsnest has it.

- [x] `circuits/sr-latch.ts`, a copy of ratsnest's `examples/sr-latch.ts`, checked by ratsnest from
      that pull request's source, without its credit at the owner's asking: its pages and drawing have
      no footer, and the About page credits the drawing for the whole site (ADR 0022)
- [x] `thumbnails/sr-latch.svg`, the two transistors crosswise between SET and RESET
- [ ] ratsnest's pull request merged and released, then `rnest update` to that release
- [ ] The circuit listed in `circuits.json` with its thumbnail, after the flasher, and its four pages
      made by `bun run pages`
- [ ] The rest of the video's circuits, one at a time, each in ratsnest first if it needs a part or
      a use ratsnest does not know

## Open points

- **The domain**: the Netlify site exists, as `rnest-circuits` (ADR 0018); `rnest.bulla.io` in
  Netlify's dashboard, its record in Cloudflare and the certificate are the owner's steps in
  `doc/DEPLOY.md`.

## Backlog

- **Sections on the home page**, past about thirty circuits (ADR 0016): there are twenty-four
- **ratsnest's examples kept in step**: the twenty-two in `circuits/` are copies, as 0.2.1 has
  them, and the SR latch as ratsnest's pull request #67 has it, and a change to one in ratsnest, or a new one, reaches the site only when copied again
- **Russian**, a third language (ADR 0008)
- **An orientation per circuit**, if one comes to look better turned (ADR 0007)
- **A router of the site's own**, by a record, if the bundle's weight matters: `@solidjs/router`
  2.0.1 brings its data layer (server functions, `seroval`), and took the script from 41 KB to
  137 KB, 49 KB gzipped, for four kinds of address

## Done

One line per milestone. Its checklist and the paragraph that summed it up are in
[`HISTORY.md`](HISTORY.md), under the same name.

- **M0: Design**, 2026-11-30: the site argued by interview, seventeen records
- **M1: Frame**, 2026-11-30: Bun, Solid 2, Tailwind 4, the theme, Netlify's build
- **M2: Pages**, 2026-11-30: `circuits.json`, `bun run pages`, eight pages tracked
- **M3: Home**, 2026-11-30: the cards, the bar, both languages, the font's test
- **M4: Circuit**, 2026-11-30: each circuit's page in its frame, its place kept across a switch
- **M5: Bar**, 2026-12-06: the Circuits link on every page, the language menu with its flags, the
  theme shown in force
- **M6: About**, 2026-12-06: Ernest and his story, the credits, the Pico's drawing first, and its
  link in the bar
- **M7: Examples**, 2026-12-06: ratsnest's twenty-three examples as circuits, scratchpi's seven among
  them, each with its picture, on ratsnest 0.2.1
- **M8: Search**, 2026-12-07: a search box on the home page, filtering the cards by their names, its
  words kept in the address
