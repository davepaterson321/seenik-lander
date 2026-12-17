# Past Eight O'Clock! - a Wee Willie Winkie chase

Single-file HTML5 canvas arcade game (`index.html`, no build, no assets - all art and audio generated in code).
Wee Willie Winkie patrols a night-time town of toy houses with a lantern. A child sneaks out, finds lost toys and
creeps home before being caught. Sinister 8-bit music, creaks and lamp glow are the warnings. The nursery rhyme drives
the mechanics (tapping at windows, crying through the lock, "Are the babies all in bed?").

- Live artifact: https://claude.ai/artifact/DgMj2yUvWEjmJ4LXGhCReJ (slug `66ac7169-727a-4e34-9422-ad8524c6c26b`).
  Published version history is in the artifact; keep `index.html` here in sync after every publish.
- This folder is the source of truth. `index.html` here matches that published version.
- To publish: `publish_files` with the artifact slug and the current `base_version`.

## Run / test
Open `index.html` in a browser, or serve the folder. See `tests/README.md` for headless checks.
Debug hook: `window.__g` exposes P (player), Wl (Willie), boards, state, toys, houses, level, lives, cam, solid, world,
floodCount, startT, roomOf, nextLevel() etc.

## Architecture cheat-sheet
- Canvas 640x480 with a base 2x transform, so UI coordinates are 320x240 (`W`,`H`). World drawn at `ZW=1.5` with a view
  of 214x160 world px. Tile `T=16`, `COLS=40`, `ROWS` is `let` (30, or 31 on the two-floor map), `WH`, `WW=COLS*T`.
- Pre-rendered world canvas. Helpers: `R(g,color,x,y,w,h)`, `mk(w,h,fn)` (auto-outlined sprite), `hsh(x,y)` (returns 0..1),
  `rint`, `rnd`, `text(str,x,y,col,scale,opts)` (bitmap font, 6px/char at scale 1), `rc`, `rbox`, `disc` (UI v2 helpers).
- Tile solids: 0 open, 1 outer wall/fence, 2 houses, 3 props/bushes, 4 tree, 5 banister (blocks movement, NOT Willie's sight;
  `los()` ignores kind 5), 6 interior wall, 7 temporary door-closed marker.
- Maps: `mapChoice` 0 Toy Town, 1 Two Floors, 2 The House (persisted as `pastEightMap` = town|floors|house).
  `curMap()` returns 'split' whenever `mapChoice===1`; otherwise `mapKind`. Maps never switch mid-run.
- `houses[]` double as hiding spots (tx, ty, ftx, fty front tile, fx, fy, home, occ, cool, img).
- Lighting: offscreen `dark` canvas with `cutBand` cutouts and `glowBand` additive glows. Banister `lamps[]` add both
  (radius `LAMP_R`, light centre `ly` sits below the bulb at `y`).
- Willie AI states: wait, patrol, investigate, look, search, chase, tap, lock. Direct-line chase only if `clearLine()`
  (banister counts as solid); otherwise BFS path (so he must use stairs). Sprint noise radius 125 (70 on easy).
- UI v2 (`ui2` section): backdrops (`buildBG1` title scene, `buildBG2` plain), `btn`, `banner`, `pageItems(page)`
  (title/pause/options/controls/confirm), `uiKey`, `uiClick`, `drawPage`, `drawSelect`.
- localStorage keys: pastEightHi, pastEightVol, pastEightChar, pastEightMode (0 easy, 1 normal, 2 hard), pastEightCap,
  pastEightMap.

## Decisions log (what we decided, and why)
Controls / UX
- Keyboard + touch D-pad. Hold Space to sprint; sprint at a door to go inside; the touch RUN button reads ENTER/EXIT near
  doors. Volume + mute, character select (4 characters), pause menu.
- Pause menu: RESUME / OPTIONS / CONTROLS / RESTART LEVEL / QUIT TO TITLE. Restart and quit both ask "are you sure"
  (default NO). Restart level keeps lives and score.
- Controls get their own page (from pause, title "HOW TO PLAY" and the "i" icon) to free up space on other screens.
- Title: PLAY / OPTIONS / HOW TO PLAY. Character select: cards, DIFFICULTY row, START IN row (map), START, BACK.
  Art direction follows the user's mockups (pixel night scene, wooden banner, brick pillars, toys on the floor).
- Level-complete screen ("TUCKED IN!") uses UI v2: banner, panel, green bonus pill, moon divider, NEXT NIGHT button.
- Game-over screen also uses UI v2 (banner, red-tinted backdrop, TRY AGAIN primary button, CHOOSE CHARACTER button; C still works).
- Options (title and pause): volume, mute, mode, creak caption toggle.
- User said: test on Normal mode by default; other modes are updated at our discretion (we have checked Easy/Hard on stairs).
Modes
- Easy (little ones): smaller lamp, slower Willie, same speed when he spots you, no creaky boards, no banister-light penalty.
- Normal. Hard: limited soft circular vision, no Willie radar. Object shadows were tried and binned.
Creaky floorboards (Normal+Hard)
- Random boards re-rolled each round; they attract Willie (like a noise). Captions only for the player's own creaks, toggleable.
- On the House map boards exist only in bare-wood rooms (wood / wood2 / dark), not on rugs.
Maps
- Toy Town: original town with toy-house hiding spots.
- The House: brick outer wall, thin dark floor-plan walls, L-shaped rooms, >=2 doorways per room, per-room floor styles,
  one rug, doorways untinted, rug runs under tents. Layout randomised each round (3 plans, mirroring, random doors).
