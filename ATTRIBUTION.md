# Attribution

This repository's own work, the circuits in `circuits/`, the site's code and the pictures in
`thumbnails/`, is under the MIT licence, in [`LICENSE`](LICENSE), with the exceptions below
(ADR 0015). The licence follows the folder: a file moved out of one of these takes its licence with
it.

## The wiring pages, in `pages/`

Every page in [`pages/`](pages/) is made by [ratsnest](https://github.com/bulla/ratsnest) from a
circuit here, and its drawing of the Pico and the breadboard is an **adaptation of the Raspberry Pi
Pico 2 W pinout**, Figure 2 of the _Raspberry Pi Pico 2 W Datasheet_, © Raspberry Pi Ltd. ratsnest's
own `ATTRIBUTION.md` says what was changed. On a circuit's page with a Raspberry Pi Zero 2 W, the Zero is ratsnest's own drawing,
from the dimensions in Raspberry Pi's mechanical drawing of the board, nothing traced or copied from
it, under the same licence.

- **Licence:** [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/)
  (CC BY-SA 4.0)

Every page says so in its own footer, and is shared under the same licence. The site shows each page
whole, footer included, in a frame of its own (ADR 0011).

## Icons

The icons in [`src/ui/icons.ts`](src/ui/icons.ts) are [Phosphor Icons](https://phosphoricons.com),
in the _fill_ weight, by Phosphor Icons and contributors (ADR 0012).

- **Licence:** [MIT](https://github.com/phosphor-icons/homepage/blob/master/LICENSE)

The paths are copied rather than taken as a dependency, so this notice travels with the copy.

## The theme switch

The theme switch in the bar, [`src/ui/ThemeSwitch.tsx`](src/ui/ThemeSwitch.tsx) and
[`src/ui/theme-switch.css`](src/ui/theme-switch.css), is adapted from
[_jolly-chicken-91_](https://uiverse.io/RiccardoRapelli/jolly-chicken-91) on Uiverse.io, by
RiccardoRapelli (Riccardo Rapelli) (ADR 0025).

- **Licence:** MIT, Copyright (c) RiccardoRapelli (Riccardo Rapelli)

Both files carry the credit at their top.

## Nunito, in `fonts/`

The site is set in Nunito 3.602, by the Nunito Project Authors, from ratsnest's own file
(ADR 0013).

- **Licence:** [SIL Open Font License 1.1](fonts/OFL.txt), which goes wherever the font goes

## The cards' pictures

The pictures in `thumbnails/` are drawn after scratchpi's circuit tiles (`bulla/scratchpi`), the
same owner's work, and come under this repository's MIT licence (ADR 0010). Seven are those tiles
themselves, for scratchpi's seven circuits.

## ratsnest's examples

Twenty-three of the circuits in `circuits/` are copies of ratsnest's examples, under ratsnest's MIT
licence, held by the same owner; each file's first line names the one it was copied from.

## Ernest

Ernest, the site's mark in the bar and the picture at the top of the About page, is ratsnest's
mascot, from its `doc/ernest.webp`: [`src/ui/ernest.webp`](src/ui/ernest.webp), cut small for the bar
(ADR 0017), and [`src/pages/ernest.webp`](src/pages/ernest.webp), as ratsnest has it (ADR 0022).

He is a photo of **Baby**, a pet rat, taken by Maaique: a still from her video _Baby eating
spaghetti_ (2015), in which the spaghetti in his paws became, for ratsnest, a bundle of jumper wires.

- **Source:** <https://www.youtube.com/watch?v=bQ1nR-mf-qI>, on her YouTube channel,
  <https://www.youtube.com/@maaique>
- **Copyright:** Maaique
- **Licence:** none published. The photo is not under this repository's MIT licence, and is not
  this repository's to license.

The About page gives the same credits as this file, the Pico's drawing first (ADR 0022).
