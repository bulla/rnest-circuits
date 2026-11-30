# ADR 0003: Compile Solid 2 with its own compiler, through a Bun plugin

**Status:** Accepted · 2026-11-30

## Context

The site changes after it is made: the language and theme switch it, and the cards and the circuit
page are routes. That is the condition ratsnest's ADR 0008 set for bringing in Solid 2, which the
owner wants here.

Solid 2's JSX is compiled by `@solidjs/compiler`, whose `transform()` is its supported interface.
Since 2.0.0, `solid-js`, `@solidjs/web` and the compiler are versioned on their own, and scratchpi
found that a compiler from another commit than the runtime renders correct markup and attaches no
event handler, with no error.

## Decision

**`solid-js` 2.0.4 and `@solidjs/web` 2.0.4, compiled by `@solidjs/compiler` 2.0.3**, all three
published from commit `5420b4a` (their `gitHead` on npm), with `@solidjs/router` 2.0.1 for the
routes. A plugin of a few lines, `solid-plugin.ts`, calls `transform()` on every `.tsx` file and
hands the result to Bun as TSX, and the development server, the build and the tests all load it.

The three are moved together, to versions from one commit, and the site's first test is a click.

## Considered options

- **The compiler through a plugin of our own**: chosen. It is the compiler's documented use, and
  the plugin is small enough to read whole.
- **`@solidjs/babel-plugin`**: rejected. It is the compiler's fallback, and it brings Babel to do
  what the native compiler does.
- **`@solidjs/vite-plugin`**: rejected with Vite (ADR 0002).

## Consequences

- **A mismatch fails silently.** Before moving any of the three, read their `gitHead`s, and if
  clicks stop working after a move, check the three versions before anything else.
- **The compiler is a native module**, one binary per platform installed as an optional
  dependency, with a WebAssembly fallback. A platform it has no binary for builds slower, not
  differently.
- **Solid 2 settles on a microtask.** A test that sets a signal calls `flush()` before it looks, as
  scratchpi's notes say.
