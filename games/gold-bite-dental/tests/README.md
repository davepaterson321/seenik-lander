# Headless tests (Playwright)

Ad-hoc scripts, run with `node tests/<file>.cjs [outdir]` (`.cjs` because the repo's package.json is ESM). Playwright + Chromium
must be available. They drive the game through real pointer events and the `window.__g` debug hooks (see DESIGN.md).
Screenshots go to the optional `outdir` argument (default: the Claude scratchpad path hard-coded in each script).

| File | Checks |
|---|---|
| smoke.cjs | Loads, no page errors, title -> play, screenshots |
| flow.cjs | Open both drawers, brush, rinse, drill, fill, pliers pull, fit gold tooth, gem, DONE -> result -> next patient |
| tools2.cjs | Tab dragging, whitening, braces, tweezers, crown, upper-row pliers, fang fit, healthy-drill ouch (PASS/FAIL lines) |
| rules.cjs | Touch input (mobile emulation), perfect-play scoring (expects ~100 / 3 stars / thumbs up; includes final rinse) |
| magnifier.cjs | KEY overlay, magnifier lens + diagnosis (slime, web, plaque, tartar, cavity, rot, chip), screenshots |
| showcase.cjs | Fills the mouth with every tooth kind for a visual check |
| rules2.cjs | Patience hearts, pulled-good-tooth penalty, picky/artsy traits, final rinse, nurse panel, menu + music toggle, walk-out |

- `hidden.cjs` – toothache visits: hidden decay/abscess generation, X-ray discovery, drill/fill and pull rules, ache wish.
- `shade.cjs` – shade guide, shade picker, matching/penalty rules.
- `mouthwash.cjs` – pain meter and the mouthwash rinse.
- `floss.cjs` - stuck sweets and floss: spawning, tweezers vs deep gunk, flossing, scoring, neighbour pulled.
