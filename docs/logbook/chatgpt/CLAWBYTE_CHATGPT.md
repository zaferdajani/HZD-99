# CLAWBYTE - everything still to draw, for ChatGPT (438 blocks, 484 pictures)

One file, in the order the game needs it. Written by `tools/chatgpt-web.cjs` from the blocks in `docs/logbook/web/`, less what is already archived.

For each block, in one message: attach the pictures listed (open each link, save the picture, attach it, in that order), paste the "Say first" line, then the prompt. Save every picture under the file name its block gives: that name is how it is found again. Where a block attaches "the picture you saved as ...", it means the picture made by an earlier block here. Put the saved pictures in one folder and hand the folder back (upload it, or a Google Drive folder).

**Every hero picture is drawn bare: no sword, nothing on her back, no jets.**

| part | what | blocks | pictures |
|---|---|---|---|
| 1 | FIRST: Glaciere's throne hall, empty - the backdrop her throne intro needs | 001-001 | 1 |
| 2 | FIRST: the Forge Hymn - the low fronts of hot air that replace the orange circle, their spent haze, and their break under her Song | 002-004 | 3 |
| 3 | FIRST: the dragon's fire breath - the fire gathering in his jaws, the beam she jumps, and the beam the thrown sword cuts in two | 005-008 | 4 |
| 4 | FIRST: her unplugging in the Cradle, with the cable she pulls out | 009-009 | 1 |
| 5 | FIRST: the played opening - the bulb, its burst, the Cradle's gauge, the hatch from outside | 010-009 | 0 |
| 6 | FIRST: HOARFROST's fight - its turn, and its purified rise and flight | 010-011 | 2 |
| 7 | FIRST: Glaciere's fight - the ice perches she leaps between, and her tornado | 012-013 | 3 |
| 8 | FIRST: Ratchet's workshop - his four stations, his walk, and a piece of work at each | 014-018 | 5 |
| 9 | the opening: her moves without the sword, the Cradle, and the pictures to draw again | 019-046 | 31 |
| 10 | the shared effects and each unit's own effect | 047-150 | 104 |
| 11 | the effects no library covers, and the Underleaf's moves | 151-190 | 40 |
| 12 | the dragon and ice beasts still missing, the rider, and the last boss sheets | 191-203 | 13 |
| 13 | the elemental effect library | 204-244 | 41 |
| 14 | every kingdom's roof edge, wall edge and second textures | 245-286 | 84 |
| 15 | the enemies' move sheets and the NPCs | 287-438 | 152 |

Taking them in: `node tools/chatgpt-take.cjs <folder>` archives each picture as its block's next take, by its file name. `tests/prompt-paste.cjs` holds this file.

# Part 1 - FIRST: Glaciere's throne hall, empty - the backdrop her throne intro needs (1 blocks, 1 pictures)

## 001 - world.glaciere.throne_hall_empty

- Save as: `world.glaciere.throne_hall_empty__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/glaciere_throne_hall_01.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 is this game's approved painting of Glaciere's gilded ice throne hall. Paint THE SAME HALL - the same Icelandic black basalt and blue ice architecture, the tall gothic ice arches and windows, the antique gold trim, the violet light glowing under the ice, the aurora and the snowy mountains seen through the windows, the same lighting, palette and painted finish - but EMPTY: remove the throne, remove every ledge, shelf, table and pedestal, remove the creature. Nothing anyone could stand on anywhere above the floor: the space between the floor and the vaulted ceiling is open air in front of the walls and windows. Keep a flat, readable floor of dark polished ice along the whole bottom of the picture, its top edge level and straight across the full width, about one sixth of the picture's height from the bottom. Wide side view for a 2D side-scrolling action game, the camera square on to the back wall, the hall wide enough to fill the frame edge to edge with no vignette. Background art only: no characters, no creatures, no effects, no text, no frame, no UI. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

# Part 2 - FIRST: the Forge Hymn - the low fronts of hot air that replace the orange circle, their spent haze, and their break under her Song (3 blocks, 3 pictures)

## 002 - fx.furnace.hymn_front

- Save as: `fx.furnace.hymn_front__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LOW FRONT OF HOT AIR rolling along the floor from LEFT to RIGHT, seen from the side: a ragged, uneven wall of heat, only knee-high, hugging the bottom edge of the cell - shimmering orange-gold heat with a white-hot leading edge on the RIGHT side, bright embers and small dark grit kicked up and tumbling forward just above the ground, the body of the front behind the edge turning to rolling, dimmer copper haze toward the LEFT. The bottom of every frame is a flat floor line the front runs along; nothing hangs in the air above knee height except a few embers. The 8 frames are one seamless LOOP of the front rolling forward in place: the leading edge surges and falls back unevenly, the embers and grit tumble, the haze behind churns; frame 8 leads back into frame 1 with no jump; the leading edge stays at the same place on the right in every frame. NOT a ring, NOT a circle, NOT an oval, NOT an outline, NOT a smooth band: a ragged, living front. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, evenly spaced, the same size and place in every cell, each front touching the bottom of its cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground drawn, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin at the sides and top. Rich saturated colour and real contrast with deep true blacks.
```

## 003 - fx.furnace.hymn_haze

- Save as: `fx.furnace.hymn_haze__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). SPENT HEAT HAZE lying low along the floor after a wave of hot air has passed, seen from the side: a long, thin, harmless layer of dim copper and grey-brown shimmer hugging the bottom of the cell, a few dying embers settling, faint wisps of smoke curling up and thinning. It must read as SPENT and safe: dull, low-contrast, no bright edge anywhere, nothing advancing. 1) the haze still faintly warm, a few embers glowing; 2) the embers dimming; 3) the shimmer thinning; 4) wisps of smoke rising; 5) the haze breaking into patches; 6) the patches fading; 7) only faint wisps; 8) almost nothing, a last ember going out. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, evenly spaced, the haze the same width and place in every cell, touching the bottom of its cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, smooth and finished, self-luminous - not pixel art, not flat vector, not a cartoon. NOT a ring, NOT an oval, NOT an outline. NO character, NO body, NO ground drawn, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell. Rich saturated colour and real contrast with deep true blacks.
```

## 004 - fx.furnace.hymn_break

- Save as: `fx.furnace.hymn_break__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LOW FRONT OF HOT AIR BREAKING APART along the floor, seen from the side, as if a clear ringing note shattered it: the ragged knee-high front of orange-gold heat (its bright leading edge on the RIGHT) splits into pieces that lose their heat - 1) the whole front, bright; 2) it cracks, cool violet light showing through the cracks; 3) it breaks into four or five chunks; 4) the chunks scatter upward and apart; 5) the chunks cool from orange to dull copper; 6) they crumble into embers; 7) the embers drift and dim; 8) a few faint cooling motes, nothing dangerous left. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, evenly spaced, the effect the same size and place in every cell, starting at the bottom of its cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NOT a ring, NOT a circle, NOT an oval, NOT an outline. NO character, NO body, NO ground drawn, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

# Part 3 - FIRST: the dragon's fire breath - the fire gathering in his jaws, the beam she jumps, and the beam the thrown sword cuts in two (4 blocks, 4 pictures)

## 005 - fx.furnace.breath_gather

- Save as: `fx.furnace.breath_gather__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). FIRE GATHERING INTO A POINT, the wind-up before a dragon breathes: flame tongues, embers and heat ribbons drawn INWARD from all around into one small core at the centre of the cell, the core swelling from a dull red ember to a blinding white-hot sun. 1) a faint red ember, a few motes far out; 2) embers starting to drift inward; 3) thin orange tongues curling inward; 4) the tongues spiralling tighter, the core turning orange; 5) a ring of fire collapsing inward, the core bright orange; 6) the core yellow-white, tongues racing in; 7) the core white-hot, the last tongues being swallowed; 8) a compact white-hot core with a tight crimson rim, trembling; 9) the core at its brightest and smallest, about to release. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the core at the same place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 006 - fx.furnace.breath_beam

- Save as: `fx.furnace.breath_beam__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A DRAGON'S FIRE BEAM, a long straight horizontal jet of fire travelling LEFT to RIGHT, low and level, the full width of each frame: a white-hot core line running its whole length, wrapped in rolling orange and crimson flame billows, embers peeling off the top edge, a narrow bright mouth at the far left where it leaves the jaws, the right end a ragged burning head. The 8 frames are one seamless LOOP of the beam at full force: the billows roll along it left to right, the core flickers between white-hot and pale yellow, embers peel and fade; frame 8 leads back into frame 1 with no jump; the beam keeps the same thickness, height and length in every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames stacked in a SINGLE VERTICAL COLUMN, read top to bottom, each frame a long thin horizontal band the full width of the image, evenly spaced, the beam centred vertically in its band. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO dragon, NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its band with a margin above and below. Rich saturated colour and real contrast with deep true blacks.
```

## 007 - fx.furnace.breath_fork

- Save as: `fx.furnace.breath_fork__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A DRAGON'S FIRE BEAM SPLIT IN TWO, travelling LEFT to RIGHT: from the far left a single straight jet of fire (white-hot core, rolling orange and crimson billows) that, at about one third of its length, is cut and parts into TWO LINES of fire - an UPPER line bending upward and a LOWER line bending downward, leaving a dark gap between them. Toward the right end each line flicks: the upper tip whips up and the lower tip whips down, so the whole shape is a long forked SNAKE'S TONGUE made of fire, the two tips flickering apart and together. The 8 frames are one seamless LOOP: the two forked tips lash up and down like a serpent's tongue testing the air, billows rolling along both lines, embers peeling off; frame 8 leads back into frame 1 with no jump; the split point stays in the same place in every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames stacked in a SINGLE VERTICAL COLUMN, read top to bottom, each frame a horizontal band the full width of the image, evenly spaced, the shape centred vertically in its band. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO dragon, NO sword, NO character, NO body, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its band with a margin above and below. Rich saturated colour and real contrast with deep true blacks.
```

## 008 - furnace.sheet.fire_breath

- Save as: `furnace.sheet.fire_breath__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/furnace_motionb_idle_sheet.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, 2:1.**
- The prompt ends with: *eyes, chest core and tail flame.*

```text
IMAGE 1 is FURNACE CHOIR, this game's corrupted mecha dragon, drawn as one of his own animation sheets: keep his design EXACTLY - every copper and dark-bronze plate, the bat-like copper-red wing membranes, the spiked head and neck, the glowing orange chest core, the long segmented tail with the flame at its tip, his proportions and his size in the cell; redesign nothing, add nothing. Copy the sheet's layout exactly too: the same 8 cells, 4 across and 2 down, the same size of dragon in every cell, the same flat green background. Draw ONE ANIMATION SHEET of a NEW move - THE FIRE BREATH, true side view facing RIGHT, his feet planted on one ground line in every frame (the game draws the fire itself, so draw NO fire coming out of his mouth): 1) planted, wings half folded, head up, alert; 2) he lowers his chest and spreads his feet wide, bracing; 3) head drawn back and low, the chest core swelling brighter, wings lifting slightly behind; 4) jaws starting to open, neck coiled back, the core at its brightest; 5) he thrusts his head forward and LOW, level with his own knees, jaws wide open, neck stretched straight forward along the ground; 6) the same low, stretched, open-jawed pose, the whole body leaning into it, wings pressed back; 7) the same pose, a slight shudder, tail lashing behind; 8) jaws closing, head lifting, the core dimmed, spent. Each frame differs clearly from the one before it, so the motion plays smoothly. No fire, no smoke, no effects, no ground, no other objects, no text, no borders, no grid lines. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body; light only in his eyes, chest core and tail flame.
```

# Part 4 - FIRST: her unplugging in the Cradle, with the cable she pulls out (1 blocks, 1 pictures)

## 009 - hero.sheet.unplug_cable

- Save as: `hero.sheet.unplug_cable__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/characters/wake/cradle_released.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back, NO jets - only her red scarf and cape. IMAGE 2 shows ONLY the cables of the chair she sleeps in: copy the look of those thick black cables and their brass plugs exactly, take nothing else of it. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - UNPLUGGING WHILE STILL SEATED, sitting reclined as if in an invisible chair, true side view facing RIGHT. In frames 1 to 4 ONE thick black cable with a brass plug is plugged into a socket in the BACK OF HER HEAD; the cable runs from the plug out of the cell's top-left edge. Frame by frame: 1) seated, the cable plugged into the back of her head, she is still; 2) her near paw rises up behind her head; 3) her paw grips the brass plug; 4) she pulls hard, the plug coming out of the socket, her head tipping forward; 5) the plug is out and in her paw, the cable slack; 6) she lets go and the cable swings down and away out of the cell's top-left edge; 7) she touches the back of her head where the socket is, now empty; 8) she sits up, alert, ready to get down. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, the whole body inside its own cell with a margin, her body in the SAME place in every cell. No chair and no other props (the game draws the chair). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

# Part 5 - FIRST: the played opening - the bulb, its burst, the Cradle's gauge, the hatch from outside (0 blocks, 0 pictures)

# Part 6 - FIRST: HOARFROST's fight - its turn, and its purified rise and flight (2 blocks, 2 pictures)

## 010 - griffin.sheet.turn

- Save as: `griffin.sheet.turn__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/griffin/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak. It is corrupted by the Eye: purple eye-lights and thin purple light in its seams. ANATOMY in EVERY frame, never more and never fewer: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - TURNING AROUND ON THE SPOT, from facing LEFT to facing RIGHT, the way a big cat turns: 1) true side view facing LEFT, standing; 2) forelegs stepping round toward the viewer, head turning toward the viewer; 3) three-quarter view, head and chest toward the viewer, wings half folded; 4) straight FRONT view, facing the viewer, wings folded; 5) three-quarter view turning on to the right, hind legs stepping round; 6) almost side view facing RIGHT, tail swinging round behind; 7) true side view facing RIGHT, settling its weight; 8) true side view facing RIGHT, standing ready. Its feet stay planted on the same baseline in every frame; it never leaves the ground. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 011 - griffin.sheet.pure

- Save as: `griffin.sheet.pure__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/griffin/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing, but it is PURIFIED now: its eye-lights are PALE ICE-BLUE and its seams are clean silver with NO purple anywhere. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HOARFROST, the ice GRIFFIN: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights. ANATOMY in EVERY frame, never more and never fewer: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - PURIFIED, IT RISES AND FLIES AWAY: 1) kneeling on its forelegs, head low, calm; 2) rising slowly onto all four feet; 3) standing, head raised, looking back over its shoulder at the viewer, calm and grateful; 4) a slow bow of the head; 5) crouching, wings opening wide; 6) springing up, wings beating down; 7) rising into the air, legs tucked; 8) flying up and away, wings in a great upstroke. True side view facing LEFT in every frame. The first five frames on the same baseline; the last three in the air. Each frame differs clearly from the one before it. Every frame: the SAME character at the SAME size and scale, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no snow, sparks or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

# Part 7 - FIRST: Glaciere's fight - the ice perches she leaps between, and her tornado (2 blocks, 3 pictures)

## 012 - world.unicorn.perches

- Save as: `world.unicorn.perches__A.png` and `world.unicorn.perches__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Thick shelves of clear blue glacier ice with packed snow on top, frozen steel plates and a buried pipe showing faintly inside the ice. THREE separate walkable LEDGE OBJECTS stacked one above the other with wide gaps - SMALL about 4 times as wide as tall, MEDIUM about 6 times as wide as tall, LARGE about 10 times as wide as tall - seen side-on, each a SOLID block of ice whose walkable top is a gentle natural curve of packed snow, a solid ice body under the top about a third as deep as it is wide, ending at the bottom in a clean flat cut (the game draws the stem it stands on). NOT a floating island: NO icicles, drips, hanging roots, tendrils or loose chunks under it, no pointed or tapering underside, no straight edges, no square corners. Background ONE flat pure green #00FF00. No text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 013 - glaciere.fx.tornado

- Save as: `glaciere.fx.tornado__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *no ground, no text, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals. A TORNADO OF SNOW AND ICE raised by a crystal unicorn's horn: a tall narrow funnel of white and pale ice-blue wind, thin at its foot where it touches the ground and wide at its top, spinning, carrying snow flakes and small shards of ice round it, faint violet light deep inside. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom: frames 1-2 the funnel rising out of a swirl of snow on the ground, frames 3-6 the full funnel spinning (one continuous loop: 6 leads back into 3), frames 7-8 the funnel unwinding and the snow falling away. The funnel stands upright and centred in every cell, its foot on the same baseline at the bottom of each cell, the same height in frames 3-6, about 3 times as tall as wide. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creature, no ground, no text, no borders.
```

# Part 8 - FIRST: Ratchet's workshop - his four stations, his walk, and a piece of work at each (5 blocks, 5 pictures)

## 014 - ratchet.den.stations

- Save as: `ratchet.den.stations__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *lines, no sparks, smoke or effects.*

```text
IMAGE 1 shows ONLY the art style: take nothing of its subject. Painted, 3D-shaded, smooth and finished game art for a 2D side-scrolling game - not pixel art, not flat vector, not a cartoon. Draw FOUR pieces of old blacksmith workshop furniture, side by side in one row with wide empty gaps between them, each seen from the side at the same height, each standing on the same flat baseline, each about waist-high to a large adult (the grinding wheel a little taller): 1) a heavy anvil on an iron-banded tree stump, a half-made steel boot lying on it; 2) a sturdy iron workbench with a bench vise on its right end, a jointed metal glove held in the vise, a screwdriver lying beside it; 3) a big pedal-driven grinding wheel on an iron A-frame, a long flat steel bar leaning against the frame; 4) a domed iron stake on a three-legged base, a dented round metal helmet resting on the dome. Worn, rusty, well-used tools. Nothing else in the picture: no figures, no floor, no wall. No borders, no grid lines, no numbers, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow, no motion lines, no sparks, smoke or effects.
```

## 015 - ratchet.work2.anvil

- Save as: `ratchet.work2.anvil__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/ratchet/approve_plate_0.webp
  2. the picture you saved as `ratchet.den.stations__A.png` (drawn in an earlier block of this file)
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in his eyes and seams.*

```text
IMAGE 1 is RATCHET the tinker, an old, heavy, rusty humanoid robot smith: keep his design exactly - every plate, colour and proportion, the tank pack on his back, the marble-stone necklace; redesign nothing. IMAGE 2 is his workshop's four work stations: draw the one named below EXACTLY as it is there - same shape, same size against him, the SAME place in every frame. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET: 16 frames, 4 across and 4 down, read left to right then top to bottom, ONE continuous piece of work with a purpose, calm and unhurried, at THE ANVIL: he forges the steel boot on the anvil with a hammer - the anvil, stump and boot exactly as station 1 of IMAGE 2. Frame by frame: 1) standing at the anvil, hammer in hand, looking at the boot; 2) raising the hammer; 3) the blow on the boot; 4) the hammer rebounding; 5) raising it again; 6) the second blow; 7) rebounding; 8) the third blow; 9) he sets the hammer down and turns the boot a quarter turn with both hands; 10) picks the hammer up and raises it; 11) a blow; 12) a blow; 13) a blow; 14) he lays the hammer down and lifts the boot to his eye; 15) turning it in his hands, checking the sole, satisfied; 16) he sets it back on the anvil and takes up the hammer. Each frame differs from the one before it by a small, smooth step, and frame 16 leads back into frame 1. Every frame: the SAME character at the SAME size and scale as IMAGE 1, true side view facing RIGHT, the station on his right, his feet on the same baseline, the whole body and the station inside the cell with a margin. No borders, no grid lines, no numbers, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no sparks, smoke or effects (the game draws the sparks and the sounds); light only in his eyes and seams.
```

## 016 - ratchet.work2.vise

- Save as: `ratchet.work2.vise__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/ratchet/approve_plate_0.webp
  2. the picture you saved as `ratchet.den.stations__A.png` (drawn in an earlier block of this file)
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in his eyes and seams.*

```text
IMAGE 1 is RATCHET the tinker, an old, heavy, rusty humanoid robot smith: keep his design exactly - every plate, colour and proportion, the tank pack on his back, the marble-stone necklace; redesign nothing. IMAGE 2 is his workshop's four work stations: draw the one named below EXACTLY as it is there - same shape, same size against him, the SAME place in every frame. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET: 16 frames, 4 across and 4 down, read left to right then top to bottom, ONE continuous piece of work with a purpose, calm and unhurried, at THE VISE: he takes apart and refits the jointed metal glove held in the bench vise with a big screwdriver - the bench, vise and glove exactly as station 2 of IMAGE 2. Frame by frame: 1) at the bench, screwdriver set in a screw on the glove's back plate; 2) a slow turn of the wrist; 3) another turn; 4) another; 5) the screw comes out, he sets it on the bench; 6) he lifts the back plate off; 7) he leans in and looks into the joint; 8) he blows the dust out (no smoke drawn); 9) he sets the plate back; 10) the screw in, a turn; 11) another turn; 12) another; 13) the last turn, tight; 14) he loosens the vise and flexes the glove's fingers; 15) a small nod, pleased; 16) he clamps it back and picks up the screwdriver. Each frame differs from the one before it by a small, smooth step, and frame 16 leads back into frame 1. Every frame: the SAME character at the SAME size and scale as IMAGE 1, true side view facing RIGHT, the station on his right, his feet on the same baseline, the whole body and the station inside the cell with a margin. No borders, no grid lines, no numbers, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no sparks, smoke or effects (the game draws the sparks and the sounds); light only in his eyes and seams.
```

## 017 - ratchet.work2.grinder

- Save as: `ratchet.work2.grinder__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/ratchet/approve_plate_0.webp
  2. the picture you saved as `ratchet.den.stations__A.png` (drawn in an earlier block of this file)
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in his eyes and seams.*

```text
IMAGE 1 is RATCHET the tinker, an old, heavy, rusty humanoid robot smith: keep his design exactly - every plate, colour and proportion, the tank pack on his back, the marble-stone necklace; redesign nothing. IMAGE 2 is his workshop's four work stations: draw the one named below EXACTLY as it is there - same shape, same size against him, the SAME place in every frame. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET: 16 frames, 4 across and 4 down, read left to right then top to bottom, ONE continuous piece of work with a purpose, calm and unhurried, at THE GRINDER: he sharpens the long flat steel bar on the pedal grinding wheel - the wheel and frame exactly as station 3 of IMAGE 2. Frame by frame: 1) at the wheel, picking up the bar; 2) laying it on the wheel, his foot on the pedal; 3) drawing the bar along the turning wheel; 4) further along; 5) to its tip; 6) back to the heel; 7) he lifts it and looks along the edge; 8) he turns it to the other side; 9) the other side on the wheel; 10) drawn along; 11) to the tip; 12) back; 13) he lifts it and sights along its edge against the light; 14) he wipes it with a rag; 15) tests the edge lightly with his thumb; 16) lays it back on the wheel. Each frame differs from the one before it by a small, smooth step, and frame 16 leads back into frame 1. Every frame: the SAME character at the SAME size and scale as IMAGE 1, true side view facing RIGHT, the station on his right, his feet on the same baseline, the whole body and the station inside the cell with a margin. No borders, no grid lines, no numbers, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no sparks, smoke or effects (the game draws the sparks and the sounds); light only in his eyes and seams.
```

