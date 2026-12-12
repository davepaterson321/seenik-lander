# The Great Grot Escape - a grot platformer

Single-file HTML5 canvas platformer (`index.html`, no build, no assets: all art and audio generated in code), 16-bit
Mega Drive / SNES look. The user said it must NOT feel like a copy of `games/past-eight-oclock` (Winky) and wanted more
graphical detail, so this game has its own font, UI, palette and lighting (only the chiptune soundtrack style is shared). You are a small grot sneaking round an ork scrapyard, talking other
grots out of their chores and leading them to the exit door. Non-violent: nothing dies, the Runtherd just sends you back.
Fan-made prototype; the Warhammer 40,000 setting belongs to Games Workshop, so keep any shared link private.

## Run / test
Open `index.html` in a browser. Headless checks in `tests/` (Playwright, `node tests/<file>.cjs [outdir]`):
`reach.cjs` (tile-grid reachability of every grot/exit), `physics.cjs` (13 mechanic checks through the real loop),
`flow.cjs` (title -> play -> pause, touch layout), `smoke.cjs`/`sprites.cjs`/`shots.cjs` (screenshots).
Debug hook: `window.__g` (pl, grots, followers, runs, orks, grid, loadLevel(i), step(), keys, pressed ...).

## Architecture cheat-sheet
- Canvas 384x216 (16:9) scaled with CSS, 60 fps fixed step. Tile `T=16`. Levels are built in code by `B(w,h,fn)` with
  helpers `rect/put/puts/plat/ground/pit`; the char legend below is scanned in `loadLevel` (column-major order).
- Sprites are drawn with `bev` (bevelled block) / `poly` (crisp scanline polygon) / `ell` calls (`grotDraw`, `runtherdDraw`,
  `squigDraw`, `orkDraw`, `kanDraw`, props in `mkProps`) into cached canvases. `outline()` makes a soft coloured outline
  (dark shade of the pixel it hugs, not flat black). Placed with `blit(c, centreX, bottomY, face)`. Sprites are larger
  than their hitboxes on purpose (forgiving). `tests/sheet.cjs` renders a zoomed sprite sheet for review.
- Font: own chunky gradient font (`glyph`/`text`; only the 5x7 glyph bit-patterns come from the Winky game). `plain:true` gives flat text for speech bubbles.
- Look: 6-band dithered sky, three parallax layers (`bgFar` with animated chimney smoke, `bgMid` buildings/cranes, `bgNear`
  girders), per-theme tile sets (`mkTiles`, 8 top + 12 body variants), random scenery props (`genDecor`: banners, totems,
  lamps, wrecks, scrap, tyres, hanging lamps), and a lighting pass (`drawLighting`: ambient darkness with stepped light pools
  cut out, additive warm glow, embers, vignette). Lights come from lamps, flags, exit, vents, teef, the player and the Runtherd when alerted.
- UI: riveted metal `plate()` panels with `hazard()` stripe edges; grot-head icons show how many are freed.
- Followers replay the player's position history (`hist`), 11 frames apart, so they hop when you hop.
- Level legend: `#` solid, `=` one-way plank, `P` start, `G` grot, `H` stubborn grot (2 teef), `R` Runtherd+squig,
  `O` ork boy, `b` hiding barrel, `q/w/e` floor pad opens gate `Q/W/E`, `C` checkpoint, `X` exit, `t` tooth coin,
  `v` steam vent, `K` Killa Kan, `c` smashable crate. Patrol bounds come from `runB` / `orkB` (tile columns) per level.

## Decisions log
- Controls: arrows/AD move, Space/W/Up jump (variable height), hold E (or Z/J/X) to talk, Down at a barrel to hide,
  P/Esc pause, R restart level, M mute. Touch: left/right/hide/jump/talk/pause buttons.
- Talking: hold E near a grot ~0.9 s (stubborn grots 1.6 s and need 2 teef paid first). Freed grots trail you.
- Caught (Runtherd or squig): respawn at last checkpoint; followers freed since that checkpoint go back to work, followers
  present when you touched a checkpoint are "safe". Falling in a pit just respawns you (followers kept). Paid teef stay paid.
