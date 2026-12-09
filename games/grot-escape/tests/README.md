# Headless tests (Playwright)
Run from this folder's parent with `node tests/<file>.cjs [outdir]` (Playwright + Chromium must be available).
| File | Checks |
|---|---|
| reach.cjs | Every grot and exit is reachable on every level (hero, then Kan on level 3), gates opened by pads |
| physics.cjs | Pit jump, 3-tile rise, steam vent, talking, teef cost, pad/gate, Runtherd catch, hiding, respawn, exit, Kan enter/smash/jump, Runtherd fleeing |
| flow.cjs | Title -> play by keyboard, pause/resume, touch-layout screenshot |
| smoke.cjs, sprites.cjs, shots.cjs | Screenshots for eyeballing (title, each level, enemies, talking, Kan, clear screen) |
| sheet.cjs | Zoomed sprite + scenery sheet for visual review |