## 018 - ratchet.work2.stake

- Save as: `ratchet.work2.stake__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/ratchet/approve_plate_0.webp
  2. the picture you saved as `ratchet.den.stations__A.png` (drawn in an earlier block of this file)
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in his eyes and seams.*

```text
IMAGE 1 is RATCHET the tinker, an old, heavy, rusty humanoid robot smith: keep his design exactly - every plate, colour and proportion, the tank pack on his back, the marble-stone necklace; redesign nothing. IMAGE 2 is his workshop's four work stations: draw the one named below EXACTLY as it is there - same shape, same size against him, the SAME place in every frame. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET: 16 frames, 4 across and 4 down, read left to right then top to bottom, ONE continuous piece of work with a purpose, calm and unhurried, at THE HELMET STAKE: he beats the dent out of the helmet on the domed stake with a small rounded hammer - the stake and helmet exactly as station 4 of IMAGE 2. Frame by frame: 1) at the stake, small hammer raised; 2) a tap on the dent; 3) the hammer back; 4) a tap; 5) a tap; 6) he turns the helmet a little on the dome; 7) a tap; 8) a tap; 9) a tap; 10) he lifts the helmet off and looks into it against the light; 11) runs his thumb over the dent; 12) fits it back on the dome; 13) a tap; 14) a last, lighter tap; 15) he rubs the spot with his palm; 16) hammer raised again. Each frame differs from the one before it by a small, smooth step, and frame 16 leads back into frame 1. Every frame: the SAME character at the SAME size and scale as IMAGE 1, true side view facing RIGHT, the station on his right, his feet on the same baseline, the whole body and the station inside the cell with a margin. No borders, no grid lines, no numbers, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no sparks, smoke or effects (the game draws the sparks and the sounds); light only in his eyes and seams.
```

# Part 9 - the opening: her moves without the sword, the Cradle, and the pictures to draw again (28 blocks, 31 pictures)

## 019 - hero.sheet.wake

- Save as: `hero.sheet.wake__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WAKING IN THE CHAIR, seated reclined as if in an invisible chair. Frame by frame: 1) asleep, slumped, eyes dark; 2) a jolt runs through her, her body twitches; 3) her eyes flicker on, dim cyan; 4) her eyes light fully, her head lifting; 5) looking left, confused; 6) looking right; 7) looking down at herself, her paws flexing; 8) sitting up, alert. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 020 - hero.sheet.unplug

- Save as: `hero.sheet.unplug__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - UNPLUGGING AND GETTING UP, starting seated reclined as if in an invisible chair. Frame by frame: 1) sitting up, alert; 2) reaching one paw back over her shoulder; 3) gripping behind her back and pulling hard; 4) the pull snapping free, her body jerking forward; 5) sliding forward off the seat; 6) dropping down; 7) landing on her feet, knees bent; 8) standing steady, looking ahead to the right. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 021 - hero.sheet.cable_tug

- Save as: `hero.sheet.cable_tug__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SEATED, TUGGING AT THE CABLES, seated reclined as if in an invisible chair. Frame by frame: 1) sitting up a little, eyes dim cyan, dazed; 2) looking down over her shoulder, then back; 3) one paw lifting and reaching to her chest; 4) the paw closing on a cable that is not drawn, her elbow bending; 5) pulling, her arm straining, body tilting back against the seat; 6) the pull slips, her arm falling back and her body shaking; 7) trying the other paw, reaching behind her side; 8) both paws gripping and tugging together, her ears flat. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 022 - hero.sheet.first_steps

- Save as: `hero.sheet.first_steps__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - FIRST STEPS AND THE STUMBLE, standing on the floor. Frame by frame: 1) standing, swaying, her paws held out a little; 2) lifting the near foot, unsure; 3) the first step down, her weight wobbling; 4) the second step, her knees buckling; 5) the ankle giving way, her body pitching forward; 6) catching herself with a paw on the floor, her other foot scrabbling; 7) pushing herself upright, wobbling; 8) standing steady again, shaking her head, then looking ahead to the right. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 023 - hero.sheet.hatch_out

- Save as: `hero.sheet.hatch_out__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - STEPPING OUT OF THE JAMMED HATCH, ducking through an invisible low gap at the right. Frame by frame: 1) walking up, head lifting at the light ahead; 2) stopping, shading her eyes with one paw; 3) ducking her head and shoulders down; 4) squeezing forward, her body low; 5) pushing through on all fours, her scarf trailing; 6) her front half out, pulling her back legs after her; 7) straightening up on the far side, blinking; 8) standing in the light, looking out ahead to the right, her scarf lifting. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 024 - cradle.layers

- Save as: `cradle.layers__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__1.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *outline; light only inside the object.*

```text
IMAGE 1 is THE CRADLE, the charging chair and its charge pod built as one machine - IMAGE 2 is the same design again: keep its shape, its reclined seat, its swivel base, its brass-ringed glass charge pod with the gauge of small lamps up its front, its cables and its two servicing arms; redesign nothing, only change what is named below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. ONE LAYER SHEET of THE CRADLE, dormant, in two halves, so the game can seat the sleeper BETWEEN them. LEFT HALF = the BACK LAYER: the whole machine with the seat EMPTY - the chair, the swivel base, the charge pod, the backrest, the cables that run into the backrest - everything that stands BEHIND a robot sitting in the chair. RIGHT HALF = the FRONT LAYER, in exactly the same size, position and baseline as the left half so the two line up when laid on top of each other, and holding ONLY the parts that stand IN FRONT of a robot sitting in the chair: the near armrest, the front lip of the seat, the near servicing arm, and two slack cable loops draped across the seat's side - and nothing else, the rest of the right half empty green. True side view facing RIGHT. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated. No borders, no grid lines, no text, no letters, no numbers. Background ONE flat pure green #00FF00, edge to edge, no ground, no cast shadow. NO outline, NO rim light, NO glow or halo round the outline; light only inside the object.
```

## 025 - hero.sheet.cradle_sit

- Save as: `hero.sheet.cradle_sit__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WALKING UP TO A CRADLE AND SITTING DOWN, ending seated reclined as if in an invisible chair (the same seated pose the waking sheet starts from). Frame by frame: 1) walking in from the left, calm; 2) slowing, her head turning to the right toward the chair; 3) stopping at the seat edge, looking at it; 4) hopping up onto the seat, her paws on the armrest; 5) turning in place on the seat, her scarf swinging; 6) lowering herself back, her paws letting go; 7) settling against the backrest, reclining; 8) reclined, still, eyes open, ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 026 - hero.sheet.plug_in

- Save as: `hero.sheet.plug_in__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - PLUGGING IN, seated reclined as if in an invisible chair. Frame by frame: 1) reclined, eyes open; 2) one paw reaching back over her shoulder; 3) feeling behind her back for the socket; 4) the paw finding it, her head tilting; 5) pushing hard, her body arching forward; 6) the plug seating, a jolt running through her; 7) her body settling back, her eyes dimming; 8) her eyes closing to a thin glow, still. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 027 - hero.sheet.charge_loop

- Save as: `hero.sheet.charge_loop__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE looping motion - CHARGING, ASLEEP, a gentle loop, seated reclined as if in an invisible chair. Frame by frame: 1) asleep, head tipped slightly back, eyes closed to a thin glow; 2) chest plates rising a little; 3) the glow in her eyes brightening a little; 4) her paws twitching once; 5) head rolling slightly to one side; 6) chest plates sinking; 7) the glow dimming; 8) back to the first pose, so the loop is seamless. Frames 1 and 8 are the SAME pose so the loop closes, and every other change is small. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 028 - hero.sheet.save_wake

- Save as: `hero.sheet.save_wake__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SAVED: WAKING FROM A FULL CHARGE, seated reclined as if in an invisible chair. Frame by frame: 1) asleep, eyes a thin glow; 2) her chest core brightening, her body still; 3) her eyes lighting fully, cyan; 4) her head lifting, her chin up; 5) her paws closing into fists, her chest lifting; 6) a deep breath, her shoulders rising and falling; 7) her eyes steady and bright, her head turning to look ahead to the right; 8) sitting up, alert, ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 029 - hero.sheet.cradle_rise

- Save as: `hero.sheet.cradle_rise__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - A CALM UNPLUG AND STANDING UP FROM A CRADLE, starting seated reclined as if in an invisible chair (the careful version of the waking unplug). Frame by frame: 1) sitting up, alert; 2) reaching one paw back over her shoulder, unhurried; 3) drawing the plug out, her arm extending behind her; 4) the plug free, her paw coming forward and opening; 5) sliding forward to the seat edge, her feet reaching down; 6) standing up, her knees straightening; 7) settling her scarf with one paw; 8) standing steady, ready, looking ahead to the right. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 030 - cradle.fx.save_flash

- Save as: `cradle.fx.save_flash__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE SAVE FLASH, drawn as LIGHT ONLY: NO pod, NO glass, NO brass, NO machine, NO object of any kind - the game lays this light over its own Cradle. A charge pod finishing its charge - a soft teal pulse swells from the middle of where the glass column stands, climbs up the brass rings one ring after another, bursts as a clean ring of pale teal light that spreads out wide and thin, a small fan of drifting teal motes rises, and the light settles to a calm steady glow. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 031 - cradle.states.meadows

- Save as: `cradle.states.meadows__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__1.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *its gauge, its glass, its seams).*

```text
IMAGE 1 is THE CRADLE, the charging chair and its charge pod built as one machine - IMAGE 2 is the same design again: keep its shape, its reclined seat, its swivel base, its brass-ringed glass charge pod with the gauge of small lamps up its front, its cables and its two servicing arms; redesign nothing, only change what is named below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. ONE STATE SHEET of THE CRADLE as found in THE MEADOWS: its seat cushion split and green with moss, moss and small ferns growing up the swivel base and into the seams, dew on the brass, a few small wildflowers at its feet. The SAME machine at the SAME size, in the SAME place, true side view facing RIGHT, standing on its feet on the same baseline in every cell, in a grid of 6 cells, 3 across and 2 down, each cell showing one state, reading left to right then top to bottom: 1) DORMANT, found empty: every lamp dark, the glass dim and dusty, the seat empty, the cables hanging slack; 2) IN MAINTENANCE: the plugs seated in the empty backrest, the cables taut, the servicing arms folded down over the backrest, one amber lamp and the lower half of the gauge lit, the seat EMPTY (the game draws the sleeper in it); 3) CHARGING: the pod's glass alight from inside with cyan, the battery core bright, the gauge lamps climbing three-quarters of the way up, the cables taut, the seat EMPTY; 4) DAMAGED, BROKEN: the glass cracked and one ring bent, one servicing arm snapped off and hanging, cables torn and trailing on the floor, the gauge lamps smashed, only a failing flicker of amber inside; 5) SAVE POINT, READY: standing steady and clean of dust, the gauge lamps all lit steady teal, the glass softly lit, the cables coiled and their plugs held up ready beside the seat, the seat EMPTY and waiting; 6) JUST RELEASED: the plugs just pulled free and swinging loose, the gauge draining with only its top lamps still lit, the servicing arms rising, the seat EMPTY. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated. No borders, no grid lines, no sleeper, no text, no letters, no numbers. Background ONE flat pure green #00FF00, edge to edge, no ground, no cast shadow. NO outline, NO rim light, NO glow or halo round the outline; light only inside the object (its lamps, its gauge, its glass, its seams).
```

## 032 - cradle.states.conduits

- Save as: `cradle.states.conduits__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__1.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *its gauge, its glass, its seams).*

```text
IMAGE 1 is THE CRADLE, the charging chair and its charge pod built as one machine - IMAGE 2 is the same design again: keep its shape, its reclined seat, its swivel base, its brass-ringed glass charge pod with the gauge of small lamps up its front, its cables and its two servicing arms; redesign nothing, only change what is named below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. ONE STATE SHEET of THE CRADLE as found in THE CONDUITS: rust bleeding down every enamel plate, brown water stains running from the seams, green verdigris on the brass, a few drips and a thin film of wet on the base. The SAME machine at the SAME size, in the SAME place, true side view facing RIGHT, standing on its feet on the same baseline in every cell, in a grid of 6 cells, 3 across and 2 down, each cell showing one state, reading left to right then top to bottom: 1) DORMANT, found empty: every lamp dark, the glass dim and dusty, the seat empty, the cables hanging slack; 2) IN MAINTENANCE: the plugs seated in the empty backrest, the cables taut, the servicing arms folded down over the backrest, one amber lamp and the lower half of the gauge lit, the seat EMPTY (the game draws the sleeper in it); 3) CHARGING: the pod's glass alight from inside with cyan, the battery core bright, the gauge lamps climbing three-quarters of the way up, the cables taut, the seat EMPTY; 4) DAMAGED, BROKEN: the glass cracked and one ring bent, one servicing arm snapped off and hanging, cables torn and trailing on the floor, the gauge lamps smashed, only a failing flicker of amber inside; 5) SAVE POINT, READY: standing steady and clean of dust, the gauge lamps all lit steady teal, the glass softly lit, the cables coiled and their plugs held up ready beside the seat, the seat EMPTY and waiting; 6) JUST RELEASED: the plugs just pulled free and swinging loose, the gauge draining with only its top lamps still lit, the servicing arms rising, the seat EMPTY. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated. No borders, no grid lines, no sleeper, no text, no letters, no numbers. Background ONE flat pure green #00FF00, edge to edge, no ground, no cast shadow. NO outline, NO rim light, NO glow or halo round the outline; light only inside the object (its lamps, its gauge, its glass, its seams).
```

## 033 - cradle.states.foundry

- Save as: `cradle.states.foundry__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__1.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *its gauge, its glass, its seams).*

```text
IMAGE 1 is THE CRADLE, the charging chair and its charge pod built as one machine - IMAGE 2 is the same design again: keep its shape, its reclined seat, its swivel base, its brass-ringed glass charge pod with the gauge of small lamps up its front, its cables and its two servicing arms; redesign nothing, only change what is named below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. ONE STATE SHEET of THE CRADLE as found in THE FOUNDRY: scorched black along the enamel, soot on the glass, paint blistered, the brass burnt dark and blue at the edges, small slag-drops fused on the base. The SAME machine at the SAME size, in the SAME place, true side view facing RIGHT, standing on its feet on the same baseline in every cell, in a grid of 6 cells, 3 across and 2 down, each cell showing one state, reading left to right then top to bottom: 1) DORMANT, found empty: every lamp dark, the glass dim and dusty, the seat empty, the cables hanging slack; 2) IN MAINTENANCE: the plugs seated in the empty backrest, the cables taut, the servicing arms folded down over the backrest, one amber lamp and the lower half of the gauge lit, the seat EMPTY (the game draws the sleeper in it); 3) CHARGING: the pod's glass alight from inside with cyan, the battery core bright, the gauge lamps climbing three-quarters of the way up, the cables taut, the seat EMPTY; 4) DAMAGED, BROKEN: the glass cracked and one ring bent, one servicing arm snapped off and hanging, cables torn and trailing on the floor, the gauge lamps smashed, only a failing flicker of amber inside; 5) SAVE POINT, READY: standing steady and clean of dust, the gauge lamps all lit steady teal, the glass softly lit, the cables coiled and their plugs held up ready beside the seat, the seat EMPTY and waiting; 6) JUST RELEASED: the plugs just pulled free and swinging loose, the gauge draining with only its top lamps still lit, the servicing arms rising, the seat EMPTY. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated. No borders, no grid lines, no sleeper, no text, no letters, no numbers. Background ONE flat pure green #00FF00, edge to edge, no ground, no cast shadow. NO outline, NO rim light, NO glow or halo round the outline; light only inside the object (its lamps, its gauge, its glass, its seams).
```

## 034 - cradle.states.frozen_archives

- Save as: `cradle.states.frozen_archives__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__1.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *its gauge, its glass, its seams).*

```text
IMAGE 1 is THE CRADLE, the charging chair and its charge pod built as one machine - IMAGE 2 is the same design again: keep its shape, its reclined seat, its swivel base, its brass-ringed glass charge pod with the gauge of small lamps up its front, its cables and its two servicing arms; redesign nothing, only change what is named below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. ONE STATE SHEET of THE CRADLE as found in THE FROZEN ARCHIVES: frosted white all over, ice crystals furred along every edge, frost on the glass, icicles hanging from the arms, the brass dull and cold. The SAME machine at the SAME size, in the SAME place, true side view facing RIGHT, standing on its feet on the same baseline in every cell, in a grid of 6 cells, 3 across and 2 down, each cell showing one state, reading left to right then top to bottom: 1) DORMANT, found empty: every lamp dark, the glass dim and dusty, the seat empty, the cables hanging slack; 2) IN MAINTENANCE: the plugs seated in the empty backrest, the cables taut, the servicing arms folded down over the backrest, one amber lamp and the lower half of the gauge lit, the seat EMPTY (the game draws the sleeper in it); 3) CHARGING: the pod's glass alight from inside with cyan, the battery core bright, the gauge lamps climbing three-quarters of the way up, the cables taut, the seat EMPTY; 4) DAMAGED, BROKEN: the glass cracked and one ring bent, one servicing arm snapped off and hanging, cables torn and trailing on the floor, the gauge lamps smashed, only a failing flicker of amber inside; 5) SAVE POINT, READY: standing steady and clean of dust, the gauge lamps all lit steady teal, the glass softly lit, the cables coiled and their plugs held up ready beside the seat, the seat EMPTY and waiting; 6) JUST RELEASED: the plugs just pulled free and swinging loose, the gauge draining with only its top lamps still lit, the servicing arms rising, the seat EMPTY. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated. No borders, no grid lines, no sleeper, no text, no letters, no numbers. Background ONE flat pure green #00FF00, edge to edge, no ground, no cast shadow. NO outline, NO rim light, NO glow or halo round the outline; light only inside the object (its lamps, its gauge, its glass, its seams).
```

## 035 - cradle.states.cache

- Save as: `cradle.states.cache__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__1.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *its gauge, its glass, its seams).*

```text
IMAGE 1 is THE CRADLE, the charging chair and its charge pod built as one machine - IMAGE 2 is the same design again: keep its shape, its reclined seat, its swivel base, its brass-ringed glass charge pod with the gauge of small lamps up its front, its cables and its two servicing arms; redesign nothing, only change what is named below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. ONE STATE SHEET of THE CRADLE as found in THE CACHE: crystal-grown: clusters of pale violet crystal sprouting through the seams and up the base, one crystal growing inside the glass, the enamel clouded with crystal dust. The SAME machine at the SAME size, in the SAME place, true side view facing RIGHT, standing on its feet on the same baseline in every cell, in a grid of 6 cells, 3 across and 2 down, each cell showing one state, reading left to right then top to bottom: 1) DORMANT, found empty: every lamp dark, the glass dim and dusty, the seat empty, the cables hanging slack; 2) IN MAINTENANCE: the plugs seated in the empty backrest, the cables taut, the servicing arms folded down over the backrest, one amber lamp and the lower half of the gauge lit, the seat EMPTY (the game draws the sleeper in it); 3) CHARGING: the pod's glass alight from inside with cyan, the battery core bright, the gauge lamps climbing three-quarters of the way up, the cables taut, the seat EMPTY; 4) DAMAGED, BROKEN: the glass cracked and one ring bent, one servicing arm snapped off and hanging, cables torn and trailing on the floor, the gauge lamps smashed, only a failing flicker of amber inside; 5) SAVE POINT, READY: standing steady and clean of dust, the gauge lamps all lit steady teal, the glass softly lit, the cables coiled and their plugs held up ready beside the seat, the seat EMPTY and waiting; 6) JUST RELEASED: the plugs just pulled free and swinging loose, the gauge draining with only its top lamps still lit, the servicing arms rising, the seat EMPTY. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated. No borders, no grid lines, no sleeper, no text, no letters, no numbers. Background ONE flat pure green #00FF00, edge to edge, no ground, no cast shadow. NO outline, NO rim light, NO glow or halo round the outline; light only inside the object (its lamps, its gauge, its glass, its seams).
```

## 036 - cradle.states.hum

- Save as: `cradle.states.hum__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__1.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *its gauge, its glass, its seams).*

```text
IMAGE 1 is THE CRADLE, the charging chair and its charge pod built as one machine - IMAGE 2 is the same design again: keep its shape, its reclined seat, its swivel base, its brass-ringed glass charge pod with the gauge of small lamps up its front, its cables and its two servicing arms; redesign nothing, only change what is named below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. ONE STATE SHEET of THE CRADLE as found in THE HUM: waxed over: thick amber wax dripped and set over the plates and the cables, a pale honeycomb pattern pressed into it, the brass buried under wax, the glass seen through a wax skin. The SAME machine at the SAME size, in the SAME place, true side view facing RIGHT, standing on its feet on the same baseline in every cell, in a grid of 6 cells, 3 across and 2 down, each cell showing one state, reading left to right then top to bottom: 1) DORMANT, found empty: every lamp dark, the glass dim and dusty, the seat empty, the cables hanging slack; 2) IN MAINTENANCE: the plugs seated in the empty backrest, the cables taut, the servicing arms folded down over the backrest, one amber lamp and the lower half of the gauge lit, the seat EMPTY (the game draws the sleeper in it); 3) CHARGING: the pod's glass alight from inside with cyan, the battery core bright, the gauge lamps climbing three-quarters of the way up, the cables taut, the seat EMPTY; 4) DAMAGED, BROKEN: the glass cracked and one ring bent, one servicing arm snapped off and hanging, cables torn and trailing on the floor, the gauge lamps smashed, only a failing flicker of amber inside; 5) SAVE POINT, READY: standing steady and clean of dust, the gauge lamps all lit steady teal, the glass softly lit, the cables coiled and their plugs held up ready beside the seat, the seat EMPTY and waiting; 6) JUST RELEASED: the plugs just pulled free and swinging loose, the gauge draining with only its top lamps still lit, the servicing arms rising, the seat EMPTY. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated. No borders, no grid lines, no sleeper, no text, no letters, no numbers. Background ONE flat pure green #00FF00, edge to edge, no ground, no cast shadow. NO outline, NO rim light, NO glow or halo round the outline; light only inside the object (its lamps, its gauge, its glass, its seams).
```

## 037 - cradle.states.nest

- Save as: `cradle.states.nest__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__1.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *its gauge, its glass, its seams).*