- Runtherd: vision cone ~115 px forwards at similar height, blocked by walls; hidden players are never seen or caught.
  Squig lunge is jumpable. Ork boys only shove (no catch) and cannot touch a Kan. Runtherds flee from a Kan.
- Exit needs at least one follower. Stars: all grots = 3, >=60% = 2, otherwise 1. Best stars saved in localStorage `grotBest`.
- Hero jump ~3.9 tiles, 3-tile gaps are fine. Kan jump ~2.6 tiles, 2-tile gaps; Kan smashes crates by holding E.
- Levels: 1 The Shell Shop (teach talk/teef/pad/hide, high road), 2 Dakka Foundry (steam vents, catwalks, two Runtherds),
  3 Killa Kan Korral (stealth, climb into a Kan, smash cages and barricades).

- Playtest fixes (user feedback 2026-12-10): after being caught the Runtherd now returns to his start spot and the grot gets
  2.5 s of protection (`pl.inv`, blinking), because he used to stand on the checkpoint and re-catch forever. Checkpoints were
  moved out of Runtherd sight lines. Hide works with Down/S **or** holding Talk (E) at a barrel; touch has a big green
  HIDE button, and touch controls also show automatically on coarse-pointer devices. Prompts: "HOLD E TO TALK" over any
  grot you stand next to, "NEEDS n TEEF - YOU HAVE m" / "HOLD E: PAY n TEEF" over stubborn ones, a bobbing arrow + "HOLD DOWN"
  over barrels when a Runtherd is on the level, and a faint vision cone in front of each Runtherd (turns red when alerted).
  Lesson: the game must say what to do; players did not know why to hide or that talking is a held button.

## Ideas not built yet
- Squig pit (bouncy squigs), Mek's workshop (moving gears), conveyor belts, Kan stomp-to-press heavy pads,
  a grot-only vent shaft (too small for Kan), night sneaking with searchlights, a boss Runtherd, grot-speak dialogue
  between levels, level 4+ with more eras of camp, proper music per level.

## Process notes
- Keep `index.html` the single source of truth and in sync with the published artifact. Run `reach.cjs` after editing a
  level and `physics.cjs` after changing movement.

## Round 3 (playtest feedback: shooting, threat, intro, hiding bug)

- **Runtherd/ork patrol bug**: a Runtherd that had chased past his patrol bounds flipped direction forever (bounds test always true) and stood at the barrel. Now outside-bounds entities walk back toward the zone (`patrolWalk` for orks; same logic inline for Runtherds; `search` also walks home), and chase `dir` only updates when |dx|>6.
- **Kan combat**: Kan hitbox 28x36 (`KW`,`KH`; ~130% of an ork, dumpy barrel body, no visible driver), `KANHP`=6. Fire = Down/S/F/K (touch button relabels HIDE -> FIRE in a Kan). Bullets hit orks/Runtherds, crates take 3 shots (upper row only; E saw smashes the whole stack and also damages foes). Wrecked Kan (hp 0) respawns whole at the last checkpoint; checkpoints also repair.
- **Orks** (Kan levels): states patrol/charge/attack(telegraph '!')/ko. `O` ork hp5, `N` Nob hp14 (tinted, 1.22x, hits for 2). KO'd foes lie down with stars and drop teef (`fall` physics). Orks still only shove the on-foot hero.
- **Difficulty**: per-level `tm` (talk time multiplier), `hc`/`jc` (stubborn `H` / very stubborn `J` teef cost), `loud` (talking within 100px alerts Runtherds). Teef scarcer on L1/L2; on L3/L4 you must shoot things for teef.
- **Levels**: L3 reworked, L4 THE WAAAGH GATE added (theme index 3).
- **Kan sprite** redrawn from the miniature photo (red hull, yellow flame teeth, spiked shoulders, open cockpit with goggled driver, buzzsaw arm, dakka gun with rokkit).
- **Intro story removed** (user asked): START goes straight to level 1. `orkM`/`grotM` (miniature-style pixel orks/nobs/gretchins, scalable by k) remain and draw the in-game cast.

