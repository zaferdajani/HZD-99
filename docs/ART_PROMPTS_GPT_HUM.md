# Prompts for GPT — THE HUM and the character menu (2026-11-29)

The owner's order (2026-11-29): "Give me a prompt to hand over to GPT to generate images, artwork,
graphics, whatever you need." Everything that plays today as a code-drawn stand-in, in the order it
matters (ART_QUEUE 2ch, 2ci, 2cg). The hero and her crystal sword are NOT here: they are made only from
their canon plates (ledger: "wrong versions of the sword"), which ChatGPT cannot hold.

How: send MESSAGE 1 once, with the two reference images attached; then one request per message, in
order. For each boss send the PLATE first and its PARTS SHEET right after it, in the same chat, so the
parts are cut from that exact design. Save every image as PNG at full size, named as given.
What comes back is keyed (`tools/plate.cjs`), cut (`tools/agentparts.cjs` / `HUM_SHEET`), archived in
`assets/source/hum/gpt/` and credited in `assets/CREDITS.md` as generated.

---

## MESSAGE 1 — paste once, first

Attach: `assets/source/beasts/alpha2/green_plate.jpg` and `assets/backgrounds/swamp_far.jpg`.

```
I am making art for a 2D side-scrolling action game, CLAWBYTE. Its world is a land of machine
animals: every creature is a robot animal built of armoured plates. Image 1 shows how a creature
must look. Image 2 shows how a background must look. Match them in everything you make for me.

CREATURE STYLE (image 1): painted, 3D-shaded game art. Smooth and finished: not pixel art, not flat
vector, not a cartoon. Matte dark graphite armour plates with bone-white / ivory accent panels,
bronze ball joints with visible rings at every joint, thin seams between plates. A creature
corrupted by "the Eye" has glowing purple eye-lights and thin purple light running in its seams.
One soft key light from the upper left.

BACKGROUND STYLE (image 2): painted, atmospheric, muted colours, old machinery grown over by
nature, a few small cyan lights, depth fading into haze.

RULES FOR EVERY CREATURE, CHARACTER, PART OR ICON IMAGE (they are technical: the game cuts each
image out by its background colour):
1. Background: ONE flat pure green #00FF00, edge to edge. No gradient, no floor, no ground line,
   no cast shadow, no vignette. If the subject itself has green in it, use flat magenta #FF00FF.
2. NO outline, NO rim light, NO glow, halo or light ring around the body, no motion lines, no
   comic effects, no smoke, sparks or particles. Light only INSIDE the body (eye-lights, seams).
3. The whole subject in frame with a clear margin all round. Nothing cropped.
4. Side view, true profile, facing LEFT, unless I say otherwise.
5. No text, letters, numbers, labels, watermark or signature anywhere.
6. One subject per image, unless I ask for a sheet.
7. A PARTS SHEET: the creature taken apart into separate pieces, in ONE row from left to right
   in the order I give, with a wide gap of background between pieces, nothing touching or
   overlapping. Every limb drawn STRAIGHT, not bent. The same side view, design, colours and scale
   as the creature's plate. Each piece ends in a clean flat cut where it joins its neighbour, and
   any socket left open by a removed piece is closed with plate.
8. An ICON SHEET: the objects in ONE row, left to right in the order I give, same size, wide gaps.

Reply "ready" and I will send the requests one at a time.
```

---

## THE HUM'S BOSSES — a plate, then its parts sheet

