# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# rnest-circuits

The owner's circuits for [ratsnest](https://github.com/bulla/ratsnest), and **Rnest**, the site that
shows them at `rnest.bulla.io`: a card for each circuit, and each circuit's wiring page, in English or
French, dark or light. It is a ratsnest circuits project (`ratsnest.json`, `circuits/`, `.ratsnest/`,
the `circuit` skill) with a Solid 2 site built by Bun at its root.

## Status

The design is settled, in records argued by interview on 2026-11-30 (M0), and built on the same day:
the frame (M1), `circuits.json` and the tracked pages (M2), the home page (M3) and the circuit page
(M4); the bar was reworked, and the About page added, on 2026-12-06 (M5, M6), ratsnest's
twenty-three examples, scratchpi's seven among them, became circuits here on ratsnest 0.2.1 (M7), and
the home page got a search box, filtering the cards by name, on 2026-12-07 (M8), and the owner's
three circuits from a video, the SR latch, the flasher with a buzzer and the two joined on a
full-size breadboard, came on 2026-12-08, on ratsnest 0.2.2 (M9 to M11), and ratsnest's two
circuits on a Raspberry Pi Zero 2 W the same day, on 0.2.3 (M12), and each card named the board
its circuit starts from on 2026-12-09 (M13), and the theme's switch became Uiverse's day and night
sky on 2026-12-15 (M14). It is not deployed yet: the Netlify site and the domain
are the owner's steps in [`doc/DEPLOY.md`](doc/DEPLOY.md). What is left is in
[`doc/ROADMAP.md`](doc/ROADMAP.md).

This section is a summary and stays one. A piece of work's story goes in the Log in
[`doc/HISTORY.md`](doc/HISTORY.md), its open items in the roadmap, and its reasons in a record.

## Design

Design is settled before code, one decision at a time, and each decision becomes a record in
[`doc/adr/`](doc/adr/). This section states the root decisions, with the records that argue them.

**The site is at the root of a circuits project, and reads its circuits where they are** (ADR 0001).
ratsnest's commands and skill work here as in any circuits project, and touch none of the site's
files.

**`circuits.json` says which circuits the site shows, in what order, and what made their pages**
(ADR 0005). The owner writes each entry's `circuit` (a file in `circuits/`, without `.ts`) and
`thumbnail`; `bun run pages` writes its `generated`, the circuit file's SHA-1 and the ratsnest
version. A circuit not listed is a draft.

**The pages are tracked in `pages/`, and only stale ones are made again** (ADR 0006): four per
circuit, `dark` and `light`, `en` and `fr`, all at 90° (ADR 0007). `bun run pages` makes them with
the installed `rnest`, which must be `ratsnest.json`'s version. `bun run test` fails when a page is
missing or extra, or when a circuit file's SHA-1 or `ratsnest.json` no longer matches `generated`.
**After changing a circuit or running `rnest update`, run `bun run pages`.** Netlify never runs
ratsnest.

**English and French, the language in the path; the theme on the device, dark first** (ADR 0008,
ADR 0009). `/` and `/circuits/<file>` are English, `/fr` and `/fr/circuits/<file>` French. Every word
is in a typed table per language in `src/language/`. The theme is `rnest-theme` in `localStorage`,
set on `<html data-theme>`.

**The home page is a heading, a line, a search box and the cards** (ADR 0016, ADR 0023): the box
keeps the cards whose name, in the page's language, holds every word typed, and the words in the
address as `?q=`. Each card is a picture drawn by hand in scratchpi's style (ADR 0010), inlined so
the theme colours it, the circuit's name, and under it the board it starts from (ADR 0024). No
tooltip.
**A circuit's page is its ratsnest page in an iframe filling the window under the bar**, its scroll
kept across a switch (ADR 0011).

**Bun does everything, with no Node** (ADR 0002): the development server, the build and the tests.
Solid 2 is compiled by its own compiler through `solid-plugin.ts` (ADR 0003), and styled with
Tailwind 4 and scratchpi's tokens (ADR 0004). Icons are Phosphor's paths, copied (ADR 0012); the
font is ratsnest's Nunito, every character the site writes checked against it (ADR 0013).

