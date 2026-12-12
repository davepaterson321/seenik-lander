# Assets needed (and what is placeholder or inconsistent today)

How to make a sheet (same recipe as the earlier ones, which worked well):
- Background flat magenta `#FF00FF`, nothing magenta inside the art. No shadows, glow or gradients on the background.
- Chunky 16-bit pixel art, thick dark outline, same palette and painterly style as the existing Killa Kan / Meganob / Grot sheets. Side view, facing RIGHT (the game flips them).
- A tidy grid: one pose per cell, big gaps between cells, nothing overlapping or touching the edges, every frame of one character at the SAME SCALE, feet on the same baseline in every cell.
- Keep the body in the same place in every frame (only limbs and tools move), so the character doesn't slide or bob when frames change.
- Send each sheet at 2000px+ wide. Name the file after its section below.

## What is placeholder or inconsistent right now
| Item | Today | Needed |
|---|---|---|
| Player car (levels 11-12) | the Killa Kan sprite | 1. Buggy sheet |
| Ork trukk | drawn in code | 2. Trukk sheet |
| Dreadnaught | DONE: your Deff Dread sheet is in the game (idle/shoot/saw/bomb/hit/death). Still missing: a damaged-idle variant | optional |
| Road junk, mines, wrecks | drawn in code | 4. Road props sheet |
| Grots riding / helping in the car | the walking grot art, scaled | 5. Grot passenger sheet |
| Hero | older, thinner style | 6. Hero redo (same chunky style as the grot reaction sheets) |
| Grot walk/run/idle (variants a-d) | older, thinner style: they look different from the reaction/work sheets | 7. Grot redo, all four variants |
| Desert ground and sky | drawn in code | 8. Desert backdrop and tiles |
| Escape buggy at end of level 10 | drawn in code | use frame 1 of the Buggy sheet |

Known glitches already fixed in code (no new art needed): reaction/work frames were wider on the side of the tool, so the grot slid when frames changed (now anchored on the head); they were drawn too large (scaled to 80%). If the redo in 6 and 7 is done in one consistent style, both workarounds can go.

## 1. Buggy (player car), about 2x the width of the hero, facing right
Frames: drive x4 (wheels turning, tiny suspension bob that does NOT move the wheels' contact line), shoot x3 (muzzle flash on a roof gun), hit x2, wreck x3 (smoking, then burning), jump/bump x1. Add a version with an open back bed where up to 6 grots can ride (empty bed frame + separate grot sheet 5).

## 2. Ork trukk, about 1.8x the buggy
Frames: drive x4, boost/ram x3 (spiked nose, ork driver leaning forward, exhaust flare), shoot x3 (gunner ork), hit flash x2, wreck/explode x4. Back-bed full of ork gunners, a flag, big crude armour and spikes. Same painted style as the Meganob.

## 3. Dreadnaught (twice the size of the Killa Kan, a walking ork war machine), facing RIGHT
Frames: idle x4 (steam, slow rock), dakka fire x4 (shoulder guns), buzzsaw wind-up x3 + swing x4, bomb throw x4, hit x2, damaged variant (smoking, armour missing) idle x2, death x6 (blows apart). Cell size at least 700x700 so detail survives. Give it a visible face/cockpit, big red and rust plates, ork glyphs.

## 4. Road props
Boulder x3 sizes, explosive barrel x2 (idle, flash), mine x2 (blink), wrecked ork car x3 variants, tyre stack, ruined signpost, cactus x3, bone pile, tumbleweed x2 (rolling), road-edge rocks. Consistent scale: a boulder is about hero height.

## 5. Grot passengers (4 variants: brown cap, blue cap, red overalls, khaki)
Frames per variant: riding idle x2 (holding on), cheering x2, aiming a small gun x2, firing x3, throwing a spanner x3, scared x1, hit x1. Chunky style, same as sheet 7.

## 6. Hero redo (chunky style, goggles, red scarf)
Idle x4, walk x6, run x6, jump x1 up / x1 peak / x1 fall, land x1, crouch-hide x2 (behind wall), talk x4, caught x3, cheer x2, in-car driving x2.

## 7. Grot redo (4 variants), matching sheet 6
Idle x4, walk x6, run x6, jump/fall x2, scared run x4, sneak x4, wait x4, cheer x3, plus the existing work poses (haul, crank, wrench, weld, oil, sweep) if you want them re-drawn to match. Feet baseline identical in every cell. Height of a grot standing = about 80% of the hero.

## 8. Desert
- Far dunes strip (seamless horizontally, 2048x400), mid mesas strip (2048x400), near cactus/rock strip (2048x300).
- Ground tile set: sand top, sandstone block, cracked road, in 16x16-style chunky tiles (a 8x6 sheet).
- A big metal outer gate (open and closed) for the level 9 exit, same style as the factory walls.

## Optional story stills (full-screen, 1920x1080, painted)
1. The factory at dusk with orks marching away and grots working. 2. The hero talking to a grot. 3. The outer gate. 4. The car in the desert. 5. The Dreadnaught rising over the dunes.

## Added after the arena rebuild
- Dreadnaught WALK cycle (4-6 frames, same size and baseline as the idle) so it can pace side to side instead of sliding. Also a FLAMER pose: barrel glowing then spewing (the current flame is drawn in code).
- Tesla pylon (optional, in the style of the Big Mek photos: copper rings, blue glass orbs, red cables, cyan lightning): off x1, charged x2, zapping x3. Today they are drawn in code.
