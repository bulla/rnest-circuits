# ADR 0020: Choose the language from a menu, each marked by its flag

**Status:** Accepted · 2026-12-06 · Amends ADR-0008 (the switch to the other language)

## Context

The bar had a link to the other language, the translate icon and its code, `FR` or `EN` (ADR 0008).
The owner wants the bar to show the flag of the language in force, and a dropdown that offers
_Français_ and _English_, each with its flag before its name.

## Decision

**The language is chosen from a menu in the bar.** Its button shows the flag of the path's language
and a caret, and is named, to a screen reader, by the language in force. It opens a list of the
languages, _Français_ then _English_ as the owner ordered them, each its flag then its name in its
own language, each a link to the same page in that language (ADR 0008). The one in force is marked
`aria-current` and in the accent colour.

The menu is a disclosure, a button with `aria-expanded` over a list of links, and not an ARIA
`menu`: it holds links, as a site's navigation does. It closes on a choice, on Escape (focus going
back to its button), on a click outside it and when focus leaves it.

**English is marked by the Union Jack and French by the tricolour.** Both are drawn here, in
`src/ui/Flag.tsx`, each colour a token in `tokens.css` (ADR 0004), the same in both themes, as the
board's colours are.

## Considered options

- **A menu of flags and names**: chosen, by the owner. The flag is read at a glance, and the name
  beside it says what it stands for.
- **The link to the other language, as built in M3**: replaced. With two languages it was one click,
  and the menu is two; it said what the reader could switch to, not what they were reading.
- **Flags alone, no names**: rejected. A flag names a country, and a language is not one.
- **Emoji flags**: rejected, as ADR 0012 rejected emoji. Windows draws no flag emoji at all, only the
  two letters.
- **Phosphor's icons**: there are no flags among them, and an icon in `currentColor` cannot be a
  flag.
- **The Stars and Stripes for English**: rejected. Its fifty stars do not read at 14 px, and the
  owner's pages are written in British English.

## Consequences

- **A flag names a country, not a language.** A reader from Quebec or Belgium sees France's flag on
  their own language, and one from the United States sees the United Kingdom's. The name is written
  beside each flag in the menu, and the button's name says the language, so the flag is never all a
  reader has.
- **The flags are drawn, not copied as icons**: they are not in `icons.ts`, whose test holds every
  icon to `currentColor`, and their colours are tokens that the dark scale leaves alone, as a test
  says.
- **Changing the language is two clicks**, where it was one.
- **Amends ADR 0008**, whose switch went to the other language: it now goes to any of them. The rest
  of ADR 0008, the language in the path, stands.
- **A third language**, Russian in the Backlog, is a line in the menu and a flag of its own.