**Netlify, `rnest.bulla.io`, from `develop`** (ADR 0014). MIT, with `pages/` CC BY-SA 4.0 and the
other exceptions in `ATTRIBUTION.md` (ADR 0015).

**Start here:**

- [`doc/ROADMAP.md`](doc/ROADMAP.md): what is next, and everything still open.
- [`doc/HISTORY.md`](doc/HISTORY.md): every milestone's checklist and the Log.
- [`doc/adr/`](doc/adr/): why the site is what it is, one decision per record.

## Stack

Ask before adding anything not in this table. Every version is pinned exactly, with no caret.

| Layer           | Choice                                                                                         |
| --------------- | ---------------------------------------------------------------------------------------------- |
| Runtime         | Bun `1.4.5`, and nothing else: install, development server, build, tests (ADR 0002)            |
| UI              | `solid-js` `2.0.4`, `@solidjs/web` `2.0.4`, compiled by `@solidjs/compiler` `2.0.3` (ADR 0003) |
| Routing         | `@solidjs/router` `2.0.1`                                                                      |
| Styling         | Tailwind `4.3.5` through `bun-plugin-tailwind` `0.1.2`, tokens in `tokens.css` (ADR 0004)      |
| Tests           | `bun test --conditions browser`, jsdom `31.0.1`, `fontkit` `3.0.0` for the font's test         |
| Lint and format | Biome `2.6.9`                                                                                  |
| Language        | TypeScript `7.0.2`, checked with `tsc --noEmit`                                                |
| Pages           | ratsnest, at the version in `ratsnest.json`, run by `bun run pages` only (ADR 0006)            |
| Hosting         | Netlify (ADR 0014)                                                                             |

## Commands

| Task                        | Command                                 |
| --------------------------- | --------------------------------------- |
| Install                     | `bun install`                           |
| Serve while working         | `bun run dev`                           |
| Build into `dist/`          | `bun run build`, which typechecks first |
| Test                        | `bun run test`                          |
| Lint                        | `bun run lint`, `bun run format` fixes  |
| Typecheck                   | `bun run typecheck`                     |
| Make missing or stale pages | `bun run pages`                         |
| Check the circuits          | `rnest check`                           |

Say `bun run test`, never `bun test` alone: the script passes `--conditions browser`, without which
Solid's server build is loaded and the first render fails.

## Layout

```
.
├── circuits/            The owner's circuits, ratsnest's format: `rnest check` and the `circuit`
│                        skill's, and Biome's to leave alone
├── circuits.json        The circuits the site shows, in order, their pictures, and what made their
│                        pages (ADR 0005)
├── pages/               Each listed circuit's four pages, made by `bun run pages` only, tracked
│                        (ADR 0006), CC BY-SA 4.0
├── thumbnails/          The cards' pictures, drawn by hand in scratchpi's style, tokens only
│                        (ADR 0010)
├── fonts/               ratsnest's Nunito, and its licence (ADR 0013)
├── index.html           The one page Bun builds, which sets the theme before it draws (ADR 0009)
├── scripts/             The repository's own tools, and their tests
│   ├── solid-plugin.ts    Solid's compiler as a Bun plugin (ADR 0003)
│   ├── dev.ts, build.ts   The development server and the build (ADR 0002)
│   ├── test-setup.ts      The compiler and a jsdom window, before every test
│   ├── manifest.ts        `circuits.json` read, each circuit's SHA-1, its pages and their freshness
│   ├── pages.ts           `bun run pages`: the missing and stale pages made, the rest removed
│   └── site.ts            The macro the site is bundled with: names and pictures, no circuit file
├── src/
│   ├── App.tsx            The routes, in English and under `/fr`, and the bar over every page
│   ├── circuits.ts        The circuits, as the macro hands them to the browser
│   ├── language/          The two languages, their paths and their words (ADR 0008), and the
│   │                      font's test (ADR 0013)
│   ├── pages/             The home page and its search (ADR 0023), a circuit's page and its
│   │                      frame, the place kept across a switch (ADR 0011), the About page and
│   │                      its credits (ADR 0022), and an address that is no page
│   ├── styles/            `tokens.css`, the only file with a colour, and its tests (ADR 0004)
│   └── ui/                The bar, Ernest, the language menu and its flags, the theme and its
│                          switch, the icons (ADR 0012, ADR 0019 to ADR 0021)
├── .ratsnest/           ratsnest's `Circuit` type, written by `rnest init` and `rnest update`
├── .claude/skills/      The `circuit` skill, ratsnest's, replaced by `rnest update`
├── ratsnest.json        The ratsnest the project expects
├── ARTIFACTS.md         The pages published as Artifacts, written by the `circuit` skill
├── netlify.toml         Netlify's build (ADR 0014), and doc/DEPLOY.md for what it cannot hold
├── doc/                 The roadmap, the history, the deploy's runbook, and the records
└── LICENSE, ATTRIBUTION.md  MIT, and the exceptions by folder (ADR 0015)
```

