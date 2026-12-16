# Junkyard Kings - scope

Mobile-first (portrait 360x640 logical, rendered at an integer device-pixel multiple) car flipping game:
**win a wreck at a live auction -> wash it -> open the bonnet and fit parts you can afford -> wheels / paint / wraps ->
sell it at auction or drive it for coins.** Single file `index.html`, no assets (art + audio generated in code, real fonts:
Chakra Petch for UI, Bungee for logo/numbers).

## Owner brief (Dec 2026)
Acquire a car, clean it, see into the engine bay, replace/upgrade parts depending on money (unaffordable = locked),
wheels, recolour/wrap. Start with basic cars; auction yours off; collect or keep flipping. Drive them: Road-Rash-from-behind
motorway (chosen) or GTA top-down. Coins for speed; small regeneration fee if written off. Petrol / diesel / electric cars with
different treatments. Auction UI like an eBay live auction with pretend rival bids and a countdown; win if leading and you can
afford it. Hi-res pixel art, real fonts. Touch thumb stick + accelerator/brake. Police chase = future.
The game does NOT need to match the earlier games (Winky, Grot, Gold Bite); it should be more ambitious each time.

## Loop
1. **Auction (buy)** - 24 s lot, 3 hidden rival bidders with caps (0.72-1.35x as-is value), soft close (bid in last 3 s resets to 3 s),
   bid buttons +2% / +6% / +16% of value, unaffordable bids disabled, 4-bay garage limit.
2. **Workshop** - tabs WASH (drag hose; pixel dirt mask erased by touch, or paid jet wash), ENGINE (top-down bay, tap a part,
   tiers Worn/Stock/Sport/Race, price = base x 5/9/18%, locked if too expensive), WHEELS (6 rims + tyre grip tiers), PAINT (12 colours + 6 wraps).
   Live value / speed / accel / grip readout.
3. **Auction (sell)** - 16 s, 4 rivals, reserve = 55% value, occasional whale / lowballers, accept early or pull listing.
4. **Drive** - pseudo-3D rear view, 3 themes (alpine, sunset coast, neon night), traffic, coins (worth more at speed),
   speed income above 50 mph, near-miss chain bonus, damage -> wreck -> regeneration fee (3% value, min $50).
   Floating thumb stick (left), GAS big pedal + BRAKE (right), keyboard fallback.

## Cars
Fuel types change the engine bay and part names: petrol (intake, plugs, exhaust, turbo, ECU), diesel (injectors, turbo, DPF, intercooler, ECU),
electric (battery, motor, inverter, cooling, software; stronger accel, lower top speed). 10 parody-named models from hatchback to GT-R-style coupe;
5 body silhouettes (hatch, saloon, SUV, pickup, coupe). Rich cars unlock in the auction pool as cash grows.

## Art pipeline (why it looks crisp)
Cars are drawn from vector silhouettes into a 1:1 logical canvas, alpha-thresholded to hard pixels, auto-outlined, then drawn with nearest-neighbour at
integer scale S (2-6x device pixels). Dirt = per-pixel noise tint (auction/yard) or an erasable mask (wash). Rear sprites are rect-built.

## Debug hook
`window.__g` (scr, SV(), openShop, startAuction, startDrive, A, D, SH, stats, value...). Test script: `tests/shots.cjs` (Playwright screenshots of every screen).

## Not built yet (ordered)
1. Police chase mode + bounty (reference screenshot), nitro, rockets.
2. Top-down GTA free-roam alternative / open map.
3. More cars: SUV/van/EV variants, classics, rare barn-find lots with hidden faults found via X-ray / inspection.
4. Damage-based wrecks as auction lots (body repair mini-game: dent pull, panel swap).
5. Colour customisation: custom wrap editor, plates, underglow, spoilers/body kits, engine-bay paint.
6. Auction depth: reserve prices on buy lots, "Buy it now", bidding history per rival personality, seasonal demand (trend: flames hot this week).
7. Garage upgrades (more bays, lift, dyno), daily challenges, leaderboards, cosmetic music/radio.
8. Hand-painted/AI art pass for hero cars (sprite sheets) once silhouettes are approved.


## Current state (2026-12-16) - supersedes parts above
- Name is Kerbside, UK wording and GBP. 29 cars (25 with hi-res art: side, rear, front, rear and front three-quarter), 12 wheels, engine bays and parts, damage (scratches, dents, PAD tool, crash damage).
- Workshop: WASH / ENGINE (tap part, repair mini-jobs or replace) / WHEELS / PAINT; 8-view spin on non-wash tabs.
- Buying: live auction (with lot overview) or marketplace (needs-work pills, full report on the listing).
- Drive: you start on a slip road and merge onto a motorway with moving traffic (indicators, lane changes, merging cars, lorries still to do), blue exit signs with next-exit distances plus a sat-nav pop-up, real exit roads to the garage, police patrols and chases (placeholder car art), crash tiers (bump, spin-out through the angle frames, gentle tow write-off). No cash is lost on hits; damage is paid for at the body shop.
- Meta: Garage Rep levels and 3 rolling goals on the hub (SV.rep, SV.goals).
- Published privately as an artifact; owner tests on a phone.
