# Roadmap

What is left to do, and what comes next. What was built, and how it went, is in
[`HISTORY.md`](HISTORY.md); why each thing is the way it is, in [`adr/`](adr/).

**How to keep it.** Work in flight goes under **Next** as a checklist. When it lands, the checklist
moves to `HISTORY.md` under a heading of its own, a line goes into **Done** below, the Log in
`HISTORY.md` gets an entry, and whatever it leaves open is sorted into the sections here. A judgement
the owner has to make goes in **Open points**, and comes out once they sign it off.

## Next

### M1: Frame

- [ ] Bun, Solid 2 and its compiler's plugin, Tailwind 4, Biome and TypeScript, pinned exactly
      (ADR 0002 to ADR 0004)
- [ ] An app that `bun run dev` serves and `bun run build` builds, and a first test that clicks
- [ ] `tokens.css`, cut from scratchpi's, and the test that no other file writes a colour
- [ ] `netlify.toml` and `doc/DEPLOY.md` (ADR 0014)
- [ ] `LICENSE` and `ATTRIBUTION.md` (ADR 0015)

### M2: Pages

- [ ] `circuits.json` listing the two circuits (ADR 0005)
- [ ] `bun run pages`, making only what is missing or stale (ADR 0006)
- [ ] The tests that hold the set of pages and their freshness, without ratsnest
- [ ] `pages/` tracked, the pages no entry asks for removed

### M3: Home

- [ ] The bar: Ernest, the language and the theme (ADR 0008, ADR 0009, ADR 0017)
- [ ] The cards, in `circuits.json`'s order, with pictures adapted from scratchpi's (ADR 0010,
      ADR 0016)
- [ ] Nunito, and the test of every character the site writes (ADR 0013)
- [ ] The icons (ADR 0012)

### M4: Circuit

- [ ] A circuit's page in an iframe filling the window, the way back in the bar (ADR 0011)
- [ ] The scroll kept across a switch of language or theme
- [ ] The README rewritten for the site and the project

## Open points

- **The Netlify site and the domain**: the owner's two manual steps in `doc/DEPLOY.md`.

## Backlog

- **Sections on the home page**, past about thirty circuits (ADR 0016)
- **Russian**, a third language (ADR 0008)
- **An orientation per circuit**, if one comes to look better turned (ADR 0007)

## Done

One line per milestone. Its checklist and the paragraph that summed it up are in
[`HISTORY.md`](HISTORY.md), under the same name.

- **M0: Design**, 2026-11-30: the site argued by interview, seventeen records