```text
IMAGE 1 is THE CRADLE, the charging chair and its charge pod built as one machine - IMAGE 2 is the same design again: keep its shape, its reclined seat, its swivel base, its brass-ringed glass charge pod with the gauge of small lamps up its front, its cables and its two servicing arms; redesign nothing, only change what is named below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. ONE STATE SHEET of THE CRADLE as found in THE NEST: overgrown: roots and thorny vines wound round the chair and through the rings, small pale fungus on the seat, leaf litter at its feet, the cables half grown into roots. The SAME machine at the SAME size, in the SAME place, true side view facing RIGHT, standing on its feet on the same baseline in every cell, in a grid of 6 cells, 3 across and 2 down, each cell showing one state, reading left to right then top to bottom: 1) DORMANT, found empty: every lamp dark, the glass dim and dusty, the seat empty, the cables hanging slack; 2) IN MAINTENANCE: the plugs seated in the empty backrest, the cables taut, the servicing arms folded down over the backrest, one amber lamp and the lower half of the gauge lit, the seat EMPTY (the game draws the sleeper in it); 3) CHARGING: the pod's glass alight from inside with cyan, the battery core bright, the gauge lamps climbing three-quarters of the way up, the cables taut, the seat EMPTY; 4) DAMAGED, BROKEN: the glass cracked and one ring bent, one servicing arm snapped off and hanging, cables torn and trailing on the floor, the gauge lamps smashed, only a failing flicker of amber inside; 5) SAVE POINT, READY: standing steady and clean of dust, the gauge lamps all lit steady teal, the glass softly lit, the cables coiled and their plugs held up ready beside the seat, the seat EMPTY and waiting; 6) JUST RELEASED: the plugs just pulled free and swinging loose, the gauge draining with only its top lamps still lit, the servicing arms rising, the seat EMPTY. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated. No borders, no grid lines, no sleeper, no text, no letters, no numbers. Background ONE flat pure green #00FF00, edge to edge, no ground, no cast shadow. NO outline, NO rim light, NO glow or halo round the outline; light only inside the object (its lamps, its gauge, its glass, its seams).
```

## 038 - hero.sheet.crouch

- Save as: `hero.sheet.crouch__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - CROUCHING - down, hold, up. Frame by frame: 1) standing; 2) bending her knees, her head dipping; 3) sinking low; 4) the lowest crouch, her scarf pooling; 5) holding the crouch, breathing in; 6) holding, breathing out; 7) rising, her knees pushing; 8) standing again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 039 - hero.sheet.ledge

- Save as: `hero.sheet.ledge__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GRABBING A LEDGE AND CLIMBING UP onto an invisible ledge at her right, her feet starting in the air. Frame by frame: 1) jumping, reaching up with both paws; 2) both paws catching the invisible ledge edge, her body swinging in; 3) hanging by her paws, her feet dangling; 4) pulling up, her elbows bending; 5) her chin and shoulders over the edge; 6) pushing up with her arms, one knee swinging up; 7) kneeling on the ledge, her paws flat; 8) standing up on the ledge. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 040 - hero.sheet.swim

- Save as: `hero.sheet.swim__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE looping motion - SWIMMING, a loop - her head above the surface line at the middle of the cell, only her head, ears and the top of her back above it (draw her whole body, the game draws the water over it). Frame by frame: 1) head up, her paws reaching forward; 2) paws pulling back; 3) her legs kicking down; 4) her body rising a little; 5) paws reaching forward again; 6) pulling back; 7) her legs kicking up; 8) back to the first pose, so the loop is seamless. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 041 - hero.sheet.pickup

- Save as: `hero.sheet.pickup__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - PICKING SOMETHING UP off the floor, an invisible object at her feet. Frame by frame: 1) standing; 2) bending forward at the waist; 3) crouching, both paws reaching down; 4) her paws closing on the object; 5) lifting it, her body rising; 6) holding it up in front of her, looking at it; 7) tucking it against her chest; 8) standing, looking ahead to the right. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 042 - hero.sheet.revive

- Save as: `hero.sheet.revive__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GETTING BACK UP AFTER A FALL - revived, starting lying slumped on the floor. Frame by frame: 1) lying slumped on her side, eyes dark; 2) a jolt, her body twitching; 3) her eyes flickering on; 4) her head lifting; 5) one paw pushing against the floor; 6) her upper body rising on her arms; 7) getting a knee under her; 8) standing up, wobbling, her eyes bright. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 043 - unsung.sheet.hurt

- Save as: `unsung.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/unsung/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *those). Light only inside the body.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE UNSUNG, the final enemy: a robed machine of the Eye's agents' family but far taller and thinner, a heavy black robe striped with the kingdoms' colours and lined in blood red, ONE great shuttered lens-eye in its hood, long needle-fingered hands, and HUSH, a long single-edged sword of dark violet crystal, in its right hand. ANATOMY in EVERY frame, never more and never fewer: ONE hooded robed body, TWO arms, TWO long hands with four needle-fingers each, ONE lens-eye in the hood (no other face), TWO legs hidden under the robe with armoured feet showing, ONE sword HUSH. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - HURT - struck in the open eye. Frame by frame: 1) stance; 2) struck: its head snapping back, the lens flinching; 3) staggering back a step; 4) reeling, a hand at the hood; 5) swaying, the iris flickering; 6) the robe torn a little more; 7) recovering; 8) stance, colder and angrier. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background one flat pure green #00FF00. NO outline, NO rim light, NO glow, halo or aura round the body, no motion lines, no speed lines, no smoke, sparks or effects of any kind (the game draws those). Light only inside the body.
```

## 044 - world.dragon.ground_fringe

- Save as: `world.dragon.ground_fringe__A.png` and `world.dragon.ground_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. A crust of black slag lumps, grey cinders and small glowing orange embers along the top of dark rock, bare rock and slag only: NO plants, NO moss, NO grass, NO ferns, NO leaves, NO green anywhere in the rock; NO smoke drawn; the background is flat pure GREEN #00FF00, never black. A long horizontal STRIP that crowns the top edge of the ground, about 8 times as wide as tall: its lower TWO THIRDS are roots, soil and the material itself, dense and opaque, which the game sinks below the ground line; its upper third breaks up into the growth named. It tiles seamlessly left to right. Seen side-on. Background TRANSPARENT (or one flat pure green #00FF00). No straight edges anywhere, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 045 - world.crystal.ledges

- Save as: `world.crystal.ledges__A.png` and `world.crystal.ledges__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. A slab of crystal-veined rock, a timber mine shelf on a rock, a cluster of flat-topped crystals. THREE separate walkable LEDGE OBJECTS stacked one above the other with wide gaps - SMALL about 4 times as wide as tall, MEDIUM about 6 times as wide as tall, LARGE about 10 times as wide as tall - seen side-on, each a SOLID object whose walkable top runs along its top edge in a gentle natural curve, a solid body under the top about a third as deep as it is wide, ending at the bottom in a clean flat cut (the game draws the stem it stands on). NOT a floating island: NO hanging roots, tendrils, vines, drips, stalactites or loose rocks under it, no pointed or tapering underside, no straight edges, no square corners. Background ONE flat pure green #00FF00. No text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 046 - world.hum.ledges

- Save as: `world.hum.ledges__A.png` and `world.hum.ledges__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. A curled fallen metal leaf, a slab of wax comb, a mushroom of riveted tin. THREE separate walkable LEDGE OBJECTS stacked one above the other with wide gaps - SMALL about 4 times as wide as tall, MEDIUM about 6 times as wide as tall, LARGE about 10 times as wide as tall - seen side-on, each a SOLID object whose walkable top runs along its top edge in a gentle natural curve, a solid body under the top about a third as deep as it is wide, ending at the bottom in a clean flat cut (the game draws the stem it stands on). NOT a floating island: NO hanging roots, tendrils, vines, drips, stalactites or loose rocks under it, no pointed or tapering underside, no straight edges, no square corners. Background ONE flat pure green #00FF00. No text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

# Part 10 - the shared effects and each unit's own effect (104 blocks, 104 pictures)

## 047 - shared.fx.stun

- Save as: `shared.fx.stun__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). STUN: a small ring of pale yellow sparks and dizzy motes circling slowly round an empty centre, flickering, looping. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 048 - shared.fx.guard

- Save as: `shared.fx.guard__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GUARD BLOCK: a blow turned aside: a sharp fan of white-blue sparks thrown off one point with a brief hard-edged flare. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 049 - shared.fx.release

- Save as: `shared.fx.release__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE INFECTION LEAVING: dark black-red virus smoke pouring out and upward from an empty centre in thin ribbons, thinning, then gone, leaving a few warm golden motes. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 050 - pack_wolf_foe.fx.bite

- Save as: `pack_wolf_foe.fx.bite__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Pack wolf's effect - a short bright bite flash, two curved fang arcs closing. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 051 - pack_wolf_foe.fx.dust

- Save as: `pack_wolf_foe.fx.dust__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Pack wolf's effect - a low puff of dust kicked from the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 052 - gravehorn.fx.horn_trail

- Save as: `gravehorn.fx.horn_trail__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GRAVEHORN's effect - a hot orange spiralling trail behind a thrown horn. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 053 - gravehorn.fx.floor_shock

- Save as: `gravehorn.fx.floor_shock__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GRAVEHORN's effect - a low wide shockwave of dust and sparks along the ground, both ways. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 054 - gravehorn.fx.rocks

- Save as: `gravehorn.fx.rocks__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GRAVEHORN's effect - a few falling rocks with dust trails. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 055 - chime.fx.note

- Save as: `chime.fx.note__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). CHIME's effect - a ring of sound: a pale violet ripple ring with a bright shard at its centre. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 056 - chime.fx.burst

- Save as: `chime.fx.burst__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). CHIME's effect - a burst of glass-like violet shards. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 057 - alpha.fx.bite

- Save as: `alpha.fx.bite__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE ALPHA's effect - two big curved fang arcs snapping closed, bright. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 058 - alpha.fx.land

- Save as: `alpha.fx.land__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE ALPHA's effect - a heavy landing burst of dust and sparks. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 059 - alpha.fx.roar

- Save as: `alpha.fx.roar__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE ALPHA's effect - a round shockwave ring of sound pressure. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 060 - nullfang.fx.null_bolt

- Save as: `nullfang.fx.null_bolt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). NULLFANG's effect - a crackling violet energy bolt, spherical with a trailing tail. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 061 - nullfang.fx.shock

- Save as: `nullfang.fx.shock__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). NULLFANG's effect - a ground shockwave of violet light running along the floor. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 062 - nullfang.fx.claw

- Save as: `nullfang.fx.claw__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). NULLFANG's effect - three huge violet claw-rake arcs. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 063 - nullfang.fx.burst

- Save as: `nullfang.fx.burst__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). NULLFANG's effect - a violet burst of energy and leaves. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 064 - tallyman.fx.bolt

- Save as: `tallyman.fx.bolt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). TALLYMAN's effect - a hot ember bolt of red-orange light. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 065 - tallyman.fx.ring

- Save as: `tallyman.fx.ring__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). TALLYMAN's effect - a low expanding ring of ember fire along the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 066 - tallyman.fx.pillar

- Save as: `tallyman.fx.pillar__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). TALLYMAN's effect - a column of red-orange fire erupting from the floor. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 067 - tallyman.fx.slash

- Save as: `tallyman.fx.slash__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). TALLYMAN's effect - a wide curved red-orange slash arc. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 068 - leash.fx.chain

- Save as: `leash.fx.chain__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). LEASH's effect - a whip-crack arc of red light following a chain. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 069 - flier.fx.feather

- Save as: `flier.fx.feather__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Iron eagle (flock)'s effect - a fan of sharp steel feathers flying, each with a short light streak. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 070 - turret.fx.lock

- Save as: `turret.fx.lock__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Turret's effect - a thin red targeting beam. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 071 - turret.fx.shot

- Save as: `turret.fx.shot__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Turret's effect - a bright violet energy shell with a short trail. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 072 - turret.fx.muzzle

- Save as: `turret.fx.muzzle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Turret's effect - a muzzle flash burst. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 073 - breaker.fx.wave

- Save as: `breaker.fx.wave__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). The Breaker's effect - a crawling wave of electric charge running along the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 074 - carrier.fx.parcel_burst

- Save as: `carrier.fx.parcel_burst__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). CARRIER's effect - a burst of violet light and paper scraps. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 075 - mirejaw.fx.splash

- Save as: `mirejaw.fx.splash__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). MIREJAW's effect - a big splash of murky water thrown up and outward. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 076 - undertow.fx.wave

- Save as: `undertow.fx.wave__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). UNDERTOW's effect - a rolling wave of dark green water. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 077 - talonhost.fx.feathers

- Save as: `talonhost.fx.feathers__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). TALONHOST's effect - a fan of steel feather projectiles with light streaks. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 078 - talonhost.fx.wind

- Save as: `talonhost.fx.wind__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). TALONHOST's effect - a gust of wind streaks. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 079 - cheetah.fx.claw_swipe

- Save as: `cheetah.fx.claw_swipe__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Cave cat's effect - a fast triple claw swipe: three thin bright amber arcs. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 080 - kiln.fx.column

- Save as: `kiln.fx.column__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). The Kiln Vent's effect - a tall column of furnace heat and flame going straight up. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 081 - blob.fx.pool

- Save as: `blob.fx.pool__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Slag crawler's effect - a flat pool of glowing molten slag on the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 082 - kilnmoth.fx.cinder

- Save as: `kilnmoth.fx.cinder__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). KILN-MOTH's effect - glowing cinders falling with short trails. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 083 - furnacechoir.fx.fireball

- Save as: `furnacechoir.fx.fireball__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). FURNACE CHOIR's effect - a molten fireball with a trail of embers. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 084 - furnacechoir.fx.heat_ring

- Save as: `furnacechoir.fx.heat_ring__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). FURNACE CHOIR's effect - an expanding ring of heat shimmer and fire. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 085 - furnacechoir.fx.pour

- Save as: `furnacechoir.fx.pour__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). FURNACE CHOIR's effect - a white-hot pouring stream of molten metal. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 086 - slagfather.fx.splash

- Save as: `slagfather.fx.splash__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). SLAGFATHER's effect - a splash of molten slag. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 087 - salamander.fx.fire_spit

- Save as: `salamander.fx.fire_spit__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Salamander's effect - a spat glob of orange fire that bursts into small flames. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 088 - wyrmling.fx.cinder_breath

- Save as: `wyrmling.fx.cinder_breath__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Cinder wyrmling's effect - a short cone of cinder breath with orange sparks. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 089 - orthrus.fx.double_bite

- Save as: `orthrus.fx.double_bite__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Orthrus's effect - a double bite: two pairs of fang arcs snapping shut with ember sparks. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 090 - basilisk.fx.stone_gaze

- Save as: `basilisk.fx.stone_gaze__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Basilisk's effect - a petrifying gaze ray of pale green light with stone-grey flecks. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 091 - golem.fx.slag_slam

- Save as: `golem.fx.slag_slam__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Forge golem's effect - a ground slam: a burst of slag chunks and an orange shock along the floor. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 092 - manticore.fx.tail_spikes

- Save as: `manticore.fx.tail_spikes__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). MANTICORE's effect - a volley of three glowing tail spikes with ember trails. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 093 - guard.fx.spark

- Save as: `guard.fx.spark__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Shield-walker's effect - a bright clink spark of a blow turned on steel. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 094 - rime.fx.frost_ring

- Save as: `rime.fx.frost_ring__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). The Rime Coil's effect - a ring of frost crystals growing outward on the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 095 - lattice.fx.ice_column

- Save as: `lattice.fx.ice_column__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). LATTICE's effect - a jagged column of ice bursting up from the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 096 - lattice.fx.spike

- Save as: `lattice.fx.spike__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). LATTICE's effect - a flying ice spike with a frost trail. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 097 - glaciere.fx.lance

- Save as: `glaciere.fx.lance__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GLACIERE's effect - a long beam of pale void light. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 098 - glaciere.fx.shards

- Save as: `glaciere.fx.shards__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GLACIERE's effect - a fan of ice shards. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 099 - glaciere.fx.orb

- Save as: `glaciere.fx.orb__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GLACIERE's effect - a dark void orb with a frost rim. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 100 - glaciere.fx.trail

- Save as: `glaciere.fx.trail__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GLACIERE's effect - a trail of frost behind a dash. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 101 - redactor.fx.bar

- Save as: `redactor.fx.bar__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). REDACTOR's effect - a black redaction bar slamming down with a violet edge. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 102 - rimestag.fx.antler_charge

- Save as: `rimestag.fx.antler_charge__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Rimestag's effect - an antler charge: a crescent of ice shards and frost. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 103 - yeti.fx.ice_boulder

- Save as: `yeti.fx.ice_boulder__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Yeti's effect - a thrown boulder of ice shattering into shards. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 104 - frostwyrm.fx.frost_breath

- Save as: `frostwyrm.fx.frost_breath__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Frost wyrm's effect - a freezing breath stream with ice crystals. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 105 - strix.fx.silent_dive

- Save as: `strix.fx.silent_dive__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Snow strix's effect - a pale blue wind crescent with drifting feathers of frost. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 106 - icewolf.fx.frost_bite

- Save as: `icewolf.fx.frost_bite__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Fenrir pup's effect - a frost bite: two fang arcs of ice-blue light and a puff of frost. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 107 - bat.fx.screech

- Save as: `bat.fx.screech__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Robot bat's effect - a sonic screech: rings of pale violet sound. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 108 - lapidary.fx.shards

- Save as: `lapidary.fx.shards__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). LAPIDARY's effect - a spray of cut crystal shards. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 109 - prism.fx.beams

- Save as: `prism.fx.beams__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). PRISM PROWLER's effect - refracted beams of rainbow-white light fanning out. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 110 - prism.fx.afterimage

- Save as: `prism.fx.afterimage__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). PRISM PROWLER's effect - a glowing afterimage silhouette of a panther. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 111 - prism.fx.arc_storm

- Save as: `prism.fx.arc_storm__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). PRISM PROWLER's effect - a storm of electric arcs. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 112 - worker.fx.sting_jab

- Save as: `worker.fx.sting_jab__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Worker bee's effect - a sting jab: a short amber needle flash with a honey drop. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 113 - lancer.fx.lance_dive

- Save as: `lancer.fx.lance_dive__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Lancer wasp's effect - a diving sting: a long amber lance streak. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 114 - grub.fx.glob

- Save as: `grub.fx.glob__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Grub's effect - a sticky glob of golden wax flying in an arc. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 115 - nurse.fx.mend

- Save as: `nurse.fx.mend__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Nurse bee's effect - a thin golden stream of wax light. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 116 - dangler.fx.silk_drop

- Save as: `dangler.fx.silk_drop__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Dangler spider's effect - a silk drop strike: a vertical line of pale silk and a fang flash. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 117 - spiderling.fx.swarm_bite

- Save as: `spiderling.fx.swarm_bite__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Spiderling's effect - several tiny fang sparks snapping in a cluster. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 118 - waxward.fx.wax_wall

- Save as: `waxward.fx.wax_wall__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). WAXWARD's effect - a rising wall of golden hexagonal wax. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 119 - waxward.fx.slam

- Save as: `waxward.fx.slam__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). WAXWARD's effect - a heavy slam of dust and wax chips. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 120 - widowloom.fx.silk

- Save as: `widowloom.fx.silk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). WIDOWLOOM's effect - a strand of glistening white silk. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 121 - widowloom.fx.web_sheet

- Save as: `widowloom.fx.web_sheet__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). WIDOWLOOM's effect - a flat sheet of sticky web on the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 122 - widowloom.fx.cocoon

- Save as: `widowloom.fx.cocoon__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). WIDOWLOOM's effect - a wrapped cocoon of silk. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 123 - smoker.fx.smoke

- Save as: `smoker.fx.smoke__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). SMOKER's effect - a rolling bank of thick grey-violet smoke. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 124 - smoker.fx.puff

- Save as: `smoker.fx.puff__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). SMOKER's effect - a burning cloud of smoke rolling along the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 125 - smoker.fx.embers

- Save as: `smoker.fx.embers__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). SMOKER's effect - a scatter of censer embers. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 126 - venomspire.fx.emerald

- Save as: `venomspire.fx.emerald__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). VENOMSPIRE's effect - a sparkling green emerald flash with four-point glints. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 127 - venomspire.fx.sand_wave

- Save as: `venomspire.fx.sand_wave__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). VENOMSPIRE's effect - a low wave of thrown sand rolling along the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 128 - venomspire.fx.crack

- Save as: `venomspire.fx.crack__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). VENOMSPIRE's effect - the ground bulging and cracking, dust spurting. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 129 - venomspire.fx.venom

- Save as: `venomspire.fx.venom__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). VENOMSPIRE's effect - a spray of bright green venom drops. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 130 - jumper.fx.pounce

- Save as: `jumper.fx.pounce__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Jumping spider's effect - a curved leap trail of pale light ending in a fang flash. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 131 - trapdoor.fx.ambush

- Save as: `trapdoor.fx.ambush__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Trapdoor spider's effect - an ambush burst: dirt flung up in a fan with a fang flash. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 132 - weaver.fx.web_throw

- Save as: `weaver.fx.web_throw__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Orb-weaver's effect - a thrown net of pale glowing silk opening wide. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 133 - huntsman.fx.leg_rake

- Save as: `huntsman.fx.leg_rake__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Huntsman's effect - a rushing rake: four long thin claw streaks. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 134 - hornback.fx.mandible_snap

- Save as: `hornback.fx.mandible_snap__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Hornback's effect - two curved horn arcs clashing shut with sparks. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 135 - skipper.fx.leap_kick

- Save as: `skipper.fx.leap_kick__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Skipper's effect - a curved green streak ending in a sharp impact flash. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 136 - pill.fx.roll_charge

- Save as: `pill.fx.roll_charge__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Pill's effect - a spinning ring of dust and plate sparks rolling forward. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 137 - twigling.fx.whip_lash

- Save as: `twigling.fx.whip_lash__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Twigling's effect - two thin brown-green whip streaks cracking. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 138 - pitmaw.fx.sand

- Save as: `pitmaw.fx.sand__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). PITMAW's effect - a spray of flicked sand. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 139 - dungthrone.fx.boulder_roll

- Save as: `dungthrone.fx.boulder_roll__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). DUNGTHRONE's effect - a tumbling ball of scrap with a dust trail. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 140 - pinner.fx.pins

- Save as: `pinner.fx.pins__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). PINNER's effect - a fan of long silver pins in flight. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 141 - orchidscythe.fx.scythe_cross

- Save as: `orchidscythe.fx.scythe_cross__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). ORCHIDSCYTHE's effect - two crossing pink-white crescents with a few drifting petals. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 142 - snare.fx.tendril

- Save as: `snare.fx.tendril__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). The Nest Snare's effect - a lashing violet tendril. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 143 - lens.fx.beam

- Save as: `lens.fx.beam__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE LENS's effect - a straight beam of violet light. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 144 - pupil.fx.gaze

- Save as: `pupil.fx.gaze__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). PUPIL's effect - a cone of violet gaze light. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 145 - motherv.fx.null_wave

- Save as: `motherv.fx.null_wave__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). MOTHER-V's effect - an expanding ring of black void light with a red edge. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 146 - motherv.fx.song_rings

- Save as: `motherv.fx.song_rings__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). MOTHER-V's effect - concentric rings of golden sound light. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 147 - motherv.fx.beam

- Save as: `motherv.fx.beam__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). MOTHER-V's effect - a wide beam of gold-white light. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 148 - theeye.fx.scan

- Save as: `theeye.fx.scan__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE EYE's effect - a sweeping fan of thin red scanning light. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 149 - theeye.fx.gaze_beam

