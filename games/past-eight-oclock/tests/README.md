# Headless tests (Playwright)

Ad-hoc scripts, run with `node tests/<file>.js` (Playwright + Chromium must be available).
They drive the game through `window.__g` debug hooks (see DESIGN.md) and print results; they are not a CI suite.

| File | Checks |
|---|---|
| t26.js | Row counts / reachability of every house across levels 1-4 |
| t30.js | Title -> select -> play, pause menu, quit/restart confirm flows by mouse |
| t33.js, t38.js, t39.js | Willie + player speed on stairs vs open floor (expect ~0.8x) |
| t34.js | Easy and Hard on the two-floor map: banister crossing, speeds |
| t36.js | Banister lamp "LIT UP" attracts Willie (Normal/Hard yes, Easy no) |
| t40.js | Map choice -> map layout for levels 1-4 (floors always split, town/house never) |

Notes: tests pin the player and set `Wl.state='chase'` directly. Easy sight is 56px, so place the player within 3 tiles
or Willie will not start chasing. Some tests use `localStorage` (`pastEightMode`, `pastEightMap`) via `addInitScript`.
