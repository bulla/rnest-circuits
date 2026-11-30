# ADR 0005: List the circuits the site shows, in order, in `circuits.json`

**Status:** Accepted · 2026-11-30

## Context

The owner plans forty to fifty circuits, wants them shown in an order of their choosing, and wants to
know, without making anything, whether a circuit's pages are older than the circuit or than the
ratsnest they were made with (ADR 0006). `circuits/` has no order, and a circuit file may say
nothing about how it is shown (ratsnest's ADR 0006 and ADR 0007).

## Decision

**`circuits.json`, at the root, lists the circuits the site shows, in the order it shows them**:

```json
{
  "orientation": 90,
  "circuits": [
    {
      "circuit": "rgb-buttons",
      "thumbnail": "thumbnails/rgb-buttons.svg",
      "generated": { "sha1": "…", "ratsnest": "0.2.0" }
    }
  ]
}
```

- **`circuit`** is a file in `circuits/`, named without `.ts`, and is the circuit's address on the
  site (ADR 0008). **`thumbnail`** is its card's picture (ADR 0010), which two circuits may share.
  The owner writes both, and the order of the entries is the order of the cards.
- **`generated`** says what the circuit's pages were made from: the SHA-1 of the circuit file's
  bytes, and the ratsnest version that made them. `bun run pages` writes it, and nothing else does.
- **`orientation`** is the one orientation every page is made at (ADR 0007).

A circuit file the manifest does not list is a draft: it is checked by `rnest check` like any other,
and the site neither shows it nor makes its pages.

**A circuit's name and description come from its file**, read by the build, never repeated in the
manifest. The build imports each listed circuit file, which only declares (ratsnest's ADR 0006), and
takes its English and French name.

## Considered options

- **A manifest the owner orders, with what made the pages beside each entry**: chosen. The owner
  proposed it: the order is theirs, and a stale page is found by hashing one file and reading one
  version.
- **Every file in `circuits/`, in alphabetical order**: rejected. It has no order the owner chose,
  and no place for a draft.
- **The order in a field of the circuit file**: rejected. A circuit says nothing about how it is
  shown, and ratsnest's check would refuse the field.
- **A combined hash of the circuit and the version**: rejected. Kept apart, the two say why a page is
  stale, an edited circuit or a new ratsnest, and a new ratsnest shows as one value changed on every
  entry.
- **`manifest.json` or `site.json`**: `manifest.json` is a web app manifest's usual name, and the
  owner chose `circuits.json`.

## Consequences

- **The owner writes two fields and the script one**, in one file. `bun run pages` rewrites the file
  with its entries in the order it found them and every field the owner wrote kept, so an edit by
  hand and a run of the script never fight, but a run while the file is being edited by hand does.
- **SHA-1 is a fingerprint here, not a defence**: nobody forges a circuit file to match a stale page.
- **A circuit renamed is a new address and a new entry.** Its old pages go, its new ones are made,
  and a link to the old address finds nothing.
- **The build runs every listed circuit file**, as a module. They only declare, so running one is
  reading it, but a circuit file that broke ratsnest's declarative rule would run here.
