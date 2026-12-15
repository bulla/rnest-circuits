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

### M1: Frame

The site builds, serves and tests with Bun alone: Solid 2 through its own compiler, Tailwind 4 with
scratchpi's tokens cut to what the site draws, and a first test that clicks the theme's switch.
Bun's bundler inlines Nunito into the stylesheet, so the font comes with the CSS rather than after
it.

- [x] Bun, Solid 2 and its compiler's plugin, Tailwind 4, Biome and TypeScript, pinned exactly
      (ADR 0002 to ADR 0004)
- [x] An app that `bun run dev` serves and `bun run build` builds, and a first test that clicks
- [x] `tokens.css`, cut from scratchpi's, and the test that no other file writes a colour
- [x] `netlify.toml` and `doc/DEPLOY.md` (ADR 0014)
- [x] `LICENSE` and `ATTRIBUTION.md` (ADR 0015)
- [x] The theme, kept on the device, and its switch (ADR 0009); Nunito loaded (ADR 0013)

### M2: Pages

`circuits.json` lists the two circuits, and `bun run pages` made their eight pages in about a second,
removing the Russian page and the 0° drawing left from publishing Artifacts. The tests hold the set
and its freshness from the manifest alone: an edited circuit and a stray page each fail them.

- [x] `circuits.json` listing the two circuits (ADR 0005)
- [x] `bun run pages`, making only what is missing or stale (ADR 0006)
- [x] The tests that hold the set of pages and their freshness, without ratsnest
- [x] `pages/` tracked, the pages no entry asks for removed
- [x] The cards' first picture, `thumbnails/rgb-buttons.svg`, shared by both circuits, and the
      tests that a picture paints only with tokens and writes no words (ADR 0010)

### M3: Home

The home page lists the two circuits, their cards in `circuits.json`'s order, in English at `/` and
French at `/fr`, dark or light, with Ernest and the switches in the bar. A Bun macro reads
`circuits.json`, the circuit files and the pictures as the site is bundled, so the browser gets the
names and the SVGs and never a circuit file.

- [x] The bar: Ernest, the language and the theme (ADR 0008, ADR 0009, ADR 0017)
- [x] The cards, in `circuits.json`'s order, with their pictures inlined (ADR 0010, ADR 0016)
- [x] The test of every character the site writes, against Nunito (ADR 0013)
- [x] The icons (ADR 0012)
- [x] An address that is no page says so, with the way home

### M4: Circuit

A circuit's page is its ratsnest page in a frame filling the window under the bar, the way back to
the circuits in the bar. Switching the theme or the language keeps the reader halfway down the page
halfway down the next, though the French page is taller, and the circuits' pages forget the place
once the reader leaves them.

- [x] A circuit's page in an iframe filling the window, the way back in the bar (ADR 0011)
- [x] The scroll kept across a switch of language or theme
- [x] The README rewritten for the site and the project

### M5: Bar

The bar is the same on every page: the Circuits link always, current on the home page; the
language chosen from a menu whose button shows the flag of the language in force; and the theme's
switch showing the theme in force, a moon while dark and a sun while light.

- [x] The Circuits link on every page, `aria-current` on the home page (ADR 0019)
- [x] The language menu, Français then English, each its flag and its name, the flags drawn with
      tokens of their own (ADR 0020)
- [x] The theme's switch showing the theme in force (ADR 0021)

### M6: About

An About page, at `/about` and `/fr/about`, linked from the bar: Ernest at ratsnest's own size, his
story from ratsnest's README, in English as written and in French translated, and the credits, a
card each for the Pico's drawing, Ernest's photo, ratsnest, Nunito, Phosphor's icons and scratchpi's
pictures, each with its source and licence linked, and Raspberry Pi's trademarks.

- [x] The page, and its link in the bar, icons alone on a phone (ADR 0022)
- [x] The credits, in both languages, and `ATTRIBUTION.md` crediting Ernest's photo to Maaique

### M7: Examples

Every one of ratsnest's examples, copied into `circuits/` and listed in `circuits.json` after the
owner's two: scratchpi's seven, in scratchpi's order, then ratsnest's own, in the order their parts
were added. scratchpi has no circuit that ratsnest's examples lack. Fifteen of them use parts that
ratsnest 0.2.0 refused, so ratsnest released 0.2.1 first and the project moved to it.