- Save as: `theeye.fx.gaze_beam__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE EYE's effect - a narrow searing violet-red beam. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 150 - theeye.fx.stolen_song

- Save as: `theeye.fx.stolen_song__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE EYE's effect - rings of red sound light, corrupted. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

# Part 11 - the effects no library covers, and the Underleaf's moves (40 blocks, 40 pictures)

## 151 - hornback.sheet.idle

- Save as: `hornback.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hornback/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: HORNBACK: a mechanical STAG BEETLE, a heavy armoured front, huge branched mandibles, a glossy dark brown-bronze shell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) antennae twitching; 3) shifting its weight; 4) looking up; 5) looking back; 6) a leg adjusting; 7) antennae twitching; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 152 - hornback.sheet.walk

- Save as: `hornback.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hornback/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: HORNBACK: a mechanical STAG BEETLE, a heavy armoured front, huge branched mandibles, a glossy dark brown-bronze shell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WALK. Frame by frame: 1) near legs reaching; 2) body passing forward; 3) far legs reaching; 4) body passing; 5) near legs reaching; 6) body passing; 7) far legs reaching; 8) body passing. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 153 - hornback.sheet.atk1

- Save as: `hornback.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hornback/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: HORNBACK: a mechanical STAG BEETLE, a heavy armoured front, huge branched mandibles, a glossy dark brown-bronze shell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the mandible charge. Frame by frame: 1) ready, mandibles open; 2) head dropping low, the warning; 3) rear legs digging in; 4) charging forward, mandibles wide; 5) mandibles snapping shut at full reach; 6) skidding; 7) shaking its head; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 154 - hornback.sheet.hurt

- Save as: `hornback.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hornback/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: HORNBACK: a mechanical STAG BEETLE, a heavy armoured front, huge branched mandibles, a glossy dark brown-bronze shell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back a step; 3) a plate jarred loose; 4) stunned, swaying; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 155 - hornback.sheet.end

- Save as: `hornback.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hornback/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: HORNBACK: a mechanical STAG BEETLE, a heavy armoured front, huge branched mandibles, a glossy dark brown-bronze shell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) its legs buckling; 4) falling on its side; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 156 - skipper.sheet.idle

- Save as: `skipper.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/skipper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: SKIPPER: a mechanical CRICKET, long folded jumping hind legs, long antennae, green-bronze plates. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) antennae twitching; 3) shifting its weight; 4) looking up; 5) looking back; 6) a leg adjusting; 7) antennae twitching; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 157 - skipper.sheet.walk

- Save as: `skipper.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/skipper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: SKIPPER: a mechanical CRICKET, long folded jumping hind legs, long antennae, green-bronze plates. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HOP. Frame by frame: 1) crouched, hind legs folded; 2) hind legs kicking; 3) leaving the ground; 4) arcing up, legs trailing; 5) at the top; 6) coming down, legs reaching; 7) landing; 8) crouched again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 158 - skipper.sheet.atk1

- Save as: `skipper.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/skipper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: SKIPPER: a mechanical CRICKET, long folded jumping hind legs, long antennae, green-bronze plates. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the leaping kick. Frame by frame: 1) ready; 2) hind legs cocking back, the warning; 3) springing; 4) flying forward, hind legs extended in a kick; 5) the kick at full length; 6) tumbling; 7) landing; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 159 - skipper.sheet.hurt

- Save as: `skipper.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/skipper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: SKIPPER: a mechanical CRICKET, long folded jumping hind legs, long antennae, green-bronze plates. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back a step; 3) a plate jarred loose; 4) stunned, swaying; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 160 - skipper.sheet.end

- Save as: `skipper.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/skipper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: SKIPPER: a mechanical CRICKET, long folded jumping hind legs, long antennae, green-bronze plates. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) its legs buckling; 4) falling on its side; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 161 - pill.sheet.idle

- Save as: `pill.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pill/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: PILL: a mechanical PILL BUG, a dome of overlapping slate plates, many short legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) antennae twitching; 3) shifting its weight; 4) looking up; 5) looking back; 6) a leg adjusting; 7) antennae twitching; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 162 - pill.sheet.walk

- Save as: `pill.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pill/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: PILL: a mechanical PILL BUG, a dome of overlapping slate plates, many short legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ROLL. Frame by frame: 1) curling up; 2) a ball, rolling; 3) rolling, a quarter turn; 4) rolling, half turn; 5) rolling, three quarters; 6) rolling, full turn; 7) uncurling; 8) walking again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 163 - pill.sheet.atk1

- Save as: `pill.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pill/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: PILL: a mechanical PILL BUG, a dome of overlapping slate plates, many short legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the armoured roll charge. Frame by frame: 1) ready; 2) curling tight, the warning, plates clicking shut; 3) a ball, rocking back; 4) launching forward rolling fast; 5) rolling at full speed; 6) bouncing off; 7) wobbling to a stop; 8) uncurling. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 164 - pill.sheet.hurt

- Save as: `pill.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pill/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: PILL: a mechanical PILL BUG, a dome of overlapping slate plates, many short legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back a step; 3) a plate jarred loose; 4) stunned, swaying; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 165 - pill.sheet.end

- Save as: `pill.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pill/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: PILL: a mechanical PILL BUG, a dome of overlapping slate plates, many short legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) its legs buckling; 4) falling on its side; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 166 - twigling.sheet.idle

- Save as: `twigling.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/twigling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: TWIGLING: a mechanical STICK INSECT, a long thin twig-like body of bark-brown plates, long thin legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) antennae twitching; 3) shifting its weight; 4) looking up; 5) looking back; 6) a leg adjusting; 7) antennae twitching; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 167 - twigling.sheet.walk

- Save as: `twigling.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/twigling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: TWIGLING: a mechanical STICK INSECT, a long thin twig-like body of bark-brown plates, long thin legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - CREEP, swaying like a twig. Frame by frame: 1) still as a twig; 2) one leg lifting slowly; 3) swaying forward; 4) the leg placing; 5) the next leg lifting; 6) swaying; 7) placing; 8) still again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 168 - twigling.sheet.atk1

- Save as: `twigling.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/twigling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: TWIGLING: a mechanical STICK INSECT, a long thin twig-like body of bark-brown plates, long thin legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the whip strike from its disguise. Frame by frame: 1) frozen like a twig; 2) its head turning, the warning; 3) the front legs rising; 4) lashing out with both front legs like whips; 5) the lash at full reach; 6) pulling back; 7) settling; 8) frozen like a twig again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 169 - twigling.sheet.hurt

- Save as: `twigling.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/twigling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: TWIGLING: a mechanical STICK INSECT, a long thin twig-like body of bark-brown plates, long thin legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back a step; 3) a plate jarred loose; 4) stunned, swaying; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 170 - twigling.sheet.end

- Save as: `twigling.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/twigling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: TWIGLING: a mechanical STICK INSECT, a long thin twig-like body of bark-brown plates, long thin legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) its legs buckling; 4) falling on its side; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 171 - gap.fx.venom_spit

- Save as: `gap.fx.venom_spit__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A VENOM SPIT: a glob of glowing acid-green venom flying from left to right, stretching, splattering on impact into droplets that hiss and fade. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 172 - gap.fx.acid_pool

- Save as: `gap.fx.acid_pool__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). An ACID POOL: a small puddle of glowing green venom bubbling and hissing, wisps rising, slowly shrinking away. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 173 - gap.fx.web_shot

- Save as: `gap.fx.web_shot__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A SILK WEB SHOT: a strand of pale glowing silk shooting left to right and blooming at its end into a sticky web net, then hanging and fading. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 174 - gap.fx.spore_cloud

- Save as: `gap.fx.spore_cloud__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A SPORE CLOUD: a puff of sickly violet spores bursting out and drifting, tiny glowing motes swirling, thinning away. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 175 - gap.fx.corruption

- Save as: `gap.fx.corruption__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). CORRUPTION TENDRILS: thin black-and-violet veins of light crawling outward from the centre, pulsing, then withdrawing. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 176 - gap.fx.purify_flakes

- Save as: `gap.fx.purify_flakes__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). PURIFYING FLAKES: soft pure white flakes of light gathering inward to a bright point, then bursting outward and falling gently like snow. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 177 - gap.fx.song_notes

- Save as: `gap.fx.song_notes__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE SONG: rings of warm golden light rippling outward in a gentle wave, with small glowing note-like motes riding the rings. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 178 - gap.fx.sound_wave

- Save as: `gap.fx.sound_wave__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A ROAR SHOCKWAVE: a cone of rippling air bursting from left to right, distorting bands of faint light, a few dust motes thrown, fading. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 179 - gap.fx.smoke_veil

- Save as: `gap.fx.smoke_veil__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A SMOKE VEIL: thick grey-amber smoke billowing out and spreading into a hanging curtain, then thinning away. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 180 - gap.fx.honey_splash

- Save as: `gap.fx.honey_splash__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A HONEY SPLASH: a thick golden honey and wax splash bursting up, heavy drops arcing and falling, slow and sticky. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 181 - gap.fx.sand_burst

- Save as: `gap.fx.sand_burst__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A SAND BURST: rusty scrap sand erupting upward in a fan, grains and small gears flying, falling back in a dust cloud. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 182 - gap.fx.paper_shreds

- Save as: `gap.fx.paper_shreds__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). PAPER SHREDS: grey papery wasp-nest flakes bursting out and fluttering down, tumbling and drifting. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 183 - gap.fx.void_rift

- Save as: `gap.fx.void_rift__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A VOID RIFT: a tear of deep black with a thin cold violet-white edge opening, stars inside it, then sealing shut. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 184 - gap.fx.prism_beam

- Save as: `gap.fx.prism_beam__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A PRISM BEAM: a beam of white light splitting through a facet into a fan of rainbow beams from left to right, flaring and fading. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 185 - gap.fx.data_stream

- Save as: `gap.fx.data_stream__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A DATA STREAM: a ribbon of cyan light and tiny glowing glyph-like specks flowing left to right in a wave, fading at its tail. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 186 - gap.fx.feather_volley

- Save as: `gap.fx.feather_volley__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FEATHER VOLLEY TRAIL: three bright steel-white streaks with sharp tips flying left to right in a fan, thin trails behind them, fading. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 187 - gap.fx.slag_wave

- Save as: `gap.fx.slag_wave__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A SLAG WAVE: a low wave of molten orange slag rolling along the ground left to right, crust cracking, glowing drops flung up, cooling dark. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 188 - gap.fx.redact_bar

- Save as: `gap.fx.redact_bar__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A REDACTION BAR: a thick bar of pure black ink with a thin bright edge sweeping across from left to right, wiping, then dissolving into black flakes. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 189 - gap.fx.chain_whip

- Save as: `gap.fx.chain_whip__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A CHAIN LASH TRAIL: a curved trail of hot orange sparks following a chain swing from upper left to lower right, links glinting, fading. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 190 - gap.fx.save_glow

- Save as: `gap.fx.save_glow__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A RECHARGE GLOW: soft warm golden light rising in gentle waves from the bottom, small motes floating up, steady and calm, looping. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

# Part 12 - the dragon and ice beasts still missing, the rider, and the last boss sheets (13 blocks, 13 pictures)

## 191 - rider.sheet.idle

- Save as: `rider.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/alpha/approve_plate_0.webp
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
  4. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/ride/ride_contact.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the bodies (eye-lights, seams).*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). IMAGE 2 is THE ALPHA, the wolf she rides: keep his design exactly - every plate, colour, marking, the deeper chest and the fuller crest; redesign nothing; he now wears a plain riding harness (a strap band round the chest and a padded seat-plate over the shoulders) and nothing else new. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. IMAGE 4 shows how she sits on his back and how the pair are framed: take only that, not the poses. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. THE RIDER: the small white robot cat on THE ALPHA's shoulders, drawn together as ONE combined sprite - one picture of one body group - so the two never overlap wrongly: she sits upright just behind his shoulder crest with her paws on the harness, her red scarf streaming behind her, her feet tucked against his ribs; his near foreleg and the harness are in front of her legs, she is in front of his crest; the SAME layering in every frame. ANATOMY in EVERY frame, never more and never fewer: one robot cat, one wolf with four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - IDLE, mounted - at rest, breathing, looking about. Frame by frame: 1) standing at rest; 2) breathing in, his chest rising and her shoulders with it; 3) breathing out; 4) his head turning to look one way; 5) looking back the other way; 6) shifting his weight, her body swaying with it; 7) his tail flicking, her scarf stirring; 8) back to rest. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME pair at the SAME size and scale, true side view facing LEFT (the way the Alpha's own sheets face), standing on the same baseline in each row unless in the air, the whole pair inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow or halo round the bodies, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the bodies (eye-lights, seams).
```

## 192 - rider.sheet.walk

- Save as: `rider.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/alpha/approve_plate_0.webp
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
  4. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/ride/ride_contact.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the bodies (eye-lights, seams).*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). IMAGE 2 is THE ALPHA, the wolf she rides: keep his design exactly - every plate, colour, marking, the deeper chest and the fuller crest; redesign nothing; he now wears a plain riding harness (a strap band round the chest and a padded seat-plate over the shoulders) and nothing else new. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. IMAGE 4 shows how she sits on his back and how the pair are framed: take only that, not the poses. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. THE RIDER: the small white robot cat on THE ALPHA's shoulders, drawn together as ONE combined sprite - one picture of one body group - so the two never overlap wrongly: she sits upright just behind his shoulder crest with her paws on the harness, her red scarf streaming behind her, her feet tucked against his ribs; his near foreleg and the harness are in front of her legs, she is in front of his crest; the SAME layering in every frame. ANATOMY in EVERY frame, never more and never fewer: one robot cat, one wolf with four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE looping motion - WALK cycle, mounted. Frame by frame: 1) near foreleg reaching forward; 2) near foreleg planting, far hind leg pushing; 3) body passing over the near foreleg; 4) far foreleg lifting; 5) far foreleg reaching forward; 6) far foreleg planting, near hind leg pushing; 7) body passing over the far foreleg; 8) near foreleg lifting again. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME pair at the SAME size and scale, true side view facing LEFT (the way the Alpha's own sheets face), standing on the same baseline in each row unless in the air, the whole pair inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow or halo round the bodies, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the bodies (eye-lights, seams).
```

## 193 - rider.sheet.run

- Save as: `rider.sheet.run__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/alpha/approve_plate_0.webp
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
  4. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/ride/ride_contact.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the bodies (eye-lights, seams).*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). IMAGE 2 is THE ALPHA, the wolf she rides: keep his design exactly - every plate, colour, marking, the deeper chest and the fuller crest; redesign nothing; he now wears a plain riding harness (a strap band round the chest and a padded seat-plate over the shoulders) and nothing else new. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. IMAGE 4 shows how she sits on his back and how the pair are framed: take only that, not the poses. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. THE RIDER: the small white robot cat on THE ALPHA's shoulders, drawn together as ONE combined sprite - one picture of one body group - so the two never overlap wrongly: she sits upright just behind his shoulder crest with her paws on the harness, her red scarf streaming behind her, her feet tucked against his ribs; his near foreleg and the harness are in front of her legs, she is in front of his crest; the SAME layering in every frame. ANATOMY in EVERY frame, never more and never fewer: one robot cat, one wolf with four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE looping motion - RUN, the full gallop, mounted - one stride, both legs, back to the start. Frame by frame: 1) gather, all four legs under him; 2) hind legs pushing off; 3) body stretching out, all feet off the ground; 4) forelegs reaching forward; 5) forelegs landing, his chest dipping; 6) hind legs swinging forward under him; 7) gather again, her body low over his shoulders; 8) pushing off again, her scarf streaming. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME pair at the SAME size and scale, true side view facing LEFT (the way the Alpha's own sheets face), standing on the same baseline in each row unless in the air, the whole pair inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow or halo round the bodies, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the bodies (eye-lights, seams).
```

## 194 - rider.sheet.jump

- Save as: `rider.sheet.jump__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/alpha/approve_plate_0.webp
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
  4. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/ride/ride_contact.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the bodies (eye-lights, seams).*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). IMAGE 2 is THE ALPHA, the wolf she rides: keep his design exactly - every plate, colour, marking, the deeper chest and the fuller crest; redesign nothing; he now wears a plain riding harness (a strap band round the chest and a padded seat-plate over the shoulders) and nothing else new. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. IMAGE 4 shows how she sits on his back and how the pair are framed: take only that, not the poses. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. THE RIDER: the small white robot cat on THE ALPHA's shoulders, drawn together as ONE combined sprite - one picture of one body group - so the two never overlap wrongly: she sits upright just behind his shoulder crest with her paws on the harness, her red scarf streaming behind her, her feet tucked against his ribs; his near foreleg and the harness are in front of her legs, she is in front of his crest; the SAME layering in every frame. ANATOMY in EVERY frame, never more and never fewer: one robot cat, one wolf with four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - THE LEAP, mounted - takeoff, air and landing. Frame by frame: 1) crouching, his hind legs coiled, her body low; 2) springing, his forelegs lifting; 3) rising, all four legs tucking; 4) the top of the leap, stretched out; 5) starting to fall, his forelegs reaching ahead; 6) falling, his hind legs trailing; 7) landing on his forelegs, his body compressing; 8) landing on all four feet, rising back to a stand. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME pair at the SAME size and scale, true side view facing LEFT (the way the Alpha's own sheets face), standing on the same baseline in each row unless in the air, the whole pair inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow or halo round the bodies, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the bodies (eye-lights, seams).
```

## 195 - rider.sheet.land

- Save as: `rider.sheet.land__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/alpha/approve_plate_0.webp
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
  4. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/ride/ride_contact.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the bodies (eye-lights, seams).*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). IMAGE 2 is THE ALPHA, the wolf she rides: keep his design exactly - every plate, colour, marking, the deeper chest and the fuller crest; redesign nothing; he now wears a plain riding harness (a strap band round the chest and a padded seat-plate over the shoulders) and nothing else new. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. IMAGE 4 shows how she sits on his back and how the pair are framed: take only that, not the poses. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. THE RIDER: the small white robot cat on THE ALPHA's shoulders, drawn together as ONE combined sprite - one picture of one body group - so the two never overlap wrongly: she sits upright just behind his shoulder crest with her paws on the harness, her red scarf streaming behind her, her feet tucked against his ribs; his near foreleg and the harness are in front of her legs, she is in front of his crest; the SAME layering in every frame. ANATOMY in EVERY frame, never more and never fewer: one robot cat, one wolf with four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - LANDING HARD, mounted. Frame by frame: 1) dropping, legs reaching down; 2) all four feet touching, his knees bending; 3) his chest sinking low, her body pressed down; 4) the deepest crouch, her head ducked; 5) pushing up, his legs straightening; 6) his head lifting, her body rising with it; 7) shaking his shoulders once; 8) standing steady. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME pair at the SAME size and scale, true side view facing LEFT (the way the Alpha's own sheets face), standing on the same baseline in each row unless in the air, the whole pair inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow or halo round the bodies, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the bodies (eye-lights, seams).
```

## 196 - rider.sheet.scratch

- Save as: `rider.sheet.scratch__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/alpha/approve_plate_0.webp
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
  4. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/ride/ride_contact.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the bodies (eye-lights, seams).*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). IMAGE 2 is THE ALPHA, the wolf she rides: keep his design exactly - every plate, colour, marking, the deeper chest and the fuller crest; redesign nothing; he now wears a plain riding harness (a strap band round the chest and a padded seat-plate over the shoulders) and nothing else new. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. IMAGE 4 shows how she sits on his back and how the pair are framed: take only that, not the poses. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. THE RIDER: the small white robot cat on THE ALPHA's shoulders, drawn together as ONE combined sprite - one picture of one body group - so the two never overlap wrongly: she sits upright just behind his shoulder crest with her paws on the harness, her red scarf streaming behind her, her feet tucked against his ribs; his near foreleg and the harness are in front of her legs, she is in front of his crest; the SAME layering in every frame. ANATOMY in EVERY frame, never more and never fewer: one robot cat, one wolf with four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - HIS SCRATCH ATTACK, mounted - he rears and swipes a forepaw, she holds on. Frame by frame: 1) standing, braced; 2) coiling down, his hind legs gathering; 3) rearing up, his forelegs lifting, she leans back and grips; 4) at the top of the rear, his near forepaw drawn back; 5) the swipe, his forepaw sweeping forward and down; 6) the follow-through, his body leaning forward; 7) dropping back onto his forelegs; 8) back to a stand, her scarf settling. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME pair at the SAME size and scale, true side view facing LEFT (the way the Alpha's own sheets face), standing on the same baseline in each row unless in the air, the whole pair inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow or halo round the bodies, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the bodies (eye-lights, seams).
```

## 197 - rider.sheet.lunge

- Save as: `rider.sheet.lunge__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/alpha/approve_plate_0.webp
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
  4. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/ride/ride_contact.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the bodies (eye-lights, seams).*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). IMAGE 2 is THE ALPHA, the wolf she rides: keep his design exactly - every plate, colour, marking, the deeper chest and the fuller crest; redesign nothing; he now wears a plain riding harness (a strap band round the chest and a padded seat-plate over the shoulders) and nothing else new. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. IMAGE 4 shows how she sits on his back and how the pair are framed: take only that, not the poses. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. THE RIDER: the small white robot cat on THE ALPHA's shoulders, drawn together as ONE combined sprite - one picture of one body group - so the two never overlap wrongly: she sits upright just behind his shoulder crest with her paws on the harness, her red scarf streaming behind her, her feet tucked against his ribs; his near foreleg and the harness are in front of her legs, she is in front of his crest; the SAME layering in every frame. ANATOMY in EVERY frame, never more and never fewer: one robot cat, one wolf with four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - HIS LUNGE (the dash), mounted - he throws his weight forward. Frame by frame: 1) standing, braced; 2) gathering low, his shoulders dropping; 3) the spring, his hind legs driving; 4) flying low and flat, his body stretched out, her body flat along his back; 5) still flying, his jaws open, her scarf straight behind; 6) the landing, his forelegs digging in; 7) skidding to a stop, his head low; 8) rising back to a stand. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME pair at the SAME size and scale, true side view facing LEFT (the way the Alpha's own sheets face), standing on the same baseline in each row unless in the air, the whole pair inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow or halo round the bodies, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the bodies (eye-lights, seams).
```

## 198 - rider.sheet.howl

- Save as: `rider.sheet.howl__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/alpha/approve_plate_0.webp
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
  4. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/ride/ride_contact.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the bodies (eye-lights, seams).*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). IMAGE 2 is THE ALPHA, the wolf she rides: keep his design exactly - every plate, colour, marking, the deeper chest and the fuller crest; redesign nothing; he now wears a plain riding harness (a strap band round the chest and a padded seat-plate over the shoulders) and nothing else new. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. IMAGE 4 shows how she sits on his back and how the pair are framed: take only that, not the poses. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. THE RIDER: the small white robot cat on THE ALPHA's shoulders, drawn together as ONE combined sprite - one picture of one body group - so the two never overlap wrongly: she sits upright just behind his shoulder crest with her paws on the harness, her red scarf streaming behind her, her feet tucked against his ribs; his near foreleg and the harness are in front of her legs, she is in front of his crest; the SAME layering in every frame. ANATOMY in EVERY frame, never more and never fewer: one robot cat, one wolf with four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - HIS HOWL, mounted - the arm key. Frame by frame: 1) standing; 2) his head dipping down; 3) lifting his head, his chest filling; 4) his head thrown back, his jaws opening; 5) howling, his throat swelling, she braces; 6) still howling, her ears flat; 7) closing his jaws, lowering his head; 8) back to a stand. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME pair at the SAME size and scale, true side view facing LEFT (the way the Alpha's own sheets face), standing on the same baseline in each row unless in the air, the whole pair inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow or halo round the bodies, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the bodies (eye-lights, seams).
```

