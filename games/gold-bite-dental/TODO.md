# Gold Bite Dental - TODO

Shared task list for any agent (or person) working on this game. Keep it current: tick items off, add new ones, note the date and what you changed. Read `DESIGN.md` (decision log) and `tests/README.md` first.

Rules of the road
- Do not remove or merge anything the kids use (X-ray stays its own tool) without asking the owner first.
- Single file `index.html`, no build, no image assets. Logical canvas 480x270.
- Run every suite in `tests/` before committing (`cd tests && for f in *.cjs; do node $f /some/outdir; done`).
- Branch: `claude/optimistic-maxwell-ven36y`. No pull requests unless asked.

## Now
- [x] Key screen tidy (2026-12-18): title/subtitle no longer collide, labels and swatches centred on their pills, pills kept inside the panel, "Tap anywhere to close" clear of the border.
- [x] Grinch/Rudolph portrait art clipped to the portrait frame (the body spilled out of it).
- [ ] Re-check the Key on a real phone (home-bar overlay at the bottom edge; consider a bottom safe-area margin).

## Design system update (planned, not started)
Goal: one consistent look across every screen. Do these in order.
- [ ] 1. Audit: screenshot every screen (title, play, drawers, Key, Menu, Nurse bar, magnifier card, X-ray, result, bill) at 960x540 and a phone size; list inconsistencies in `DESIGN.md`.
- [ ] 2. Tokens: pull colours, spacing (4px grid), radii, shadows and font sizes into one `const UI={...}` block; replace hard-coded hex values and magic numbers in draw code.
- [ ] 3. Type scale: fix the set of sizes/weights (title, heading, body, caption, button). No ad-hoc sizes.
- [ ] 4. Components: one `panel()`, `pill()`, `chip()`, `softBtn()`, `row()` helper each with defined padding and states (normal, pressed, disabled).
- [ ] 5. Icons: one size grid (13/16/20) and consistent outlines for tool, problem swatch and tooth icons.
- [ ] 6. Touch targets: nothing interactive under ~44px at phone size; keep the forgiving hit areas.
- [ ] 7. Motion/sound: consistent timings for drawers, toasts and rewards.
- [ ] 8. Rebuild each screen on the new components, one at a time, screenshot before/after, run tests.
- [ ] 9. Write the final system into `DESIGN.md` (tokens table, component list, do/don't).

## Game backlog / ideas
- [ ] Show stuck sweets (jams) in the X-ray and magnifier card.
- [ ] More frequent Christmas patients while `XMAS` is on; turn `XMAS` off after the holidays (`const XMAS` near `PERSONAS`).
- [ ] Thicker Grinch grin and cleaner Rudolph antlers at portrait size.
- [ ] Test floss/tweezers by touch on a real device.
- [ ] A test for each Christmas persona's portrait and stage extras.

## Freshwater Dental Clinic rebrand (mock-up stage, game not changed)
- [x] Mock-up in `mockups/freshwater/` (playable, T toggles old/new look).
- [ ] Owner to review the mock-up and pick: name, palette tweaks, lake scene.
- [ ] If approved: put the palette in the design-system tokens, rename the game, build the lake title scene into `index.html`, keep a backup tag of the current look first.
