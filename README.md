# rnest-circuits

Circuits built with **[ratsnest](https://github.com/bulla/ratsnest)**, a builder of wiring guides
for breadboards, and **Rnest**, the site that shows them at
[rnest.bulla.io](https://rnest.bulla.io): a card for each circuit, and each one's wiring page, in
English or French, dark or light.

Each circuit is one declarative file in [`circuits/`](circuits/), and ratsnest turns it into one
self-contained page showing how to build it on a breadboard with a Raspberry Pi Pico 2 W, step by
step: the drawing, the steps, the parts list and a MicroPython script to test it with. The builder,
its documentation and the circuit format live in [bulla/ratsnest](https://github.com/bulla/ratsnest).

## The circuits

| File                                                                  | Circuit                                                                                                                                           |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`rgb-buttons.ts`](circuits/rgb-buttons.ts)                           | Three buttons in a row, with red, green and blue caps, and an RGB LED that lights in the colour of the button held. The LED is on a second board. |
| [`rgb-buttons-second-board.ts`](circuits/rgb-buttons-second-board.ts) | The same circuit, with the three buttons in a row on the second board.                                                                            |

Each is written in English, French and Russian; the site shows English and French.
[`ARTIFACTS.md`](ARTIFACTS.md) lists the pages published as Artifacts.

## Add a circuit to the site

With [ratsnest installed](https://github.com/bulla/ratsnest#get-started) at the version
`ratsnest.json` names, and [Bun](https://bun.sh) 1.4.5, from this folder:

1. Write or change the circuit in `circuits/`, and check it. In Claude Code, the `circuit` skill in
   [`.claude/skills/`](.claude/skills/) does this with you. `rnest` is a shorter name for
   `ratsnest`.

   ```sh
   rnest check
   ```

2. List it in [`circuits.json`](circuits.json), where the order is the order of the cards, with its
   card's picture: an SVG in [`thumbnails/`](thumbnails/), drawn with the site's colour tokens only.

3. Make its pages. This makes the pages that are missing or out of date, at the orientation
   `circuits.json` names, in both themes and both languages, and records what made them:

   ```sh
   bun run pages
   ```

4. Check that everything holds together. The tests fail on a page that is missing, stale or
   unasked for:

   ```sh
   bun run test
   ```

Run `bun run pages` again after changing a circuit or running `rnest update`, which moves the project
and its circuits to a newer ratsnest.

## Work on the site

The site is Solid 2, built and served by Bun alone, with no Node.

```sh
bun install
```

```sh
bun run dev
```

| Task                | Command                                 |
| ------------------- | --------------------------------------- |
| Serve while working | `bun run dev`                           |
| Build into `dist/`  | `bun run build`, which typechecks first |
| Test                | `bun run test`                          |
| Lint and format     | `bun run lint`, `bun run format`        |

Netlify builds it from `develop` ([`doc/DEPLOY.md`](doc/DEPLOY.md)). Why it is the way it is: the
records in [`doc/adr/`](doc/adr/). What is next: [`doc/ROADMAP.md`](doc/ROADMAP.md).

## Licence

MIT, in [`LICENSE`](LICENSE), with the exceptions in [`ATTRIBUTION.md`](ATTRIBUTION.md): the pages in
`pages/` are CC BY-SA 4.0, since their drawing adapts Raspberry Pi's Pico 2 W pinout; the icons are
Phosphor's, under MIT; and Nunito is under the SIL Open Font License.