## 199 - rider.sheet.hurt

- Save as: `rider.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/alpha/approve_plate_0.webp
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
  4. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/ride/ride_contact.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the bodies (eye-lights, seams).*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). IMAGE 2 is THE ALPHA, the wolf she rides: keep his design exactly - every plate, colour, marking, the deeper chest and the fuller crest; redesign nothing; he now wears a plain riding harness (a strap band round the chest and a padded seat-plate over the shoulders) and nothing else new. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. IMAGE 4 shows how she sits on his back and how the pair are framed: take only that, not the poses. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. THE RIDER: the small white robot cat on THE ALPHA's shoulders, drawn together as ONE combined sprite - one picture of one body group - so the two never overlap wrongly: she sits upright just behind his shoulder crest with her paws on the harness, her red scarf streaming behind her, her feet tucked against his ribs; his near foreleg and the harness are in front of her legs, she is in front of his crest; the SAME layering in every frame. ANATOMY in EVERY frame, never more and never fewer: one robot cat, one wolf with four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - TAKING A BLOW, mounted - the blow lands on him, she is jolted. Frame by frame: 1) running, unaware; 2) struck on the shoulder, his head jerking back; 3) his body twisting, her body thrown sideways; 4) her paws slipping on the harness; 5) his legs buckling, her head snapping forward; 6) recovering, his legs planting; 7) her paws regaining the harness; 8) steadying, both shaking it off. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME pair at the SAME size and scale, true side view facing LEFT (the way the Alpha's own sheets face), standing on the same baseline in each row unless in the air, the whole pair inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow or halo round the bodies, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the bodies (eye-lights, seams).
```

## 200 - rider.sheet.tired

- Save as: `rider.sheet.tired__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/alpha/approve_plate_0.webp
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
  4. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/ride/ride_contact.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the bodies (eye-lights, seams).*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). IMAGE 2 is THE ALPHA, the wolf she rides: keep his design exactly - every plate, colour, marking, the deeper chest and the fuller crest; redesign nothing; he now wears a plain riding harness (a strap band round the chest and a padded seat-plate over the shoulders) and nothing else new. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. IMAGE 4 shows how she sits on his back and how the pair are framed: take only that, not the poses. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. THE RIDER: the small white robot cat on THE ALPHA's shoulders, drawn together as ONE combined sprite - one picture of one body group - so the two never overlap wrongly: she sits upright just behind his shoulder crest with her paws on the harness, her red scarf streaming behind her, her feet tucked against his ribs; his near foreleg and the harness are in front of her legs, she is in front of his crest; the SAME layering in every frame. ANATOMY in EVERY frame, never more and never fewer: one robot cat, one wolf with four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - HIS TIRING - the stamina running out, mounted. Frame by frame: 1) running at a gallop; 2) his stride shortening; 3) slowing to a trot, his head dipping; 4) slowing to a walk, his head hanging low; 5) his sides heaving, his mouth open; 6) stopping, his legs trembling; 7) his head drooping, her patting his neck; 8) standing spent, his head low. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME pair at the SAME size and scale, true side view facing LEFT (the way the Alpha's own sheets face), standing on the same baseline in each row unless in the air, the whole pair inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow or halo round the bodies, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the bodies (eye-lights, seams).
```

## 201 - rider.sheet.mount

- Save as: `rider.sheet.mount__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/alpha/approve_plate_0.webp
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
  4. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/ride/ride_contact.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the bodies (eye-lights, seams).*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). IMAGE 2 is THE ALPHA, the wolf she rides: keep his design exactly - every plate, colour, marking, the deeper chest and the fuller crest; redesign nothing; he now wears a plain riding harness (a strap band round the chest and a padded seat-plate over the shoulders) and nothing else new. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. IMAGE 4 shows how she sits on his back and how the pair are framed: take only that, not the poses. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. THE RIDER: the small white robot cat on THE ALPHA's shoulders, drawn together as ONE combined sprite - one picture of one body group - so the two never overlap wrongly: she sits upright just behind his shoulder crest with her paws on the harness, her red scarf streaming behind her, her feet tucked against his ribs; his near foreleg and the harness are in front of her legs, she is in front of his crest; the SAME layering in every frame. ANATOMY in EVERY frame, never more and never fewer: one robot cat, one wolf with four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - GETTING ON - the Alpha is standing, she climbs up onto his back. She starts BESIDE him, then ends sitting on him; both of them are drawn in every frame. Frame by frame: 1) he stands waiting, she stands beside his shoulder on the left, looking up at him; 2) he lowers his front, bowing down for her; 3) she reaches up with both paws to the harness; 4) she jumps, her feet leaving the ground, her paws gripping; 5) she pulls herself up his shoulder; 6) she swings one leg over his back; 7) she settles onto the seat plate, her paws on the harness; 8) he rises to his feet with her on him, her scarf settling. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME pair at the SAME size and scale, true side view facing LEFT (the way the Alpha's own sheets face), standing on the same baseline in each row unless in the air, the whole pair inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow or halo round the bodies, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the bodies (eye-lights, seams).
```

## 202 - rider.sheet.dismount

- Save as: `rider.sheet.dismount__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/alpha/approve_plate_0.webp
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
  4. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/ride/ride_contact.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the bodies (eye-lights, seams).*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). IMAGE 2 is THE ALPHA, the wolf she rides: keep his design exactly - every plate, colour, marking, the deeper chest and the fuller crest; redesign nothing; he now wears a plain riding harness (a strap band round the chest and a padded seat-plate over the shoulders) and nothing else new. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. IMAGE 4 shows how she sits on his back and how the pair are framed: take only that, not the poses. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. THE RIDER: the small white robot cat on THE ALPHA's shoulders, drawn together as ONE combined sprite - one picture of one body group - so the two never overlap wrongly: she sits upright just behind his shoulder crest with her paws on the harness, her red scarf streaming behind her, her feet tucked against his ribs; his near foreleg and the harness are in front of her legs, she is in front of his crest; the SAME layering in every frame. ANATOMY in EVERY frame, never more and never fewer: one robot cat, one wolf with four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - GETTING OFF - she hops down by her own choice, and he stands waiting. She starts SITTING on him, then ends standing beside him; both of them are drawn in every frame. Frame by frame: 1) riding at rest, she sits on him; 2) she looks down at the ground, her paws on the harness; 3) she shifts forward, her legs swinging out; 4) she pushes off with her paws, leaving his back; 5) she drops, her body in the air beside him; 6) she lands on her feet, knees bent; 7) she stands up beside his shoulder, facing him; 8) he stands free, her paw on his flank, both at rest. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME pair at the SAME size and scale, true side view facing LEFT (the way the Alpha's own sheets face), standing on the same baseline in each row unless in the air, the whole pair inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow or halo round the bodies, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the bodies (eye-lights, seams).
```

## 203 - rider.sheet.thrown_off

- Save as: `rider.sheet.thrown_off__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/alpha/approve_plate_0.webp
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
  4. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/ride/ride_contact.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the bodies (eye-lights, seams).*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). IMAGE 2 is THE ALPHA, the wolf she rides: keep his design exactly - every plate, colour, marking, the deeper chest and the fuller crest; redesign nothing; he now wears a plain riding harness (a strap band round the chest and a padded seat-plate over the shoulders) and nothing else new. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. IMAGE 4 shows how she sits on his back and how the pair are framed: take only that, not the poses. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. THE RIDER: the small white robot cat on THE ALPHA's shoulders, drawn together as ONE combined sprite - one picture of one body group - so the two never overlap wrongly: she sits upright just behind his shoulder crest with her paws on the harness, her red scarf streaming behind her, her feet tucked against his ribs; his near foreleg and the harness are in front of her legs, she is in front of his crest; the SAME layering in every frame. ANATOMY in EVERY frame, never more and never fewer: one robot cat, one wolf with four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - SET DOWN WHEN HE IS SPENT - he stops and lets her off, then lopes away. She starts SITTING on him and ends standing alone. Frame by frame: 1) he is exhausted, slowing, she sits on him; 2) he stops, his legs shaking; 3) his front lowers, tipping her gently forward; 4) she slides down his shoulder; 5) she lands on her feet beside him; 6) he steps back, his head low; 7) he turns away from her and starts to lope off to the left; 8) he has moved off to the left, leaving her standing at the right of the cell, watching him go. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME pair at the SAME size and scale, true side view facing LEFT (the way the Alpha's own sheets face), standing on the same baseline in each row unless in the air, the whole pair inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow or halo round the bodies, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the bodies (eye-lights, seams).
```

# Part 13 - the elemental effect library (41 blocks, 41 pictures)

## 204 - vfx.fire.burst

- Save as: `vfx.fire.burst__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FIRE BURST from the centre of the cell: a compact explosion of flame with a white-hot core, deep orange and crimson petals, and a spray of bright embers. 1) a tight white-hot spark; 2) a small orange blossom opening; 3) the burst widening, first embers leaving; 4) a full fireball, white-hot core, orange-crimson petals; 5) the burst at its widest, embers spraying outward; 6) the flames peeling back, embers still flying; 7) the body breaking into rising tongues; 8) last tongues and cooling embers; 9) only a few faint ember motes fading. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 205 - vfx.fire.flame_loop

- Save as: `vfx.fire.flame_loop__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A standing FLAME LOOP, a column of fire held in the centre of the cell: a white-hot core, rolling orange and crimson tongues, small embers rising and dying. The 9 frames are one seamless LOOP: the tongues lick and re-form, the core pulses from white-hot to deep orange, embers rise and fade; frame 9 leads back into frame 1 with no jump. Same size every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 206 - vfx.fire.breath_stream

- Save as: `vfx.fire.breath_stream__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FIRE BREATH STREAM travelling LEFT to RIGHT: a jet of flame with a white-hot core and rolling orange-crimson billows, embers peeling off the top edge, a thin thread of black smoke along the upper back. 1) ignition at the left, a tight white-hot jet; 2) the jet lengthening to the right; 3) a full stream, rolling billows, white-hot core; 4) the stream at full force, embers peeling off; 5) still full, the billows rolling; 6) the stream thinning from the left; 7) the burning tail still reaching toward the right; 8) last tongues and embers at the right, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 207 - vfx.fire.embers

- Save as: `vfx.fire.embers__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). DRIFTING EMBERS: many small glowing motes and thin ash flakes, some bright orange-white, some cooling to deep red, scattered across the cell, drifting UP and slightly to the RIGHT. The 8 frames are one seamless LOOP: embers rise, cool, fade and new ones appear from below; frame 8 leads back into frame 1 with no jump. No single clump - a loose field of embers. Same density every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 208 - vfx.ice.shard_burst

- Save as: `vfx.ice.shard_burst__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). An ICE SHARD BURST from the centre of the cell: sharp shards of clear blue-white ice and a puff of frost mist, small glinting icicle splinters flying outward. 1) a tight blue-white glint; 2) the first crystal shards exploding outward; 3) the burst opening, shards and frost mist; 4) the burst at its widest, long shards flying, a mist halo; 5) shards still flying, the mist thinning; 6) shards arcing over; 7) shards falling, smaller and dimmer; 8) last chips and a little frost; 9) only faint frost motes fading. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 209 - vfx.ice.frost_nova

- Save as: `vfx.ice.frost_nova__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FROST NOVA RING expanding from the centre of the cell: a sharp rim of clear blue-white ice crystals, frost mist filling the inside of the ring, tiny shards breaking off the rim as it grows. 1) a tight ice spark at the centre; 2) a small ring of frost crystals; 3) the ring growing, crystals along its rim; 4) a wider ring, frost mist inside; 5) the full nova, a sharp crystal rim, mist filling the ring; 6) the ring thinning, crystals breaking off; 7) the ring fading, shards falling inward and out; 8) last frost dust; 9) almost gone, a faint icy trace. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 210 - vfx.ice.freezing_breath

- Save as: `vfx.ice.freezing_breath__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FREEZING BREATH STREAM travelling LEFT to RIGHT: a pale cyan-white cone of frost, ice crystals forming in the stream, rime and glitter building toward the right, a thin mist along its edges. 1) a tight cyan-white jet at the left; 2) the cone lengthening, first crystals forming; 3) a full frost stream, crystals catching the light; 4) the stream at full force, rime thickening at its nose; 5) still full, mist billowing along the edges; 6) the stream thinning from the left; 7) a fading tail of frost and crystals toward the right; 8) last glitter and mist at the right, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 211 - vfx.ice.encase_hit

- Save as: `vfx.ice.encase_hit__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). An ICE-ENCASE HIT at the centre of the cell: frost and clear blue-white ice rapidly forming a rough crystal shell around a hidden body (the body is NOT drawn - only the ice), then the shell cracking and shattering. 1) first frost crawling outward from a central point; 2) ice plates forming, locking together; 3) a thicker ice shell, seams of blue-white light; 4) fully encased in a rough crystal shell, a bright flash in the core; 5) the shell holding, the light pulsing once; 6) cracks spreading across the shell; 7) the shell shattering outward into shards; 8) shards falling, only a faint frost trace left. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 212 - vfx.snow.snowfall_loop

- Save as: `vfx.snow.snowfall_loop__A.png`
- Attach, in this order:
  (nothing)
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a gentle SNOWFALL LOOP: many soft painted snowflakes of different sizes, white and pale blue-grey, drifting DOWN and slightly to the RIGHT, evenly scattered through the whole cell, no ground and no pile at the bottom. The 8 frames are one seamless LOOP: flakes travel down and new ones enter at the top; frame 8 leads back into frame 1 with no jump. Same density every frame. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame - only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 213 - vfx.snow.snowflake_sprites

- Save as: `vfx.snow.snowflake_sprites__A.png`
- Attach, in this order:
  (nothing)
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE SPRITE SHEET of individual SNOWFLAKE SPRITES, not an animation: 8 different painted snowflakes, one centred in each cell, each a unique design and size - some lacy six-armed stars, some simpler clusters, some tiny dots, some larger ornate flakes - white and pale blue-grey, 3D-shaded, catching a little light, crisp edges. Each flake wholly inside its cell with a margin, no two alike. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame - only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 214 - vfx.snow.blizzard_gust

- Save as: `vfx.snow.blizzard_gust__A.png`
- Attach, in this order:
  (nothing)
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a BLIZZARD GUST travelling LEFT to RIGHT: dense driven snow, long white streaks mixed with tumbling flakes, a thick pale blue-white gust that swirls as it crosses the cell. 1) the first streaks entering from the left; 2) the gust thickening; 3) a dense driven wall of snow; 4) the gust at its fullest, swirling flakes and streaks; 5) still dense, the swirl rolling; 6) the gust thinning from the left; 7) a fading tail of streaks toward the right; 8) last flakes, almost gone. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame - only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 215 - vfx.wind.whoosh_slash

- Save as: `vfx.wind.whoosh_slash__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A WIND WHOOSH SLASH travelling LEFT to RIGHT: a long curved crescent of pale white-cyan wind with a razor-thin bright edge, trailing soft curling air and a few fine dust motes from its back edge - a whoosh, not a blade of metal. 1) a tight pale spark at the left; 2) the crescent starting to sweep to the right; 3) the crescent lengthening, a clear leading edge; 4) the full long arc at its strongest, motes trailing; 5) the arc still full, the trailing air curling; 6) the crescent thinning from the left; 7) a fading smear of wind toward the right; 8) last motes, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 216 - vfx.wind.gust_trails

- Save as: `vfx.wind.gust_trails__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). HORIZONTAL GUST TRAILS: several translucent pale white-cyan wind ribbons and fine dust streaks flowing to the RIGHT, held across the middle of the cell, a few tiny motes caught in them. The 8 frames are one seamless LOOP: the ribbons shimmer and re-form, the streaks surge and ease, motes drift; frame 8 leads back into frame 1 with no jump. Same size every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 217 - vfx.wind.tornado_loop

- Save as: `vfx.wind.tornado_loop__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A TORNADO HURRICANE LOOP: a tight spinning column of pale white-cyan wind and dust, tapering toward the bottom, small debris motes orbiting the funnel, held in the centre of the cell. The 9 frames are one seamless LOOP: the funnel twists and slightly wavers, orbiting motes travel around it, the column pulses in thickness; frame 9 leads back into frame 1 with no jump. Same size every frame. No ground - the funnel simply tapers at the bottom. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 218 - vfx.earth.dirt_kickup

- Save as: `vfx.earth.dirt_kickup__A.png`
- Attach, in this order:
  (nothing)
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a DIRT AND DUST KICK-UP, seen from the side: brown soil clods, ochre dust and a few small stones thrown UP and out to BOTH sides from the bottom centre of each cell (whatever struck the ground is NOT drawn - only what it throws up). Kept reasonably low, never taller than two-thirds of the cell. 1) the first clods leaving the ground line; 2) dust and stones rising; 3) the burst at its widest, clods and dust to both sides; 4) pieces still flying, the dust cloud opening; 5) pieces arcing over and falling; 6) falling, the dust thinning; 7) last clods near the bottom, a low dust haze; 8) almost settled, a faint dust trace. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame - only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 219 - vfx.earth.rock_eruption

- Save as: `vfx.earth.rock_eruption__A.png`
- Attach, in this order:
  (nothing)
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a ROCK ERUPTION bursting UP from the bottom centre of each cell: grey-brown jagged rocks of several sizes, packed dirt, and a column of brown dust. No ground drawn - the rocks simply erupt from the bottom edge. 1) the first split, a few rocks punching upward; 2) a rising column of rocks and dirt; 3) the column taller, mixed sizes; 4) the eruption at its peak, large and small rocks, dust filling the upper cell; 5) rocks spreading outward and beginning to fall; 6) rocks falling, dust still rising; 7) last rocks near the bottom, thinning dust; 8) almost settled, a faint dust haze. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame - only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 220 - vfx.earth.ground_crack

- Save as: `vfx.earth.ground_crack__A.png`
- Attach, in this order:
  (nothing)
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a GROUND CRACK AND DEBRIS spreading LEFT and RIGHT from the centre along the bottom of the cell: a dark jagged fissure opening through packed earth, small rocks and dirt jumping up from the crack, then settling. A thin broken ground line may sit along the bottom edge, nothing above it except the debris. 1) a tight split at the centre; 2) the crack lengthening both ways, first debris jumping; 3) the fissure longer, more rocks and dirt thrown up; 4) the crack at its longest, debris at its highest; 5) debris still in the air, the crack held open; 6) debris falling back; 7) last small stones settling, a little dust; 8) the open crack remains, almost no debris left in the air. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame - only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 221 - vfx.water.splash

- Save as: `vfx.water.splash__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/splash_ref.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *inside its cell with a margin.*

```text
IMAGE 1 shows ONLY how the water looks (its teal-green colour, its white-green foam, how its drops catch the light): take nothing of its shape or framing. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET of a LARGE IMPACT SPLASH of a heavy body hitting still water, seen from the side at water level: 1) the surface just broken, a low ring of white-green foam; 2) a tall crown of teal-green water rising, thin and opening; 3) the crown taller and opening outward, drops leaving its rim; 4) the crown at its full height, a heavy spray of drops above it; 5) the crown's walls thinning and falling outward, a central column rising; 6) the column falling back, drops raining down; 7) foam spreading flat on the surface, a few last drops; 8) a low ring of foam fading on the surface. The water line is at the SAME height in every frame, the splash centred in each frame. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Same scale in every frame, evenly spaced. Drawn on ONE flat pure BLACK background #000000, nothing else. No glow, no light round it, no text, no numbers, no grid lines, no borders. Every frame wholly inside its cell with a margin.
```

## 222 - vfx.water.waterfall_loop

- Save as: `vfx.water.waterfall_loop__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/splash_ref.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *inside its cell with a margin.*

```text
IMAGE 1 shows ONLY how the water looks (its teal-green colour, its white-green foam, how its drops catch the light): take nothing of its shape or framing. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET of a WATERFALL LOOP TILE, seen from the side: a vertical band of falling teal-green water down the centre of each cell, white-green foam and streaks, a little mist at the edges, black on both sides of the band. The 8 frames are one seamless LOOP that can be tiled as a vertical column: water travels down, and the pattern at the bottom of the cell matches the pattern at the top so a copy of the sheet can sit above or below with no jump; frame 8 leads back into frame 1 with no jump. The water band is the same width and place every frame. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Same scale in every frame, evenly spaced. Drawn on ONE flat pure BLACK background #000000, nothing else. No glow, no light round it, no text, no numbers, no grid lines, no borders. Every frame wholly inside its cell with a margin.
```

## 223 - vfx.water.rain

- Save as: `vfx.water.rain__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/splash_ref.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *inside its cell with a margin.*

```text
IMAGE 1 shows ONLY how the water looks (its teal-green colour, its white-green foam, how its drops catch the light): take nothing of its shape or framing. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET of a RAIN LOOP: many thin painted rain streaks and a few clear drops, teal-green water catching the light, falling DOWN and slightly to the RIGHT, scattered through the whole cell, no ground and no puddle. The 8 frames are one seamless LOOP: streaks travel down and new ones enter at the top; frame 8 leads back into frame 1 with no jump. Same density every frame. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Same scale in every frame, evenly spaced. Drawn on ONE flat pure BLACK background #000000, nothing else. No glow, no light round it, no text, no numbers, no grid lines, no borders. Every frame wholly inside its cell with a margin.
```

## 224 - vfx.magma.pool_loop

- Save as: `vfx.magma.pool_loop__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A BUBBLING MAGMA POOL LOOP, seen from the side at the surface: a horizontal band of molten lava across the lower half of each cell, a dark cooled crust broken by orange-white bubbles that rise, swell and burst, a hot glow under the crust, small embers and a little steam at the bursts. The 8 frames are one seamless LOOP: bubbles form, burst and new ones rise; frame 8 leads back into frame 1 with no jump. The surface line is at the SAME height every frame. No container, no shore - only the magma band and black above it. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 225 - vfx.magma.lava_burst

- Save as: `vfx.magma.lava_burst__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LAVA BURST from the bottom centre of the cell: a spray of molten orange-white magma, dark crusted chunks, dripping filaments of lava, and a shower of embers. 1) a tight white-hot breach at the bottom; 2) the first molten spray punching upward; 3) a rising column of lava and crust chunks; 4) the burst at its peak, dripping filaments, embers flying; 5) lava still high, beginning to fall back; 6) heavy drips falling, chunks arcing out; 7) last drips and falling embers; 8) a low molten splash and cooling crust; 9) faint embers and a little glow fading. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 226 - vfx.steam.vent_puff