### 1. VENOMSPIRE — `venomspire_plate.png` (landscape)
```
A giant mechanical SCORPION, the corrupted sage of a hive kingdom. Low, wide and heavy, about three
times longer than it is tall, its tail raised in a high arch over its back with the stinger poised
forward above its head. Oxidised rust-red armour plates with ivory edge panels and bronze joints,
purple light in the seams, four small purple eye-lights on the front of the carapace. Two large
crushing pincers held forward, slightly open. Eight thick jointed walking legs, all planted. The
tail: six segments, then a bulb with a curved black stinger and one drop of bright green venom at
its tip (so use the MAGENTA background). Side view, facing left.
```
### 2. VENOMSPIRE PARTS — `venomspire_parts.png` (widest landscape)
```
The scorpion you just made, taken apart into a parts sheet, in this order left to right:
1 HEAD: the front carapace with its eyes and mouth parts, cut flat at the back.
2 BACK: the body, seven plated bands, with NO legs, NO pincers and NO tail (sockets closed).
3 TAIL SEGMENT: one tail segment, drawn once.
4 TELSON: the stinger bulb with its curved black stinger.
5 CLAW: one pincer, open, with its arm.
6 LEG: one walking leg, straight.
Magenta background.
```
### 3. WIDOWLOOM — `widowloom_plate.png` (landscape)
```
A giant mechanical BLACK WIDOW spider, a corrupted mini-boss. Glossy black lacquered plates with
ivory joint rings and bronze ball joints. A big glossy round abdomen with a red hourglass mark on
its underside, visible low on the side. Eight small purple eye-lights, two short fangs. Eight long
thin legs with high knees, standing on the ground. Side view, facing left.
```
### 4. WIDOWLOOM PARTS — `widowloom_parts.png` (widest landscape)
```
The spider you just made, as a parts sheet, left to right:
1 HEAD: the front body (cephalothorax) with its eyes and fangs, NO legs (sockets closed).
2 ABDOMEN: the glossy globe with the red hourglass on its underside.
3 UPPER LEG: one leg from hip to knee, straight.
4 LOWER LEG: the same leg from knee to foot, straight.
```
### 5. WAXWARD — `waxward_plate.png` (landscape)
```
A large mechanical GUARD BEE, a corrupted mini-boss that plugs the hive's door with its head.
Heavy armoured head plate like a shield, mandibles closed. Dark graphite thorax, the abdomen banded
in honey-ochre and graphite, four wax glands closed on its underside. Wings folded back along the
body: a smoky amber membrane in a bronze frame, drawn OPAQUE, not see-through. Six legs standing on
the ground, purple eye-lights. Side view, facing left.
```
### 6. WAXWARD PARTS — `waxward_parts.png` (widest landscape)
```
The bee you just made, as a parts sheet, left to right:
1 HEAD with the mandibles closed.  2 THORAX with NO legs and NO wings (sockets closed).
3 ABDOMEN.  4 LEG, top section.  5 LEG, middle section.  6 LEG, foot section (all straight).
7 WING: one wing, flat and outstretched, opaque.
```

## THE AGENT AND THE KEEPER

### 7. SMOKER — `smoker_plate.png` (portrait)
```
A tall robed machine, an agent of the Eye who keeps the hive dull with smoke. Sinister and quiet.
A hood of layered wax-paper sheets, pale amber; a long robe of soot-dark cloth over a thin metal
frame; one purple eye-light deep in the hood's shadow. One hand holds a chain from which hangs a
brass censer with smoke holes. NO smoke drawn (the game draws it). Standing, side view, facing left.
```
### 8. SMOKER PARTS — `smoker_parts.png` (widest landscape)
```
The robed machine you just made, as a parts sheet, left to right:
1 HEAD: the hood and head, ending in a flat cut at the base of the neck.
2 TORSO: chest and shoulders with NO arms (shoulder openings closed with cloth).
3 SKIRT: the robe from the waist down, no legs showing.
4 UPPER ARM, straight.  5 FOREARM with its hand, straight.  6 LEG, straight, with its foot.
7 CENSER: the brass censer hanging straight down from its chain, vertical.
```
### 9. WICK — `wick_rest.png` and `wick_talk.png` (portrait, two images, same scale)
```
WICK, an old wax-chandler robot who kept the hive's light. Friendly, NOT corrupted: soft cyan
eye-lights. Short, round and stooped; ivory ceramic and brass, hardened wax drips on his shoulders,
a leather apron, a belt of candle moulds and a ladle. On his head a small lamp: a warm flame inside
a glass chimney (light inside the glass only, no glow round him). Side view, facing left.
Image A (rest): standing, hands folded on the apron. Image B (talk): the same, one hand raised as he
explains. Same size and the same feet line in both.
```

## THE HIVE'S CREATURES — one plate each, corrupted (purple eye-lights)