- [x] ratsnest 0.2.1, with every part from its M13 to M25, and `rnest update` to it
- [x] The twenty-three circuit files, each opening with a line that says where it was copied from
- [x] A picture for each: scratchpi's seven tiles as scratchpi draws them, and sixteen drawn in their
      style, a holder of AA cells in the board's place for a circuit with no Pico
- [x] Two lamp tokens from scratchpi's palette, purple and orange, for the light ring's picture
- [x] Their pages, a hundred in all with the owner's, made by `bun run pages`

### M8: Search

The home page has a search box between its line and the cards: the cards shown are those whose name,
in the page's language, holds every word typed, case and accents folded, as the reader types. The
words are kept in the address as `?q=`, so back from a circuit's page finds the same cards, and a
line says when no name holds them.

- [x] ADR 0023, amending ADR 0016's "no search, no filter"
- [x] The search, `src/pages/search.ts`, and its tests
- [x] The box on the home page, Phosphor's magnifying glass, and its words in both languages

### M9: SR latch

The first circuit from the owner's video, "fun with transistors": two 2N3904s, crosswise, on three
AA batteries, SET lighting a green LED and RESET a red one, each staying lit once its button is let
go. ratsnest learned the latch in its pull request #67 (its ADR 0066), so the circuit waited as a
draft, in `circuits/` but not in `circuits.json`, until ratsnest 0.2.2 had it.

- [x] `circuits/sr-latch.ts`, a copy of ratsnest's `examples/sr-latch.ts`, without its credit at the
      owner's asking: its pages and drawing have no footer, and the About page credits the drawing for
      the whole site (ADR 0022)
- [x] `thumbnails/sr-latch.svg`, the two transistors crosswise between SET and RESET
- [x] ratsnest 0.2.2, with the latch, and `rnest update` to it
- [x] The circuit listed in `circuits.json` with its thumbnail, after the capacitor tester, ratsnest's
      flasher, and its four pages made by `bun run pages`

### M10: Flasher with a buzzer

The second circuit from the owner's photograph: two 2N3904s, crosswise, flashing two blue LEDs in
turn, each held off by a capacitor from the other's collector, and an active buzzer beeping each time
the left one lights. ratsnest learned a buzzer on a supply in its pull request #68 (its ADR 0068).

- [x] `circuits/flasher-with-a-buzzer.ts`, a copy of ratsnest's `examples/flasher-with-a-buzzer.ts`,
      without its credit
- [x] `thumbnails/flasher-with-a-buzzer.svg`, the flasher's two blue LEDs, its two capacitors
      crosswise, and the buzzer beside the left LED
- [x] The draft left out of the type check while 0.2.1's `Circuit` type had no buzzer on a supply,
      and taken back in with 0.2.2
- [x] The circuit listed in `circuits.json` with its thumbnail, after the SR latch, and its four pages
      made by `bun run pages`

### M11: Latch and flasher

The photograph's whole circuit: the SR latch on the left half of a full-size breadboard and the
flasher with a buzzer on the right, joined by a Schottky diode from the flasher's left base to the
collector under the latch's red LED. RESET stops the flasher and silences its buzzer, and SET starts
it again. ratsnest learned the full-size breadboard in its pull request #69 (its ADR 0069), and the
1N5819 between the two halves in its pull request #70 (its ADR 0070).

- [x] `circuits/latch-and-flasher.ts`, a copy of ratsnest's `examples/latch-and-flasher.ts`, without
      its credit
- [x] `thumbnails/latch-and-flasher.svg`, the latch on the left, the flasher and its buzzer on the
      right, and the diode between them, its band towards the latch
- [x] The draft left out of the type check while 0.2.1's `Circuit` type had no full-size breadboard
      and no 1N5819, and taken back in with 0.2.2
- [x] The circuit listed in `circuits.json` with its thumbnail, after the flasher with a buzzer, and
      its four pages made by `bun run pages`

### M12: On a Zero

ratsnest's two circuits on a Raspberry Pi Zero 2 W, which ratsnest learned in its pull requests #73
and #74 (its ADR 0071 to ADR 0077): the Zero below the breadboard, joined to it by jumpers, and each
page's script run over SSH with `gpiozero`.

