# Roadmap

What is left to do, and what comes next. What was built, and how it went, is in
[`HISTORY.md`](HISTORY.md); why each thing is the way it is, in [`adr/`](adr/).

**How to keep it.** Work in flight goes under **Next** as a checklist. When it lands, the checklist
moves to `HISTORY.md` under a heading of its own, a line goes into **Done** below, the Log in
`HISTORY.md` gets an entry, and whatever it leaves open is sorted into the sections here. A judgement
the owner has to make goes in **Open points**, and comes out once they sign it off.

## Next

The site is built; what it waits on is under Open points.

## Open points

- **The domain**: the Netlify site exists, as `rnest-circuits` (ADR 0018); `rnest.bulla.io` in
  Netlify's dashboard, its record in Cloudflare and the certificate are the owner's steps in
  `doc/DEPLOY.md`.

## Backlog

- **Sections on the home page**, past about thirty circuits (ADR 0016): there are twenty-nine
- **ratsnest's examples kept in step**: the twenty-seven in `circuits/` are copies, as 0.2.2 or
  0.2.3 has them, and a change to one in ratsnest, or a new one, reaches the site only when copied again
- **The rest of the owner's video**, "fun with transistors", if it has more circuits: one at a time,
  each in ratsnest first if it needs a part or a use ratsnest does not know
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
- **M9: SR latch**, 2026-12-08: the first circuit from the owner's video, two transistors keeping one
  LED or the other lit, on ratsnest 0.2.2
- **M10: Flasher with a buzzer**, 2026-12-08: the second, two blue LEDs flashing in turn and an
  active buzzer beeping with the left one
- **M11: Latch and flasher**, 2026-12-08: the two joined by a Schottky diode on a full-size
  breadboard, RESET stopping the flasher and SET starting it again
- **M12: On a Zero**, 2026-12-08: the push button and the motion light on a Raspberry Pi Zero 2 W
  below the board, tested over SSH, on ratsnest 0.2.3
- **M13: Boards on the cards**, 2026-12-09: each card names the board its circuit starts from, or
  its supply, under its name
- **M14: Theme switch**, 2026-12-15: the theme's switch drawn as Uiverse's day and night sky