### 10. `hum_worker.png`
```
A small mechanical HONEYBEE in flight: wings spread (opaque amber membrane in bronze frames), legs
tucked, graphite and honey-ochre bands, purple eye-lights. Side view, facing left.
```
### 11. `hum_lancer.png`
```
A slim mechanical WASP hovering to aim: long narrow body, yellow-ochre and black bands, wings spread
(opaque), a long straight sting pointing forward and down. Side view, facing left.
```
### 12. `hum_nurse.png`
```
A rounder, softer mechanical NURSE BEE in flight, carrying a small wax-pot in its front legs, honey
and ivory plates, wings spread (opaque). Side view, facing left.
```
### 13. `hum_grub.png`
```
A mechanical bee LARVA (grub): pale ivory segmented plates, curled into a C, lying on its side, a
small mouth-plate at the front. Side view, facing left.
```
### 14. `hum_dangler.png`
```
A mechanical SPIDER hanging upside-down (as if from a thread, but draw NO thread): black and ivory
plates, legs half-curled, fangs out. Side view.
```
### 15. `hum_spiderling.png`
```
A small mechanical SPIDERLING crawling low on its eight legs, black and ivory plates. Side view,
facing left.
```

## THE ITEMS — one icon sheet

### 16. `hum_items.png` (widest landscape, MAGENTA background)
```
An icon sheet of objects, each about the same size, left to right:
1 the scorpion's STINGER, curved and black, with a green venom drop at its tip;
2 3 4 three small glass vials of ROYAL NECTAR: pale gold, deep amber, dark honey;
5 a vial of bright green VENOM;
6 7 two HIVE SEALS: hexagonal wax-seal medallions, each pressed with a different symbol, no letters;
8 the CARRIER NOTE: a small wax cylinder engraved with a musical stave, no letters.
```

## THE BACKDROPS — full paintings, NOT green (style of image 2)

### 17. `hum_far.png` (landscape)
```
A background painting: inside a machine hive the size of a mountain. Comb galleries hang under a
stone overhang; hexagonal comb fills the distance; wax-sealed halls; nectar channels with a faint
amber glow; warm honey light, a few cold purple glows where the Eye's corruption is. No characters,
no creatures. The bottom third fades into dark haze (the game draws the ground over it).
```
### 18. `hum_widowhall.png` (landscape)
```
A background painting: a dark hall deep in the same hive, old grey webs strung between cracked comb
pillars, dust in the air, a little cold purple light. No characters. Bottom third fades to dark.
```
### 19. `hum_scorpionpit.png` (landscape)
```
A background painting: the sage's chamber at the hive's heart, a wide dome of old comb and stone
over a pit of crushed wax and sand, broken nectar channels, warm amber light from above, a few
purple glows. No characters. Bottom third fades to dark.
```

## THE CHARACTER MENU (ART_QUEUE 2cg)

### 20. `menu_backplate.png` (landscape, full image, NOT green)
```
A menu background: dark parchment engraved with fine machine schematics (gears, conduits, a cat
robot's joint diagrams) in brass and teal lines. No figures, no text. Calm, so text can sit on it.
```
### 21. `menu_medallions.png` (icon sheet, widest landscape)
```
Seven round brass-and-teal medallion icons in one style, left to right: EQUIPMENT (a gauntlet),
INVENTORY (a satchel), NEURAL TREE (branching circuits), PACK (a wolf's head), RELICS (a crystal
shard), MAP (a folded map), SYSTEM (a gear). No letters.
```
### 22. `menu_extra.png` (icon sheet, widest landscape)
```
Left to right: a CREST EMBLEM for a robot cat's claws (three claw marks inside a ring); an ornate
brass CARD FRAME, empty inside (fill the inside with the background colour); a REPAIR KIT; a COPPER
COIL; a QUEST PARCEL wrapped in cloth and string. No letters.
```

## HER GEAR, PAINTED TO HER (owner, 2026-11-29: "hero should change look according to gear")

The Gear portrait (js/charmenu.js `cmWearLayers`) lays what she wears on her bare turnaround: the crystal
blade(s) cut from the menu art (`tools/bladecut.py`), the Hide Shell, and the Dash Jets — the jets are a
realistic render on a painted figure and read as pasted on, and her boots do not change at all. These
replace them. Attach `assets/characters/hzd_8yaw_bare.webp` and say: "this is the character; image 2 is
the gear's real design" (attach the matching `assets/characters/gear/` file).

