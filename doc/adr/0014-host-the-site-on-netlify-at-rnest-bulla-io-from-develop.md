# ADR 0014: Host the site on Netlify, at rnest.bulla.io, from `develop`

**Status:** Accepted · 2026-11-30 · Amended by ADR-0018 (the Netlify site is named `rnest-circuits`)

## Context

The site is static: one HTML file and its bundle, the pages and the pictures (ADR 0002, ADR 0006).
scratchpi is on Netlify at `scratchpi.bulla.io`, its build in `netlify.toml`, its domain in Netlify's
dashboard and Cloudflare's records, written up in its `doc/DEPLOY.md`. ratsnest's roadmap had
thought of GitHub Pages for its site.

## Decision

**Netlify, a site named `rnest`, served at `rnest.bulla.io`, deployed from `develop`**, with a
deploy preview for every pull request. `netlify.toml` holds the build (`bun run build` into `dist/`,
with `BUN_VERSION`), a year's cache on hashed assets, a 404 for a missing asset rather than the app,
the app for every other path, and a redirect from `rnest.netlify.app` to `rnest.bulla.io`.
`doc/DEPLOY.md` is the runbook for what the repository cannot hold.

`develop` is the default branch and the only long-lived one, renamed from `main` on 2026-11-30, as in
ratsnest and scratchpi.

## Considered options

- **Netlify, as scratchpi is**: chosen, by the owner. Deploy previews on pull requests, and a path
  already walked once.
- **GitHub Pages**: rejected. No deploy previews, and a workflow to build with.
- **Cloudflare Pages**: rejected. The domain's records are already in Cloudflare, but a second way of
  deploying for one owner's two sites.

## Consequences

- **The domain is two manual steps**, a name in Netlify's dashboard and a record in Cloudflare's, in
  `doc/DEPLOY.md`.
- **Netlify runs `bun run build` and nothing else**: no lint and no test. `bun run build` typechecks
  first, so a type error fails a deploy, and the tests run where the work is done.
- **`BUN_VERSION` repeats `package.json`'s Bun**, and a test fails when the two differ.
