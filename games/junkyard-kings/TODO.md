# Kerbside – to do (everything asked for so far)

## Done
- Auction, garage workshop, wash (soap/rinse/polish, coverage bar, pinch zoom, 2-finger swipe turn), wheels, paint (spray, shiny, roofs, stripe kits, wraps), engine bay (tap part, repair mini-jobs, replace), drive, real-scale cars, front/rear/side sprites for all cars, random starter car, garage exit button in drive, turn arrows.

## Customer jobs (built 2026-12-16, v1)
Hub JOBS button -> board of 3 garage cars (wash plus 1-4 extras by rep level: polish, scratches, dents, worn parts, kerbed alloys). Pays fee + parts at cost (+ bonus for Elite detail). Can't sell/drive them; hand back free. Rep +10..25, goal 'Finish a customer job'. Ideas next: repeat clients with favourites/loyalty, rush jobs with a bonus, fleet jobs (2-3 cars), jobs that need a test drive or a police-safe delivery drive, client reputation unlocks.

## Game arc review (2026-12-16)
Loop as it stands: BUY (live auction or marketplace) -> FIX (wash, scratches/dents, engine bay, wheels, paint) -> DRIVE (motorway: start on a slip road, traffic, police, take the garage exit) -> SELL (auction with reserve) -> profit and rep -> repeat.
What worked: each stage feeds the next (dirt/damage from driving, crash damage -> body shop, parts -> value -> sale profit).
Gaps found and what was done:
- Blind buying at the live auction: DONE - lot overview strip (verdict + issue chips, repairs estimate, fixed-up value, smart max bid); marketplace cards show a needs-work pill.
- No long-term goal: DONE - Garage Rep levels (10 titles, level-up cash bonus) and 3 rolling goals on the hub (buy, sell, profit, drive earnings, garage exit, escape police, fit parts, repair).
- Still open: rep has no unlocks yet (idea: extra bays, higher-class lots, new routes, shows); no reason to drive other than coins; selling is only the 16s auction (idea: instant dealer offer at ~70% value); wash/paint/wraps not in goals; Day counter only moves on a sale.

## Done since
- Eye-level three-quarter views for all cars; 8-view workshop spin; drive crash tiers (BUMP prang = swing to 3/4 and recover; big hit = SPIN OUT through all angle frames; write-off = friendly tow, free exit option). No cash lost on hits - damage is fixed at the body shop.

## Police (in progress)
- Built with a placeholder car (white estate + Battenburg + flashing bar); chase, mirror, fine, escape all work. Waiting on user's police art (prompt 1 sent: rear lights off / left / right + rear 3/4). To do when art arrives: add to build_sprites (fixed livery, no recolour), swap polSprite() to use it, use the 3/4 for pull-over/spin; prompt 2 could be a front/side set for A-roads.

## Next (agreed)
0. Motorway upgrade (keep the basics): lane-changing and merging traffic with indicators, slip roads, lorries, motorway exit signs and a real slip-road exit to finish; police + speed-camera warning; slow-speed angle views on A-roads/tracks (decisions: no cash loss on hits; kid-friendly write-off)
1. Angled sprites: rear 3/4 from above (A) + front 3/4 (B) per category -> use in driving and spin (ANGLES.md)
2. Damage: scratches, dents, PAD buffing and crash damage are done in code; still to do: real damage art, a dent-fixing mini-game, smashed panels
3. Spin: car spins on the track when you lose control, using the extra angle frames

## Proposed, awaiting your decision
- Dirt after driving: gentler road film, polish protects, £5 rinse
- Police car at the roadside that chases you if you speed; escape with speed or a tunnel; fines
- Tunnels (darkness, headlights, coins)
- More reasons to drive: test drives for buyers, time trials, races (winner keeps the car), daily challenges, engine upgrades affecting speed
- Garage Rep / street cred level bar with unlocks (better lots, more garage slots, new routes, shows)

## Backlog
- Typed "make an offer" flow (number pad, seller accepts/rejects, one more try, then frozen out)
- eBay-style auction/listings restyle (waiting for your screenshots)
- Less text-heavy screens; restyle auction hall, marketplace, listings and drive HUD
- Motorway scenery art; Detail tier and sell bonus for shine
- More tool art from you (spray can, foam, bucket, bin, spanner, tray, turntable)
- Show paint and wraps on every view in the preview; small front preview beside wraps
- Update SCOPE.md and ASSETS.md; tidy notes