- Save as: `vfx.steam.vent_puff__A.png`
- Attach, in this order:
  (nothing)
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a STEAM VENT PUFF LOOP: white-grey translucent vapor pulsing upward from the bottom centre of each cell (the vent itself is NOT drawn), billowing, shredding into wisps as it rises. The 8 frames are one seamless LOOP of a continuous vent: a puff swells, rises and shreds, and a new puff is already forming below; frame 8 leads back into frame 1 with no jump. Soft edges, no hard outline, no glow ring. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame - only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 227 - vfx.steam.cloud_dissipate

- Save as: `vfx.steam.cloud_dissipate__A.png`
- Attach, in this order:
  (nothing)
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a STEAM CLOUD DISSIPATING: a dense white-grey translucent cloud held in the centre of the cell, shredding into wisps and fading to nothing. Soft edges, no hard outline, no glow ring. 1) a dense compact cloud; 2) the cloud swelling slightly, edges starting to shred; 3) holes opening in the cloud, wisps pulling away; 4) the cloud breaking into several wisps; 5) wisps thinning and drifting apart; 6) a few faint wisps; 7) almost gone; 8) only a trace of haze, then empty. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame - only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 228 - vfx.light.godrays

- Save as: `vfx.light.godrays__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GOD-RAY BEAMS: several slanted shafts of warm gold-white light cutting across the cell from upper left to lower right, soft edges, fine dust motes floating inside the beams, deep black between them. The 8 frames are one seamless LOOP: the shafts gently pulse in brightness, shift a little in width, and the motes drift; frame 8 leads back into frame 1 with no jump. Same place every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 229 - vfx.light.lens_glints

- Save as: `vfx.light.lens_glints__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). LENS GLINTS AND REFLECTIONS: a small kit of bright painted glints held in place across the sheet - star-bursts, short anamorphic bars, soft bloom sparks and tiny white-gold motes - twinkling on and off. The 8 frames are one seamless LOOP: different glints bloom, hold a frame, and fade while others appear; frame 8 leads back into frame 1 with no jump. Each glint stays in the same place when it is visible, so the frames can also be cut into separate sparkles. Crisp and self-luminous, no large fog filling the cell. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 230 - vfx.light.glow_pulse

- Save as: `vfx.light.glow_pulse__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A GLOW PULSE at the centre of the cell: a soft self-luminous disc of warm white-gold light with a brighter core and a smooth falloff, no hard ring and no sharp edge. The 9 frames are one seamless LOOP: the glow swells, brightens, then shrinks and dims; frame 9 leads back into frame 1 with no jump. Same place every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 231 - vfx.laser.beam

- Save as: `vfx.laser.beam__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LASER BEAM travelling LEFT to RIGHT, white-hot core, electric-cyan body and a pale violet fringe, a few fine spark motes along its length. The 8 frames are one continuous firing with a usable start, a mid section that can loop, and an end: 1) a tight charge spark at the left (START); 2) the beam just firing, a short jet to the right (START); 3) the full beam across the cell, core and fringe steady (LOOP); 4) the full beam, filaments flickering along it (LOOP); 5) the full beam, motes shifting (LOOP); 6) the beam beginning to break up from the left (END); 7) a fading tail toward the right (END); 8) last sparks at the right, almost gone (END). Frames 3 to 5 should match closely enough to loop as a held beam. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 232 - vfx.laser.charge_orb

- Save as: `vfx.laser.charge_orb__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LASER CHARGE-UP ORB at the centre of the cell: a bright sphere with a white-hot core, electric-cyan body and a pale violet fringe, orbiting spark motes and short static filaments. 1) a tiny spark at the centre; 2) a small orb forming, first motes gathering; 3) the orb growing, motes orbiting; 4) larger, short filaments crackling; 5) the orb nearly full, bright and tight; 6) fully charged, white-hot core, fringe and motes; 7) the charged orb pulsing slightly brighter; 8) the charged orb holding, filaments flickering; 9) the charged orb holding, motes orbiting. Frames 7 to 9 should match closely enough to loop as a held charge. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 233 - vfx.electric.lightning_arc

- Save as: `vfx.electric.lightning_arc__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LIGHTNING ARC striking LEFT to RIGHT: forked cyan-white lightning with a white-hot core, branching filaments, and a brief afterglow of pale sparks. 1) a faint fork just appearing from the left; 2) the main bolt striking across, first branches; 3) the brightest strike, multiple forks filling the cell; 4) the bolt flickering, new forks replacing old ones; 5) a second bright strike, slightly different forks; 6) the bolt fading, a few filaments left; 7) last faint filaments and sparks; 8) only a few pale afterglow motes, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 234 - vfx.electric.sparks

- Save as: `vfx.electric.sparks__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). ELECTRIC SPARKS: crackling cyan-white sparks and short forked arcs jumping from a point a little left of centre, steel-bright flecks scattering to the RIGHT and up, then dying. The 8 frames are one seamless LOOP of ongoing sparking, as if a live machine were arcing: bursts jump, fade, and new ones strike; frame 8 leads back into frame 1 with no jump. No single huge flash filling a cell. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 235 - vfx.explode.small

- Save as: `vfx.explode.small__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A SMALL EXPLOSION at the centre of the cell: a tight orange-white flash, small fire petals, and a short spray of sparks - quick and compact, no shockwave ring, no heavy smoke column. 1) a tight white-hot spark; 2) a small fire blossom; 3) the burst at its widest, sparks leaving; 4) fire petals peeling back, sparks flying; 5) the fire shrinking, sparks arcing; 6) last small flames and falling sparks; 7) cooling embers; 8) faint motes; 9) almost nothing left. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 236 - vfx.explode.medium

- Save as: `vfx.explode.medium__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A MEDIUM EXPLOSION at the centre of the cell: a white-hot core, an orange-crimson fireball, a modest puff of dark smoke, sparks and a few debris motes - no shockwave ring. 1) a tight white-hot flash; 2) the fireball opening, first sparks; 3) a full fireball, smoke starting to lift; 4) the fireball at its widest, sparks and debris flying, smoke billowing; 5) fire peeling into smoke, sparks arcing; 6) smoke rising, last flames; 7) a thinning smoke puff and falling embers; 8) faint smoke and cooling motes; 9) almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 237 - vfx.explode.large

- Save as: `vfx.explode.large__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LARGE EXPLOSION WITH SHOCKWAVE at the centre of the cell: a blinding white-hot core, a wide orange-crimson fireball, a column of dark smoke, flying embers, and ONE thin circular shockwave of compressed air and dust expanding with the blast. The shockwave is a single faint ring, not a comic outline, and appears only in this effect. 1) a tight white-hot core; 2) the fireball opening, the first hint of a ring; 3) a full fireball, the shockwave starting to expand; 4) the fireball and the shockwave both widening; 5) the shockwave at its widest, fire peeling into a rising smoke column; 6) the shockwave fading, smoke and fire rising, debris falling; 7) a smoke column, last flames and falling rocks of debris; 8) thinning smoke and embers; 9) faint smoke, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 238 - vfx.meteor.trail

- Save as: `vfx.meteor.trail__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FALLING METEOR TRAIL held in the middle of the cell: a small burning rock (no creature, no face) with a white-hot leading face toward the LOWER RIGHT, and a long tapering trail of fire, ember streaks and thin black smoke toward the UPPER LEFT. The 8 frames are one seamless LOOP of the meteor in flight: the trail flickers and rolls, embers peel off, the core pulses; same size and place every frame; frame 8 leads back into frame 1 with no jump. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 239 - vfx.meteor.impact

- Save as: `vfx.meteor.impact__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A METEOR IMPACT EXPLOSION at the centre of the cell: a burning rock slams in from the top, then a white-hot blast, a fireball, flying rock debris, embers, a modest shockwave ring, and rising smoke. 1) the meteor entering from the top, just meeting the centre; 2) a white-hot impact flash, the rock breaking; 3) a fireball opening, debris and a thin shockwave leaving the centre; 4) the blast at its widest, fire, rocks and the shockwave expanding; 5) the shockwave fading, fire rising, rocks still flying; 6) a rising fire-and-smoke column, debris falling; 7) smoke and last rocks; 8) thinning smoke and embers; 9) faint dust and cooling motes. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 240 - vfx.juice.hit_sparks

- Save as: `vfx.juice.hit_sparks__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GENERIC HIT SPARKS: a short spray of hot white-yellow sparks streaking and cooling to deep orange, seen from the side, the point of contact a little left of the centre of each cell, everything thrown to the RIGHT and up (the blow travelled left to right), then falling. Only sparks and their own light - no screws, no shards, no ring. 1) the first contact, a tight hot point; 2) the first sparks leaving; 3) the spray at its widest; 4) sparks still flying, the light already cooling; 5) sparks arcing over and falling; 6) falling, smaller and dimmer; 7) the last few sparks near the bottom; 8) almost nothing left, a faint trace. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 241 - vfx.juice.impact_rings

- Save as: `vfx.juice.impact_rings__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). IMPACT FLASH RINGS expanding from the centre of the cell: a tight white-hot flash and one or two thin self-luminous rings of pale white-cyan light, crisp and brief, not a comic outline and not a shockwave of dust. 1) a tight white flash at the centre; 2) the first thin ring leaving the flash; 3) the ring expanding, a second tighter ring forming inside; 4) two rings, the flash still bright; 5) the rings thinning as they grow; 6) the outer ring large and faint, the inner ring fading; 7) a last faint outer ring; 8) a soft shimmer; 9) almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 242 - vfx.juice.buff_aura

- Save as: `vfx.juice.buff_aura__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A BUFF AURA LOOP around an empty centre (a character would stand there, but NO body is drawn): a soft vertical envelope of electric-cyan and pale gold light, rising motes and faint upward streaks, a gentle shimmer close to where a small figure's outline would be. The 9 frames are one seamless LOOP: motes rise, the glow breathes in and out, streaks flicker; frame 9 leads back into frame 1 with no jump. Same size and place every frame. The centre of the cell stays empty and dark. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 243 - vfx.juice.heal_shield

- Save as: `vfx.juice.heal_shield__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A HEAL AND SHIELD BUBBLE at the centre of the cell: a translucent spherical shell of warm gold and pale teal, soft hexagonal facets catching the light, small white-gold motes travelling over its surface, an empty dark centre (no character inside). 1) first gold motes gathering into a faint outline; 2) a thin bubble forming; 3) the shell closing, facets appearing; 4) a full bubble, motes running over it; 5) the bubble holding, a gentle pulse of gold light; 6) still holding, teal facets catching light; 7) a slightly brighter pulse; 8) holding, motes drifting; 9) holding, a soft glow. Frames 5 to 9 should match closely enough to loop as a held shield. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 244 - vfx.juice.dash_mirage

- Save as: `vfx.juice.dash_mirage__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A DASH AFTERIMAGE AND MIRAGE travelling LEFT to RIGHT: stacked translucent cyan-violet motion ghosts, stretched horizontal slashes and fading plate-shaped silhouettes - a smear of speed, not a readable body or face, no limbs, no head, no character. 1) a tight pale streak appearing at the left; 2) the first stretched afterimage leaving a trail; 3) several stacked ghosts smearing to the right; 4) the mirage at its longest, layered slashes and dissolving plates; 5) the leading edge still moving right, older ghosts fading on the left; 6) the smear thinning from the left; 7) a fading tail of violet-cyan light toward the right; 8) last motes, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

# Part 14 - every kingdom's roof edge, wall edge and second textures (42 blocks, 84 pictures)

## 245 - world.meadows.ceil_fringe

- Save as: `world.meadows.ceil_fringe__A.png` and `world.meadows.ceil_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Thin cable roots, beards of moss and a few water beads hanging down, along the underside of packed earth and stone shot through with cable roots and old pipes. A long horizontal STRIP that edges the UNDERSIDE of a roof or overhang, about 8 times as wide as tall, seen side-on: its upper TWO THIRDS are the dense roof material itself, opaque, which the game sinks into the roof; its lower third breaks up into what hangs from it, named above, hanging DOWNWARD. Lit from the upper left like the rest of the game. It tiles seamlessly left to right. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 246 - world.meadows.wall_fringe

- Save as: `world.meadows.wall_fringe__A.png` and `world.meadows.wall_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Moss and creeping cable vines over packed earth. A long VERTICAL STRIP that edges the side of a wall face where it meets open air, about 4 times as tall as wide, seen side-on with the open air to the LEFT: its right TWO THIRDS are the dense wall material itself, opaque, which the game sinks into the wall; its left third breaks up into the growth named above. Lit from the upper left. It tiles seamlessly top to bottom. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 247 - world.conduits.ceil_fringe

- Save as: `world.conduits.ceil_fringe__A.png` and `world.conduits.ceil_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Dripping wet moss, strands of green algae and falling water drops, along the underside of old wet brick and concrete of a sewer vault, moss and rust streaks, water stains. A long horizontal STRIP that edges the UNDERSIDE of a roof or overhang, about 8 times as wide as tall, seen side-on: its upper TWO THIRDS are the dense roof material itself, opaque, which the game sinks into the roof; its lower third breaks up into what hangs from it, named above, hanging DOWNWARD. Lit from the upper left like the rest of the game. It tiles seamlessly left to right. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 248 - world.conduits.wall_fringe

- Save as: `world.conduits.wall_fringe__A.png` and `world.conduits.wall_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Wet moss, algae and rust streaks over stone. A long VERTICAL STRIP that edges the side of a wall face where it meets open air, about 4 times as tall as wide, seen side-on with the open air to the LEFT: its right TWO THIRDS are the dense wall material itself, opaque, which the game sinks into the wall; its left third breaks up into the growth named above. Lit from the upper left. It tiles seamlessly top to bottom. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 249 - world.dragon.ceil_fringe

- Save as: `world.dragon.ceil_fringe__A.png` and `world.dragon.ceil_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Hardened drips of black slag, soot and a few glowing ember tips, along the underside of heat-blackened basalt and forge brick with glowing veins. A long horizontal STRIP that edges the UNDERSIDE of a roof or overhang, about 8 times as wide as tall, seen side-on: its upper TWO THIRDS are the dense roof material itself, opaque, which the game sinks into the roof; its lower third breaks up into what hangs from it, named above, hanging DOWNWARD. Lit from the upper left like the rest of the game. It tiles seamlessly left to right. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 250 - world.dragon.wall_fringe

- Save as: `world.dragon.wall_fringe__A.png` and `world.dragon.wall_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. A crust of slag with glowing ember cracks over basalt. A long VERTICAL STRIP that edges the side of a wall face where it meets open air, about 4 times as tall as wide, seen side-on with the open air to the LEFT: its right TWO THIRDS are the dense wall material itself, opaque, which the game sinks into the wall; its left third breaks up into the growth named above. Lit from the upper left. It tiles seamlessly top to bottom. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 251 - world.unicorn.ceil_fringe

- Save as: `world.unicorn.ceil_fringe__A.png` and `world.unicorn.ceil_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Icicles of many lengths and feathery frost, along the underside of blue glacier ice with frozen bubbles and dark rock inside it. A long horizontal STRIP that edges the UNDERSIDE of a roof or overhang, about 8 times as wide as tall, seen side-on: its upper TWO THIRDS are the dense roof material itself, opaque, which the game sinks into the roof; its lower third breaks up into what hangs from it, named above, hanging DOWNWARD. Lit from the upper left like the rest of the game. It tiles seamlessly left to right. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 252 - world.unicorn.wall_fringe

- Save as: `world.unicorn.wall_fringe__A.png` and `world.unicorn.wall_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Rime frost and small ice crystals over rock. A long VERTICAL STRIP that edges the side of a wall face where it meets open air, about 4 times as tall as wide, seen side-on with the open air to the LEFT: its right TWO THIRDS are the dense wall material itself, opaque, which the game sinks into the wall; its left third breaks up into the growth named above. Lit from the upper left. It tiles seamlessly top to bottom. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 253 - world.crystal.ceil_fringe

- Save as: `world.crystal.ceil_fringe__A.png` and `world.crystal.ceil_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Small hanging crystal points, rose-pink and violet, along the underside of dark rock with glowing crystal veins. A long horizontal STRIP that edges the UNDERSIDE of a roof or overhang, about 8 times as wide as tall, seen side-on: its upper TWO THIRDS are the dense roof material itself, opaque, which the game sinks into the roof; its lower third breaks up into what hangs from it, named above, hanging DOWNWARD. Lit from the upper left like the rest of the game. It tiles seamlessly left to right. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 254 - world.crystal.wall_fringe

- Save as: `world.crystal.wall_fringe__A.png` and `world.crystal.wall_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Small crystal outcrops along the rock face. A long VERTICAL STRIP that edges the side of a wall face where it meets open air, about 4 times as tall as wide, seen side-on with the open air to the LEFT: its right TWO THIRDS are the dense wall material itself, opaque, which the game sinks into the wall; its left third breaks up into the growth named above. Lit from the upper left. It tiles seamlessly top to bottom. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 255 - world.hum.ceil_fringe

- Save as: `world.hum.ceil_fringe__A.png` and `world.hum.ceil_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Drips of wax and honey and a few strands of fine silk, along the underside of golden wax comb with small hexagon cells and brass seams, honey shine. A long horizontal STRIP that edges the UNDERSIDE of a roof or overhang, about 8 times as wide as tall, seen side-on: its upper TWO THIRDS are the dense roof material itself, opaque, which the game sinks into the roof; its lower third breaks up into what hangs from it, named above, hanging DOWNWARD. Lit from the upper left like the rest of the game. It tiles seamlessly left to right. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 256 - world.hum.wall_fringe

- Save as: `world.hum.wall_fringe__A.png` and `world.hum.wall_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. A broken edge of wax comb with cells. A long VERTICAL STRIP that edges the side of a wall face where it meets open air, about 4 times as tall as wide, seen side-on with the open air to the LEFT: its right TWO THIRDS are the dense wall material itself, opaque, which the game sinks into the wall; its left third breaks up into the growth named above. Lit from the upper left. It tiles seamlessly top to bottom. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 257 - world.nest.ceil_fringe

- Save as: `world.nest.ceil_fringe__A.png` and `world.nest.ceil_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Violet tendrils and slick drooping membranes, along the underside of ribbed machinery under violet growth and veins. A long horizontal STRIP that edges the UNDERSIDE of a roof or overhang, about 8 times as wide as tall, seen side-on: its upper TWO THIRDS are the dense roof material itself, opaque, which the game sinks into the roof; its lower third breaks up into what hangs from it, named above, hanging DOWNWARD. Lit from the upper left like the rest of the game. It tiles seamlessly left to right. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 258 - world.nest.wall_fringe

- Save as: `world.nest.wall_fringe__A.png` and `world.nest.wall_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Violet growth and veins creeping over machinery. A long VERTICAL STRIP that edges the side of a wall face where it meets open air, about 4 times as tall as wide, seen side-on with the open air to the LEFT: its right TWO THIRDS are the dense wall material itself, opaque, which the game sinks into the wall; its left third breaks up into the growth named above. Lit from the upper left. It tiles seamlessly top to bottom. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 259 - world.meadows.ground_body_2

- Save as: `world.meadows.ground_body_2__A.png` and `world.meadows.ground_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Dark rich soil packed over crushed scrap, small bolts and plate fragments in it, roots and moss threads. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 260 - world.meadows.ground_body_3

- Save as: `world.meadows.ground_body_3__A.png` and `world.meadows.ground_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Dark rich soil packed over crushed scrap, small bolts and plate fragments in it, roots and moss threads. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 261 - world.meadows.wall_body_2

- Save as: `world.meadows.wall_body_2__A.png` and `world.meadows.wall_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Packed earth and stone shot through with cable roots and old pipes. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the cave WALL and ROOF mass of this place, seen flat-on, filling the frame edge to edge and tiling perfectly on all four edges; darker than the ground; no straight lines, no bricks unless named, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 262 - world.conduits.ground_body_2

- Save as: `world.conduits.ground_body_2__A.png` and `world.conduits.ground_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Wet dark stone and concrete worn smooth by water, moss in the hollows, rust stains, puddles. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 263 - world.conduits.ground_body_3

- Save as: `world.conduits.ground_body_3__A.png` and `world.conduits.ground_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Wet dark stone and concrete worn smooth by water, moss in the hollows, rust stains, puddles. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 264 - world.conduits.swamp_body_2

- Save as: `world.conduits.swamp_body_2__A.png` and `world.conduits.swamp_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Dark wet swamp mud over sunken scrap, roots, reed stems. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 265 - world.conduits.swamp_body_3

- Save as: `world.conduits.swamp_body_3__A.png` and `world.conduits.swamp_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Dark wet swamp mud over sunken scrap, roots, reed stems. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 266 - world.conduits.wall_body_2

- Save as: `world.conduits.wall_body_2__A.png` and `world.conduits.wall_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Old wet brick and concrete of a sewer vault, moss and rust streaks, water stains. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the cave WALL and ROOF mass of this place, seen flat-on, filling the frame edge to edge and tiling perfectly on all four edges; darker than the ground; no straight lines, no bricks unless named, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 267 - world.dragon.ground_body_2

- Save as: `world.dragon.ground_body_2__A.png` and `world.dragon.ground_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Black basalt and cooled slag crust, glassy in places, with thin glowing orange ember seams. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 268 - world.dragon.ground_body_3

- Save as: `world.dragon.ground_body_3__A.png` and `world.dragon.ground_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Black basalt and cooled slag crust, glassy in places, with thin glowing orange ember seams. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 269 - world.dragon.wall_body_2

- Save as: `world.dragon.wall_body_2__A.png` and `world.dragon.wall_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Heat-blackened basalt and forge brick with glowing veins. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the cave WALL and ROOF mass of this place, seen flat-on, filling the frame edge to edge and tiling perfectly on all four edges; darker than the ground; no straight lines, no bricks unless named, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 270 - world.unicorn.ground_body_2

- Save as: `world.unicorn.ground_body_2__A.png` and `world.unicorn.ground_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Packed snow over frozen steel, blue shadows, crusted ice. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 271 - world.unicorn.ground_body_3

- Save as: `world.unicorn.ground_body_3__A.png` and `world.unicorn.ground_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Packed snow over frozen steel, blue shadows, crusted ice. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 272 - world.unicorn.wall_body_2

- Save as: `world.unicorn.wall_body_2__A.png` and `world.unicorn.wall_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Blue glacier ice with frozen bubbles and dark rock inside it. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the cave WALL and ROOF mass of this place, seen flat-on, filling the frame edge to edge and tiling perfectly on all four edges; darker than the ground; no straight lines, no bricks unless named, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 273 - world.crystal.ground_body_2

- Save as: `world.crystal.ground_body_2__A.png` and `world.crystal.ground_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Dark grey rock with small rose crystal grains and veins. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 274 - world.crystal.ground_body_3

- Save as: `world.crystal.ground_body_3__A.png` and `world.crystal.ground_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Dark grey rock with small rose crystal grains and veins. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 275 - world.crystal.wall_body_2

- Save as: `world.crystal.wall_body_2__A.png` and `world.crystal.wall_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Dark rock with glowing crystal veins. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the cave WALL and ROOF mass of this place, seen flat-on, filling the frame edge to edge and tiling perfectly on all four edges; darker than the ground; no straight lines, no bricks unless named, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 276 - world.hum.hive_body_2

