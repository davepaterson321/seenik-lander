# Junkyard Kings - asset brief (for an image generator)

General rules for EVERY sheet
- Pixel art, hard edges, NO anti-aliasing, NO blur, NO dithering noise, limited palette, 1px dark outline, light from top-left.
- Flat solid MAGENTA background (#FF00FF) so it can be cut out. One sheet = one subject type, items on a regular grid, equal spacing, nothing overlapping.
- Ask for a big canvas (e.g. 1536px wide). We downscale with nearest-neighbour, so large + crisp is fine.
- Recolour trick: paint ONLY the body paint in pure lime green (#00FF00-ish, with normal shading light/dark greens). Glass, lights, trim, tyres, grille stay normal colours. The game swaps the hue to any colour and adds stripes/wraps itself.

## 1. Cars (3 views each, same car, same scale)
Cars needed (generic shapes, no badges/logos): small hatchback, hot hatch, saloon, estate, SUV/crossover, pickup, sports coupe, supercar, van, small city EV.
Per car:
 a) SIDE view, pure profile, facing RIGHT, wheels ON the ground line.   -> garage + auction
 b) REAR view, straight on, centred, tail lights on.                    -> driving (the one that matters most)
 c) (optional) 3/4 front view.                                          -> title / shop
Wheels: also one sheet of WHEELS ALONE (side view) - 6 rim styles (steel, 5-spoke, mesh, multi-spoke, turbine, gold deep) + a tyre - so we can swap rims.
Prompt starter: "Pixel art sprite sheet, game asset, [hatchback] car, side profile facing right, body painted flat lime green, realistic proportions like a real 2010s [Ford Fiesta-sized] hatchback, 1px dark outline, hard pixels, no anti-aliasing, magenta background, 3 rows x N columns".

## 2. Engine bay (top-down, bonnet open)
 - One EMPTY bay per fuel type: petrol, diesel, electric (fenders/frame/wheel arches visible, nothing fitted).
 - Parts, each in 4 states: WORN (rusty, grimy) / STOCK (clean silver-black) / SPORT (blue anodised) / RACE (gold/carbon, bling). Same position and size in all 4 states, top-down, magenta background.
   Petrol: air intake, spark plugs (row of 4), exhaust manifold, turbo, ECU box.
   Diesel: injectors, turbo, particulate filter, intercooler, ECU box.
   Electric: battery pack, motor, inverter, cooling loop/radiator, control software board.
 - Plus a base engine block per fuel type (petrol / diesel) and the electric motor housing.

## 3. Motorway scenery (side-on, will be scaled)
Pine tree (snow), palm tree, neon lamp post, ordinary lamp post, road sign, gantry sign, concrete barrier segment, guard rail segment, traffic cones, billboard.
Backdrops (wide, 1536x512, seamless tile left-right): snowy alpine mountains, sunset coast, neon city skyline.

## 4. Traffic (REAR view only, grey-painted so we can tint): saloon, hatch, estate, SUV, white van, lorry/truck, bus, taxi.

## 5. Nice-to-have
Coin (4-frame spin), dent/crash smoke puffs, police car (side + rear, lights on/off), pickup of dirt/mud overlay.
