# ADR 0021: Show the theme in force on its switch

**Status:** Accepted · 2026-12-06

## Context

The theme's switch in the bar (ADR 0009) showed what it switched to: a sun while the site was dark,
a moon while it was light. The owner wants it consistent with the language's menu, which now shows
the language in force (ADR 0020): a moon while the site is dark, which a click turns to a sun, and
the site light.

## Decision

**The theme's switch shows the theme in force**: a moon while the site is dark, a sun while it is
light. A click switches the theme, and the icon with it. Its name, to a screen reader, says both,
the theme in force and the one a click gives: _Dark theme, switch to light_.

## Considered options

- **The theme in force**: chosen, by the owner. Both of the bar's controls then say the state the
  site is in, the flag and the moon alike.
- **The theme a click gives**, as built in M3: replaced. It is a common convention, and it read the
  other way from the language's flag.
- **Both icons, the one in force picked out**: rejected. Two icons in the bar's corner for one
  choice, and less room on a phone.

## Consequences

- **A reader used to the other convention may click the moon expecting dark.** The click does
  nothing worse than switch, and a second click puts it back.
- **The button's name is longer**, since it says the state and the action, so that a screen reader
  does not hear "Dark theme" and take it for what a click does.
