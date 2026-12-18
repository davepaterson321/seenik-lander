# Freshwater Dental Clinic - colour and lake mock-up

A separate, playable copy of the game with a trial look. The real game (`../../index.html`) is untouched.

- Open `index.html`; press **T** to flip between the new look and the current one.
- New: lake title scene with music from the first tap, clean white-blue panels instead of cream, violet-tinted blue instead of purple, aqua/teal accents instead of yellow, soft coral for warnings.
- How it works: a theme layer in the script remaps UI colours drawn on the main canvas (patients, teeth and problem swatches keep their real colours). Nothing in the game logic changed.
- `shots/` has screenshots of title, Key, play, tool drawer, Nurse and result.
- To adopt it for real, move the palette into shared tokens (see `../../TODO.md`, design system plan) rather than shipping the remap layer.
