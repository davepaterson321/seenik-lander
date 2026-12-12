# The Great Grot Escape: product direction (from the owner, Dec 2026)

Read this before making any design decision. It overrides older ideas in DESIGN.md where they conflict.

## The story and the point of the game
- Orks go off to fight and enjoy themselves and leave the grots at home to do all the chores and labour. The grots don't mind. The hero arrives to say "we can have a better life". He has to CONVINCE some of them (the talking mechanic stays), but it must never feel like a chore.
- Levels should move the STORY along, not be variants of the same thing. Each level needs its own idea and a reason to exist (see "Level ideas" below).
- Arc: factory floor -> kitchens/roofs -> win a Killa Kan -> face the Meganob (no way to run) -> outside the walls -> the gates -> desert -> find a car -> chase (ork trukk) -> the Dreadnaught, a big finale where all the freed grots fight back and help beat it.

## Principles
1. **Fun first, honestly judged.** If a mechanic isn't fun, cut it. Be willing to say a level is not good and fix it.
2. **Classic left-to-right platformer feel** (Mario, Sonic): jumping up and down between tiers, clear routes, momentum, a high road and a low road. Hiding behind scenery is a core verb.
3. **Not visually complex.** Few things on screen, strong silhouettes, interactive things clearly marked, background scenery faded. No stacked rings, no overlapping bubbles, no text walls.
4. **Pick up and play.** Few mechanics per level, taught by doing. No puzzles that need an explanation.
5. **Consistent controls** (see below). Never relabel a button to mean something unexpected.
6. **Characters must be sized consistently and not jitter or bob.** Feet stay on the ground line; frames are baseline-aligned.
7. **Custom scenery (painted assets) and in-code pixel art must look like one world.**
8. **Don't flee the boss.** Boss fights seal the arena (drop in, door closes). The Meganob is hard and scary and that is liked.
9. **The Killa Kan needs purpose:** smash through walls, crates and enemies; levels should be built around that, not just "shoot some orks".
10. **Driving levels:** automatic scroll to the right, steer up and down between lanes, shoot. (A Road Rash style "from behind" view is an option for later.)
11. **The Dreadnaught is a big set-piece battle**: the freed grots help.

## Controls (touch first, keyboard mirrors it)
- **Left stick** = move (and up/down in driving levels).
- **JUMP** (big button, lower right).
- **ACTION** (the one primary button, next to JUMP). Its label always says what it does right now: TALK near a grot, ENTER near a Kan, SMASH/FIRE in a Kan, FIRE when driving. Hold to talk.
- **HIDE** appears only when you can hide (near a wall or barrel), or hold stick down.
- No CALL button. Nothing that needs a button the player doesn't understand.
- Keyboard: arrows/WASD move, Space jump, E/Z/X/J action, F fire in a Kan, Down hide.

## Level ideas (each should feel different)
1. Shell Shop: tutorial (move, jump, climb, hide, talk to a grot).
2. Dakka Foundry: pads and gates, vents (machinery level).
3. Mess Hall: stealth level (lit, readable).
4. Rooftop Dash: speed and falling roofs.
5. Killa Kan Korral: first time in the Kan: smash and shoot your way through.
6. Waaagh Gate: Kan assault on the main gate.
7. Meganob Pit: boss arena, sealed in.
8-10. Outside: tiered stealth platforming, then the desert and a car.
11. Trukk chase (driving).
12. Dreadnaught battle (driving, grots help).

## Honest review of where the game was before this round
- The core stealth-and-hide loop works and is the best part. The Kan and the Meganob fight are the most memorable parts.
- Too many ideas at once: pads, gates, teef prices, stubborn grots, work scenes, lights, buddies, springs, planks. Most players would not understand them without help. Several of them were dropped.
- The controls were the biggest problem: one button called TALK also smashed crates, a CALL button nobody understood.
- Levels 1-7 were mostly variants of "free the grots then run to the exit". Not enough change of pace.
- Art: three art styles in one frame (painted props, atlas characters, code-drawn shapes) plus placeholders (car, trukk and Dreadnaught use the Killa Kan). Needs new assets (see ASSETS.md).