- **Ork pressure (Kan levels)**: boys hp 8, nobs hp 20; orks leap pits up to ~3 tiles to chase the Kan; shoota orks hold range and fire slow bullets (`ebul`) after a '!' telegraph; choppa orks charge. Kan fire rate 10 frames.

- **Touch**: virtual thumb stick (bottom-left; left/right to move, push up to jump) plus small JUMP / TALK / FIRE-HIDE buttons at the right edge. Stick state lives in `tch.s_*`.
- **More pressure**: Kan hits stun for 16 frames and knock back harder; L3 gains orks behind/around the Kan (cols 33, 65, 90) and L4 gains orks at 38, 57, 77 and a Nob guarding the exit behind the crate wall. Tests must freeze enemies with `st='ko'` (patrolWalk snaps out-of-bounds enemies back home).

## Round 5: stick, power axe, stikkbombs, KO fade
- Thumb stick only sets left/right/down (hide). Jumping is the JUMP button only, so no accidental jumps.
- Choppa weapon is now a power axe (haft, double-bit head, cyan glow edge) instead of the slab blade.
- New `bomb` ork weapon (1/3 of orks by position hash): lobs a stikkbomb (pot on a stick) that lands, ticks ~110 frames (red blink + danger ring in last ~50), then explodes (radius 46; hurts the Kan, breaks crates, shakes camera). State in `bombs`/`blasts`, reset on load/respawn.
- KO'd orks/Runtherds lie down, fade from koT>115 and vanish after koT>175, so the field stays readable and hidden grots show.
- Tests #20 (stikkbomb) and #21 (KO fade) added.
- Next (not started): grots doing tasks (e.g. spanner next to non-solid power-armour scenery).

## Round 6: chunkier ork bodies + 2x sprite density
- `orkM` redrawn toward the miniature reference: big head sunk into hunched shoulders (head squashed via `hy()`), checker rear pauldron, barrel chest with strap, skull belt buckle + red loincloth, short thick legs with wide-stance boots, goggles (boys), spiked steel helm + shoulder spikes (nobs), black helm (runts).
- Ork sprites are now rendered at `OD=2` density and drawn at half size (`c.sd` read by `blit` and the KO draw), so each sprite pixel is one device pixel on the 768px backing canvas. Grid is OW=104; body translate 16.
- World tiles/backgrounds are still 384x216-logical pixel art, so orks are finer than the scenery by design.

## Round 7: orks use real sprite art
- Procedural polygon orks (`orkM`) read as clunky next to the user's miniature-style reference, so the four enemy sprites are now cut from that reference sheet (axe, shoota, grenade-thrower, nob with banner + power claw), background-keyed, downscaled to 2x density and embedded as base64 (`ORKART`, `mkOrkArt`). `orkM` stays as the fallback until the images decode.
- Mapping: choppa->axe ork, shoota->shoota ork, bomb->grenade ork, nob->nob. Walk frames are faked (shear + bob about the feet); mad mood = red tint; hit flash = white tint.
- Gretchins, Runtherd, squig and Kan are still procedural.

## Round 8: animated ork sheets
- Replaced the single-pose ork cut-outs with the user's four animation sheets (axe, gun, grenade, nob): idle x4, walk x4, attack/shoot/throw/claw x4, hit x2, death x3. Frames are keyed off the sheet background, de-labelled, scaled (boys .62, nob .80), anchored on the feet and packed into one quantised PNG atlas per character (`ORKATLAS`, ~340 KB total); `mkOrkArt` slices them into 2x-density canvases (red tint for the alerted mood).
- `orkFrame(o)` picks the frame from AI state: ko -> death 0/1/2 by `koT`; `flash` -> hit; `attack` -> attack frames by `o.at` (impact on at=24 lands on the swing frame); `o.aim`/`o.fx` (set when a bullet/bomb is released) -> shoot/throw frames; moving -> walk; else idle. Procedural `orkM` sprites remain as a fallback until the atlases decode.
- The nob's "shoot" row is cut but unused (nobs are melee only).

