# Gold Bite Dental - a pixel-art dentist game

Single-file HTML5 canvas game (`index.html`, no build, no assets - all art and audio generated in code).
Each customer arrives with a grubby mouth and a few wishes. Clean, fix, pull, replace and bling their teeth, press the
green tick, and the client gives a thumbs up or down, stars and a payment.

## Run / test
Open `index.html` in a browser. Headless checks live in `tests/` (see `tests/README.md`). Debug hook: `window.__g`
(teeth `T`, `mode`, `held`, `wishes`, `health`, `stats`, `result`, `drawers`, `placeTooth`, `extractTooth`, `evaluate`,
`finish`, `client(x,y)` logical->client coordinates).

## The brief (from the owner, Dec 2026)
- Close-up of a mouth with teeth showing, like a dentist VR game, but pixel art. Touch (or mouse) each tooth.
- Tools drawer pulls out from the RIGHT, treatments/bling drawer from the LEFT.
- Clean, scale, polish, drill/fill, pull with pliers, replace broken/rotten teeth; replacements and extras: gold,
  Dracula fangs, diamantes, a full ruby tooth, braces and other weird stuff.
- Client request at the top with small icons; thumbs up/down or a score when DONE (tick) is pressed.
- Every customer is a random mix of problems. Keep it non-gory (extractions leave a clean socket, tooth just pops out).

## Architecture cheat-sheet
- Canvas 480x270, CSS-scaled with `image-rendering: pixelated`. Own 3x5 bitmap font (`FONT`, `txt()`, 4px per char at scale 1).
- Mouth: `buildStage()` pre-renders `bg` (face, lips, cavity, tongue) and `fg` (gums, drawn OVER tooth roots so teeth look
  rooted). Teeth are drawn between them. Opening is two half-ellipses (`MO`).
- Teeth: 16 static slots (`SL`; row 0 upper, row 1 lower, 8 each: premolar, canine, lateral, central, central...).
  Per patient `T[]` = slot geometry + state: `present, kind, rot, chip, crown, cav[], yel, gloss, gem, sticker, braces, L`.
  `L` = four per-pixel Uint8Array layers (`pl` plaque, `ta` tartar, `sn` stain, `fo` foam). Tools erase layers locally,
  so scrubbing is physical, not a timer.
- `paintTooth(st, canvas, time)` renders one tooth pixel-by-pixel into its own canvas (also used for drawer icons):
  shape mask (`inShape`: gum-end narrow, rounded bite edge, fang taper, chip notch), 4-step colour ramps per `kind`,
  facets (ruby/emerald/diamond), moving glint on bling, dirt layers, cavity spots, bracket/gem/sticker sprites.
  It also sets `st.dirt` (weighted dirt fraction) used for scoring. Bling teeth re-paint every ~90 ms (`anim`).
- Input: pointer events (mouse + touch). `onDown/onMove/onUp`. Drawers: tap or drag the edge tab; picking an item closes
  the drawer and the item follows the pointer (tool tip = pointer). `act` holds the current gesture (pliers grab etc).
- Scoring (`evaluate`, `finish`): penalty per tooth (gap 1.4, rot 1.2, chip 1.0, unfilled cavity 0.7 each, dirt up to 0.8);
  `health = 1 - penalty / initialPenalty`. Score = 40% wishes + 60% health - 5 per ouch; any gap caps score at 55.
  Stars: 90 / 75 / 55. Thumb up at 55+. Pay = 0.6 x score + 8 per wish.

## Problems (all visually distinct; see the in-game KEY)
Plaque (crusty beige/green) - brush, leaves foam. Tartar (brown lumps) - scaler. Stains (yellow-brown) - polisher. Slime (green goo with drips,
layer `sl`) - water. Foam - water. Cobweb (`t.web`, white strands + spider) - tweezers. Cavity (purple) - drill then filling. Rotten
(black/green, buzzing flies) and chipped - pliers or a crown. Gap - fit a tooth. Yellow teeth - whitening gel (optional unless wished).
`PROBS` table drives both the KEY overlay and the magnifier card; `diagnose(t)` reads a tooth's live state.

## Tools (right drawer)
Magnifier (first tool; held at the start of a game; lens follows the pointer, 2x zoom, card lists the problems of the tooth under
the lens with the tool icons needed, `LOOKS GREAT!` when clean; on touch the lens sits above the finger) - Brush (erase plaque, leaves foam) - Scaler (erase tartar, leaves stain) - Polisher (erase stain, raises gloss, needs
clean tooth) - Water (hold: clears foam, a little plaque) - Drill (hold on purple cavity -> hole; holding on a healthy tooth
makes a hole + OUCH) - Filling (tap a drilled hole) - Pliers (wiggle sideways to loosen, then pull away from the gum:
down for upper teeth, up for lower) - Tweezers (tap to peel gems/stickers/braces/crown).

## Treatments (left drawer)
TEETH page (tap an empty gap): white, gold, silver, Dracula fang, ruby, emerald, diamond, rainbow, wooden, cheese.
BLING page: gold/silver crown (covers a rotten, chipped or cavity tooth, an alternative to pulling), 4 gems, star and
heart stickers, braces (tap again to remove; wire links neighbours), whitening gel (hold on a tooth).

## Decisions log
- Replacements only go in empty sockets (forces the pull-then-fit loop the owner described); crowns are the shortcut.
- Extraction is never gory. Healthy-tooth pulls and drilling healthy enamel make the client wince ("OUCH!"); only drilling
  costs score (5 each), extraction just leaves a gap that must be filled.
- Wishes come from a per-customer pool (`PERSONAS[].pool`) so personalities matter (Count Gary: fangs/ruby, Pirate Pete:
  gold/wooden...). 1 wish early, up to 3 later. Problems also ramp slightly with patient number.
- Foam from brushing/polishing counts as dirt (small weight) so the Water tool has a purpose.
- First patient shows blinking PULL ME! tags on both drawer tabs until each has been opened once.
- KEY button (top right, or K) opens the legend; it also opens automatically on the very first start. Magnifier is held by default
  so a new player sees the diagnosis cards immediately. Added after the owner found problems hard to tell apart.
- Touch: the tool icon is drawn above the contact point (tip = finger position) and hidden when the finger lifts.

## Ideas not built yet
Tooth jar / collection of pulled teeth, tips-funded shop (unlock rarer teeth), timer mode, floss tool, mirror tool,
saliva suction, crooked teeth + wires, tongue/uvula reactions, per-customer favourite colour, music.
