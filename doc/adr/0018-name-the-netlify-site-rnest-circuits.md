# ADR 0018: Name the Netlify site `rnest-circuits`

**Status:** Accepted · 2026-11-30 · Amends ADR-0014 (the Netlify site's name)

## Context

ADR 0014 named the Netlify site `rnest`, so that Netlify's own address for it would be
`rnest.netlify.app`, the address `netlify.toml` redirects to `rnest.bulla.io` and Cloudflare's
record points at. When the owner created the site, the name `rnest` was already taken on Netlify.

## Decision

**The Netlify site is `rnest-circuits`**, after the repository, and Netlify's own address for it is
`rnest-circuits.netlify.app`. `netlify.toml` redirects that address to `rnest.bulla.io`, and the
`rnest` record in Cloudflare points at it. Everything else in ADR 0014 stands: Netlify,
`rnest.bulla.io`, `develop`.

## Considered options

- **`rnest-circuits`**: chosen, by the owner. It is the repository's name, and free.
- **`rnest`**: ADR 0014's, and taken by someone else.

## Consequences

- **The site's own address is not the domain's first word**, so the redirect's host and the
  Cloudflare record's target say `rnest-circuits`, and the domain `rnest`. `doc/DEPLOY.md` says
  which is which.
- **Deploy previews are at `deploy-preview-<n>--rnest-circuits.netlify.app`**, which the redirect,
  matching its host exactly, leaves alone.
