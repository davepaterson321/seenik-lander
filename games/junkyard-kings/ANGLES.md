# Kerbside – extra angle sheets (ChatGPT prompts)

Reference images live in `angle-refs/` (one per category, showing the existing side, rear and front sheets).
Attach ONE reference image per ChatGPT chat, paste the prompt, and send back the result.

## Order of work
1. **Sheet A – rear three-quarter, slightly from above** (driving view, spin frames)
2. **Sheet B – front three-quarter, eye level** (spin frames, showroom, auction)
3. Damage sheets later (see TODO.md) – they must copy the final angles, so do them after A and B.

With side, front, rear, A and B (plus mirroring) the car has 8 directions for spinning.

## Cars per sheet (cell order: top-left, top-right, bottom-left, bottom-right)
| Category | Cars |
|---|---|
| city | Fiat 500C (cabrio), Mini Cooper (5-door-style hatch), VW up!, Toyota Aygo |
| sports | Abarth 124 Spider, Nissan GT-R, Toyota GR86, Porsche 911 |
| estate | BMW 3 Series Touring, Audi A4 Avant, Volvo V60, Tesla Model 3 |
| hothatch | VW Golf GTI, Ford Focus ST, Renault Clio, Peugeot 208 GT |
| trucks | Toyota Hilux, Ford Ranger, Ford Transit, VW Transporter T6 |
| crossover | Nissan Juke, Ford Puma, Range Rover Evoque, Kia Sportage |
| civic | Honda Civic Type R (single car, centred) |

## Prompt A – rear three-quarter from slightly above
```
I have attached my existing pixel-art sheets of these four cars (side, rear and front views): [CARS].
Draw the SAME four cars again, in the SAME 2x2 grid order as the attached SIDE sheet, but each seen from a REAR THREE-QUARTER view: the camera is behind the car and about 35 degrees to the side, and raised slightly (about 15 degrees above) so you can see a little of the roof, the whole rear end and one full side. Show the same side of the car that the side sheet shows.
Keep the cars identical to my sheets: same proportions, same shapes, same wheels, same pixel-art style, same thick dark outlines and shading, same lime green (#00FF00) body paint, same dark windows. Do NOT change the design of any car.
Use a flat solid magenta (#FF00FF) background. No ground shadow, no floor, no reflections, no text, no labels.
Do NOT draw any manufacturer logos, badges or lettering. Leave number plates as plain blank white rectangles.
All four cars the same size, centred in their quarter of the picture with space around them, nothing touching the edges. Landscape image, 1536x1024.
```

## Prompt B – front three-quarter, eye level
Same as Prompt A, but replace the camera sentence with:
```
each seen from a FRONT THREE-QUARTER view: the camera is in front of the car and about 35 degrees to the side, at eye level (not raised), so you can see the whole front end and one full side. Show the same side of the car that the side sheet shows. Steering wheel / driver on the RIGHT-hand side (UK cars).
```

## Civic (single car)
Use the same prompts, but say "this one car" and centre it in a square 1254x1254 picture instead of a 2x2 grid.

## Prompt C – dead behind, raised camera (the classic chase-cam view)
Same as Prompt A, but replace the camera sentence with:
```
each seen from DIRECTLY BEHIND (the camera is exactly in line with the centre of the car, no sideways angle), raised about 20 degrees above the car and looking slightly down, so you see the whole rear end, the rear window and a little of the roof. Perfectly symmetrical left to right.
```
Used for the main driving view; steering blends between this and Prompt A's rear three-quarter.