## Dead parts, car sheet, engine warning
- Done: dead engine part (won't run; shown in lot report/chips; fit new to fix), wreck can kill a part, rare mid-drive ENGINE WARNING (exit in time = just worn, else dead), CAR SHEET ledger + to-do list, police front in the mirror (placeholder `polFront`).
- Art wanted: police front sheet (off / left / right / front three-quarter).

## Next arc: damage close-up, own car, errands, fuel (agreed direction 2026-12-17)
1. (DONE, unpublished) Damage close-up: pins on the car + DAMAGE button; zoomed paint-colour panels, code-drawn dents/scuffs/chips/scratches; tools = suction puller/hammer (dents), pad (light scratch), sand+fill+polish (deep), spray mini-game (respray after big crash). Replaces the black crash lines. Reuse c.scr / c.dent data.
2. (DONE, unpublished: MY CAR, bays by rep level, drive-for-sale warning + wear) Start as a private one-car enterprise; more garage slots unlocked by rep. Own daily car (starter), never drive cars you intend to sell (miles lower value, extra wear). Daily car needs no washing.
3. Errands (trade-themed, no school run/supermarket/parcel): collect supplies from the store, collect a part from the parts shop, collect someone's car from another garage and drive it back, test drives for jobs.
4. Parts: a truly dead part can't be repaired; buying may be "not in stock" -> order it (wait) or drive to the parts shop.
5. Fuel gauge (slow drain) with petrol station on a motorway slip road; petrol/diesel fuel, electric charge (slower, cheaper).
6. Motorway: hard shoulder on the left, central reservation, oncoming carriageway as a mirror image.
7. Economy: price ladder realistic (Fiat 500-style cheap -> Skyline/Tesla -> Porsche 911); a battered 911 is affordable mid-game if you put in the work.
8. Dropped: collection screen of owned cars.

## Done in the big pass (2026-12-18, unpublished until noted)
- Price scale reworked (911 42k, GT-R 32k, Tessa 20k...); auction/market pools gated by base*.5 vs cash.
- Time of day (MORNING/AFTERNOON/EVENING/NIGHT), WAIT button, evening/night auctions cheaper but rougher.
- Parts: stock roll, order (2 days) or drive to parts shop errand (take a garage exit).
- Fuel gauge per car, home fill-up, SERVICES exits (odd junctions) with dearer fuel / slow EV charge, out-of-fuel recovery.
- Motorway: left hard shoulder, central reservation, oncoming carriageway with front-view cars, signs moved onto the reservation.
- STILL TO DO: supplies errand, collect-a-car-from-another-garage errand, job deadlines, project-car pricing check, real phone testing of all of the above.

## Detailing rework + service (2026-12-19)
- Wash now = soap + rinse only (no haze). POLISH stage: apply polish (haze), buff with cloth, PAD for stubborn patches (older/scratched cars). Then WAX stage: apply, buff. Polished paint gets a subtle vibrant boost; waxed gets a subtle sparkle.
- SERVICE tab: dipstick (oil) + coolant/brake fluid/screen wash top-ups; fluids drain with driving; low fluids lower value, full service adds a little.
- Shop header decluttered (fuel moved into car sheet, zoom hint only first few visits).
- Open: hub rename + destinations row, job types split (detailing/bodywork/repairs/servicing), supplies + collect-a-car errands, job deadlines.

## UI rework plan: Home, car menu, linear Restore flow (proposed 2026-12-19, awaiting go)
Home: rename hub to HOME. Top = job strip (customer jobs / errands), middle = your cars, bottom = destinations (Auction, Market, Supplies, Parts shop, Drive). Shops/buying equipment live here only.
Car tap -> options sheet: Restore (workshop) / Go somewhere (drive) / Sell / Car sheet.
Restore = one linear stepper with overall condition bar + per-step bars; only the current step's tools shown, no locked tools:
 1 Wash (soap, rinse)  2 Engine bay (parts, dead parts, service fluids)  3 Dents (suction pull)  4 Deep damage (machine + pad, sand/fill) + kerbed alloys  5 Respray (only if needed)  6 Polish (compound with machine, then finish polish with cloth)  7 Final rinse + Wax seal.
 Steps with nothing to do auto-tick. Wheels and Paint (colour/wrap) become optional "Customise", outside the pipeline.
 Damage close-up is absorbed into steps 3-5 (scratch rubbing no longer a separate screen).
Supplies: counters for polish, wax, pads, fluids; low/empty prompts go to Home shops: order (next day paid, free if 2 days) or drive to the store (errand).
Drive: "Go somewhere" lists destinations (Parts shop, Supplies store, Services, free drive); parts/supplies runs use the existing exit-errand mechanism.
Build order: A Home + car menu + destinations; B Restore stepper; C supplies/orders/drive-to-shop; D job types + deadlines.

## UI rework shipped (2026-12-19): Home, Restore stepper, supplies, job types

- **HOME** replaces the hub: gear icon (sound/reset), job-type strip on top (DETAIL / BODY / REPAIRS / SERVICE with counts), car cards with a thin heart + health bar, places row (AUCTION, MARKET, SHOP, STOCK), big DRIVE, three to-dos.
- Tap a car -> icon sheet: RESTORE, CUSTOMISE, DRIVE, SELL, INFO, MAKE MINE (customer cars get DELIVER instead of SELL/MAKE MINE).
- DRIVE -> COIN RUN or SUPPLY STORE (errand; exit the motorway at a garage exit, then you are in the shop with 15% off, instant).
- **Restore stepper** (shop in `restore` mode): only the steps the car needs - wash, engine, fluids, alloys, dents, scratches, respray, polish, wax. Past steps are icons (green tick, red if skipped), the current one has a label, future ones are dots. NEXT/SKIP/FINISH (or DELIVER) at the bottom. Heart bar under the stepper; tap it for the car sheet.
- Damage steps open the close-up filtered to that damage type and return/advance when done (`DM.f`).
- Tools are progressive: SPONGE until every side is soapy then HOSE; POLISH ON then BUFF (+PAD only when stubborn patches remain); WAX ON then BUFF. No locked cards, no buying on the restore page.
- CUSTOMISE keeps the old five-tab workshop (`SH.mode==='tune'`).
- **Supplies**: `SV.sup={kits,wax,pads,fluid}`, starter gift 3 polish + 2 wax + 2 pads + 4 bottles. Wax used per car waxed, 1 pad per car for machine work (or per deep-scratch group), fluid bottle = ~50%. STOCK modal on Home; out-of-stock modal offers ORDER or DRIVE THERE. Orders: next day +£8, two days free (`SV.sord`, delivered in `advTime`).
- **Customer jobs** split into four types with 2 on the board each; each job has a deadline (late = 20% less, no bonus). Servicing jobs use the fluids step.
- Ending a drive now returns Home.

Collect-a-car errand done (DRIVE > COLLECT A CAR: take a garage exit, a customer job car joins your job bay with +£25). Still open: more bays as a reason to own several cars; rep unlocks; real phone check of everything above.

## Town driving, take 2 (2026-12-19)
- The top-down town was dropped (needed overhead art). Town driving now uses the same behind-the-car view as the motorway: slow (30 mph limit), single-lane streets with oncoming traffic, houses, trees, lamp posts, parked cars, a zebra crossing, kerbs.
- DRIVE > TOWN > pick a destination (Supply store, Parts shop, Customer garage, Petrol). A sat-nav panel gives TURN LEFT / RIGHT / STRAIGHT ON with distance. At a junction, slow down and steer the way it says: the road swings round and the car shows in the rear three-quarter art. Wrong turn or missed turn adds a junction. Park in the blue bay on the left to arrive.
- Errands (out-of-stock parts, supplies, collect-a-car) now route into town via `startErrand`.
- Fixed: a duplicate `mixc` function (damage close-up colour helper) had overridden the colour-mix used by the motorway sky, so skies could render black. Renamed to `mixd`.
- To do: pedestrians on the zebra, traffic lights, roundabouts (use the front 3/4 art), night/rain variants, speed camera, school-run style jobs.

## Regroup (2026-12-19): categories belong to OUR GARAGE, jobs stay a board
- Home: one CUSTOMER JOBS button (board of cars with their requirement lists; BRING IT IN adds the car to your job bay and returns Home). OUR GARAGE holds the cars.
- Tap a car: DETAIL / BODY / REPAIRS / SERVICE (each opens just those steps on that one car), plus ALL STEPS, CUSTOMISE, DRIVE, SELL or JOB CARD, INFO, MAKE MINE or DELIVER. Any mix of treatments can be done on one car.

## Town driving take 3 - free-steering engine (rebuild)
- Replaced the scripted-junction pseudo-3D road with a free-steering world: metres, a car with a heading, hold LEFT/RIGHT (touch pads or arrows/A-D) to turn onto any road.
- Renderer: per-pixel ground plane (road, markings, zebras, pavement, bay), real 3D house walls/roofs/windows, trees, lamps, sprites picked from the 8 angle frames by heading relative to the camera. Camera lags the car so turns show the 3/4 art.
- World: 8x8 blocks, 64 m grid, 7 m roads, left-hand lanes. 4 destinations (store, parts, garage, fuel) each with a coloured bay + beacon; compass arrow, distance and minimap in the HUD.
- Traffic: 9 AI cars follow lanes and curve through junctions, brake for anything ahead, unblock themselves. Parked cars are static. Only real sprite cars appear anywhere (motorway traffic no longer has the 20% coded cars).
- Collisions are metre based (2 circles per car); houses push the car back. Brake held at a stop reverses.
- Tests: town.cjs, town_turn.cjs, town_poi.cjs, town_ai.cjs, town_hit.cjs, town_touch.cjs; order.cjs updated.
- Not done: pedestrians, traffic lights, roundabouts, speed cameras, real-phone check.

## Town cars as real 3D models
- Town cars (player, traffic, parked) are now lofted low-poly 3D meshes drawn through the town projector, so turning is continuous - no sprite angle swaps. Profiles: up (city car), hatch, saloon, coupe, suv, pickup, van; real dimensions from carDims, colour from the car's paint/roof.
- Gone for the town: wraps/stripes, dent/scratch art and the pixel-art detail (sprites still used in the workshop/motorway). No load-time sprite warm-up any more.
- Next: per-model tuning to match the art (Up and Civic first), mirrors, rear wing, wheel arches, flat-shaded body curvature, car wraps as textures.

## Civic tuned in 3D (first hero model)
- Civic (Civico Hatch) has its own profile: art-based proportions (measured from the side art), red skirts, rear wing, mirrors, door seams, slim headlights + black grille + red intakes on the nose, tail lights, plate, black diffuser + twin exhausts, 5-spoke alloys with red calipers.
- Tuning loop: `node tests/car_compare.cjs <outdir> <modelIndex> [colour]` renders the 3D car at the art's angles; compare against the sprites (see /tmp mksheet in session; art extracted from SPRITES).
- Mesh builder supports: per-profile `gl` (glass range), `seams`, `skirt`, `alloy`, and an `x` hook for extra boxes/decals (box(), sub-faces on nose/rear).
- Gaps vs art: flat shading (no curved highlights), no thick black outline, no wipers/handles/roof fin, wraps/dents not shown.

## 3D cars inferred from the car's own art (all sprite cars)
- tqArtGeom(model) reads the side/front/rear art alpha at runtime: side silhouette -> roofline/bonnet/tail heights, front+rear silhouettes -> body width by height (belt line, tumblehome). Builds a hull (top strips with rounded edge bands, tilted cabin sides, front/rear fascias).
- The recoloured art (angFrame left/front/back) is projected back onto the hull as textures (affine triangles, 3 shade levels) so windows, lights, vents, wheels, wing etc. come from the art at every angle. 4 nearest cars within 26 m use it; others use the procedural lofted mesh. Cars with no art (Pasto, Kashqi, Leafy, Hilux Max) stay procedural.
- No top-view art exists, so roofs/bonnets are inferred: rounded edge bands + shading only (no roof details yet).
- Known gaps: wheels are flat discs on the side plane; rear-corner double detail where side and rear art overlap; hood/windscreen mapping stretches a little; mirrors only on the side plane; the colour overlay for liveries/dents isn't applied.
- Tools: tests/car_compare.cjs (art vs 3D), tests/car_models.cjs (many models), civic_drive.cjs (in-game perf).
- Wheels/tyres are now our own: wheel positions come from the art (SPRITES sw/sy/sr), the art's wheels are cut out (dark arch left), and real 3D wheels (tread band, sidewall/alloy disc, red caliper) are added. They spin with distance travelled and the player's front wheels steer. Rim upgrades (c.rim) use the game's existing rim art via drawRim.
- Front/rear art tyre blocks are erased at the lower corners; the 3D tread shows instead.

## 3D cars, take 5 — model-built, not texture-pasted
- Dropped the art-projected hull. Outline/proportions are still inferred from each car's side/front/rear art, but the hull is a 7-level ring loft (27 stations) with a proper roof (no slab/overhang) and the paint/roof colours come from the model.
- Glass, trim, lamps, plates and mirrors are modelled decals found as blobs in the art (dark/red/bright), placed on the hull surface; wheels are our own 3D wheels. No texture warm-up wait any more.
- Next: dents/wraps on 3D cars, far cars on the same model, roof details (top-down art would help).
- Civic pass: real catalogue width/height applied (art is chunky), smoother roofline, glass as clean convex panels split at pillars, corner lamps/bumper taken whole from the front/rear art and fitted to the shell, tyres tucked inside the shell width. Side-art lamps near the ends are dropped to avoid double/split lamps.
- Rolled the Civic pass out: all 24 art-backed models checked in a grid (rear 3/4); no code changes needed beyond a __g.MODELS debug getter. Weak spots: pickup load beds are filled to cab height, vans are plain boxes.
- Real-world heights (TQH table) now drive each model's body height: the ChatGPT art was generated from a prompt, not photos, so its proportions are chunky; length/width/height come from catalogue sizes, the art supplies the shape.
- Working brake lights on 3D cars (player: BRAKE/reverse; AI: slowing or queued); rear lamps dim otherwise.
- Pickups get an open load bed (rim, inner walls, liner floor, bulkhead). Known: bed/cab proportions still approximate; roll bar not modelled.
