# ADR 0001: Build the site at the root of the circuits project

**Status:** Accepted · 2026-11-30

## Context

`rnest-circuits` is a ratsnest circuits project (ratsnest's ADR 0014): a `ratsnest.json` naming the
version it expects, its circuits in `circuits/`, the `Circuit` type in `.ratsnest/`, and the
`circuit` skill in `.claude/skills/`. `rnest check`, `rnest generate` and `rnest update` run from
its root.

The owner wants a website that is the home of these circuits: a page listing them, and each one's
wiring page, in the reader's language and theme. ratsnest's own roadmap had a site of its own under
_Later_, on GitHub Pages; this is that site, kept beside the circuits rather than in ratsnest.

## Decision

**The site lives at the root of `rnest-circuits`**, beside `circuits/`, `ratsnest.json` and
`.ratsnest/`, in no subfolder. It reads the circuits where they are and never copies one. The
repository stays a circuits project: everything ratsnest's commands and skill do here, they still
do.

## Considered options

- **The site at the root, reading `circuits/`**: chosen, by the owner. One repository, one folder,
  and a circuit added through the skill is a circuit the site can list.
- **The site in a subfolder, `ratsnest-frontend/`, reading `../circuits/`**: first proposed, and
  turned down by the owner. It keeps the site's files apart, at the price of a second
  `package.json`, `tsconfig.json` and set of commands one folder down from the circuits they serve.
- **The circuits moved into the site's folder**: rejected. It would make the website the circuits
  project, and leave the root a project with nothing in it.
- **The site in ratsnest's own repository**: rejected. ratsnest is a builder and holds only its
  examples (its ADR 0014); the circuits a site shows are a project's.

## Consequences

- **One `tsconfig.json` covers both** the circuits and the site, and one `package.json` holds the
  site's dependencies. The circuits import only `ratsnest`'s type, through the path the project
  already maps, so the site's dependencies never reach them.
- **`rnest update` and the site share the root.** `update` rewrites `ratsnest.json`, the circuits
  and `.ratsnest/`, and replaces the skill. It touches nothing of the site's, and the site touches
  none of those.
- **The README is the site's and the project's at once**, and says how to work on each.