## Round 9: animated Killa Kan
- Kan sprites cut from the user's sheet (idle/walk/shoot/saw x4, jump x4, hit x2, death x3), scale .72, one quantised atlas (`KANATLAS`, ~125 KB), sliced by `mkKanArt` into 2x-density canvases. Bottom-row frames use hard-coded x cuts because the frames touch.
- `kanFrame(P)` picks: caught/wrecked -> death by `caught` countdown; `stun` -> hit; `smash` -> saw; `fireCd` -> shoot; airborne -> jump (rising/falling), `landT` (new, set on landing) -> landing dust; moving -> walk; else idle. The parked empty Kan pickup reuses idle frame 0 (the sheet has no empty variant). Procedural `kanDraw` remains as fallback.
- Bullet spawn moved to +36px to match the muzzle.
- Kan jump frames: thin air-line marks and specks are stripped from jump/hit frames, and the jump frames are scaled up (x1.2-1.35) because the artist drew them smaller than the idle pose.

## Round 10: gretchin + Runtherd sheets
- Gretchins: four colour variants (A-D = `g.v` a-d) cut from the worker sheet (idle/walk/run x4, crouch x2, talked-to x3), scale .72, atlas `GRATLAS`. `drawGrot` picks: being talked to (`prog`) -> talked-to frames by progress; airborne -> run[1]; following + moving -> run; walking -> walk; else idle (offset by `g.seed`). `SPR['g_'+v]` is rebuilt as a 6-pose fallback list so HUD icons keep working (HUD head-crop handles 2x canvases). The hero grot (`g_hero`) is still procedural.
- Runtherd: cut from his sheet (idle/walk/look x4, spotted x3, chase x4, prod x4, flee x4, hit x2, death x3), `RTATLAS`. The sheet bakes a squig into every frame (two in the prod frames); all squigs are removed from the body frames (red-blob detection) and the game keeps its own single squig entity, now drawn from the sheet's squig art (`SQART`, stretched 1.2x on lunge). `rtFrame(r)`: ko -> death by `koT`; `flash` (new, set in `hitRun`) -> hit; flee; spot by `t`; `lunge` -> prod frames; chase; search -> look; moving -> walk; else idle.
- Sheet cutting tooling lives in the scratchpad (`sheetlib.py`, `mkgrot.py`, `mkrt.py`); frames that touch are split by column valleys.

## Round 11: fixes, new hero, grot work scenes
- Runtherd re-cut with a smaller top inset so the prod head is no longer clipped; panel borders are removed by fill-ratio filtering instead.
- Bullets are swept in 1.6px sub-steps (4 per frame) and spawn from inside the Kan, so they stop at the first tile/enemy in path order. Runtherd hit rect matches the sprite.
- Hero uses the plain gretchin variant D with a red scarf (`heroScarf`).
- Work-grot scenes: kind 3 power-armour repair (spanner + hanging suit), 4 welding (sparks), 5 oiling an engine, plus haul, crank, sweep. Props are scenery, not solid.
- `loadLevel` shifts any work-grot out of a vent plume; DAKKA FOUNDRY's first grot moved too. Test: `tests/bullets.cjs`.

- Hero now uses the supplied hero sheet (idle/walk/run/jump/crouch/talk/caught; climb and leading rows unused). `heroFrame(P,talking)`.

- Props sheet cut into 23 sprites (PROPATLAS): used as level decor (crates, barrels, piles, totem, bench, mech, welder, ammo), as hanging trophies under catwalks, and as scenery for the grot work scenes (mech, welder station, workbench). Not solid.

## Round 12: Mess Hall (stealth) and Rooftop Dash
- Level order is now Shell Shop, Foundry, **Mess Hall**, **Rooftop Dash**, Kan Korral, Waaagh Gate (Kan tests moved to indexes 4/5).
- Mess Hall (`dark:true`, `lamps:[[tx,ty,r,swing]]`): Runtherds only see the player inside a lamp pool (`litAt`) or within 26px. Swinging lamps, faint vision cones, high tables are out of sight (vertical offset >30px).
- Rooftop Dash: crumbling plates (`f`, solid, fall 26 frames after being stood on, regrow after 260, restored on respawn) and falling debris zones (`debris:[[x0,x1,period]]`, red marker 50 frames before impact, stun 40 + knockback on hit).
- Tests: `tests/levels.cjs`; `reach.cjs` now covers every level and treats `f` as solid.