### 23. `gear_jets_painted.png`
```
The backpack thrusters from image 2, repainted in the exact painted style of the robot cat in image 1:
twin rounded tanks on a small frame, the same ivory, graphite and brass colours, soft painted shading.
Seen in THREE-QUARTER view from behind-left, as they would sit on her back in image 1's second figure.
Sized for her: about one third of her height. Flat green background, no flame, no glow, nothing else.
```
### 24. `gear_boots_airjump.png`
```
A pair of AIR-JUMP BOOTS for the robot cat in image 1, in her exact painted style and at her size:
small, round, ivory with brass rims and a tiny thruster nozzle at each heel, the design of image 2
simplified to her chibi proportions. Seen in the same three-quarter view as her feet in image 1's
second figure, standing, side by side. Flat green background, no flame, no glow, nothing else.
```
### 25. `gear_sword_painted.png`
```
The CRYSTAL SWORD of image 2 (a clear faceted crystal blade, a dark metal grip with one gold ring)
repainted in the painted style of image 1, sized for her back: about three quarters of her height.
Straight, vertical, tip up. Flat green background, no glow round it, no sparkles, nothing else.
```

## THE HIDE SHIRT — MIREJAW's skin, worn (owner, 2026-11-29)

"I don't like the backpack looking shield ... Shirt is better. That is made of the skin of the crocodile."
Then, of a stand-in cut from the skin's own item picture: "This is absolutely not a crocodile skin. It is
somewhat like a cut scene from the crocodile instead of actually using its skin in a nice visual way."
The game lays a seamless hide texture over her body, cut to her silhouette in every frame
(js/sewer.js `swDressCell`), so the TEXTURE is what makes the shirt. Attach MIREJAW's plate
(`assets/source/swamp/` — his idle frame) as image 2 for the hide's real design.

### 26. `hide_shirt_tex.png` (square, SEAMLESS)
```
A seamless, tileable texture of a crocodile's back hide, taken from the mechanical crocodile in image 2:
rows of raised oblong armour scutes (osteoderms) in warm grey-taupe metal, each scute with a low
ridge down its middle, darker leathery seams between the rows, small pebbled scales filling the gaps.
Seen flat from straight above, even soft light from the upper left, no perspective, no shadow cast
off the edge. NO purple lights, NO glow (the skin is shed and dead). The left edge must continue
seamlessly into the right edge, and the top into the bottom. Fill the whole square, no background.
```
### 27. `hide_shirt.png` (square, flat green background)
```
A SHIRT made from the crocodile hide of image 2, for the small robot cat in image 1: a short
sleeveless tunic of crocodile scutes stitched together with leather laces down the sides, a soft
leather collar, the scute rows running across the chest like a real crocodile's back. Sized for her
chibi body. Front three-quarter view, laid as an object, nobody wearing it. Painted in image 1's style.
Flat green background, no glow, no outline, nothing else.
```
### 28. `mirejaw_skin.png` (square, flat green background)
```
The SHED SKIN of the crocodile in image 2: the whole sloughed hide lying flat and empty, the scute
rows of the back, the pebbled flanks, a hollow outline of the four legs and the tail, slightly curled
at the edges, dry and dull warm grey. NOT a piece of armour cut off the body, NOT a machine part: a
real shed skin. No purple lights, no glow. Flat green background, nothing else.
```

## VENOMSPIRE'S STINGER WITH ITS EMERALD (owner, 2026-11-29)

"Notice how the stinger is huge ... The bigger the stinger, the more dangerous the scorpion is, which means
that your stinger should be big. Maybe it has a shiny emerald inserted into it that sparkle or shines
whenever it's about to hit using it." The game now draws the bulb taller than the body; the code that makes
the emerald flash in the strike's warning (js/venomspire.js vsBake `gem`) lifts the plate's own green pixels,
so the emerald must be in the painted plate. It replaces `assets/characters/hum/venomspire/telson.webp` and
must keep its exact frame: attach that file as image 1.

### 29. `telson_emerald.png` (same size and framing as image 1, flat MAGENTA #FF00FF background)
```
Repaint image 1, the stinger of a giant mechanical scorpion, EXACTLY as it is: the same size in the frame,
the same angle, the same bronze ball joint at the right, the same curved black stinger ending at the bottom
left, the same red armour panels and ivory plates. Change ONE thing: set a large cut EMERALD into the side
of the bulb, in a bronze bezel, faceted and deep green, catching the light with one small bright glint —
like a gem set into armour. No green anywhere else, no venom drop, no glow round the bulb, no outline, no
shadow, no text. Flat magenta background.
```