- Save as: `world.hum.hive_body_2__A.png` and `world.hum.hive_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Golden wax comb with small hexagon cells and brass seams, honey shine. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 277 - world.hum.hive_body_3

- Save as: `world.hum.hive_body_3__A.png` and `world.hum.hive_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Golden wax comb with small hexagon cells and brass seams, honey shine. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 278 - world.hum.leaf_body_2

- Save as: `world.hum.leaf_body_2__A.png` and `world.hum.leaf_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Forest-floor soil with leaf litter of tiny metal leaves, pebbles and roots. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 279 - world.hum.leaf_body_3

- Save as: `world.hum.leaf_body_3__A.png` and `world.hum.leaf_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Forest-floor soil with leaf litter of tiny metal leaves, pebbles and roots. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 280 - world.hum.catacomb_body_2

- Save as: `world.hum.catacomb_body_2__A.png` and `world.hum.catacomb_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Grey papery wasp-nest material in curving layered bands, dry and fragile. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 281 - world.hum.catacomb_body_3

- Save as: `world.hum.catacomb_body_3__A.png` and `world.hum.catacomb_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Grey papery wasp-nest material in curving layered bands, dry and fragile. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 282 - world.hum.sand_body_2

- Save as: `world.hum.sand_body_2__A.png` and `world.hum.sand_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Rusty scrap sand with small gears and chitin shards. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 283 - world.hum.sand_body_3

- Save as: `world.hum.sand_body_3__A.png` and `world.hum.sand_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Rusty scrap sand with small gears and chitin shards. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 284 - world.nest.ground_body_2

- Save as: `world.nest.ground_body_2__A.png` and `world.nest.ground_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Violet flesh-like growth over metal plating, veins, small polyps. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 285 - world.nest.ground_body_3

- Save as: `world.nest.ground_body_3__A.png` and `world.nest.ground_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Violet flesh-like growth over metal plating, veins, small polyps. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 286 - world.nest.wall_body_2

- Save as: `world.nest.wall_body_2__A.png` and `world.nest.wall_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Ribbed machinery under violet growth and veins. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the cave WALL and ROOF mass of this place, seen flat-on, filling the frame edge to edge and tiling perfectly on all four edges; darker than the ground; no straight lines, no bricks unless named, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

# Part 15 - the enemies' move sheets and the NPCs (152 blocks, 152 pictures)

## 287 - hornback.sheet.hide

- Save as: `hornback.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hornback/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HORNBACK: a mechanical STAG BEETLE, a heavy armoured front, huge branched mandibles, a glossy dark brown-bronze shell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - tucked tight under its shell, legs pulled in. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) tucked tight under its shell, legs pulled in; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 288 - skipper.sheet.hide

- Save as: `skipper.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/skipper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: SKIPPER: a mechanical CRICKET, long folded jumping hind legs, long antennae, green-bronze plates. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - tucked tight under its shell, legs pulled in. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) tucked tight under its shell, legs pulled in; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 289 - pill.sheet.hide

- Save as: `pill.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pill/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: PILL: a mechanical PILL BUG, a dome of overlapping slate plates, many short legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - tucked tight under its shell, legs pulled in. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) tucked tight under its shell, legs pulled in; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 290 - twigling.sheet.hide

- Save as: `twigling.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/twigling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: TWIGLING: a mechanical STICK INSECT, a long thin twig-like body of bark-brown plates, long thin legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - tucked tight under its shell, legs pulled in. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) tucked tight under its shell, legs pulled in; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 291 - pack_wolf_foe.sheet.walk

- Save as: `pack_wolf_foe.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pack_wolf_foe/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT WOLF of the graphite-and-ivory pack breed: lean, long-legged, armour plates over the shoulders and back, a crest of plates down the neck. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WALK cycle. Frame by frame: 1) near foreleg reaching; 2) near foreleg planting, far hind leg pushing; 3) body passing over; 4) far foreleg lifting; 5) far foreleg reaching; 6) far foreleg planting, near hind leg pushing; 7) body passing over; 8) near foreleg lifting again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 292 - pack_wolf_foe.sheet.atk1

- Save as: `pack_wolf_foe.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pack_wolf_foe/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT WOLF of the graphite-and-ivory pack breed: lean, long-legged, armour plates over the shoulders and back, a crest of plates down the neck. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the lunging bite. Frame by frame: 1) in its ready stance; 2) starting: crouches, weight back, jaws opening - the warning; 3) the wind-up held: crouches, weight back, jaws opening - the warning; 4) launching: lunges forward and bites; 5) the strike at full reach: lunges forward and bites; 6) follow-through: lands, shakes its head; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 293 - pack_wolf_foe.sheet.hurt

- Save as: `pack_wolf_foe.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pack_wolf_foe/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT WOLF of the graphite-and-ivory pack breed: lean, long-legged, armour plates over the shoulders and back, a crest of plates down the neck. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 294 - pack_wolf_foe.sheet.end

- Save as: `pack_wolf_foe.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pack_wolf_foe/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT WOLF of the graphite-and-ivory pack breed: lean, long-legged, armour plates over the shoulders and back, a crest of plates down the neck. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 295 - pack_wolf_foe.sheet.hide

- Save as: `pack_wolf_foe.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pack_wolf_foe/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT WOLF of the graphite-and-ivory pack breed: lean, long-legged, armour plates over the shoulders and back, a crest of plates down the neck. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - crouched low, head tucked behind its shoulder plates. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) crouched low, head tucked behind its shoulder plates; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 296 - pack_wolf_foe.sheet.idle

- Save as: `pack_wolf_foe.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pack_wolf_foe/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT WOLF of the graphite-and-ivory pack breed: lean, long-legged, armour plates over the shoulders and back, a crest of plates down the neck. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 297 - flier.sheet.walk

- Save as: `flier.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/flier/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small ROBOT EAGLE of TALONHOST's flock: steel feather-plates, hooked beak, strong talons. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - FLIGHT cycle. Frame by frame: 1) wings high; 2) wings sweeping down; 3) wings level; 4) wings low, body lifted; 5) wings folding at the bottom; 6) wings rising; 7) wings half up; 8) wings high again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 298 - flier.sheet.atk1

- Save as: `flier.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/flier/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small ROBOT EAGLE of TALONHOST's flock: steel feather-plates, hooked beak, strong talons. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the dive. Frame by frame: 1) in its ready stance; 2) starting: rises and folds its wings - the warning; 3) the wind-up held: rises and folds its wings - the warning; 4) launching: dives with talons forward; 5) the strike at full reach: dives with talons forward; 6) follow-through: pulls up, wings beating; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 299 - flier.sheet.hurt

- Save as: `flier.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/flier/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small ROBOT EAGLE of TALONHOST's flock: steel feather-plates, hooked beak, strong talons. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 300 - flier.sheet.end

- Save as: `flier.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/flier/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small ROBOT EAGLE of TALONHOST's flock: steel feather-plates, hooked beak, strong talons. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 301 - flier.sheet.hide

- Save as: `flier.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/flier/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small ROBOT EAGLE of TALONHOST's flock: steel feather-plates, hooked beak, strong talons. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - wings folded forward like a shield. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) wings folded forward like a shield; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 302 - flier.sheet.idle

- Save as: `flier.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/flier/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small ROBOT EAGLE of TALONHOST's flock: steel feather-plates, hooked beak, strong talons. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 303 - turret.sheet.walk

- Save as: `turret.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/turret/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A bolted cannon TURRET emplacement: a squat armoured base, a rotating head with one barrel, purple coils around the breech. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WORKING CYCLE, the machine running. Frame by frame: 1) at rest, parts still; 2) its parts beginning to turn; 3) turning; 4) at full run; 5) a pulse of its lights; 6) turning; 7) slowing; 8) at rest again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 304 - turret.sheet.atk1

- Save as: `turret.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/turret/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A bolted cannon TURRET emplacement: a squat armoured base, a rotating head with one barrel, purple coils around the breech. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - its attack. Frame by frame: 1) in its ready stance; 2) starting: its lights brightening, parts winding up - the warning; 3) the wind-up held: its lights brightening, parts winding up - the warning; 4) launching: fires or slams at full power; 5) the strike at full reach: fires or slams at full power; 6) follow-through: vents and winds down; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 305 - turret.sheet.hurt

- Save as: `turret.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/turret/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A bolted cannon TURRET emplacement: a squat armoured base, a rotating head with one barrel, purple coils around the breech. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 306 - turret.sheet.end

- Save as: `turret.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/turret/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A bolted cannon TURRET emplacement: a squat armoured base, a rotating head with one barrel, purple coils around the breech. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 307 - turret.sheet.hide

- Save as: `turret.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/turret/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A bolted cannon TURRET emplacement: a squat armoured base, a rotating head with one barrel, purple coils around the breech. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - shutters closed, parts locked. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) shutters closed, parts locked; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 308 - turret.sheet.idle

- Save as: `turret.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/turret/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A bolted cannon TURRET emplacement: a squat armoured base, a rotating head with one barrel, purple coils around the breech. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 309 - breaker.sheet.walk

- Save as: `breaker.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/breaker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE BREAKER: a squat electrical breaker drum bolted to a conduit rail, cooling fins on top. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WORKING CYCLE, the machine running. Frame by frame: 1) at rest, parts still; 2) its parts beginning to turn; 3) turning; 4) at full run; 5) a pulse of its lights; 6) turning; 7) slowing; 8) at rest again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 310 - breaker.sheet.atk1

- Save as: `breaker.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/breaker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE BREAKER: a squat electrical breaker drum bolted to a conduit rail, cooling fins on top. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - its attack. Frame by frame: 1) in its ready stance; 2) starting: its lights brightening, parts winding up - the warning; 3) the wind-up held: its lights brightening, parts winding up - the warning; 4) launching: fires or slams at full power; 5) the strike at full reach: fires or slams at full power; 6) follow-through: vents and winds down; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 311 - breaker.sheet.hurt

- Save as: `breaker.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/breaker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE BREAKER: a squat electrical breaker drum bolted to a conduit rail, cooling fins on top. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 312 - breaker.sheet.end

- Save as: `breaker.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/breaker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE BREAKER: a squat electrical breaker drum bolted to a conduit rail, cooling fins on top. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 313 - breaker.sheet.hide

- Save as: `breaker.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/breaker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE BREAKER: a squat electrical breaker drum bolted to a conduit rail, cooling fins on top. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - shutters closed, parts locked. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) shutters closed, parts locked; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 314 - breaker.sheet.idle

- Save as: `breaker.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/breaker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE BREAKER: a squat electrical breaker drum bolted to a conduit rail, cooling fins on top. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 315 - cheetah.sheet.walk

- Save as: `cheetah.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cheetah/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT CHEETAH: lean, long-legged, brushed gold and tan plates with a dark spine, a long balancing tail. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WALK cycle. Frame by frame: 1) near foreleg reaching; 2) near foreleg planting, far hind leg pushing; 3) body passing over; 4) far foreleg lifting; 5) far foreleg reaching; 6) far foreleg planting, near hind leg pushing; 7) body passing over; 8) near foreleg lifting again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 316 - cheetah.sheet.atk1

- Save as: `cheetah.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cheetah/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT CHEETAH: lean, long-legged, brushed gold and tan plates with a dark spine, a long balancing tail. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the lunging bite. Frame by frame: 1) in its ready stance; 2) starting: crouches, weight back, jaws opening - the warning; 3) the wind-up held: crouches, weight back, jaws opening - the warning; 4) launching: lunges forward and bites; 5) the strike at full reach: lunges forward and bites; 6) follow-through: lands, shakes its head; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 317 - cheetah.sheet.hurt

- Save as: `cheetah.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cheetah/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT CHEETAH: lean, long-legged, brushed gold and tan plates with a dark spine, a long balancing tail. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 318 - cheetah.sheet.end

- Save as: `cheetah.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cheetah/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT CHEETAH: lean, long-legged, brushed gold and tan plates with a dark spine, a long balancing tail. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 319 - cheetah.sheet.hide

- Save as: `cheetah.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cheetah/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT CHEETAH: lean, long-legged, brushed gold and tan plates with a dark spine, a long balancing tail. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - crouched low, head tucked behind its shoulder plates. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) crouched low, head tucked behind its shoulder plates; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 320 - cheetah.sheet.idle

- Save as: `cheetah.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cheetah/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT CHEETAH: lean, long-legged, brushed gold and tan plates with a dark spine, a long balancing tail. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 321 - kiln.sheet.walk

- Save as: `kiln.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/kiln/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE KILN VENT: a squat iron casting pot plumbed into the floor, a heavy lid. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WORKING CYCLE, the machine running. Frame by frame: 1) at rest, parts still; 2) its parts beginning to turn; 3) turning; 4) at full run; 5) a pulse of its lights; 6) turning; 7) slowing; 8) at rest again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 322 - kiln.sheet.atk1

- Save as: `kiln.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/kiln/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE KILN VENT: a squat iron casting pot plumbed into the floor, a heavy lid. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - its attack. Frame by frame: 1) in its ready stance; 2) starting: its lights brightening, parts winding up - the warning; 3) the wind-up held: its lights brightening, parts winding up - the warning; 4) launching: fires or slams at full power; 5) the strike at full reach: fires or slams at full power; 6) follow-through: vents and winds down; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 323 - kiln.sheet.hurt

- Save as: `kiln.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/kiln/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE KILN VENT: a squat iron casting pot plumbed into the floor, a heavy lid. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 324 - kiln.sheet.end

- Save as: `kiln.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/kiln/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE KILN VENT: a squat iron casting pot plumbed into the floor, a heavy lid. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 325 - kiln.sheet.hide

- Save as: `kiln.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/kiln/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE KILN VENT: a squat iron casting pot plumbed into the floor, a heavy lid. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - shutters closed, parts locked. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) shutters closed, parts locked; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 326 - kiln.sheet.idle

- Save as: `kiln.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/kiln/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE KILN VENT: a squat iron casting pot plumbed into the floor, a heavy lid. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 327 - blob.sheet.walk

- Save as: `blob.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/blob/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SLAG CRAWLER: a mound of cooling molten slag with a red-hot core, walking on many stubby stone legs like a crab. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WORKING CYCLE, the machine running. Frame by frame: 1) at rest, parts still; 2) its parts beginning to turn; 3) turning; 4) at full run; 5) a pulse of its lights; 6) turning; 7) slowing; 8) at rest again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 328 - blob.sheet.atk1

- Save as: `blob.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/blob/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SLAG CRAWLER: a mound of cooling molten slag with a red-hot core, walking on many stubby stone legs like a crab. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - its attack. Frame by frame: 1) in its ready stance; 2) starting: its lights brightening, parts winding up - the warning; 3) the wind-up held: its lights brightening, parts winding up - the warning; 4) launching: fires or slams at full power; 5) the strike at full reach: fires or slams at full power; 6) follow-through: vents and winds down; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 329 - blob.sheet.hurt

- Save as: `blob.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/blob/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SLAG CRAWLER: a mound of cooling molten slag with a red-hot core, walking on many stubby stone legs like a crab. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 330 - blob.sheet.end

- Save as: `blob.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/blob/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SLAG CRAWLER: a mound of cooling molten slag with a red-hot core, walking on many stubby stone legs like a crab. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 331 - blob.sheet.hide

- Save as: `blob.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/blob/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SLAG CRAWLER: a mound of cooling molten slag with a red-hot core, walking on many stubby stone legs like a crab. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - shutters closed, parts locked. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) shutters closed, parts locked; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 332 - blob.sheet.idle

- Save as: `blob.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/blob/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SLAG CRAWLER: a mound of cooling molten slag with a red-hot core, walking on many stubby stone legs like a crab. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 333 - guard.sheet.walk

- Save as: `guard.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/guard/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SHIELD-WALKER: a squat two-legged riot mech behind a tall riveted steel door-shield with hazard stripes and a red sensor slit. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WALK cycle. Frame by frame: 1) near foot reaching; 2) near foot planting; 3) weight passing over it; 4) far foot lifting; 5) far foot reaching; 6) far foot planting; 7) weight passing over it; 8) near foot lifting again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 334 - guard.sheet.atk1

- Save as: `guard.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/guard/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SHIELD-WALKER: a squat two-legged riot mech behind a tall riveted steel door-shield with hazard stripes and a red sensor slit. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the heavy strike. Frame by frame: 1) in its ready stance; 2) starting: draws its arm back high - the warning; 3) the wind-up held: draws its arm back high - the warning; 4) launching: steps in and strikes down; 5) the strike at full reach: steps in and strikes down; 6) follow-through: pulls back to its stance; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 335 - guard.sheet.hurt

- Save as: `guard.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/guard/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SHIELD-WALKER: a squat two-legged riot mech behind a tall riveted steel door-shield with hazard stripes and a red sensor slit. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 336 - guard.sheet.end

- Save as: `guard.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/guard/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SHIELD-WALKER: a squat two-legged riot mech behind a tall riveted steel door-shield with hazard stripes and a red sensor slit. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 337 - guard.sheet.hide

- Save as: `guard.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/guard/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SHIELD-WALKER: a squat two-legged riot mech behind a tall riveted steel door-shield with hazard stripes and a red sensor slit. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - braced behind its raised arm plates. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) braced behind its raised arm plates; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 338 - guard.sheet.idle

- Save as: `guard.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/guard/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SHIELD-WALKER: a squat two-legged riot mech behind a tall riveted steel door-shield with hazard stripes and a red sensor slit. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 339 - rime.sheet.walk

- Save as: `rime.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/rime/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE RIME COIL: a waisted condenser bobbin bolted to the floor, frosted. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WORKING CYCLE, the machine running. Frame by frame: 1) at rest, parts still; 2) its parts beginning to turn; 3) turning; 4) at full run; 5) a pulse of its lights; 6) turning; 7) slowing; 8) at rest again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 340 - rime.sheet.atk1

- Save as: `rime.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/rime/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE RIME COIL: a waisted condenser bobbin bolted to the floor, frosted. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - its attack. Frame by frame: 1) in its ready stance; 2) starting: its lights brightening, parts winding up - the warning; 3) the wind-up held: its lights brightening, parts winding up - the warning; 4) launching: fires or slams at full power; 5) the strike at full reach: fires or slams at full power; 6) follow-through: vents and winds down; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 341 - rime.sheet.hurt

- Save as: `rime.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/rime/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE RIME COIL: a waisted condenser bobbin bolted to the floor, frosted. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 342 - rime.sheet.end

- Save as: `rime.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/rime/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE RIME COIL: a waisted condenser bobbin bolted to the floor, frosted. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 343 - rime.sheet.hide

- Save as: `rime.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/rime/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE RIME COIL: a waisted condenser bobbin bolted to the floor, frosted. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - shutters closed, parts locked. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) shutters closed, parts locked; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 344 - rime.sheet.idle

- Save as: `rime.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/rime/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE RIME COIL: a waisted condenser bobbin bolted to the floor, frosted. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 345 - bat.sheet.walk

- Save as: `bat.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/bat/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT BAT: a riveted gunmetal barrel body, one amber optic, leathery metal wings. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - FLIGHT cycle. Frame by frame: 1) wings high; 2) wings sweeping down; 3) wings level; 4) wings low, body lifted; 5) wings folding at the bottom; 6) wings rising; 7) wings half up; 8) wings high again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 346 - bat.sheet.atk1

- Save as: `bat.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/bat/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT BAT: a riveted gunmetal barrel body, one amber optic, leathery metal wings. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the dive. Frame by frame: 1) in its ready stance; 2) starting: rises and folds its wings - the warning; 3) the wind-up held: rises and folds its wings - the warning; 4) launching: dives with talons forward; 5) the strike at full reach: dives with talons forward; 6) follow-through: pulls up, wings beating; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 347 - bat.sheet.hurt

- Save as: `bat.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/bat/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT BAT: a riveted gunmetal barrel body, one amber optic, leathery metal wings. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 348 - bat.sheet.end

- Save as: `bat.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/bat/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT BAT: a riveted gunmetal barrel body, one amber optic, leathery metal wings. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 349 - bat.sheet.hide

- Save as: `bat.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/bat/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT BAT: a riveted gunmetal barrel body, one amber optic, leathery metal wings. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - wings wrapped round its body. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) wings wrapped round its body; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 350 - bat.sheet.idle

- Save as: `bat.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/bat/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT BAT: a riveted gunmetal barrel body, one amber optic, leathery metal wings. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 351 - worker.sheet.walk

- Save as: `worker.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/worker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical HONEYBEE: graphite and honey-ochre banded abdomen, a fuzzy-looking thorax of fine brass bristles, wings of opaque smoky-amber membrane in bronze frames, six legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on six legs. Frame by frame: 1) three legs reaching; 2) body sliding forward; 3) the other three legs reaching; 4) body sliding forward; 5) three legs reaching; 6) body sliding forward; 7) the other three reaching; 8) body sliding forward. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 352 - worker.sheet.atk1

- Save as: `worker.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/worker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical HONEYBEE: graphite and honey-ochre banded abdomen, a fuzzy-looking thorax of fine brass bristles, wings of opaque smoky-amber membrane in bronze frames, six legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the charge and sting. Frame by frame: 1) in its ready stance; 2) starting: rears back, abdomen curling - the warning; 3) the wind-up held: rears back, abdomen curling - the warning; 4) launching: darts forward and stabs; 5) the strike at full reach: darts forward and stabs; 6) follow-through: backs off, wings or legs settling; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 353 - worker.sheet.hurt

- Save as: `worker.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/worker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical HONEYBEE: graphite and honey-ochre banded abdomen, a fuzzy-looking thorax of fine brass bristles, wings of opaque smoky-amber membrane in bronze frames, six legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 354 - worker.sheet.end

- Save as: `worker.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/worker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical HONEYBEE: graphite and honey-ochre banded abdomen, a fuzzy-looking thorax of fine brass bristles, wings of opaque smoky-amber membrane in bronze frames, six legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 355 - worker.sheet.hide

- Save as: `worker.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/worker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical HONEYBEE: graphite and honey-ochre banded abdomen, a fuzzy-looking thorax of fine brass bristles, wings of opaque smoky-amber membrane in bronze frames, six legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - tucked tight under its shell, legs pulled in. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) tucked tight under its shell, legs pulled in; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 356 - worker.sheet.idle

- Save as: `worker.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/worker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical HONEYBEE: graphite and honey-ochre banded abdomen, a fuzzy-looking thorax of fine brass bristles, wings of opaque smoky-amber membrane in bronze frames, six legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 357 - lancer.sheet.walk

- Save as: `lancer.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/lancer/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A slim mechanical WASP: long narrow body with a thin waist, yellow-ochre and black bands, opaque wings, a long straight sting. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on six legs. Frame by frame: 1) three legs reaching; 2) body sliding forward; 3) the other three legs reaching; 4) body sliding forward; 5) three legs reaching; 6) body sliding forward; 7) the other three reaching; 8) body sliding forward. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 358 - lancer.sheet.atk1

