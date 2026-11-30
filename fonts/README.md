# Fonts

The site is set in Nunito 3.602, by the Nunito Project Authors (ADR 0013). Nunito is under the SIL
Open Font License 1.1, in [`OFL.txt`](OFL.txt), which goes wherever this file goes.

`nunito-latin.woff2` is ratsnest's own file, copied from its `fonts/`: a variable font with every
weight from 200 to 1000, cut by Google Fonts' subsetter to Basic Latin, Latin-1,
`Œ œ ‘ ’ “ ” … – − Ω` and the thin space. ratsnest's `fonts/README.md` holds the address that made
it.

A character the site writes that this file lacks fails `src/language/font.test.ts`. To add one, add
it to ratsnest's `scripts/fonts.ts`, run `bun run fonts` there, and copy the new file here.
