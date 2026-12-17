# Headless tests (Playwright)

Ad-hoc scripts, run with `node tests/<file>.cjs` (`.cjs` because the repo's package.json is ESM) (Playwright + Chromium must be available).
They drive the game through `window.__g` debug hooks (see DESIGN.md) and print results; they are not a CI suite.

| File | Checks |
|---|---|
| t26.cjs | Row counts / reachability of every house across levels 1-4 |
| t30.cjs | Title -> select -> play, pause menu, quit/restart confirm flows by mouse |
| t33.cjs, t38.cjs, t39.cjs | Willie + player speed on stairs vs open floor (expect ~0.8x) |
| t34.cjs | Easy and Hard on the two-floor map: banister crossing, speeds |
| t36.cjs | Banister lamp "LIT UP" attracts Willie (Normal/Hard yes, Easy no) |
| t41.cjs | Key/chest mechanic: counts 3/4/5, reachability, no-key/wrong-key/right-key, Willie attraction (Normal yes, Easy no) |
| t42.cjs | One key at a time, swap, chest opens and toy rises (screenshot) |
| t43.cjs, t44.cjs | Level-complete + Easy chest hint screenshots; game-over screen and its buttons |
| t45.cjs | Cart rescue: cart parks on distraction, kid freed, Willie fetches cart back (all modes) |
| t40.cjs | Map choice -> map layout for levels 1-4 (floors always split, town/house never) |

Notes: tests pin the player and set `Wl.state='chase'` directly. Easy sight is 56px, so place the player within 3 tiles
or Willie will not start chasing. Some tests use `localStorage` (`pastEightMode`, `pastEightMap`) via `addInitScript`.
- t46: cart v2 — trip parking, runners arrive home, Willie grabs a runner.
