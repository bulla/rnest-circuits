# ADR 0002: Build, serve and test the site with Bun alone

**Status:** Accepted · 2026-11-30

## Context

The owner wants no Node: Bun is the runtime for everything, as it is in ratsnest (its ADR 0009).
scratchpi, the model for this site, runs Vite and Vitest on Bun. Bun 1.4.5 has its own bundler
(`Bun.build`), a development server that takes an HTML file as a route and bundles what it links,
and a test runner. ratsnest's ADR 0008 tried Solid 2 on Bun's bundler before deciding against a
framework for its engine, and found it worked.

## Decision

**Bun 1.4.5 does everything**: it installs, serves the site while it is worked on (`bun run dev`, a
`Bun.serve` whose routes are `index.html`), builds it (`bun run build`, `Bun.build` from
`index.html` into `dist/`), and tests it (`bun run test`, `bun test` with jsdom). No Vite, no
Vitest, no Node. Every command is `bun run <script>`, and every version in `package.json` is pinned
exactly, with no caret.

Biome lints and formats, and TypeScript checks the types, as in ratsnest.

## Considered options

- **Bun's own server, bundler and runner**: chosen. One tool, already pinned in ratsnest, and the
  owner asked for it. A trial on 2026-11-30 built Solid 2.0.4 and Tailwind 4.3.5 with it, served
  them in development, and passed a click test in jsdom and in Chromium.
- **Vite and Vitest run on Bun, as scratchpi does**: rejected. Vite and its Solid plugin are three
  more dependencies with their own version rules, and Vite's own tooling still expects Node in
  places. scratchpi's notes are full of what Vite does to a module that Bun alone would not.
- **Vite for the build, Bun for the tests**: rejected. Two bundlers that resolve a module
  differently would test a build that never ships.

## Consequences

- **Plugins are set in two places**: `bunfig.toml` for the development server (`[serve.static]`)
  and the test runner's preload, and `build.ts` for the build. Both name the same two plugins,
  Solid's (ADR 0003) and Tailwind's (ADR 0004).
- **`bun test` must run with `--conditions browser`.** Bun resolves a package as a server would, and
  Solid hands a server its server build, whose first client-only call fails. `bun run test` passes
  it; `bun test` alone does not, so the docs say `bun run test`.
- **Bun's development server is younger than Vite's.** Its hot reload and its error overlay are
  Bun's, and something Vite does that it does not is a thing the site goes without.
- **Netlify needs `BUN_VERSION`** in `netlify.toml` (ADR 0014), the version said twice, as
  scratchpi says it.