## Round 13: darker props + MEGANOB boss
- Second props sheet (39 sprites, `PROP2`) replaces most bright decor; old props are tinted darker at load and kept for work scenes. Each prop has a target height by subject (`PH`). Lamps, lanterns, fire barrels, floodlights and stoves emit light (`LIGHTP`). Decor density raised to 30%.
- Level 7 THE MEGANOB PIT (`M` char, `bossB` arena bounds). Boss: 60 hp, walk/shoot bursts (3, 5 in rage <50%), charge (telegraph, smashes crates, stuns himself on a wall: double damage), contact catches the hero / hits the Kan for 2. Dies -> opens `Q` gate, drops 8 teef. HP persists across deaths; position resets. Test: `tests/boss.cjs`.

## Round 14: freed grots run for the exit; fixed prop side
- Freed grots no longer follow. They sprint for the exit (drawn behind the scenery so they pass through objects, ground chosen nearest the door's floor) and wait in a line beside the door, cheering when the hero is near. Freed grots can't be lost any more.
- Work-scene props are fixed to a per-grot side (`pside`); turning to talk no longer moves or flips them.
- Catch/defeat: grots freed since the last checkpoint run back to their original job spot (`returners`, state `back`) and resume work; a checkpoint makes freed grots safe (they keep running to / waiting at the exit). Falling into a pit does not send grots back.

## Round 15: Meganob re-cut, detached work props, barrel layering
- Meganob atlas re-cut from the user's magenta-background sheet. The old dark-keyed cut deleted the black parts of the checkered loincloth, so the pelvis was missing and the legs floated. Frames are 1:1 crops, magenta keyed with fringe removal, speed lines/specks dropped.
- Work-scene props (power armour, welder, bench) are no longer drawn by the grot. `buildWorkProps` places them once per level in world space, only where the whole footprint has solid/plank ground below and open air above; it tries both sides and smaller offsets, otherwise the grot sweeps instead. `pblit` shifts art down by its transparent bottom padding so props sit on the ground. They stay put when the grot turns, is freed or runs off.
- Hiding: the hidden hero and his barrel are drawn first, so Runtherds, orks and grots always walk in front of the barrel (the barrel overlay used to be drawn last, over everything).

## Round 16: Kan clears the Meganob, darker Mess Hall
- Kan jump 5.7 -> 6.9 (about 4.5 tiles) with air speed 1.8, so it can hop over the boss. Landing on the Meganob's head (falling, feet in his top 26px) bounces the Kan instead of hurting it. No damage dealt.
- `dark` levels: ambient fill rgba(1,0,4,.95), stronger light pools, a glowing warm edge ring at the exact radius where a Runtherd can see you (`litAt`, r*.82), and a smaller personal light (26px hero, 44px Kan) so the shadows really are dark.

## Round 17: grot reactions, personalities, work poses (user sheets)
- New atlas `GXATLAS` (cut from three user magenta-key sheets, scaled .42, recoloured brown cap/overalls -> blue / red / khaki for variants b/c/d) sliced into `GX[variant][anim]`: noticed convinced refuses scared pay cheer wait haul crank wrench weld oil sweep crawl pad shout sneak grab. `grotXFrame(g,X)` picks the frame; the old procedural grot and tools remain as fallback when `GX` is null. The tools (spanner, torch, oil can, broom, shell, crank) are now part of the frames; the big props stay separate (`wprops`).
- Personalities (`g.pers`): cheery / scared / grumpy (`H`/`J` stubborn grots are grumpy). Talking: NOTICED for ~36 frames (`g.rt`), then a reply bubble from `REPLY[pers]`, then cheery = grinning, grumpy = REFUSES, scared = SCARED (scared grots also talk ~13% slower), end = throws the tool away / fist pump. Blocked by missing teef = REFUSES. Work grots cower and shout when a Runtherd is spotting/chasing within 220px.
- Freed grots play a 36-frame intro before running (`g.intro`: PAY frames if they cost teef, else cheer), run in SNEAK frames if a Runtherd is within 150px, wait with WAIT frames, cheer when the hero comes near, say banter now and then.
- Not built yet: the helper-job frames (crawl, pad, shout, grab) are in the atlas but no mechanic uses them.

## Round 18: Level 8 "The Battered Walls", scenery layers, buddy grots, springs, ferry
- New theme `OUTSKIRTS` (index 6, after ROOFTOPS) and level 8, placed after the Meganob level (outside at last). The boss test now targets level index 6 explicitly; `reach.cjs` skips level 8 (buddy mechanics) and `tests/buddies.cjs` covers it.
- Scenery layers: `LV.scene` entries `[prop, tileX, groundRow, 'bg'|'fg', height, cover, flip]`. `bg` is drawn behind the hero (first thing in `drawDecor`); `fg` is drawn after all entities, so the hero, grots and Runtherds walk BEHIND those walls. `cover:true` fg walls also hide the hero (hold down, same as barrels; prompt shown) because the wall art covers him. Barrels keep the old "hero behind, enemies in front" order (`heroBehind` is now barrel-only).
- Spring pad (`j` tile, solid): launches the hero 8.3 px/frame upward (~5.5 tiles, more than a jump) and sets `sprT` so jump-cut does not clip it.
- Moving plank (`LV.movers`): the hero rides it via `P.rid` (carry dx/dy) and `platLand`. Planks are not solid from the side/below.
- Buddy grots (`B` tile): freed like normal grots but they TAG ALONG (replay of `hist` with a lag per buddy) instead of running to the exit, and they still count as rescued. Press C (touch button CALL) near a marked spot to send the nearest free buddy; press C at an occupied spot (or away from spots) to call back. Spots: `s` stool (the buddy crouches and the hero can stand on his back to reach a high ledge), `u`/`y` hold pad (the buddy stands on the plate to keep gate `U`/`Y` open; the hero can also stand on it), `d` decoy (buddy shouts; patrolling Runtherds within 420px walk to him, `r.lure`; after about 7 s or when the Runtherd arrives the buddy warps back with a puff).
- Failsafes: a job that gets stuck (40 frames no progress) or a recall that takes more than 160 frames warps the buddy to the hero ("DA LONG WAY ROUND!").
- Known limits: the crawl and grab helper frames are still unused; a buddy holding a gate rejoins by warp.

## Round 19: outer gates, desert, car, driving levels (levels 9-13)
- Levels 9 THE OUTER WALLS and 10 THE OUTER GATES continue the OUTSKIRTS theme. L10 needs two buddies on two hold pads to keep gates `U` and `Y` open together (plus a decoy for the Runtherd). `doCall` now prefers an unoccupied spot; with none free it recalls the nearest occupied spot.
- Level 11 INTO THE DESERT uses the new DESERT theme (index 7, `th.desert` makes `mkBg` draw dunes, mesas and cacti instead of a skyline). `LV.car` swaps the exit door for a buggy and drops the 'need a grot' requirement.
- Driving levels (`LV.drive`): `loadDrive`/`updDrive`/`drawDrive` replace the platform loop. The road scrolls right by default; arrows steer up/down (and a little left/right); Space/E/F fire. State lives in `D` (car, bullets, enemy bullets, road junk, shells). Touch: stick up/down, JUMP or TALK fires.
- L12 TRUKK CHASE: Ork trukk cycles back (shoots) -> tele (shake, "!") -> ram (fast pass, 2 damage) -> ahead (weaves, lobs mines, shootable) -> back. Wreck it to win. L13 THE DREADNAUGHT: a 2x Killa Kan sprite facing left with three attacks: dakka (aimed volleys), buzzsaw (red lane warning then a sweep), bombs (marked shells). Rage below 50% hp is faster. Car hp 6, wreck = level restarts; stars come from remaining car hp.
- Placeholder art: the Killa Kan sprite is the car, a 2x Kan is the Dreadnaught, the trukk and buggy are drawn in code. Replace `drawTrukk`, `drawBuggy` and the `KART` calls in `drawDrive` when real assets arrive.
- Level select pages 7 levels at a time. Tests: `tests/drive.cjs` (steering, scroll, trukk phases, dread attacks, win/lose); `reach.cjs` skips levels 8 and up.
- Fix (user report): in level 9 the decoy pulled the Runtherd toward the hero, so there was no way past. Levels 9 and 11 now have a high plank route over the first Runtherd (stairs up, one-way plank). Runtherd sight needs a vertical gap under 24px (was 30), so a hero on the plank is unseen; the ground route still works by hiding behind the walls.
- Readability pass (user report): bg scenery drawn at 42% alpha, hold-gate wall columns tinted in their colour, GATE / PAD / STOOL / DECOY labels with light beams, pads colour-matched to their gate.

## Round 20: simpler, stealth-and-climb format (user feedback: too visually complex)
- Grots are optional everywhere: the exit is always open and grots only affect stars. Levels with no grots (8-10) rate stars by teef collected, and the grot bar is hidden for them. Grot chatter bubbles are off.
- Levels 8-10 (The Battered Walls, The Outer Gates, Into the Desert) were rebuilt as plain tiered platforming: planks to climb, drops back down, gaps to jump, and Runtherds on the ground. Two routes per stretch: go over the top (a Runtherd can't see 24px+ above him) or hide behind the foreground walls (hold down). No pads, gates, stools, decoys or buddies. The buddy/spot/spring/mover code is still in the file but unused (the test for it was removed).
- Lighting: dark levels use one soft radial pool per light (no stacked rings, no outline ring).
- Sizing (user report): the reaction/work art (GXATLAS) was chunkier than the hero; drawGrot now scales it by GXS=.8 so grots stand slightly shorter than the hero. Checked on a side-by-side sheet against hero, Runtherd, ork, nob and Kan.
- Testing aid: pause menu now has PREVIOUS LEVEL, NEXT LEVEL and LEVEL SELECT (all levels are always unlocked).

## Round 21: owner direction (see DIRECTION.md and ASSETS.md)
- Controls: CALL removed. One contextual ACTION button (TALK / ENTER / FIRE; dimmed when nothing is near) plus JUMP; HIDE appears only beside a wall or barrel (`canHide`). The Kan fires with ACTION (or F/Down) and smashes crates and enemies in front by itself while moving into them. Driving: ACTION fires, stick steers.
- Level 1 rebuilt as the tutorial (jump, climb planks, hide at barrels, optional grots). Mess Hall is lit (not `dark`). Meganob Pit seals the arena (`LV.seal`): you need the Kan to pass the door, then it bricks up behind you and the checkpoint moves inside. The Dreadnaught now has grot helpers (2 to 6 depending on grots freed) who shoot, and rally at half health.
- Sprites: `anchorBody` centres reaction/work frames on the head and torso (`c.ax`, used in `blit`) so frames with tools don't make the grot slide.

### Round 21b: Dreadnaught is now an arena, not a driving level
- Level 12 (`arena:true`) is a fixed single-screen platformer: no scrolling, the Dread stands on the right. On foot, you jump onto three BUTTON pads (on planks) to short it out (each one stuns it and takes 6 of its 40 hp) while dodging dakka (aimed shots, jump them), the buzzsaw sweep (stay off the floor: planks are safe) and lobbed bombs (red target marks the landing). The third button makes the grots drop the Killa Kan; get in and shoot/smash it to finish. Exit opens when it dies.
- Code: `dd` entity, `updDread/drawDread/drawDreadBar/dreadButton/dreadDmg`; test `tests/arena.cjs`. The old driving-boss code (`D.dr`) is now unused. JUMP is hidden on the remaining driving level (trukk chase).

### Round 21c: arena rework
- Pads now power Mek-style tesla pylons (copper rings, blue orb, red cable). Standing on a ZAP pad arcs lightning to the Dread, stuns it and damages it. The saw sweep became a flamer: the barrel glows, a jet of fire runs along the floor and leaves burning patches (about 4 s); jump to the planks. The Dread paces left/right (except while flaming). Kan: FIRE (E/Z/J/X, touch FIRE) only shoots; SMASH (F/K/Down, touch SMASH button) only swings; walking into crates and orks still auto-smashes.