- [x] `circuits/zero-push-button.ts` and `circuits/zero-motion-light.ts`, copies of ratsnest's
      examples, keeping their credit, which says what the Zero is drawn from
- [x] `thumbnails/zero-push-button.svg` and `thumbnails/zero-motion-light.svg`, each with the Zero
      below its breadboard
- [x] Both listed last in `circuits.json`, the button first, and their pages made by `bun run pages`
- [x] The Zero named in the About page's drawing credit and its trademark line, and in
      `ATTRIBUTION.md`
- [x] The README's table brought up to the twenty-nine circuits, M9 to M11's three included

### M13: Boards on the cards

Each card says, in small type under the circuit's name, what the circuit starts from: a Pico 2 W, a
Zero 2 W, or a supply by its voltage (ADR 0024), read from its `setup` by the macro that bundles the
site.

- [x] ADR 0024, amending ADR 0016
- [x] `board` on each circuit the macro hands the browser, and `sayBoard` in both languages
- [x] The line under the name on every card, and the tests that it is there, in both languages, and
      in Nunito

### M14: Theme switch

The theme's switch in the bar is Uiverse's day and night sky, a sun and clouds by day and a moon and
stars by night, in place of the button with the moon or the sun on it (ADR 0025).

- [x] ADR 0025, keeping ADR 0021
- [x] `ThemeSwitch`, a checkbox in a label, checked while dark, its styles scoped under
      `theme-switch` and its colours `--color-switch-*` tokens, the same in both scales
- [x] A focus ring, and the clouds and stars still under reduced motion
- [x] The credit in both files and in `ATTRIBUTION.md`, and the sun and moon out of `icons.ts`

## Log

- **2026-11-30, M0.** `rnest-circuits` was a circuits project with two circuits. The owner asked
  for a site beside them, the one ratsnest's roadmap kept under _Later_, in Solid 2 on Bun with no
  Node. The interview moved it from a subfolder to the root, and the cards' pictures from ratsnest's
  drawing to drawings by hand once the weights were measured: about 200 KB an SVG, 25 to 45 KB a
  WebP cut to 600 px, and 0.6 KB gzipped for one of scratchpi's pictures. The owner proposed
  `circuits.json`, which keeps the order and what made each circuit's pages, in place of a check
  in GitHub Actions. `main` was renamed `develop` by the owner, since this session could not.
- **2026-11-30, M1.** The trial of M0 became the frame. Bun's bundler inlined Nunito into the
  stylesheet as a `data:` address, about 58 KB of the CSS: kept, since it arrives with the styles
  and never swaps. A test of the token file at first split it at the dark selector named in its own
  comment, and now looks for the block's opening brace.
- **2026-11-30, M2.** The pages already in `pages/` from publishing were remade, since nothing had
  recorded what made them, and came out as they were. A picture is checked by its attributes rather
  than by the colour-literal rule's CSS dialect, which read the `red` in `--color-led-red` after the
  `:` of the SVG's namespace as a named colour. Biome asked the picture for a `<title>`; it is
  `aria-hidden` instead, since the card names the circuit.
- **2026-11-30, M3.** The macro that reads the circuits ran in `bun test` and failed in the
  bundler with `cannot coerce Exception`: a macro run by Bun's bundler has no `require`, and
  `import.meta.require` works in both. The cards' names were cut to one line at a laptop's width,
  and wrap to two, since the name is all a card says. Ernest is ratsnest's photo, shrunk to 128 px
  and cropped round to his face by the stylesheet, 6 KB.
- **2026-11-30, M4.** The place in a page is written as the reader scrolls, not read on the way
  out, since a language switch is a new route and its frame is gone first. In Chromium, halfway
  down the English page (1412 of 3535 px) came out halfway down the taller French one (1533 of
  3777). A test of the theme's switch failed while the site worked: the test had written
  `appearance={createTheme()}`, a getter, and made a theme for each reader of the prop.
- **2026-11-30, after M4.** The owner created the Netlify site, as `rnest-circuits`, since `rnest`
  was taken. ADR 0018 amends ADR 0014's name, and the redirect and the runbook follow it.
- **2026-12-06, M5.** The owner asked for a Circuits link on every page, a language menu marked by
  flags, and a theme switch showing the theme in force; three records, one amending ADR 0008. The
  flags are drawn rather than taken as emoji, which Windows draws as two letters, and the Union
  Jack's clip has an id of its own per flag, since the bar and its menu draw it twice. Biome refused
  key handlers on the menu's `div`, a static element, so Escape, a press outside and focus leaving
  are listened for on the document, only while the menu is open.
