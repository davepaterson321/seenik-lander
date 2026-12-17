# Roadmap / to-do (Past Eight O'Clock!)

Status key: [ ] not started, [~] discussed but undecided, [x] done. Decisions that are settled live in DESIGN.md.

## A. Product direction (undecided - needs a decision before building more levels)
- [~] Replace "level 1..n, getting harder" with a replayable structure: different level TYPES with different scenarios,
  not a ramp from easiest to hardest. Keep "jump straight into a specific type" from the menu as well as a "play through" mode.
- [~] Locations so far: Toy Town (flat), Two Floors (stairs, keys + chests), The House (rooms/corridors).
- [x] First version of cart rescue built on Toy Town (see DESIGN.md). Still to tune/extend: cart on The House rooms map, kids hiding in houses, dedicated distraction tool (throwable/knock), cart speed/turning, Willie slowing while towing.
- [~] Idea: Willie pulls a cart that looks like luggage/boxes but is full of kids. Variants: (a) he is collecting kids as he
  patrols; (b) he already has them and you distract him, then sneak a kid out of the cart.
- [~] Idea: some kids hide inside houses/rooms; you go up to doors to find them (risk: Willie, creaks).
- [~] Idea: rescued kids join a roster / become playable characters.
- See "Product sketch" below for a proposal.

## B. Gameplay backlog from earlier chats
- [ ] Keys/chests only exist on Two Floors; decide whether they (or a variant) belong on The House (locked rooms?).
- [ ] Key/chest idea: chests that stay creaky for a while after opening.
- [ ] Hard mode has not been played through with keys/chests (only checked on stairs earlier).
- [ ] RESTART LEVEL keeps lives and score and re-rolls the layout: may be a free re-roll exploit; decide on a penalty.
- [ ] Willie's speed rises with level (`spd()`); that conflicts with "no easy-to-hard ramp" - rethink how difficulty works.
- [ ] High score is a single global number; consider per-map and per-mode scores.
- [ ] Hint/assist options: Easy-only chest hint exists; nothing similar for other objectives yet.

## C. UI / polish backlog
- [ ] Touch-device pass on all UI v2 screens (title, select, pause, options, controls, confirm, level complete, game over).
- [ ] Character blurbs were dropped from the select screen for space (data still in CHARS) - restore somewhere?
- [ ] Title trophy icon only shows best score; could open a stats/records page.
- [ ] Options are not reachable from the character-select screen.
- [ ] Sound/music review for the new mechanics (chest open, key pickup, cart) if any new sounds are wanted.

## D. Engineering / process
- [ ] Tests are ad-hoc Playwright scripts (tests/*.cjs), not CI; `index.html` is one ~100KB file and will get harder to
  navigate as modes are added (consider splitting into modules or at least a clear section index).
- [ ] Keep DESIGN.md decisions log and index.html in sync with each publish.

## Product sketch (draft for discussion, not agreed)
Goal: a game you keep replaying, not one you "finish".

1. A "night" is one level, defined by three independent choices: Location x Objective x Twist.
   - Location: Toy Town / Two Floors / The House (rooms).
   - Objective: Find the toys / Keys and chests / Cart rescue / Find the hiding kids.
   - Twist: Willie variants (cart-puller, faster-but-blind, light-sensitive...) and environment (lights out, creaky house...).
2. Two ways to play:
   - NIGHT RUN: endless chain of random nights with lives; score streak; no fixed order, no "final level".
   - PICK A NIGHT: choose Location + Objective directly from the menu (what the map selector does today).
3. Difficulty comes from the player-chosen mode (Easy/Normal/Hard) and from twists, not from level number.
4. Meta progression instead of a ramp: kids you rescue are collected on a roster; some unlock as playable characters,
   records per location/objective, optional daily seeded night.
5. Build order suggestion: Cart rescue first, on Toy Town (reuses Willie's noise/investigate AI). Then roll it to the other
   locations, then hiding kids, then the Night Run wrapper.