- Save as: `lancer.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/lancer/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A slim mechanical WASP: long narrow body with a thin waist, yellow-ochre and black bands, opaque wings, a long straight sting. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the charge and sting. Frame by frame: 1) in its ready stance; 2) starting: rears back, abdomen curling - the warning; 3) the wind-up held: rears back, abdomen curling - the warning; 4) launching: darts forward and stabs; 5) the strike at full reach: darts forward and stabs; 6) follow-through: backs off, wings or legs settling; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 359 - lancer.sheet.hurt

- Save as: `lancer.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/lancer/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A slim mechanical WASP: long narrow body with a thin waist, yellow-ochre and black bands, opaque wings, a long straight sting. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 360 - lancer.sheet.end

- Save as: `lancer.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/lancer/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A slim mechanical WASP: long narrow body with a thin waist, yellow-ochre and black bands, opaque wings, a long straight sting. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 361 - lancer.sheet.hide

- Save as: `lancer.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/lancer/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A slim mechanical WASP: long narrow body with a thin waist, yellow-ochre and black bands, opaque wings, a long straight sting. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - tucked tight under its shell, legs pulled in. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) tucked tight under its shell, legs pulled in; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 362 - lancer.sheet.idle

- Save as: `lancer.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/lancer/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A slim mechanical WASP: long narrow body with a thin waist, yellow-ochre and black bands, opaque wings, a long straight sting. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 363 - grub.sheet.walk

- Save as: `grub.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/grub/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical bee LARVA: pale ivory segmented plates curled in a C, a small mouth plate at the front, lying in a hexagonal wax cell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - CRAWL, its body in waves. Frame by frame: 1) body in an S; 2) the wave travelling back; 3) head sliding forward; 4) the S reversed; 5) the wave travelling back; 6) head sliding forward; 7) body in an S; 8) the wave travelling back. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 364 - grub.sheet.atk1

- Save as: `grub.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/grub/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical bee LARVA: pale ivory segmented plates curled in a C, a small mouth plate at the front, lying in a hexagonal wax cell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the strike. Frame by frame: 1) in its ready stance; 2) starting: coils back, head raised - the warning; 3) the wind-up held: coils back, head raised - the warning; 4) launching: shoots its head forward; 5) the strike at full reach: shoots its head forward; 6) follow-through: recoils into its S; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 365 - grub.sheet.hurt

- Save as: `grub.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/grub/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical bee LARVA: pale ivory segmented plates curled in a C, a small mouth plate at the front, lying in a hexagonal wax cell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 366 - grub.sheet.end

- Save as: `grub.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/grub/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical bee LARVA: pale ivory segmented plates curled in a C, a small mouth plate at the front, lying in a hexagonal wax cell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 367 - grub.sheet.hide

- Save as: `grub.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/grub/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical bee LARVA: pale ivory segmented plates curled in a C, a small mouth plate at the front, lying in a hexagonal wax cell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - coiled tight, head hidden in the coil. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) coiled tight, head hidden in the coil; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 368 - grub.sheet.idle

- Save as: `grub.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/grub/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical bee LARVA: pale ivory segmented plates curled in a C, a small mouth plate at the front, lying in a hexagonal wax cell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 369 - nurse.sheet.walk

- Save as: `nurse.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/nurse/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A rounder, softer mechanical NURSE BEE: honey and ivory plates, opaque wings, carrying a small wax pot in its front legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on six legs. Frame by frame: 1) three legs reaching; 2) body sliding forward; 3) the other three legs reaching; 4) body sliding forward; 5) three legs reaching; 6) body sliding forward; 7) the other three reaching; 8) body sliding forward. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 370 - nurse.sheet.atk1

- Save as: `nurse.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/nurse/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A rounder, softer mechanical NURSE BEE: honey and ivory plates, opaque wings, carrying a small wax pot in its front legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the charge and sting. Frame by frame: 1) in its ready stance; 2) starting: rears back, abdomen curling - the warning; 3) the wind-up held: rears back, abdomen curling - the warning; 4) launching: darts forward and stabs; 5) the strike at full reach: darts forward and stabs; 6) follow-through: backs off, wings or legs settling; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 371 - nurse.sheet.hurt

- Save as: `nurse.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/nurse/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A rounder, softer mechanical NURSE BEE: honey and ivory plates, opaque wings, carrying a small wax pot in its front legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 372 - nurse.sheet.end

- Save as: `nurse.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/nurse/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A rounder, softer mechanical NURSE BEE: honey and ivory plates, opaque wings, carrying a small wax pot in its front legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 373 - nurse.sheet.hide

- Save as: `nurse.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/nurse/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A rounder, softer mechanical NURSE BEE: honey and ivory plates, opaque wings, carrying a small wax pot in its front legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - tucked tight under its shell, legs pulled in. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) tucked tight under its shell, legs pulled in; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 374 - nurse.sheet.idle

- Save as: `nurse.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/nurse/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A rounder, softer mechanical NURSE BEE: honey and ivory plates, opaque wings, carrying a small wax pot in its front legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 375 - dangler.sheet.walk

- Save as: `dangler.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/dangler/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical SPIDER: black and ivory plates, a round abdomen, eight jointed legs, fangs; the body is real-spider anatomy, two body parts, legs from the front part only. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on eight legs. Frame by frame: 1) front pairs reaching; 2) body gliding forward; 3) rear pairs gathering; 4) body gliding; 5) front pairs reaching; 6) body gliding; 7) rear pairs gathering; 8) body gliding. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 376 - dangler.sheet.atk1

- Save as: `dangler.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/dangler/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical SPIDER: black and ivory plates, a round abdomen, eight jointed legs, fangs; the body is real-spider anatomy, two body parts, legs from the front part only. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the pounce and bite. Frame by frame: 1) in its ready stance; 2) starting: lowers its body, front legs raised - the warning; 3) the wind-up held: lowers its body, front legs raised - the warning; 4) launching: pounces, fangs forward; 5) the strike at full reach: pounces, fangs forward; 6) follow-through: lands and resets its legs; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 377 - dangler.sheet.hurt

- Save as: `dangler.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/dangler/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical SPIDER: black and ivory plates, a round abdomen, eight jointed legs, fangs; the body is real-spider anatomy, two body parts, legs from the front part only. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 378 - dangler.sheet.end

- Save as: `dangler.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/dangler/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical SPIDER: black and ivory plates, a round abdomen, eight jointed legs, fangs; the body is real-spider anatomy, two body parts, legs from the front part only. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 379 - dangler.sheet.hide

- Save as: `dangler.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/dangler/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical SPIDER: black and ivory plates, a round abdomen, eight jointed legs, fangs; the body is real-spider anatomy, two body parts, legs from the front part only. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - legs drawn in over its body like a cage. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) legs drawn in over its body like a cage; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 380 - dangler.sheet.idle

- Save as: `dangler.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/dangler/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical SPIDER: black and ivory plates, a round abdomen, eight jointed legs, fangs; the body is real-spider anatomy, two body parts, legs from the front part only. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 381 - spiderling.sheet.walk

- Save as: `spiderling.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/spiderling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical SPIDERLING: black and ivory plates, low to the ground on eight legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on eight legs. Frame by frame: 1) front pairs reaching; 2) body gliding forward; 3) rear pairs gathering; 4) body gliding; 5) front pairs reaching; 6) body gliding; 7) rear pairs gathering; 8) body gliding. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 382 - spiderling.sheet.atk1

- Save as: `spiderling.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/spiderling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical SPIDERLING: black and ivory plates, low to the ground on eight legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the pounce and bite. Frame by frame: 1) in its ready stance; 2) starting: lowers its body, front legs raised - the warning; 3) the wind-up held: lowers its body, front legs raised - the warning; 4) launching: pounces, fangs forward; 5) the strike at full reach: pounces, fangs forward; 6) follow-through: lands and resets its legs; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 383 - spiderling.sheet.hurt

- Save as: `spiderling.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/spiderling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical SPIDERLING: black and ivory plates, low to the ground on eight legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 384 - spiderling.sheet.end

- Save as: `spiderling.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/spiderling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical SPIDERLING: black and ivory plates, low to the ground on eight legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 385 - spiderling.sheet.hide

- Save as: `spiderling.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/spiderling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical SPIDERLING: black and ivory plates, low to the ground on eight legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - legs drawn in over its body like a cage. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) legs drawn in over its body like a cage; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 386 - spiderling.sheet.idle

- Save as: `spiderling.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/spiderling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical SPIDERLING: black and ivory plates, low to the ground on eight legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 387 - jumper.sheet.walk

- Save as: `jumper.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/jumper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical JUMPING SPIDER: compact and stocky, a big squarish head-body with two huge forward-facing round eye-lenses and smaller eyes beside them, short strong legs, the front pair thicker, a fuzzy-looking coat of fine dark bristle-plates with pale bands, a rounded abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on eight legs. Frame by frame: 1) front pairs reaching; 2) body gliding forward; 3) rear pairs gathering; 4) body gliding; 5) front pairs reaching; 6) body gliding; 7) rear pairs gathering; 8) body gliding. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 388 - jumper.sheet.atk1

- Save as: `jumper.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/jumper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical JUMPING SPIDER: compact and stocky, a big squarish head-body with two huge forward-facing round eye-lenses and smaller eyes beside them, short strong legs, the front pair thicker, a fuzzy-looking coat of fine dark bristle-plates with pale bands, a rounded abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the pounce and bite. Frame by frame: 1) in its ready stance; 2) starting: lowers its body, front legs raised - the warning; 3) the wind-up held: lowers its body, front legs raised - the warning; 4) launching: pounces, fangs forward; 5) the strike at full reach: pounces, fangs forward; 6) follow-through: lands and resets its legs; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 389 - jumper.sheet.hurt

- Save as: `jumper.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/jumper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical JUMPING SPIDER: compact and stocky, a big squarish head-body with two huge forward-facing round eye-lenses and smaller eyes beside them, short strong legs, the front pair thicker, a fuzzy-looking coat of fine dark bristle-plates with pale bands, a rounded abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 390 - jumper.sheet.end

- Save as: `jumper.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/jumper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical JUMPING SPIDER: compact and stocky, a big squarish head-body with two huge forward-facing round eye-lenses and smaller eyes beside them, short strong legs, the front pair thicker, a fuzzy-looking coat of fine dark bristle-plates with pale bands, a rounded abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 391 - jumper.sheet.hide

- Save as: `jumper.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/jumper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical JUMPING SPIDER: compact and stocky, a big squarish head-body with two huge forward-facing round eye-lenses and smaller eyes beside them, short strong legs, the front pair thicker, a fuzzy-looking coat of fine dark bristle-plates with pale bands, a rounded abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - legs drawn in over its body like a cage. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) legs drawn in over its body like a cage; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 392 - jumper.sheet.idle

- Save as: `jumper.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/jumper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical JUMPING SPIDER: compact and stocky, a big squarish head-body with two huge forward-facing round eye-lenses and smaller eyes beside them, short strong legs, the front pair thicker, a fuzzy-looking coat of fine dark bristle-plates with pale bands, a rounded abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 393 - trapdoor.sheet.walk

- Save as: `trapdoor.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/trapdoor/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical TRAPDOOR SPIDER: heavy, glossy dark brown-black plates, thick legs, big downward fangs, a stout abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on eight legs. Frame by frame: 1) front pairs reaching; 2) body gliding forward; 3) rear pairs gathering; 4) body gliding; 5) front pairs reaching; 6) body gliding; 7) rear pairs gathering; 8) body gliding. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 394 - trapdoor.sheet.atk1

- Save as: `trapdoor.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/trapdoor/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical TRAPDOOR SPIDER: heavy, glossy dark brown-black plates, thick legs, big downward fangs, a stout abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the pounce and bite. Frame by frame: 1) in its ready stance; 2) starting: lowers its body, front legs raised - the warning; 3) the wind-up held: lowers its body, front legs raised - the warning; 4) launching: pounces, fangs forward; 5) the strike at full reach: pounces, fangs forward; 6) follow-through: lands and resets its legs; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 395 - trapdoor.sheet.hurt

- Save as: `trapdoor.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/trapdoor/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical TRAPDOOR SPIDER: heavy, glossy dark brown-black plates, thick legs, big downward fangs, a stout abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 396 - trapdoor.sheet.end

- Save as: `trapdoor.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/trapdoor/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical TRAPDOOR SPIDER: heavy, glossy dark brown-black plates, thick legs, big downward fangs, a stout abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 397 - trapdoor.sheet.hide

- Save as: `trapdoor.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/trapdoor/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical TRAPDOOR SPIDER: heavy, glossy dark brown-black plates, thick legs, big downward fangs, a stout abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - legs drawn in over its body like a cage. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) legs drawn in over its body like a cage; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 398 - trapdoor.sheet.idle

- Save as: `trapdoor.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/trapdoor/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical TRAPDOOR SPIDER: heavy, glossy dark brown-black plates, thick legs, big downward fangs, a stout abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 399 - weaver.sheet.walk

- Save as: `weaver.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/weaver/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ORB-WEAVER spider: a large bulbous abdomen patterned in pale ochre and dark bands, long thin banded legs, a small head-body; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on eight legs. Frame by frame: 1) front pairs reaching; 2) body gliding forward; 3) rear pairs gathering; 4) body gliding; 5) front pairs reaching; 6) body gliding; 7) rear pairs gathering; 8) body gliding. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 400 - weaver.sheet.atk1

- Save as: `weaver.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/weaver/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ORB-WEAVER spider: a large bulbous abdomen patterned in pale ochre and dark bands, long thin banded legs, a small head-body; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the pounce and bite. Frame by frame: 1) in its ready stance; 2) starting: lowers its body, front legs raised - the warning; 3) the wind-up held: lowers its body, front legs raised - the warning; 4) launching: pounces, fangs forward; 5) the strike at full reach: pounces, fangs forward; 6) follow-through: lands and resets its legs; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 401 - weaver.sheet.hurt

- Save as: `weaver.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/weaver/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ORB-WEAVER spider: a large bulbous abdomen patterned in pale ochre and dark bands, long thin banded legs, a small head-body; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 402 - weaver.sheet.end

- Save as: `weaver.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/weaver/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ORB-WEAVER spider: a large bulbous abdomen patterned in pale ochre and dark bands, long thin banded legs, a small head-body; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 403 - weaver.sheet.hide

- Save as: `weaver.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/weaver/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ORB-WEAVER spider: a large bulbous abdomen patterned in pale ochre and dark bands, long thin banded legs, a small head-body; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - legs drawn in over its body like a cage. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) legs drawn in over its body like a cage; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 404 - weaver.sheet.idle

- Save as: `weaver.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/weaver/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ORB-WEAVER spider: a large bulbous abdomen patterned in pale ochre and dark bands, long thin banded legs, a small head-body; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 405 - huntsman.sheet.walk

- Save as: `huntsman.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/huntsman/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical HUNTSMAN spider: flat and very wide, long crab-like legs spread sideways, mottled grey-brown plates, fast and low; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on eight legs. Frame by frame: 1) front pairs reaching; 2) body gliding forward; 3) rear pairs gathering; 4) body gliding; 5) front pairs reaching; 6) body gliding; 7) rear pairs gathering; 8) body gliding. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 406 - huntsman.sheet.atk1

- Save as: `huntsman.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/huntsman/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical HUNTSMAN spider: flat and very wide, long crab-like legs spread sideways, mottled grey-brown plates, fast and low; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the pounce and bite. Frame by frame: 1) in its ready stance; 2) starting: lowers its body, front legs raised - the warning; 3) the wind-up held: lowers its body, front legs raised - the warning; 4) launching: pounces, fangs forward; 5) the strike at full reach: pounces, fangs forward; 6) follow-through: lands and resets its legs; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 407 - huntsman.sheet.hurt

- Save as: `huntsman.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/huntsman/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical HUNTSMAN spider: flat and very wide, long crab-like legs spread sideways, mottled grey-brown plates, fast and low; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 408 - huntsman.sheet.end

- Save as: `huntsman.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/huntsman/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical HUNTSMAN spider: flat and very wide, long crab-like legs spread sideways, mottled grey-brown plates, fast and low; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 409 - huntsman.sheet.hide

- Save as: `huntsman.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/huntsman/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical HUNTSMAN spider: flat and very wide, long crab-like legs spread sideways, mottled grey-brown plates, fast and low; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - legs drawn in over its body like a cage. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) legs drawn in over its body like a cage; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 410 - huntsman.sheet.idle

- Save as: `huntsman.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/huntsman/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical HUNTSMAN spider: flat and very wide, long crab-like legs spread sideways, mottled grey-brown plates, fast and low; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 411 - snare.sheet.walk

- Save as: `snare.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/snare/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE NEST SNARE: a thorned polyp of machine and flesh rooted to the ground, tendrils. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WORKING CYCLE, the machine running. Frame by frame: 1) at rest, parts still; 2) its parts beginning to turn; 3) turning; 4) at full run; 5) a pulse of its lights; 6) turning; 7) slowing; 8) at rest again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 412 - snare.sheet.atk1

- Save as: `snare.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/snare/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE NEST SNARE: a thorned polyp of machine and flesh rooted to the ground, tendrils. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - its attack. Frame by frame: 1) in its ready stance; 2) starting: its lights brightening, parts winding up - the warning; 3) the wind-up held: its lights brightening, parts winding up - the warning; 4) launching: fires or slams at full power; 5) the strike at full reach: fires or slams at full power; 6) follow-through: vents and winds down; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 413 - snare.sheet.hurt

- Save as: `snare.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/snare/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE NEST SNARE: a thorned polyp of machine and flesh rooted to the ground, tendrils. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 414 - snare.sheet.end

- Save as: `snare.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/snare/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE NEST SNARE: a thorned polyp of machine and flesh rooted to the ground, tendrils. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 415 - snare.sheet.hide

- Save as: `snare.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/snare/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE NEST SNARE: a thorned polyp of machine and flesh rooted to the ground, tendrils. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - shutters closed, parts locked. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) shutters closed, parts locked; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 416 - snare.sheet.idle

- Save as: `snare.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/snare/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE NEST SNARE: a thorned polyp of machine and flesh rooted to the ground, tendrils. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 417 - ratchet.sheet.idle

- Save as: `ratchet.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/ratchet/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: RATCHET the tinker: an old, heavy, rusty humanoid robot smith twice the hero's size, broad shoulders, thick hands, a marble-stone necklace. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 418 - ratchet.sheet.talk

- Save as: `ratchet.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/ratchet/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: RATCHET the tinker: an old, heavy, rusty humanoid robot smith twice the hero's size, broad shoulders, thick hands, a marble-stone necklace. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 419 - servo.sheet.idle

- Save as: `servo.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/servo/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: OLD SERVO: a squat domed old robot on treads, amber rectangular eyes, a bent antenna, its lower half sunk into a big cable-winding drum. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 420 - servo.sheet.talk

- Save as: `servo.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/servo/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: OLD SERVO: a squat domed old robot on treads, amber rectangular eyes, a bent antenna, its lower half sunk into a big cable-winding drum. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 421 - mono.sheet.idle

- Save as: `mono.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/mono/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: MONO the Oracle: an old robot whose head is a CRT monitor, standing on a shroud of dead cables in place of legs, a merchant's stature. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 422 - mono.sheet.talk

- Save as: `mono.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/mono/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: MONO the Oracle: an old robot whose head is a CRT monitor, standing on a shroud of dead cables in place of legs, a merchant's stature. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 423 - rivet.sheet.idle

- Save as: `rivet.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/rivet/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: RIVET the pipe-smith: a squat rusty robot plumber in a diving helmet with a welding visor, a valve wheel on its chest, a big wrench, a gas tank on its back. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 424 - rivet.sheet.talk

- Save as: `rivet.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/rivet/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: RIVET the pipe-smith: a squat rusty robot plumber in a diving helmet with a welding visor, a valve wheel on its chest, a big wrench, a gas tank on its back. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 425 - bilge.sheet.idle

- Save as: `bilge.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/bilge/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: BILGE the ferryman: an old robot FROG standing upright, a wide-brimmed hat, holding a long ferry pole. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 426 - bilge.sheet.talk

- Save as: `bilge.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/bilge/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: BILGE the ferryman: an old robot FROG standing upright, a wide-brimmed hat, holding a long ferry pole. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 427 - patch.sheet.idle

- Save as: `patch.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/patch/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: PATCH-7: a robot in a copper diving helmet with green goggles, a leather apron, one arm ending in a welding torch. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 428 - patch.sheet.talk

- Save as: `patch.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/patch/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: PATCH-7: a robot in a copper diving helmet with green goggles, a leather apron, one arm ending in a welding torch. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 429 - archivist.sheet.idle

- Save as: `archivist.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/archivist/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE NINE-LIVES SAGE, the Archivist: a porcelain orb inside slowly turning rings, on a segmented metal stalk. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 430 - archivist.sheet.talk

- Save as: `archivist.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/archivist/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE NINE-LIVES SAGE, the Archivist: a porcelain orb inside slowly turning rings, on a segmented metal stalk. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 431 - kerf.sheet.idle

- Save as: `kerf.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/kerf/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: KERF, the last cutter: a low, wide, heavy, deaf lapidary robot, a dark dome body on four short legs, no ears. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 432 - kerf.sheet.talk

- Save as: `kerf.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/kerf/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: KERF, the last cutter: a low, wide, heavy, deaf lapidary robot, a dark dome body on four short legs, no ears. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 433 - wick.sheet.idle

- Save as: `wick.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/wick/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: WICK, an old wax-chandler robot who kept the hive's light. Friendly, soft cyan eye-lights. Short, round and stooped; ivory ceramic and brass, hardened wax drips on his shoulders, a leather apron, a belt of candle moulds and a ladle. On his head a small lamp: a warm flame inside a glass chimney (light inside the glass only). Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 434 - wick.sheet.talk

- Save as: `wick.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/wick/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: WICK, an old wax-chandler robot who kept the hive's light. Friendly, soft cyan eye-lights. Short, round and stooped; ivory ceramic and brass, hardened wax drips on his shoulders, a leather apron, a belt of candle moulds and a ladle. On his head a small lamp: a warm flame inside a glass chimney (light inside the glass only). Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 435 - mulch.sheet.idle

- Save as: `mulch.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/mulch/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: MULCH: a friendly robot WOODLOUSE, a dome of overlapping grey plates, many small legs, two antennae, soft cyan eye-lights. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 436 - mulch.sheet.talk

- Save as: `mulch.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/mulch/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: MULCH: a friendly robot WOODLOUSE, a dome of overlapping grey plates, many small legs, two antennae, soft cyan eye-lights. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 437 - lumen.sheet.idle

- Save as: `lumen.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/lumen/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: LUMEN, the lost nymph: a slender light-spirit robot wrapped in leaves, a petal skirt. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 438 - lumen.sheet.talk

- Save as: `lumen.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/lumen/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: LUMEN, the lost nymph: a slender light-spirit robot wrapped in leaves, a petal skirt. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```