- Two Floors: 31 rows, horizontal banister splitting upper/lower floor, 3 staircases (x 1-3, 18-20, 36-38; rows 14-18),
  no tree, extra headroom above lower-row houses. Bulbs on the banister are lit lanterns.
Stairs / Willie
- Willie must use the stairs (no vaulting the banister). Everyone (player walk/sprint and every Willie state) moves at 80%
  speed on stairs.
- Standing in a banister bulb's glow gives you away like a creaky board (Normal/Hard only): Willie investigates if within
  ~190px. "LIT UP!" caption follows the caption toggle. 6 s cooldown per lamp.
Keys & chests (Two Floors map only; Toy Town/House still use cuddly toys)
- Instead of toys, the player hunts coloured keys (red, blue, green, yellow, purple). Each key opens the matching toy chest;
  opening it releases the toy (+100, counts toward "all found", then go home as before).
- Counts: level 1 = 3, level 2 = 4, level 3+ = 5 (`min(2+level,5)`). The level caption reads "FIND n KEYS, OPEN THE CHESTS".
- Placement: chests alternate upper/lower floor; keys mix same-floor and cross-floor (pattern CF/KF in `startLevel`), so
  levels 1/2/3+ need 1/2/3 stair crossings. Chest tiles are solid (3) with all 8 neighbours open; keys/chests are reachable,
  >=6 tiles apart, >=9 from player and Willie starts, and >=28px from house doors.
- Open with Space / the touch button (label becomes OPEN); wrong or missing key shows "THIS CHEST NEEDS THE <COLOUR> KEY".
- Opening a chest creaks like a floorboard (Normal/Hard): Willie investigates if patrolling/looking/searching/investigating
  within ~190px; "CREAK!" caption follows the caption toggle. Easy: silent, no attraction.
- ONE key carried at a time. Walking over another key while holding one does nothing (hint shown); press Space / SWAP
  (button label) while standing on it to swap - the old key is left where the new one lay. The held key is kept if caught.
- Opening a chest makes its toy float up out of the chest (glow + sparkles, ~1.9s) before "+100" appears, so the chest and
  the collected toy are visibly linked. Score and the "all found" count update immediately.
- Easy mode only: a pulsing ring around, and an edge-of-screen arrow towards, the chest matching the key you hold.
- HUD slots per chest: dim chest (key not found) -> key icon (held) -> toy icon (collected).
Cart rescue (first version; "CART" choice on the select screen, uses the flat Toy Town layout - never on the stairs map)
- Willie pulls a cart of luggage with kids hidden inside. Kids to free: min(2+level,5). HUD slots show the kids' faces.
- Distraction = noise. When Willie goes to investigate/search/chase he PARKS the cart where it is. Sprint noise and creaky
  boards already do this. You then free a kid from the parked cart (Space / FREE button, within ~22px): the kid floats up out
  of the cart (+100). Freeing rattles (Normal/Hard: attracts Willie within ~150px; Easy: silent).
- After looking around he goes back for the cart (`fetch` state, 1.2x patrol speed), re-hitches it and resumes patrol.
- Hints: standing by an attached cart says "DISTRACT HIM FIRST"; a gold arrow points to a parked cart (not in Hard, which
  has no radar). Cart is lit by a small light so it shows in the dark/Hard vision circle.
- All kids freed -> go home as in the other objectives. Map choices are now TOWN / FLOORS / HOUSE / CART.
- Toy Town must NEVER have two floors. Maps stay separate for now; how the player progresses across maps is undecided.
- A new game always starts at level 1.

## Open items / ideas
- Decide how players progress through different maps/levels (currently each map choice is its own run). See ROADMAP.md.
- Key/chest ideas not yet built: chests that stay creaky longer.
- Character blurbs were dropped from the select screen for space (data still in CHARS).
- Lamp glow size/offset are single constants (`LAMP_R`, `ly`) if tuning is needed.
- Not yet reviewed: touch-device layout of the new UI v2 screens.

## Process notes
- Keep backups before big edits; run the tests in `tests/` after changes; publish only after verifying.
- Easy mode does not render faint plank marks for boards; Normal does.

## Cart rescue v2 (kids run home)
- Planned parking: `pickDoor0` records `Wl.trip` (path length). On a long door trip (>12 tiles) the patrol case calls `parkCart()` once ≤8 tiles remain, so Willie visibly leaves the cart behind before tapping a window, then returns via `fetch`.
- Freed kids are no longer instantly saved. Per-toy `st`: 0 in cart, 1 running, 2 safe. `got`/score only on arrival at the home-base house. `runners[]` follow a BFS path at 56px/s.
- Willie grabs any runner within 11px (any state): kid back in the cart (`kids++`, `st=0`). Outside Easy he also notices runners within 0.85×sight with line of sight and chases them (re-pathing every 0.3s).
- Test: tests/t46.cjs.
