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

### M10: the flasher with a buzzer

The second circuit from the owner's photograph: two 2N3904s, crosswise, flashing two blue LEDs in
turn, each held off by a capacitor from the other's collector, and an active buzzer beeping each time
the left one lights. ratsnest learns a buzzer on a supply in its pull request #68 (its ADR 0068), so
the circuit waits here as a draft, as the SR latch does.

- [x] `circuits/flasher-with-a-buzzer.ts`, a copy of ratsnest's `examples/flasher-with-a-buzzer.ts`,
      checked by ratsnest from that pull request's source, without its credit
- [x] `thumbnails/flasher-with-a-buzzer.svg`, the flasher's two blue LEDs, its two capacitors
      crosswise, and the buzzer beside the left LED
- [x] The draft left out of the type check, in `tsconfig.json`'s `exclude`: 0.2.1's `Circuit` type
      in `.ratsnest/` has no buzzer on a supply, so the build would fail on it
- [ ] ratsnest's pull request merged and released, then `rnest update` to that release, and the
      draft taken out of `exclude`
- [ ] The circuit listed in `circuits.json` with its thumbnail, after the SR latch, and its four
      pages made by `bun run pages`

### M11: the SR latch and the flasher, joined

The photograph's whole circuit: the SR latch on the left half of a full-size breadboard and the
flasher with a buzzer on the right, joined by a Schottky diode from the flasher's left base to the
collector under the latch's red LED. RESET stops the flasher and silences its buzzer, and SET starts
it again. ratsnest learns the full-size breadboard in its pull request #69 (its ADR 0069), and the
diode between the two, a 1N5819, in its pull request #70 (its ADR 0070), so the circuit waits here as
a draft, after the flasher's.

- [x] `circuits/latch-and-flasher.ts`, a copy of ratsnest's `examples/latch-and-flasher.ts`, checked
      by ratsnest from that pull request's source, without its credit
- [x] `thumbnails/latch-and-flasher.svg`, the latch on the left, the flasher and its buzzer on the
      right, and the diode between them, its band towards the latch
- [x] The draft left out of the type check, in `tsconfig.json`'s `exclude`: 0.2.1's `Circuit` type
      has no full-size breadboard and no 1N5819
- [ ] ratsnest's pull requests merged and released, then `rnest update` to that release, and the
      draft taken out of `exclude`
- [ ] The circuit listed in `circuits.json` with its thumbnail, after the flasher with a buzzer, and
      its four pages made by `bun run pages`

## Open points

- **The domain**: the Netlify site exists, as `rnest-circuits` (ADR 0018); `rnest.bulla.io` in
  Netlify's dashboard, its record in Cloudflare and the certificate are the owner's steps in
  `doc/DEPLOY.md`.

## Backlog

- **Sections on the home page**, past about thirty circuits (ADR 0016): there are twenty-four
- **ratsnest's examples kept in step**: the twenty-two in `circuits/` are copies, as 0.2.1 has
  them, the SR latch as ratsnest's pull request #67 has it, the flasher with a buzzer as its pull
  request #68 has it, and the latch and the flasher joined as its pull request #70 has them, and a
  change to one in ratsnest, or a new one, reaches the site only when copied again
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