## Conventions

- `develop` is the default and only long-lived branch. Branch all work off `develop`, and open pull
  requests against `develop`. Never commit directly to it.
- Keep commits scoped to one logical change with an imperative subject line.
- Any PR that completes roadmap work updates `doc/ROADMAP.md` in the same PR: its checklist moves to
  `doc/HISTORY.md`, with a line in the roadmap's **Done** and an entry in the Log.
- `tokens.css` is the only file that writes a colour, and a test says so (ADR 0004).
- A circuit file only declares, and says nothing about how the site shows it (ratsnest's ADR 0006).
  Its order, its picture and its pages' freshness are in `circuits.json`.

## Decisions

**Every architectural decision is a record in [`doc/adr/`](doc/adr/), one per decision.**
[`doc/adr/README.md`](doc/adr/README.md) has the practice and the index. Write the record when the
decision is made; one decision per record; never rewrite one in place, but supersede or amend it;
record the rejected options; say what it costs; number sequentially. A change that wants to
contradict a record stops and becomes its own record first.

## Notes for Claude

A trap goes here once someone has fallen into it: what happened, why, and where the code now guards
against it.

- **A Solid compiler from another commit than its runtime attaches no event handler**, and renders
  correct markup with no error (scratchpi's notes). `solid-js`, `@solidjs/web` and
  `@solidjs/compiler` move together, to versions whose `gitHead` on npm is the same commit.
- **`pages/` is the site's.** The `circuit` skill also writes pages there when it publishes an
  Artifact; any page no entry of `circuits.json` asks for fails the tests until it is removed.
- **Biome leaves `circuits/` and `ARTIFACTS.md` alone** (`biome.json`). ratsnest's printer writes a
  circuit file in its own style when `rnest update` migrates it, and the `circuit` skill writes
  `ARTIFACTS.md`; Biome reformatted both on the first `bun run format`, and the two would have undone
  each other on every update. A circuit reformatted is also a new SHA-1, and stale pages.
- **Bun's bundler inlines Nunito into the stylesheet**, as a `data:` address, so the 44 KB font is
  about 58 KB of the CSS. It arrives with the styles, so nothing swaps; a smaller stylesheet would
  mean serving the font as a file of its own.
- **A Bun macro run by the bundler has no `require`.** `scripts/site.ts`, which `src/circuits.ts`
  imports `with { type: "macro" }`, worked under `bun test` and failed in the build and the
  development server with only `cannot coerce Exception (JSType(0)) to Bun's AST`. It loads each
  circuit file with `import.meta.require`, which both have. To see a macro's real error, catch it
  and return the message as a string.
- **Solid 2's `For` hands each item as it is**, not as an accessor, unless it is `keyed` by a
  function or `keyed={false}`.
- **A prop written `appearance={createTheme()}` is a getter**, so every read of it calls
  `createTheme()` again. A test that mounted the app that way gave the bar one theme and the
  circuit's frame another, and the frame never followed the switch. Make the object first, then
  hand it in, as `src/App.test.tsx` does.
- **A circuit's page keeps its place as a share of its height**, in `src/pages/place.ts`, written as
  the reader scrolls rather than read on the way out: a language switch is another route, and the
  frame it leaves is gone before anything could ask it.
