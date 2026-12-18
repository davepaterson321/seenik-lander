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
saliva suction, crooked teeth + wires, tongue/uvula reactions, per-customer favourite colour.

## Relaxing update (v2)
- **Hi-res canvas**: logical 480x270, backing store 3x (`S=3`) so real text is crisp; pixel art is still drawn at logical pixels.
  `txt()` now uses real text (Fredoka via Google Fonts, falling back to Trebuchet/system-ui); all-caps strings are auto-converted to
  sentence case by `fixc()`. The 3x5 pixel font is kept only for big headings (scale > 1).
- **Bigger tools**: drawer tiles 58x45 with 32px icons (3 columns, drawer 184px wide), cursor tools drawn at 48px, lens radius 36,
  larger tool radii. Joystick deliberately not added: direct touch/mouse is faster and more intuitive for children.
- **Soft UI**: `softBtn()` rounded buttons with eased hover/press (no hard clicks). MENU button opens Resume / Problem key /
  Music on-off / Sounds on-off / Next tune. Settings persist in localStorage (`goldbite_v2`).
- **Audio**: all SFX go through a low-pass bus with attack envelopes (sine/triangle only). Scraper = soft wooden tock, drill =
  low hum, water = airy swish. **Music**: 10 original generative tracks (`TRACKS`: key, scale, chord loop, seeded tune), triangle
  bass, sine pads, soft arpeggio, echo; each plays twice then shuffles to the next. Nothing is copied from real songs.
- **Rules**: 4 patience hearts per patient. Pulling a *savable* natural tooth (not rotten/chipped) = -1 heart and a pulled-good fee;
  every 2nd healthy-drill ouch = -1 heart; each granted wish gives a heart back. 0 hearts = patient walks out (score capped 15).
- **Personalities** (`persona.trait`): *picky* (worried at 1 unrequested extra, loses a heart per 2), *easygoing* (tolerates 2),
  *free spirit* (extras are loved, flair bonus). "Extras" = unrequested fancy teeth, gems beyond a gem wish, unwished stickers/braces.
- **Final rinse**: each tooth has `rinse` 0..1, reset by any treatment, raised by the Water tool. RINSE bar in HUD; 10% of score.
- **Score** = 35% wishes + 45% health + 10% rinse + 10% patience - ouches*3 - good-teeth-pulled*6 (+ flair), gaps cap 55.
- **Bill** on result screen: itemised (clean teeth, fillings, pulls, new teeth, crowns, gems, braces, wishes, rinse bonus, flair,
  tip) minus fees (good teeth pulled, ouches). Customer pays the total; cash accumulates.
- **Nurse**: with the Magnifier held, tap a tooth -> Nurse Nina gives a plain-English diagnosis and the ordered tool list.
- **Effects**: foam bubbles (behind and in front of teeth, capped at ~330, popped by Water), tartar/plaque chunks, drill sparks,
  big water splash + rings, droplet particles (cap 900), portrait moods angry/worried, blinking.

## Update v3 (feedback round)
- Music: lead/arp folded to <= C5, no square waves; warm detuned-saw synth pad + retro 8th-note bass on even tracks.
- Forgiving targets: tools find the nearest tooth within ~5-6px, bigger erase radii (brush 12, scaler 8.5, polish 11), bigger drill/fill/gem snap.
- Close-up window (touch only): while a tool is held down, a zoomed inset shows the tool at work on the opposite side of the screen.
- Magnifier is back to hover-only; its card shows problem name + tool icon + tool name. Key overlay does the same.
- Nurse: bottom-left button -> teeth get numbered badges -> tap one -> panel with diagnosis + checklist. Steps are never removed;
  each has a live checkbox (`STEPORD` done tests). Closing the panel leaves a compact docked checklist with the tooth pulsing.

## Update v4 (UI layering + crispness)
- **Nurse = one bar**: bottom strip (y212-254, right of the Nurse button) with the tooth name, a one-line summary and tick chips.
  No modal panel, so nothing overlaps the drawers (they now end at y212) or the teeth. Bar swallows its own taps; X dismisses.
- **Input routing is strictly top-down** (modals -> HUD buttons -> drawers -> nurse button/bar -> nurse-mode pick -> stage).
- Drawers: 4-column tiles, shorter panels, vertical side labels (TOOLS reads top-down, BLING bottom-up) with grip dots.
- **Crisp canvas**: `fit()` picks integer S (2..5) so one canvas pixel = one device pixel (pixelated) when within 15% of the
  fitted size, otherwise it renders at a higher S and smooths. Lens/close-up buffers rebuild when S changes.