- **2026-12-06, M6.** The owner asked for an About page; ADR 0016 had ruled one out, so ADR 0022
  amends it. Writing the credits found `ATTRIBUTION.md` calling Ernest the owner's own work, where
  ratsnest's credits him to Maaique's photo of Baby, and it now says so. At 360 px the bar cannot
  hold both links' words, cut to "Cir…" and "À pr…", so below 640 px they show their icons alone.
- **2026-12-06, M7.** The owner asked for every circuit of ratsnest's and scratchpi's. scratchpi's
  seven were already ratsnest's first examples, unchanged since. ratsnest's own needed 0.2.1, which
  the release rule computed rather than the 0.3.0 expected: every new part is an addition to format
  2, which raises the last number while versions are 0.y.z. scratchpi's tiles were taken from
  scratchpi's running app, as its Solid components draw them. The home page's test looked for the
  board's green in every picture, which a circuit on batteries has no reason to draw, and now looks
  for any of the board's tokens.
- **2026-12-07, after M7.** The owner removed Three buttons and an RGB LED, `rgb-buttons`: its file,
  its four pages and its entry in `circuits.json`. Three buttons on the second board keeps the
  picture the two shared, `thumbnails/rgb-buttons.svg`, and takes the name, in all three languages,
  its file staying `rgb-buttons-second-board`.
- **2026-12-07, after M7.** The owner renamed RGB LED, `rgb-led`, to Four buttons and an RGB LED,
  and Quatre boutons et une LED RVB. Its name now differs from ratsnest's example, so a later copy
  of the example keeps this one.
- **2026-12-07, M8.** The owner asked for a search box filtering the circuits by name; ADR 0016 had
  ruled out search, so ADR 0023 amends it. The words go into the address through the router's
  `useSearchParams`, replacing the entry with the scroll left alone, and in Chromium the box kept
  its focus through every keystroke, and back from a circuit's page found the same words and cards.
- **2026-12-08, M9 to M11.** The owner brought a video of transistor circuits, then a photograph of
  its follow-up: the latch stopping a flasher that beeps. Each needed ratsnest first, in four pull
  requests (#67 to #70), so the three circuits waited here as drafts, the last two left out of the
  type check, since Netlify's build type-checks them and 0.2.1's `Circuit` type had neither a buzzer
  on a supply nor a full-size breadboard. ratsnest released them in 0.2.2, which the release rule
  computed as additions. `rnest update` moved the project, and `bun run pages` made every page again,
  a page being only as fresh as the ratsnest that made it: the five circuits on batteries came out
  with their labels running to the nearer end of the board, as 0.2.2 draws them (ratsnest's
  ADR 0067), and the rest unchanged. The tag waited for the owner, since a session cannot push one,
  so the pages were made by a 0.2.2 executable built from the release commit, the commit the
  released executables are built from.
- **2026-12-08, M12.** The owner asked for both of ratsnest's Zero circuits, the button first. They
  needed ratsnest 0.2.3, released as additions, but its tag waited for the owner as 0.2.2's had, so
  the pages were made by a 0.2.3 executable built from the release commit, which
  `rnest update --from` also put in place of the installed one. Every page 0.2.2 had made came out the same, byte
  for byte. The README's table had not followed M9 to M11, and now lists all twenty-nine.
- **2026-12-09, M13.** The owner asked for the board each circuit starts from under its name, "Pico,
  RPi5, battery supply". There is no Raspberry Pi 5 among the circuits, so the three starts are a
  Pico, a Zero and a supply; the boards keep their short names in French, which the words' test
  allows by name. In Chromium the line sits under a two-line name as under a one-line one, at
  1200 px and 390 px.
- **2026-12-15, M14.** The owner asked for Uiverse's switch, by RiccardoRapelli, in place of the
  theme's button, its look and motion kept. Its colours became tokens, since `tokens.css` is the only
  file allowed one, and its ids classes; its `rotate-center` animation was dropped, having no
  keyframes in the original to run. In Chromium it switches on a click and on Space, and fits the bar
  at 1200 px and 360 px.