- Typeface: Nunito (Google Fonts) with system fallbacks; tiny labels use ExtraBold for legibility.

## Update v5 (roots + implants)
- Natural teeth have roots (`paintRoots`, 24px; two prongs for the back teeth, one for the rest, tinted green-brown when rotten).
  They are drawn between the face and the gums, clipped to the mouth opening, so the gum hides them until a tooth is pulled.
  The pull distance is 30px so the roots start to appear; the flying tooth carries its roots.
- **Implants**: an extracted natural tooth leaves a bare socket. New IMPLANT item (first on the Teeth page): tap an empty socket to
  fit a post (`t.post`, drawn as a small silver screw). Replacement teeth only go onto a socket with a post and have no roots.
  Pulling a fancy tooth leaves its post. Posts are billed (GBP 12), the nurse checklist and key list "Implant then New tooth".

## v6 – font fix, X-ray and hidden problems
- **Font**: the rounded Nunito read as "comic" at heavy weight; switched to Inter (600/700) via `setF`, with a 0.94 size factor because Inter is wider (`fitF` still guards chips/labels).
- **Hidden problems**: from patient 2 a visit can be `ache`, `both` or `cosmetic`. Ache visits get 1–2 teeth (2 only after patient 3) with either deep hidden decay (`cav` entry with `hid:true`, not painted until drilled) or a root abscess (`t.abs`).
- The patient states symptoms (and a side/position) in the speech bubble instead of the greeting; a `Toothache gone` wish (`WISH.ache`, test `hiddenLeft()===0`) sits in the normal wish chips.
- **X-RAY tool** (last tool in the drawer): like the magnifier it has no cursor/tap action; `drawXray()` renders a 2x circular lens of per-tooth X-ray sprites (`paintXray`, cached by state key). Scanning within 13px of a hidden spot sets `found`, which adds Nurse/magnifier/key diagnoses (`deep`, `abscess`) and a pulsing red marker.
- **Treatment rules**: deep decay needs the drill (only once found) then a filling; abscess needs pulling (no heart penalty), implant post, new tooth. Drill/crown on those teeth are refused with a hint. Bill adds "Hidden problems fixed".
- Tests: `tests/hidden.cjs`.

- Follow-up: in the X-ray every unfilled problem is purple (decay at the top of the crown = drill+fill). Internal rot (`t.abs.k` = `root` halo at the tip, or `pulp` mass inside the tooth) is purple too and needs the tooth removed.

## v7 – tooth shades
- 5 shades (`SHADE_YEL`), same yellow tint the natural teeth use. Replacement "Tooth" (was White) carries `t.shade`; it is painted through the white ramp mixed with `YEL`.
- **Shade guide** tool (11th tool): lens-style like the magnifier. Held against a tooth it shows that tooth's shade; over a gap it shows the target to aim for.
- **Target** = mean yellowness of the patient's natural, uncrowned, non-rotten teeth, computed live (`targetShade()`), so whitening moves the target.
- **Picker**: holding the Tooth item shows a vertical 1–5 strip at the left edge; shade 1 (bright white) is the default and resets for every patient (`curShade`).
- **Scoring**: ≥2 steps off = 0.6 penalty each + hint; exact match pays £5 on the bill. Fancy teeth are exempt. Nurse gains a "Match shade" step for gap/rot/inner-rot.
- Tests: `tests/shade.cjs`.

## v8 – shade follow-ups and two new tracks
- Shade guide now reads the tooth directly under the finger/pointer (no 46px lens offset) and lingers 1.6s after a touch ends, so a plain tap works.
- Magnifier card gets a "Shade N" row; Nurse tips name the target shade and say "whiten first" when the patient wants a whiter smile.
- **Fillings** take the picked shade (`q.shade`); the picker also shows while holding the Filling tool. A filling 2+ steps off its tooth costs 0.4; exact matches count towards "Shade matched".
- **Forgiving whitening** (`followWhiten`): while whitening, fillings and fitted teeth that were within one step of the old shade shift to the new one.
- **Music**: two styles in the existing engine — `funk` (Velvet Waiting Room: dorian, e-piano stabs, bouncy bass, soft kick/shaker) and `east` (Bamboo Garden: pentatonic plucks, held fifth, soft gong, breathy lead). 12 tracks now.

## v9 – pain meter and mouthwash
- **Pain meter** in the status strip between Patience and the money: fills from unresolved hidden problems (`statCache.pain`: 0.4 deep decay, 0.6 inner rot, capped at 1), eases down as they are fixed. It shows pain whether or not the X-ray has found the problem, so a patient who still hurts can't be missed. No confirm dialog on Done.
- **Mouthwash** (last tool): hold it over the mouth, pink liquid rises (`mw.lvl`), at full it swishes for 1.5s and then drains and sets `mouthDone`. Any later treatment (`soil`) clears it again, so it stays "the last thing you do". Effects are small: +£5 bill line, −4 score and a hint when skipped. Per-tooth Water stays as it was.
- Tests: `tests/mouthwash.cjs`.

## v10 – simplification pass
- **Inspection**: the Shade guide tool is folded into the Magnifier card (problems plus shade; gaps show "Aim for shade N"). **X-ray stays its own tool** in the drawer (an in-between attempt that made it a Magnifier mode was reverted — the owner's kids like it as a separate tool). Tools drawer: 11 tools.
- **Water is just a cleaning tool**: the Rinse bar, rinse score weight (10%), "Fresh rinse bonus", the per-tooth "Final rinse" nurse step and its hint are removed. The Pain bar takes the Rinse slot. Mouthwash is the only finish step. Score = 35% wishes + 50% health + 15% patience (−4 if no mouthwash).
- **Nurse bar**: header shows the tooth, one-line diagnosis and a shade chip ("Shade 3" / "Aim: shade 3" for gaps); then ordered step chips. A clean-looking tooth on an ache patient gets an "X-ray it" step (ticks when the X-ray has passed over it). Teeth with nothing to do show a one-line note. Tip text is no longer dead data.

## v11 - Christmas characters and stuck sweets

- **Christmas switch:** `const XMAS=true;` near `PERSONAS` in `index.html`. Set it to `false` after the holidays and back to `true` next December. The four seasonal patients (`PERSONAS_XMAS`) are only added to the pool when it is on.
- **Characters:** The Grinch (green skin all around the mouth, Santa hat, grumpy, Picky), Rudolph (antlers, big red nose that shows above the mouth, Easygoing), Santa Claus (white beard fluff round the lips, glasses, Easygoing) and the Naughty Elf (elf hat and ears, blush, smirk, Free spirit). Each has its own lines for hi / happy / angry and a matching bling wish pool.
- **Stuck sweets (`jams`):** gummy bears and worms wedged between two neighbouring teeth. Every patient has some. Tweezers lift a gummy in one tap. Deeper gunk near the roots ("deep") cannot be tweezed ("Too deep - use floss!"), so the new **Floss** tool is needed: saw it up and down across the gap. Both kinds can be flossed.
- **Rules:** each left-over jam costs health (0.6 gummy, 0.5 deep), shows as `stuck` in the magnifier, Nurse steps and Key, adds a "Stuck bits flossed" line to the bill (GBP 4 each) and a hint if one is left. Pulling a neighbouring tooth drops the jam.
- **UI:** Floss is tool 10 (X-ray stays its own tool, Mouthwash is last, 12 tools in 3 rows). The Key now has 16 rows laid out in two columns plus wide rows.

- **Pulling for a wish (v11b):** a healthy tooth can be pulled without the "good tooth" penalty when the patient has an unfinished fancy-tooth wish (gold, silver, wood, fangs...) and there are not yet enough free gaps for it (`gapForWish`). Once a gap exists, pulling more good teeth is penalised again.

- **Faces (v11c):** Grinch has yellow eyes with red-veined slit pupils, heavy brows and fur tufts; Rudolph has ears, a lighter muzzle, forehead spots and a scarf; Santa has bushy brows, rosy cheeks and a full beard. Santa's mouth surround in the main window is now a full ring of layered white fluff.

- **Character art (v11d):** Grinch and Rudolph portraits are now hand-drawn figures (`drawFig`, persona field `fig`) after the reference pictures: Grinch has a pear-shaped green head, hair tuft, yellow slit eyes and a wide grin on a bare green body; Rudolph has an egg-shaped head, big antlers, round eyes, red nose, smile and a bare reindeer neck and chest. No clothes on either.

## v11e - Key screen tidy

Key rows use one geometry (row 17, pill 16, icon 15) so labels, swatches and pill text share a centre line; both columns stay inside the panel; title, subtitle and footer have their own bands. `iconRow` now centres its text on the icon. Christmas portraits are clipped to their frame.
