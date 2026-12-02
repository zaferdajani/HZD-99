# CLAWBYTE - everything still to draw, for ChatGPT (486 blocks, 539 pictures)

One file, in the order the game needs it. Written by `tools/chatgpt-web.cjs` from the blocks in `docs/logbook/web/`, less what is already archived.

For each block, in one message: attach the pictures listed (open each link, save the picture, attach it, in that order), paste the "Say first" line, then the prompt. Save every picture under the file name its block gives: that name is how it is found again. Where a block attaches "the picture you saved as ...", it means the picture made by an earlier block here. Put the saved pictures in one folder and hand the folder back (upload it, or a Google Drive folder).

**Every hero picture is drawn bare: no sword, nothing on her back, no jets.**

| part | what | blocks | pictures |
|---|---|---|---|
| 1 | the opening: her moves without the sword, the Cradle, and the pictures to draw again | 001-032 | 39 |
| 2 | the shared effects and each unit's own effect | 033-137 | 105 |
| 3 | the effects no library covers, and the Underleaf's moves | 138-177 | 40 |
| 4 | the dragon and ice beasts still missing, the rider, and the last boss sheets | 178-251 | 78 |
| 5 | the elemental effect library | 252-292 | 41 |
| 6 | every kingdom's roof edge, wall edge and second textures | 293-334 | 84 |
| 7 | the enemies' move sheets and the NPCs | 335-486 | 152 |

Taking them in: `node tools/chatgpt-take.cjs <folder>` archives each picture as its block's next take, by its file name. `tests/prompt-paste.cjs` holds this file.

# Part 1 - the opening: her moves without the sword, the Cradle, and the pictures to draw again (32 blocks, 39 pictures)

## 001 - hero.sheet.wake

- Save as: `hero.sheet.wake__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WAKING IN THE CHAIR, seated reclined as if in an invisible chair. Frame by frame: 1) asleep, slumped, eyes dark; 2) a jolt runs through her, her body twitches; 3) her eyes flicker on, dim cyan; 4) her eyes light fully, her head lifting; 5) looking left, confused; 6) looking right; 7) looking down at herself, her paws flexing; 8) sitting up, alert. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 002 - hero.sheet.unplug

- Save as: `hero.sheet.unplug__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - UNPLUGGING AND GETTING UP, starting seated reclined as if in an invisible chair. Frame by frame: 1) sitting up, alert; 2) reaching one paw back over her shoulder; 3) gripping behind her back and pulling hard; 4) the pull snapping free, her body jerking forward; 5) sliding forward off the seat; 6) dropping down; 7) landing on her feet, knees bent; 8) standing steady, looking ahead to the right. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 003 - hero.sheet.cable_tug

- Save as: `hero.sheet.cable_tug__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SEATED, TUGGING AT THE CABLES, seated reclined as if in an invisible chair. Frame by frame: 1) sitting up a little, eyes dim cyan, dazed; 2) looking down over her shoulder, then back; 3) one paw lifting and reaching to her chest; 4) the paw closing on a cable that is not drawn, her elbow bending; 5) pulling, her arm straining, body tilting back against the seat; 6) the pull slips, her arm falling back and her body shaking; 7) trying the other paw, reaching behind her side; 8) both paws gripping and tugging together, her ears flat. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 004 - hero.sheet.first_steps

- Save as: `hero.sheet.first_steps__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - FIRST STEPS AND THE STUMBLE, standing on the floor. Frame by frame: 1) standing, swaying, her paws held out a little; 2) lifting the near foot, unsure; 3) the first step down, her weight wobbling; 4) the second step, her knees buckling; 5) the ankle giving way, her body pitching forward; 6) catching herself with a paw on the floor, her other foot scrabbling; 7) pushing herself upright, wobbling; 8) standing steady again, shaking her head, then looking ahead to the right. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 005 - hero.sheet.hatch_out

- Save as: `hero.sheet.hatch_out__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - STEPPING OUT OF THE JAMMED HATCH, ducking through an invisible low gap at the right. Frame by frame: 1) walking up, head lifting at the light ahead; 2) stopping, shading her eyes with one paw; 3) ducking her head and shoulders down; 4) squeezing forward, her body low; 5) pushing through on all fours, her scarf trailing; 6) her front half out, pulling her back legs after her; 7) straightening up on the far side, blinking; 8) standing in the light, looking out ahead to the right, her scarf lifting. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 006 - cradle.layers

- Save as: `cradle.layers__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__1.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *outline; light only inside the object.*

```text
IMAGE 1 is THE CRADLE, the charging chair and its charge pod built as one machine - IMAGE 2 is the same design again: keep its shape, its reclined seat, its swivel base, its brass-ringed glass charge pod with the gauge of small lamps up its front, its cables and its two servicing arms; redesign nothing, only change what is named below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. ONE LAYER SHEET of THE CRADLE, dormant, in two halves, so the game can seat the sleeper BETWEEN them. LEFT HALF = the BACK LAYER: the whole machine with the seat EMPTY - the chair, the swivel base, the charge pod, the backrest, the cables that run into the backrest - everything that stands BEHIND a robot sitting in the chair. RIGHT HALF = the FRONT LAYER, in exactly the same size, position and baseline as the left half so the two line up when laid on top of each other, and holding ONLY the parts that stand IN FRONT of a robot sitting in the chair: the near armrest, the front lip of the seat, the near servicing arm, and two slack cable loops draped across the seat's side - and nothing else, the rest of the right half empty green. True side view facing RIGHT. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated. No borders, no grid lines, no text, no letters, no numbers. Background ONE flat pure green #00FF00, edge to edge, no ground, no cast shadow. NO outline, NO rim light, NO glow or halo round the outline; light only inside the object.
```

## 007 - hero.sheet.cradle_sit

- Save as: `hero.sheet.cradle_sit__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WALKING UP TO A CRADLE AND SITTING DOWN, ending seated reclined as if in an invisible chair (the same seated pose the waking sheet starts from). Frame by frame: 1) walking in from the left, calm; 2) slowing, her head turning to the right toward the chair; 3) stopping at the seat edge, looking at it; 4) hopping up onto the seat, her paws on the armrest; 5) turning in place on the seat, her scarf swinging; 6) lowering herself back, her paws letting go; 7) settling against the backrest, reclining; 8) reclined, still, eyes open, ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 008 - hero.sheet.plug_in

- Save as: `hero.sheet.plug_in__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - PLUGGING IN, seated reclined as if in an invisible chair. Frame by frame: 1) reclined, eyes open; 2) one paw reaching back over her shoulder; 3) feeling behind her back for the socket; 4) the paw finding it, her head tilting; 5) pushing hard, her body arching forward; 6) the plug seating, a jolt running through her; 7) her body settling back, her eyes dimming; 8) her eyes closing to a thin glow, still. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 009 - hero.sheet.charge_loop

- Save as: `hero.sheet.charge_loop__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE looping motion - CHARGING, ASLEEP, a gentle loop, seated reclined as if in an invisible chair. Frame by frame: 1) asleep, head tipped slightly back, eyes closed to a thin glow; 2) chest plates rising a little; 3) the glow in her eyes brightening a little; 4) her paws twitching once; 5) head rolling slightly to one side; 6) chest plates sinking; 7) the glow dimming; 8) back to the first pose, so the loop is seamless. Frames 1 and 8 are the SAME pose so the loop closes, and every other change is small. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 010 - hero.sheet.save_wake

- Save as: `hero.sheet.save_wake__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SAVED: WAKING FROM A FULL CHARGE, seated reclined as if in an invisible chair. Frame by frame: 1) asleep, eyes a thin glow; 2) her chest core brightening, her body still; 3) her eyes lighting fully, cyan; 4) her head lifting, her chin up; 5) her paws closing into fists, her chest lifting; 6) a deep breath, her shoulders rising and falling; 7) her eyes steady and bright, her head turning to look ahead to the right; 8) sitting up, alert, ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 011 - hero.sheet.cradle_rise

- Save as: `hero.sheet.cradle_rise__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - A CALM UNPLUG AND STANDING UP FROM A CRADLE, starting seated reclined as if in an invisible chair (the careful version of the waking unplug). Frame by frame: 1) sitting up, alert; 2) reaching one paw back over her shoulder, unhurried; 3) drawing the plug out, her arm extending behind her; 4) the plug free, her paw coming forward and opening; 5) sliding forward to the seat edge, her feet reaching down; 6) standing up, her knees straightening; 7) settling her scarf with one paw; 8) standing steady, ready, looking ahead to the right. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 012 - cradle.fx.save_flash

- Save as: `cradle.fx.save_flash__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE SAVE FLASH, drawn as LIGHT ONLY: NO pod, NO glass, NO brass, NO machine, NO object of any kind - the game lays this light over its own Cradle. A charge pod finishing its charge - a soft teal pulse swells from the middle of where the glass column stands, climbs up the brass rings one ring after another, bursts as a clean ring of pale teal light that spreads out wide and thin, a small fan of drifting teal motes rises, and the light settles to a calm steady glow. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 013 - cradle.states.meadows

- Save as: `cradle.states.meadows__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__1.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *its gauge, its glass, its seams).*

```text
IMAGE 1 is THE CRADLE, the charging chair and its charge pod built as one machine - IMAGE 2 is the same design again: keep its shape, its reclined seat, its swivel base, its brass-ringed glass charge pod with the gauge of small lamps up its front, its cables and its two servicing arms; redesign nothing, only change what is named below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. ONE STATE SHEET of THE CRADLE as found in THE MEADOWS: its seat cushion split and green with moss, moss and small ferns growing up the swivel base and into the seams, dew on the brass, a few small wildflowers at its feet. The SAME machine at the SAME size, in the SAME place, true side view facing RIGHT, standing on its feet on the same baseline in every cell, in a grid of 6 cells, 3 across and 2 down, each cell showing one state, reading left to right then top to bottom: 1) DORMANT, found empty: every lamp dark, the glass dim and dusty, the seat empty, the cables hanging slack; 2) IN MAINTENANCE: the plugs seated in the empty backrest, the cables taut, the servicing arms folded down over the backrest, one amber lamp and the lower half of the gauge lit, the seat EMPTY (the game draws the sleeper in it); 3) CHARGING: the pod's glass alight from inside with cyan, the battery core bright, the gauge lamps climbing three-quarters of the way up, the cables taut, the seat EMPTY; 4) DAMAGED, BROKEN: the glass cracked and one ring bent, one servicing arm snapped off and hanging, cables torn and trailing on the floor, the gauge lamps smashed, only a failing flicker of amber inside; 5) SAVE POINT, READY: standing steady and clean of dust, the gauge lamps all lit steady teal, the glass softly lit, the cables coiled and their plugs held up ready beside the seat, the seat EMPTY and waiting; 6) JUST RELEASED: the plugs just pulled free and swinging loose, the gauge draining with only its top lamps still lit, the servicing arms rising, the seat EMPTY. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated. No borders, no grid lines, no sleeper, no text, no letters, no numbers. Background ONE flat pure green #00FF00, edge to edge, no ground, no cast shadow. NO outline, NO rim light, NO glow or halo round the outline; light only inside the object (its lamps, its gauge, its glass, its seams).
```

## 014 - cradle.states.conduits

- Save as: `cradle.states.conduits__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__1.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *its gauge, its glass, its seams).*

```text
IMAGE 1 is THE CRADLE, the charging chair and its charge pod built as one machine - IMAGE 2 is the same design again: keep its shape, its reclined seat, its swivel base, its brass-ringed glass charge pod with the gauge of small lamps up its front, its cables and its two servicing arms; redesign nothing, only change what is named below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. ONE STATE SHEET of THE CRADLE as found in THE CONDUITS: rust bleeding down every enamel plate, brown water stains running from the seams, green verdigris on the brass, a few drips and a thin film of wet on the base. The SAME machine at the SAME size, in the SAME place, true side view facing RIGHT, standing on its feet on the same baseline in every cell, in a grid of 6 cells, 3 across and 2 down, each cell showing one state, reading left to right then top to bottom: 1) DORMANT, found empty: every lamp dark, the glass dim and dusty, the seat empty, the cables hanging slack; 2) IN MAINTENANCE: the plugs seated in the empty backrest, the cables taut, the servicing arms folded down over the backrest, one amber lamp and the lower half of the gauge lit, the seat EMPTY (the game draws the sleeper in it); 3) CHARGING: the pod's glass alight from inside with cyan, the battery core bright, the gauge lamps climbing three-quarters of the way up, the cables taut, the seat EMPTY; 4) DAMAGED, BROKEN: the glass cracked and one ring bent, one servicing arm snapped off and hanging, cables torn and trailing on the floor, the gauge lamps smashed, only a failing flicker of amber inside; 5) SAVE POINT, READY: standing steady and clean of dust, the gauge lamps all lit steady teal, the glass softly lit, the cables coiled and their plugs held up ready beside the seat, the seat EMPTY and waiting; 6) JUST RELEASED: the plugs just pulled free and swinging loose, the gauge draining with only its top lamps still lit, the servicing arms rising, the seat EMPTY. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated. No borders, no grid lines, no sleeper, no text, no letters, no numbers. Background ONE flat pure green #00FF00, edge to edge, no ground, no cast shadow. NO outline, NO rim light, NO glow or halo round the outline; light only inside the object (its lamps, its gauge, its glass, its seams).
```

## 015 - cradle.states.foundry

- Save as: `cradle.states.foundry__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__1.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *its gauge, its glass, its seams).*

```text
IMAGE 1 is THE CRADLE, the charging chair and its charge pod built as one machine - IMAGE 2 is the same design again: keep its shape, its reclined seat, its swivel base, its brass-ringed glass charge pod with the gauge of small lamps up its front, its cables and its two servicing arms; redesign nothing, only change what is named below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. ONE STATE SHEET of THE CRADLE as found in THE FOUNDRY: scorched black along the enamel, soot on the glass, paint blistered, the brass burnt dark and blue at the edges, small slag-drops fused on the base. The SAME machine at the SAME size, in the SAME place, true side view facing RIGHT, standing on its feet on the same baseline in every cell, in a grid of 6 cells, 3 across and 2 down, each cell showing one state, reading left to right then top to bottom: 1) DORMANT, found empty: every lamp dark, the glass dim and dusty, the seat empty, the cables hanging slack; 2) IN MAINTENANCE: the plugs seated in the empty backrest, the cables taut, the servicing arms folded down over the backrest, one amber lamp and the lower half of the gauge lit, the seat EMPTY (the game draws the sleeper in it); 3) CHARGING: the pod's glass alight from inside with cyan, the battery core bright, the gauge lamps climbing three-quarters of the way up, the cables taut, the seat EMPTY; 4) DAMAGED, BROKEN: the glass cracked and one ring bent, one servicing arm snapped off and hanging, cables torn and trailing on the floor, the gauge lamps smashed, only a failing flicker of amber inside; 5) SAVE POINT, READY: standing steady and clean of dust, the gauge lamps all lit steady teal, the glass softly lit, the cables coiled and their plugs held up ready beside the seat, the seat EMPTY and waiting; 6) JUST RELEASED: the plugs just pulled free and swinging loose, the gauge draining with only its top lamps still lit, the servicing arms rising, the seat EMPTY. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated. No borders, no grid lines, no sleeper, no text, no letters, no numbers. Background ONE flat pure green #00FF00, edge to edge, no ground, no cast shadow. NO outline, NO rim light, NO glow or halo round the outline; light only inside the object (its lamps, its gauge, its glass, its seams).
```

## 016 - cradle.states.frozen_archives

- Save as: `cradle.states.frozen_archives__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__1.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *its gauge, its glass, its seams).*

```text
IMAGE 1 is THE CRADLE, the charging chair and its charge pod built as one machine - IMAGE 2 is the same design again: keep its shape, its reclined seat, its swivel base, its brass-ringed glass charge pod with the gauge of small lamps up its front, its cables and its two servicing arms; redesign nothing, only change what is named below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. ONE STATE SHEET of THE CRADLE as found in THE FROZEN ARCHIVES: frosted white all over, ice crystals furred along every edge, frost on the glass, icicles hanging from the arms, the brass dull and cold. The SAME machine at the SAME size, in the SAME place, true side view facing RIGHT, standing on its feet on the same baseline in every cell, in a grid of 6 cells, 3 across and 2 down, each cell showing one state, reading left to right then top to bottom: 1) DORMANT, found empty: every lamp dark, the glass dim and dusty, the seat empty, the cables hanging slack; 2) IN MAINTENANCE: the plugs seated in the empty backrest, the cables taut, the servicing arms folded down over the backrest, one amber lamp and the lower half of the gauge lit, the seat EMPTY (the game draws the sleeper in it); 3) CHARGING: the pod's glass alight from inside with cyan, the battery core bright, the gauge lamps climbing three-quarters of the way up, the cables taut, the seat EMPTY; 4) DAMAGED, BROKEN: the glass cracked and one ring bent, one servicing arm snapped off and hanging, cables torn and trailing on the floor, the gauge lamps smashed, only a failing flicker of amber inside; 5) SAVE POINT, READY: standing steady and clean of dust, the gauge lamps all lit steady teal, the glass softly lit, the cables coiled and their plugs held up ready beside the seat, the seat EMPTY and waiting; 6) JUST RELEASED: the plugs just pulled free and swinging loose, the gauge draining with only its top lamps still lit, the servicing arms rising, the seat EMPTY. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated. No borders, no grid lines, no sleeper, no text, no letters, no numbers. Background ONE flat pure green #00FF00, edge to edge, no ground, no cast shadow. NO outline, NO rim light, NO glow or halo round the outline; light only inside the object (its lamps, its gauge, its glass, its seams).
```

## 017 - cradle.states.cache

- Save as: `cradle.states.cache__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__1.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *its gauge, its glass, its seams).*

```text
IMAGE 1 is THE CRADLE, the charging chair and its charge pod built as one machine - IMAGE 2 is the same design again: keep its shape, its reclined seat, its swivel base, its brass-ringed glass charge pod with the gauge of small lamps up its front, its cables and its two servicing arms; redesign nothing, only change what is named below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. ONE STATE SHEET of THE CRADLE as found in THE CACHE: crystal-grown: clusters of pale violet crystal sprouting through the seams and up the base, one crystal growing inside the glass, the enamel clouded with crystal dust. The SAME machine at the SAME size, in the SAME place, true side view facing RIGHT, standing on its feet on the same baseline in every cell, in a grid of 6 cells, 3 across and 2 down, each cell showing one state, reading left to right then top to bottom: 1) DORMANT, found empty: every lamp dark, the glass dim and dusty, the seat empty, the cables hanging slack; 2) IN MAINTENANCE: the plugs seated in the empty backrest, the cables taut, the servicing arms folded down over the backrest, one amber lamp and the lower half of the gauge lit, the seat EMPTY (the game draws the sleeper in it); 3) CHARGING: the pod's glass alight from inside with cyan, the battery core bright, the gauge lamps climbing three-quarters of the way up, the cables taut, the seat EMPTY; 4) DAMAGED, BROKEN: the glass cracked and one ring bent, one servicing arm snapped off and hanging, cables torn and trailing on the floor, the gauge lamps smashed, only a failing flicker of amber inside; 5) SAVE POINT, READY: standing steady and clean of dust, the gauge lamps all lit steady teal, the glass softly lit, the cables coiled and their plugs held up ready beside the seat, the seat EMPTY and waiting; 6) JUST RELEASED: the plugs just pulled free and swinging loose, the gauge draining with only its top lamps still lit, the servicing arms rising, the seat EMPTY. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated. No borders, no grid lines, no sleeper, no text, no letters, no numbers. Background ONE flat pure green #00FF00, edge to edge, no ground, no cast shadow. NO outline, NO rim light, NO glow or halo round the outline; light only inside the object (its lamps, its gauge, its glass, its seams).
```

## 018 - cradle.states.hum

- Save as: `cradle.states.hum__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__1.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *its gauge, its glass, its seams).*

```text
IMAGE 1 is THE CRADLE, the charging chair and its charge pod built as one machine - IMAGE 2 is the same design again: keep its shape, its reclined seat, its swivel base, its brass-ringed glass charge pod with the gauge of small lamps up its front, its cables and its two servicing arms; redesign nothing, only change what is named below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. ONE STATE SHEET of THE CRADLE as found in THE HUM: waxed over: thick amber wax dripped and set over the plates and the cables, a pale honeycomb pattern pressed into it, the brass buried under wax, the glass seen through a wax skin. The SAME machine at the SAME size, in the SAME place, true side view facing RIGHT, standing on its feet on the same baseline in every cell, in a grid of 6 cells, 3 across and 2 down, each cell showing one state, reading left to right then top to bottom: 1) DORMANT, found empty: every lamp dark, the glass dim and dusty, the seat empty, the cables hanging slack; 2) IN MAINTENANCE: the plugs seated in the empty backrest, the cables taut, the servicing arms folded down over the backrest, one amber lamp and the lower half of the gauge lit, the seat EMPTY (the game draws the sleeper in it); 3) CHARGING: the pod's glass alight from inside with cyan, the battery core bright, the gauge lamps climbing three-quarters of the way up, the cables taut, the seat EMPTY; 4) DAMAGED, BROKEN: the glass cracked and one ring bent, one servicing arm snapped off and hanging, cables torn and trailing on the floor, the gauge lamps smashed, only a failing flicker of amber inside; 5) SAVE POINT, READY: standing steady and clean of dust, the gauge lamps all lit steady teal, the glass softly lit, the cables coiled and their plugs held up ready beside the seat, the seat EMPTY and waiting; 6) JUST RELEASED: the plugs just pulled free and swinging loose, the gauge draining with only its top lamps still lit, the servicing arms rising, the seat EMPTY. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated. No borders, no grid lines, no sleeper, no text, no letters, no numbers. Background ONE flat pure green #00FF00, edge to edge, no ground, no cast shadow. NO outline, NO rim light, NO glow or halo round the outline; light only inside the object (its lamps, its gauge, its glass, its seams).
```

## 019 - cradle.states.nest

- Save as: `cradle.states.nest__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cradle/plate__1.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *its gauge, its glass, its seams).*

```text
IMAGE 1 is THE CRADLE, the charging chair and its charge pod built as one machine - IMAGE 2 is the same design again: keep its shape, its reclined seat, its swivel base, its brass-ringed glass charge pod with the gauge of small lamps up its front, its cables and its two servicing arms; redesign nothing, only change what is named below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. ONE STATE SHEET of THE CRADLE as found in THE NEST: overgrown: roots and thorny vines wound round the chair and through the rings, small pale fungus on the seat, leaf litter at its feet, the cables half grown into roots. The SAME machine at the SAME size, in the SAME place, true side view facing RIGHT, standing on its feet on the same baseline in every cell, in a grid of 6 cells, 3 across and 2 down, each cell showing one state, reading left to right then top to bottom: 1) DORMANT, found empty: every lamp dark, the glass dim and dusty, the seat empty, the cables hanging slack; 2) IN MAINTENANCE: the plugs seated in the empty backrest, the cables taut, the servicing arms folded down over the backrest, one amber lamp and the lower half of the gauge lit, the seat EMPTY (the game draws the sleeper in it); 3) CHARGING: the pod's glass alight from inside with cyan, the battery core bright, the gauge lamps climbing three-quarters of the way up, the cables taut, the seat EMPTY; 4) DAMAGED, BROKEN: the glass cracked and one ring bent, one servicing arm snapped off and hanging, cables torn and trailing on the floor, the gauge lamps smashed, only a failing flicker of amber inside; 5) SAVE POINT, READY: standing steady and clean of dust, the gauge lamps all lit steady teal, the glass softly lit, the cables coiled and their plugs held up ready beside the seat, the seat EMPTY and waiting; 6) JUST RELEASED: the plugs just pulled free and swinging loose, the gauge draining with only its top lamps still lit, the servicing arms rising, the seat EMPTY. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated. No borders, no grid lines, no sleeper, no text, no letters, no numbers. Background ONE flat pure green #00FF00, edge to edge, no ground, no cast shadow. NO outline, NO rim light, NO glow or halo round the outline; light only inside the object (its lamps, its gauge, its glass, its seams).
```

## 020 - hero.sheet.crouch

- Save as: `hero.sheet.crouch__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - CROUCHING - down, hold, up. Frame by frame: 1) standing; 2) bending her knees, her head dipping; 3) sinking low; 4) the lowest crouch, her scarf pooling; 5) holding the crouch, breathing in; 6) holding, breathing out; 7) rising, her knees pushing; 8) standing again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 021 - hero.sheet.ledge

- Save as: `hero.sheet.ledge__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GRABBING A LEDGE AND CLIMBING UP onto an invisible ledge at her right, her feet starting in the air. Frame by frame: 1) jumping, reaching up with both paws; 2) both paws catching the invisible ledge edge, her body swinging in; 3) hanging by her paws, her feet dangling; 4) pulling up, her elbows bending; 5) her chin and shoulders over the edge; 6) pushing up with her arms, one knee swinging up; 7) kneeling on the ledge, her paws flat; 8) standing up on the ledge. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 022 - hero.sheet.swim

- Save as: `hero.sheet.swim__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE looping motion - SWIMMING, a loop - her head above the surface line at the middle of the cell, only her head, ears and the top of her back above it (draw her whole body, the game draws the water over it). Frame by frame: 1) head up, her paws reaching forward; 2) paws pulling back; 3) her legs kicking down; 4) her body rising a little; 5) paws reaching forward again; 6) pulling back; 7) her legs kicking up; 8) back to the first pose, so the loop is seamless. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 023 - hero.sheet.pickup

- Save as: `hero.sheet.pickup__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - PICKING SOMETHING UP off the floor, an invisible object at her feet. Frame by frame: 1) standing; 2) bending forward at the waist; 3) crouching, both paws reaching down; 4) her paws closing on the object; 5) lifting it, her body rising; 6) holding it up in front of her, looking at it; 7) tucking it against her chest; 8) standing, looking ahead to the right. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 024 - hero.sheet.revive

- Save as: `hero.sheet.revive__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. The small white robot cat. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GETTING BACK UP AFTER A FALL - revived, starting lying slumped on the floor. Frame by frame: 1) lying slumped on her side, eyes dark; 2) a jolt, her body twitching; 3) her eyes flickering on; 4) her head lifting; 5) one paw pushing against the floor; 6) her upper body rising on her arms; 7) getting a knee under her; 8) standing up, wobbling, her eyes bright. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing RIGHT, the whole body inside its own cell with a margin. No chair, no cables, no props drawn (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 025 - final.paint.ending

- Save as: `final.paint.ending__A.png` and `final.paint.ending__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/swamp_wallow.jpg
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/mother/approve_plate_0.webp
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_full_0.webp
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, wide (16:9).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painting style (hand-painted 2D game art, painterly texture, atmospheric depth): copy its finish and level of detail, take NOTHING of its subject or layout. IMAGE 2 is Mother: keep her design exactly. The small robot cat is the cat in IMAGE 3: keep her design exactly, at her true small size. Game art for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. THE ENDING: the enemy is DESTROYED and GONE - there is NO robed figure, NO hooded figure, NO villain anywhere in the picture; only black obsidian shards of the broken Stave and the shattered pieces of a dark violet crystal sword falling and fading. Mother falls free, her petals opening, warm gold light flooding the world; the kingdoms turning right side up behind her, colour pouring back; the small robot cat ALONE on the ground below, looking up at her, the light on her face. A wide cinematic key painting, seen side-on like the game, the hero's size readable against the scale. No text, no UI, no frame. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 026 - unsung.sheet.hurt

- Save as: `unsung.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/unsung/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *those). Light only inside the body.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE UNSUNG, the final enemy: a robed machine of the Eye's agents' family but far taller and thinner, a heavy black robe striped with the kingdoms' colours and lined in blood red, ONE great shuttered lens-eye in its hood, long needle-fingered hands, and HUSH, a long single-edged sword of dark violet crystal, in its right hand. ANATOMY in EVERY frame, never more and never fewer: ONE hooded robed body, TWO arms, TWO long hands with four needle-fingers each, ONE lens-eye in the hood (no other face), TWO legs hidden under the robe with armoured feet showing, ONE sword HUSH. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - HURT - struck in the open eye. Frame by frame: 1) stance; 2) struck: its head snapping back, the lens flinching; 3) staggering back a step; 4) reeling, a hand at the hood; 5) swaying, the iris flickering; 6) the robe torn a little more; 7) recovering; 8) stance, colder and angrier. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background one flat pure green #00FF00. NO outline, NO rim light, NO glow, halo or aura round the body, no motion lines, no speed lines, no smoke, sparks or effects of any kind (the game draws those). Light only inside the body.
```

## 027 - final.world.ledges

- Save as: `final.world.ledges__A.png` and `final.world.ledges__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style: copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. THREE separate walkable LEDGE OBJECTS stacked one above the other with wide gaps - SMALL about 4 times as wide as tall, MEDIUM about 6 times as wide as tall, LARGE about 10 times as wide as tall - each a thick slab of glossy BLACK OBSIDIAN cage-plate seen side-on (black glass, not rock, NO moss, NO teal, NO green in it), its walkable top nearly LEVEL and gently uneven from end to end - never a tusk, a horn or a slope to a point - thin red veins in its seams, a solid body under the top ending in a clean flat cut (the game draws the stem it stands on) - NO floating island, NO hanging roots, tendrils or drips under it. Background ONE flat pure green #00FF00. No straight lines, no square corners, no text. Rich saturated colour and real contrast with deep true blacks - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 028 - world.dragon.ground_fringe

- Save as: `world.dragon.ground_fringe__A.png` and `world.dragon.ground_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. A crust of black slag lumps, grey cinders and small glowing orange embers along the top of dark rock, bare rock and slag only: NO plants, NO moss, NO grass, NO ferns, NO leaves, NO green anywhere in the rock; NO smoke drawn; the background is flat pure GREEN #00FF00, never black. A long horizontal STRIP that crowns the top edge of the ground, about 8 times as wide as tall: its lower TWO THIRDS are roots, soil and the material itself, dense and opaque, which the game sinks below the ground line; its upper third breaks up into the growth named. It tiles seamlessly left to right. Seen side-on. Background TRANSPARENT (or one flat pure green #00FF00). No straight edges anywhere, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 029 - world.dragon.ledges

- Save as: `world.dragon.ledges__A.png` and `world.dragon.ledges__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Three outcrops of black basalt and cooled slag with thin glowing orange ember seams - black rock and slag only: NO moss, NO green, NO plants, NO wood, NO painted metal. THREE separate walkable LEDGE OBJECTS stacked one above the other with wide gaps - SMALL about 4 times as wide as tall, MEDIUM about 6 times as wide as tall, LARGE about 10 times as wide as tall - seen side-on, each a SOLID object whose walkable top runs along its top edge in a gentle natural curve, a solid body under the top about a third as deep as it is wide, ending at the bottom in a clean flat cut (the game draws the stem it stands on). NOT a floating island: NO hanging roots, tendrils, vines, drips, stalactites or loose rocks under it, no pointed or tapering underside, no straight edges, no square corners. Background ONE flat pure green #00FF00. No text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 030 - world.crystal.ledges

- Save as: `world.crystal.ledges__A.png` and `world.crystal.ledges__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. A slab of crystal-veined rock, a timber mine shelf on a rock, a cluster of flat-topped crystals. THREE separate walkable LEDGE OBJECTS stacked one above the other with wide gaps - SMALL about 4 times as wide as tall, MEDIUM about 6 times as wide as tall, LARGE about 10 times as wide as tall - seen side-on, each a SOLID object whose walkable top runs along its top edge in a gentle natural curve, a solid body under the top about a third as deep as it is wide, ending at the bottom in a clean flat cut (the game draws the stem it stands on). NOT a floating island: NO hanging roots, tendrils, vines, drips, stalactites or loose rocks under it, no pointed or tapering underside, no straight edges, no square corners. Background ONE flat pure green #00FF00. No text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 031 - world.hum.ledges

- Save as: `world.hum.ledges__A.png` and `world.hum.ledges__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. A curled fallen metal leaf, a slab of wax comb, a mushroom of riveted tin. THREE separate walkable LEDGE OBJECTS stacked one above the other with wide gaps - SMALL about 4 times as wide as tall, MEDIUM about 6 times as wide as tall, LARGE about 10 times as wide as tall - seen side-on, each a SOLID object whose walkable top runs along its top edge in a gentle natural curve, a solid body under the top about a third as deep as it is wide, ending at the bottom in a clean flat cut (the game draws the stem it stands on). NOT a floating island: NO hanging roots, tendrils, vines, drips, stalactites or loose rocks under it, no pointed or tapering underside, no straight edges, no square corners. Background ONE flat pure green #00FF00. No text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 032 - world.nest.ledges

- Save as: `world.nest.ledges__A.png` and `world.nest.ledges__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. A shelf of violet growth over a machine plate, a fungal bracket of flesh-machine, a ribbed bone-like ledge. THREE separate walkable LEDGE OBJECTS stacked one above the other with wide gaps - SMALL about 4 times as wide as tall, MEDIUM about 6 times as wide as tall, LARGE about 10 times as wide as tall - seen side-on, each a SOLID object whose walkable top runs along its top edge in a gentle natural curve, a solid body under the top about a third as deep as it is wide, ending at the bottom in a clean flat cut (the game draws the stem it stands on). NOT a floating island: NO hanging roots, tendrils, vines, drips, stalactites or loose rocks under it, no pointed or tapering underside, no straight edges, no square corners. Background ONE flat pure green #00FF00. No text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

# Part 2 - the shared effects and each unit's own effect (105 blocks, 105 pictures)

## 033 - shared.fx.stun

- Save as: `shared.fx.stun__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). STUN: a small ring of pale yellow sparks and dizzy motes circling slowly round an empty centre, flickering, looping. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 034 - shared.fx.guard

- Save as: `shared.fx.guard__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GUARD BLOCK: a blow turned aside: a sharp fan of white-blue sparks thrown off one point with a brief hard-edged flare. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 035 - shared.fx.release

- Save as: `shared.fx.release__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE INFECTION LEAVING: dark black-red virus smoke pouring out and upward from an empty centre in thin ribbons, thinning, then gone, leaving a few warm golden motes. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 036 - pack_wolf_foe.fx.bite

- Save as: `pack_wolf_foe.fx.bite__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Pack wolf's effect - a short bright bite flash, two curved fang arcs closing. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 037 - pack_wolf_foe.fx.dust

- Save as: `pack_wolf_foe.fx.dust__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Pack wolf's effect - a low puff of dust kicked from the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 038 - gravehorn.fx.horn_trail

- Save as: `gravehorn.fx.horn_trail__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GRAVEHORN's effect - a hot orange spiralling trail behind a thrown horn. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 039 - gravehorn.fx.floor_shock

- Save as: `gravehorn.fx.floor_shock__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GRAVEHORN's effect - a low wide shockwave of dust and sparks along the ground, both ways. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 040 - gravehorn.fx.rocks

- Save as: `gravehorn.fx.rocks__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GRAVEHORN's effect - a few falling rocks with dust trails. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 041 - chime.fx.note

- Save as: `chime.fx.note__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). CHIME's effect - a ring of sound: a pale violet ripple ring with a bright shard at its centre. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 042 - chime.fx.burst

- Save as: `chime.fx.burst__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). CHIME's effect - a burst of glass-like violet shards. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 043 - alpha.fx.bite

- Save as: `alpha.fx.bite__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE ALPHA's effect - two big curved fang arcs snapping closed, bright. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 044 - alpha.fx.land

- Save as: `alpha.fx.land__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE ALPHA's effect - a heavy landing burst of dust and sparks. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 045 - alpha.fx.roar

- Save as: `alpha.fx.roar__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE ALPHA's effect - a round shockwave ring of sound pressure. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 046 - nullfang.fx.null_bolt

- Save as: `nullfang.fx.null_bolt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). NULLFANG's effect - a crackling violet energy bolt, spherical with a trailing tail. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 047 - nullfang.fx.shock

- Save as: `nullfang.fx.shock__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). NULLFANG's effect - a ground shockwave of violet light running along the floor. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 048 - nullfang.fx.claw

- Save as: `nullfang.fx.claw__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). NULLFANG's effect - three huge violet claw-rake arcs. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 049 - nullfang.fx.burst

- Save as: `nullfang.fx.burst__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). NULLFANG's effect - a violet burst of energy and leaves. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 050 - tallyman.fx.bolt

- Save as: `tallyman.fx.bolt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). TALLYMAN's effect - a hot ember bolt of red-orange light. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 051 - tallyman.fx.ring

- Save as: `tallyman.fx.ring__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). TALLYMAN's effect - a low expanding ring of ember fire along the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 052 - tallyman.fx.pillar

- Save as: `tallyman.fx.pillar__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). TALLYMAN's effect - a column of red-orange fire erupting from the floor. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 053 - tallyman.fx.slash

- Save as: `tallyman.fx.slash__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). TALLYMAN's effect - a wide curved red-orange slash arc. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 054 - leash.fx.chain

- Save as: `leash.fx.chain__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). LEASH's effect - a whip-crack arc of red light following a chain. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 055 - flier.fx.feather

- Save as: `flier.fx.feather__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Iron eagle (flock)'s effect - a fan of sharp steel feathers flying, each with a short light streak. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 056 - turret.fx.lock

- Save as: `turret.fx.lock__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Turret's effect - a thin red targeting beam. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 057 - turret.fx.shot

- Save as: `turret.fx.shot__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Turret's effect - a bright violet energy shell with a short trail. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 058 - turret.fx.muzzle

- Save as: `turret.fx.muzzle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Turret's effect - a muzzle flash burst. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 059 - breaker.fx.wave

- Save as: `breaker.fx.wave__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). The Breaker's effect - a crawling wave of electric charge running along the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 060 - carrier.fx.parcel_burst

- Save as: `carrier.fx.parcel_burst__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). CARRIER's effect - a burst of violet light and paper scraps. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 061 - mirejaw.fx.splash

- Save as: `mirejaw.fx.splash__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). MIREJAW's effect - a big splash of murky water thrown up and outward. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 062 - undertow.fx.wave

- Save as: `undertow.fx.wave__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). UNDERTOW's effect - a rolling wave of dark green water. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 063 - talonhost.fx.feathers

- Save as: `talonhost.fx.feathers__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). TALONHOST's effect - a fan of steel feather projectiles with light streaks. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 064 - talonhost.fx.wind

- Save as: `talonhost.fx.wind__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). TALONHOST's effect - a gust of wind streaks. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 065 - cheetah.fx.claw_swipe

- Save as: `cheetah.fx.claw_swipe__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Cave cat's effect - a fast triple claw swipe: three thin bright amber arcs. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 066 - kiln.fx.column

- Save as: `kiln.fx.column__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). The Kiln Vent's effect - a tall column of furnace heat and flame going straight up. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 067 - blob.fx.pool

- Save as: `blob.fx.pool__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Slag crawler's effect - a flat pool of glowing molten slag on the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 068 - kilnmoth.fx.cinder

- Save as: `kilnmoth.fx.cinder__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). KILN-MOTH's effect - glowing cinders falling with short trails. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 069 - furnacechoir.fx.fireball

- Save as: `furnacechoir.fx.fireball__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). FURNACE CHOIR's effect - a molten fireball with a trail of embers. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 070 - furnacechoir.fx.heat_ring

- Save as: `furnacechoir.fx.heat_ring__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). FURNACE CHOIR's effect - an expanding ring of heat shimmer and fire. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 071 - furnacechoir.fx.pour

- Save as: `furnacechoir.fx.pour__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). FURNACE CHOIR's effect - a white-hot pouring stream of molten metal. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 072 - slagfather.fx.splash

- Save as: `slagfather.fx.splash__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). SLAGFATHER's effect - a splash of molten slag. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 073 - salamander.fx.fire_spit

- Save as: `salamander.fx.fire_spit__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Salamander's effect - a spat glob of orange fire that bursts into small flames. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 074 - wyrmling.fx.cinder_breath

- Save as: `wyrmling.fx.cinder_breath__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Cinder wyrmling's effect - a short cone of cinder breath with orange sparks. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 075 - orthrus.fx.double_bite

- Save as: `orthrus.fx.double_bite__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Orthrus's effect - a double bite: two pairs of fang arcs snapping shut with ember sparks. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 076 - basilisk.fx.stone_gaze

- Save as: `basilisk.fx.stone_gaze__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Basilisk's effect - a petrifying gaze ray of pale green light with stone-grey flecks. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 077 - golem.fx.slag_slam

- Save as: `golem.fx.slag_slam__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Forge golem's effect - a ground slam: a burst of slag chunks and an orange shock along the floor. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 078 - manticore.fx.tail_spikes

- Save as: `manticore.fx.tail_spikes__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). MANTICORE's effect - a volley of three glowing tail spikes with ember trails. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 079 - guard.fx.spark

- Save as: `guard.fx.spark__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Shield-walker's effect - a bright clink spark of a blow turned on steel. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 080 - rime.fx.frost_ring

- Save as: `rime.fx.frost_ring__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). The Rime Coil's effect - a ring of frost crystals growing outward on the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 081 - lattice.fx.ice_column

- Save as: `lattice.fx.ice_column__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). LATTICE's effect - a jagged column of ice bursting up from the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 082 - lattice.fx.spike

- Save as: `lattice.fx.spike__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). LATTICE's effect - a flying ice spike with a frost trail. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 083 - glaciere.fx.lance

- Save as: `glaciere.fx.lance__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GLACIERE's effect - a long beam of pale void light. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 084 - glaciere.fx.shards

- Save as: `glaciere.fx.shards__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GLACIERE's effect - a fan of ice shards. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 085 - glaciere.fx.orb

- Save as: `glaciere.fx.orb__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GLACIERE's effect - a dark void orb with a frost rim. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 086 - glaciere.fx.trail

- Save as: `glaciere.fx.trail__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GLACIERE's effect - a trail of frost behind a dash. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 087 - redactor.fx.bar

- Save as: `redactor.fx.bar__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). REDACTOR's effect - a black redaction bar slamming down with a violet edge. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 088 - rimestag.fx.antler_charge

- Save as: `rimestag.fx.antler_charge__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Rimestag's effect - an antler charge: a crescent of ice shards and frost. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 089 - yeti.fx.ice_boulder

- Save as: `yeti.fx.ice_boulder__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Yeti's effect - a thrown boulder of ice shattering into shards. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 090 - frostwyrm.fx.frost_breath

- Save as: `frostwyrm.fx.frost_breath__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Frost wyrm's effect - a freezing breath stream with ice crystals. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 091 - strix.fx.silent_dive

- Save as: `strix.fx.silent_dive__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Snow strix's effect - a pale blue wind crescent with drifting feathers of frost. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 092 - icewolf.fx.frost_bite

- Save as: `icewolf.fx.frost_bite__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Fenrir pup's effect - a frost bite: two fang arcs of ice-blue light and a puff of frost. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 093 - griffin.fx.hail_gust

- Save as: `griffin.fx.hail_gust__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). HOARFROST's effect - a wing gust of hail: a fan of ice needles on a cold wind. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 094 - bat.fx.screech

- Save as: `bat.fx.screech__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Robot bat's effect - a sonic screech: rings of pale violet sound. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 095 - lapidary.fx.shards

- Save as: `lapidary.fx.shards__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). LAPIDARY's effect - a spray of cut crystal shards. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 096 - prism.fx.beams

- Save as: `prism.fx.beams__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). PRISM PROWLER's effect - refracted beams of rainbow-white light fanning out. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 097 - prism.fx.afterimage

- Save as: `prism.fx.afterimage__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). PRISM PROWLER's effect - a glowing afterimage silhouette of a panther. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 098 - prism.fx.arc_storm

- Save as: `prism.fx.arc_storm__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). PRISM PROWLER's effect - a storm of electric arcs. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 099 - worker.fx.sting_jab

- Save as: `worker.fx.sting_jab__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Worker bee's effect - a sting jab: a short amber needle flash with a honey drop. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 100 - lancer.fx.lance_dive

- Save as: `lancer.fx.lance_dive__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Lancer wasp's effect - a diving sting: a long amber lance streak. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 101 - grub.fx.glob

- Save as: `grub.fx.glob__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Grub's effect - a sticky glob of golden wax flying in an arc. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 102 - nurse.fx.mend

- Save as: `nurse.fx.mend__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Nurse bee's effect - a thin golden stream of wax light. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 103 - dangler.fx.silk_drop

- Save as: `dangler.fx.silk_drop__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Dangler spider's effect - a silk drop strike: a vertical line of pale silk and a fang flash. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 104 - spiderling.fx.swarm_bite

- Save as: `spiderling.fx.swarm_bite__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Spiderling's effect - several tiny fang sparks snapping in a cluster. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 105 - waxward.fx.wax_wall

- Save as: `waxward.fx.wax_wall__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). WAXWARD's effect - a rising wall of golden hexagonal wax. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 106 - waxward.fx.slam

- Save as: `waxward.fx.slam__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). WAXWARD's effect - a heavy slam of dust and wax chips. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 107 - widowloom.fx.silk

- Save as: `widowloom.fx.silk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). WIDOWLOOM's effect - a strand of glistening white silk. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 108 - widowloom.fx.web_sheet

- Save as: `widowloom.fx.web_sheet__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). WIDOWLOOM's effect - a flat sheet of sticky web on the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 109 - widowloom.fx.cocoon

- Save as: `widowloom.fx.cocoon__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). WIDOWLOOM's effect - a wrapped cocoon of silk. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 110 - smoker.fx.smoke

- Save as: `smoker.fx.smoke__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). SMOKER's effect - a rolling bank of thick grey-violet smoke. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 111 - smoker.fx.puff

- Save as: `smoker.fx.puff__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). SMOKER's effect - a burning cloud of smoke rolling along the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 112 - smoker.fx.embers

- Save as: `smoker.fx.embers__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). SMOKER's effect - a scatter of censer embers. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 113 - venomspire.fx.emerald

- Save as: `venomspire.fx.emerald__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). VENOMSPIRE's effect - a sparkling green emerald flash with four-point glints. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 114 - venomspire.fx.sand_wave

- Save as: `venomspire.fx.sand_wave__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). VENOMSPIRE's effect - a low wave of thrown sand rolling along the ground. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 115 - venomspire.fx.crack

- Save as: `venomspire.fx.crack__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). VENOMSPIRE's effect - the ground bulging and cracking, dust spurting. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 116 - venomspire.fx.venom

- Save as: `venomspire.fx.venom__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). VENOMSPIRE's effect - a spray of bright green venom drops. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 117 - jumper.fx.pounce

- Save as: `jumper.fx.pounce__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Jumping spider's effect - a curved leap trail of pale light ending in a fang flash. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 118 - trapdoor.fx.ambush

- Save as: `trapdoor.fx.ambush__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Trapdoor spider's effect - an ambush burst: dirt flung up in a fan with a fang flash. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 119 - weaver.fx.web_throw

- Save as: `weaver.fx.web_throw__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Orb-weaver's effect - a thrown net of pale glowing silk opening wide. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 120 - huntsman.fx.leg_rake

- Save as: `huntsman.fx.leg_rake__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Huntsman's effect - a rushing rake: four long thin claw streaks. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 121 - hornback.fx.mandible_snap

- Save as: `hornback.fx.mandible_snap__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Hornback's effect - two curved horn arcs clashing shut with sparks. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 122 - skipper.fx.leap_kick

- Save as: `skipper.fx.leap_kick__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Skipper's effect - a curved green streak ending in a sharp impact flash. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 123 - pill.fx.roll_charge

- Save as: `pill.fx.roll_charge__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Pill's effect - a spinning ring of dust and plate sparks rolling forward. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 124 - twigling.fx.whip_lash

- Save as: `twigling.fx.whip_lash__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Twigling's effect - two thin brown-green whip streaks cracking. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 125 - pitmaw.fx.sand

- Save as: `pitmaw.fx.sand__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). PITMAW's effect - a spray of flicked sand. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 126 - dungthrone.fx.boulder_roll

- Save as: `dungthrone.fx.boulder_roll__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). DUNGTHRONE's effect - a tumbling ball of scrap with a dust trail. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 127 - pinner.fx.pins

- Save as: `pinner.fx.pins__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). PINNER's effect - a fan of long silver pins in flight. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 128 - orchidscythe.fx.scythe_cross

- Save as: `orchidscythe.fx.scythe_cross__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). ORCHIDSCYTHE's effect - two crossing pink-white crescents with a few drifting petals. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 129 - snare.fx.tendril

- Save as: `snare.fx.tendril__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). The Nest Snare's effect - a lashing violet tendril. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 130 - lens.fx.beam

- Save as: `lens.fx.beam__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE LENS's effect - a straight beam of violet light. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 131 - pupil.fx.gaze

- Save as: `pupil.fx.gaze__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). PUPIL's effect - a cone of violet gaze light. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 132 - motherv.fx.null_wave

- Save as: `motherv.fx.null_wave__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). MOTHER-V's effect - an expanding ring of black void light with a red edge. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 133 - motherv.fx.song_rings

- Save as: `motherv.fx.song_rings__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). MOTHER-V's effect - concentric rings of golden sound light. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 134 - motherv.fx.beam

- Save as: `motherv.fx.beam__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). MOTHER-V's effect - a wide beam of gold-white light. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 135 - theeye.fx.scan

- Save as: `theeye.fx.scan__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE EYE's effect - a sweeping fan of thin red scanning light. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 136 - theeye.fx.gaze_beam

- Save as: `theeye.fx.gaze_beam__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE EYE's effect - a narrow searing violet-red beam. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

## 137 - theeye.fx.stolen_song

- Save as: `theeye.fx.stolen_song__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE EYE's effect - rings of red sound light, corrupted. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect: appearing, building, at full strength, then fading away; the same size and place in every cell. The effect ALONE. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creatures, no ground, no text, no numbers, no grid lines, no borders.
```

# Part 3 - the effects no library covers, and the Underleaf's moves (40 blocks, 40 pictures)

## 138 - hornback.sheet.idle

- Save as: `hornback.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hornback/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: HORNBACK: a mechanical STAG BEETLE, a heavy armoured front, huge branched mandibles, a glossy dark brown-bronze shell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) antennae twitching; 3) shifting its weight; 4) looking up; 5) looking back; 6) a leg adjusting; 7) antennae twitching; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 139 - hornback.sheet.walk

- Save as: `hornback.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hornback/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: HORNBACK: a mechanical STAG BEETLE, a heavy armoured front, huge branched mandibles, a glossy dark brown-bronze shell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WALK. Frame by frame: 1) near legs reaching; 2) body passing forward; 3) far legs reaching; 4) body passing; 5) near legs reaching; 6) body passing; 7) far legs reaching; 8) body passing. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 140 - hornback.sheet.atk1

- Save as: `hornback.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hornback/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: HORNBACK: a mechanical STAG BEETLE, a heavy armoured front, huge branched mandibles, a glossy dark brown-bronze shell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the mandible charge. Frame by frame: 1) ready, mandibles open; 2) head dropping low, the warning; 3) rear legs digging in; 4) charging forward, mandibles wide; 5) mandibles snapping shut at full reach; 6) skidding; 7) shaking its head; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 141 - hornback.sheet.hurt

- Save as: `hornback.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hornback/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: HORNBACK: a mechanical STAG BEETLE, a heavy armoured front, huge branched mandibles, a glossy dark brown-bronze shell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back a step; 3) a plate jarred loose; 4) stunned, swaying; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 142 - hornback.sheet.end

- Save as: `hornback.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hornback/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: HORNBACK: a mechanical STAG BEETLE, a heavy armoured front, huge branched mandibles, a glossy dark brown-bronze shell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) its legs buckling; 4) falling on its side; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 143 - skipper.sheet.idle

- Save as: `skipper.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/skipper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: SKIPPER: a mechanical CRICKET, long folded jumping hind legs, long antennae, green-bronze plates. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) antennae twitching; 3) shifting its weight; 4) looking up; 5) looking back; 6) a leg adjusting; 7) antennae twitching; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 144 - skipper.sheet.walk

- Save as: `skipper.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/skipper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: SKIPPER: a mechanical CRICKET, long folded jumping hind legs, long antennae, green-bronze plates. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HOP. Frame by frame: 1) crouched, hind legs folded; 2) hind legs kicking; 3) leaving the ground; 4) arcing up, legs trailing; 5) at the top; 6) coming down, legs reaching; 7) landing; 8) crouched again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 145 - skipper.sheet.atk1

- Save as: `skipper.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/skipper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: SKIPPER: a mechanical CRICKET, long folded jumping hind legs, long antennae, green-bronze plates. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the leaping kick. Frame by frame: 1) ready; 2) hind legs cocking back, the warning; 3) springing; 4) flying forward, hind legs extended in a kick; 5) the kick at full length; 6) tumbling; 7) landing; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 146 - skipper.sheet.hurt

- Save as: `skipper.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/skipper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: SKIPPER: a mechanical CRICKET, long folded jumping hind legs, long antennae, green-bronze plates. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back a step; 3) a plate jarred loose; 4) stunned, swaying; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 147 - skipper.sheet.end

- Save as: `skipper.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/skipper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: SKIPPER: a mechanical CRICKET, long folded jumping hind legs, long antennae, green-bronze plates. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) its legs buckling; 4) falling on its side; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 148 - pill.sheet.idle

- Save as: `pill.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pill/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: PILL: a mechanical PILL BUG, a dome of overlapping slate plates, many short legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) antennae twitching; 3) shifting its weight; 4) looking up; 5) looking back; 6) a leg adjusting; 7) antennae twitching; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 149 - pill.sheet.walk

- Save as: `pill.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pill/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: PILL: a mechanical PILL BUG, a dome of overlapping slate plates, many short legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ROLL. Frame by frame: 1) curling up; 2) a ball, rolling; 3) rolling, a quarter turn; 4) rolling, half turn; 5) rolling, three quarters; 6) rolling, full turn; 7) uncurling; 8) walking again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 150 - pill.sheet.atk1

- Save as: `pill.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pill/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: PILL: a mechanical PILL BUG, a dome of overlapping slate plates, many short legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the armoured roll charge. Frame by frame: 1) ready; 2) curling tight, the warning, plates clicking shut; 3) a ball, rocking back; 4) launching forward rolling fast; 5) rolling at full speed; 6) bouncing off; 7) wobbling to a stop; 8) uncurling. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 151 - pill.sheet.hurt

- Save as: `pill.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pill/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: PILL: a mechanical PILL BUG, a dome of overlapping slate plates, many short legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back a step; 3) a plate jarred loose; 4) stunned, swaying; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 152 - pill.sheet.end

- Save as: `pill.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pill/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: PILL: a mechanical PILL BUG, a dome of overlapping slate plates, many short legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) its legs buckling; 4) falling on its side; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 153 - twigling.sheet.idle

- Save as: `twigling.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/twigling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: TWIGLING: a mechanical STICK INSECT, a long thin twig-like body of bark-brown plates, long thin legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) antennae twitching; 3) shifting its weight; 4) looking up; 5) looking back; 6) a leg adjusting; 7) antennae twitching; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 154 - twigling.sheet.walk

- Save as: `twigling.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/twigling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: TWIGLING: a mechanical STICK INSECT, a long thin twig-like body of bark-brown plates, long thin legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - CREEP, swaying like a twig. Frame by frame: 1) still as a twig; 2) one leg lifting slowly; 3) swaying forward; 4) the leg placing; 5) the next leg lifting; 6) swaying; 7) placing; 8) still again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 155 - twigling.sheet.atk1

- Save as: `twigling.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/twigling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: TWIGLING: a mechanical STICK INSECT, a long thin twig-like body of bark-brown plates, long thin legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the whip strike from its disguise. Frame by frame: 1) frozen like a twig; 2) its head turning, the warning; 3) the front legs rising; 4) lashing out with both front legs like whips; 5) the lash at full reach; 6) pulling back; 7) settling; 8) frozen like a twig again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 156 - twigling.sheet.hurt

- Save as: `twigling.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/twigling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: TWIGLING: a mechanical STICK INSECT, a long thin twig-like body of bark-brown plates, long thin legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back a step; 3) a plate jarred loose; 4) stunned, swaying; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 157 - twigling.sheet.end

- Save as: `twigling.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/twigling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS creature: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The creature: TWIGLING: a mechanical STICK INSECT, a long thin twig-like body of bark-brown plates, long thin legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) its legs buckling; 4) falling on its side; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME creature at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 158 - gap.fx.venom_spit

- Save as: `gap.fx.venom_spit__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A VENOM SPIT: a glob of glowing acid-green venom flying from left to right, stretching, splattering on impact into droplets that hiss and fade. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 159 - gap.fx.acid_pool

- Save as: `gap.fx.acid_pool__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). An ACID POOL: a small puddle of glowing green venom bubbling and hissing, wisps rising, slowly shrinking away. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 160 - gap.fx.web_shot

- Save as: `gap.fx.web_shot__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A SILK WEB SHOT: a strand of pale glowing silk shooting left to right and blooming at its end into a sticky web net, then hanging and fading. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 161 - gap.fx.spore_cloud

- Save as: `gap.fx.spore_cloud__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A SPORE CLOUD: a puff of sickly violet spores bursting out and drifting, tiny glowing motes swirling, thinning away. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 162 - gap.fx.corruption

- Save as: `gap.fx.corruption__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). CORRUPTION TENDRILS: thin black-and-violet veins of light crawling outward from the centre, pulsing, then withdrawing. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 163 - gap.fx.purify_flakes

- Save as: `gap.fx.purify_flakes__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). PURIFYING FLAKES: soft pure white flakes of light gathering inward to a bright point, then bursting outward and falling gently like snow. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 164 - gap.fx.song_notes

- Save as: `gap.fx.song_notes__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). THE SONG: rings of warm golden light rippling outward in a gentle wave, with small glowing note-like motes riding the rings. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 165 - gap.fx.sound_wave

- Save as: `gap.fx.sound_wave__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A ROAR SHOCKWAVE: a cone of rippling air bursting from left to right, distorting bands of faint light, a few dust motes thrown, fading. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 166 - gap.fx.smoke_veil

- Save as: `gap.fx.smoke_veil__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A SMOKE VEIL: thick grey-amber smoke billowing out and spreading into a hanging curtain, then thinning away. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 167 - gap.fx.honey_splash

- Save as: `gap.fx.honey_splash__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A HONEY SPLASH: a thick golden honey and wax splash bursting up, heavy drops arcing and falling, slow and sticky. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 168 - gap.fx.sand_burst

- Save as: `gap.fx.sand_burst__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A SAND BURST: rusty scrap sand erupting upward in a fan, grains and small gears flying, falling back in a dust cloud. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 169 - gap.fx.paper_shreds

- Save as: `gap.fx.paper_shreds__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). PAPER SHREDS: grey papery wasp-nest flakes bursting out and fluttering down, tumbling and drifting. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 170 - gap.fx.void_rift

- Save as: `gap.fx.void_rift__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A VOID RIFT: a tear of deep black with a thin cold violet-white edge opening, stars inside it, then sealing shut. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 171 - gap.fx.prism_beam

- Save as: `gap.fx.prism_beam__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A PRISM BEAM: a beam of white light splitting through a facet into a fan of rainbow beams from left to right, flaring and fading. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 172 - gap.fx.data_stream

- Save as: `gap.fx.data_stream__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A DATA STREAM: a ribbon of cyan light and tiny glowing glyph-like specks flowing left to right in a wave, fading at its tail. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 173 - gap.fx.feather_volley

- Save as: `gap.fx.feather_volley__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FEATHER VOLLEY TRAIL: three bright steel-white streaks with sharp tips flying left to right in a fan, thin trails behind them, fading. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 174 - gap.fx.slag_wave

- Save as: `gap.fx.slag_wave__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A SLAG WAVE: a low wave of molten orange slag rolling along the ground left to right, crust cracking, glowing drops flung up, cooling dark. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 175 - gap.fx.redact_bar

- Save as: `gap.fx.redact_bar__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A REDACTION BAR: a thick bar of pure black ink with a thin bright edge sweeping across from left to right, wiping, then dissolving into black flakes. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 176 - gap.fx.chain_whip

- Save as: `gap.fx.chain_whip__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A CHAIN LASH TRAIL: a curved trail of hot orange sparks following a chain swing from upper left to lower right, links glinting, fading. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

## 177 - gap.fx.save_glow

- Save as: `gap.fx.save_glow__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *numbers, no grid lines, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A RECHARGE GLOW: soft warm golden light rising in gentle waves from the bottom, small motes floating up, steady and calm, looping. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no ground, no text, no numbers, no grid lines, no borders.
```

# Part 4 - the dragon and ice beasts still missing, the rider, and the last boss sheets (74 blocks, 78 pictures)

## 178 - salamander.approve.plate

- Save as: `salamander.approve.plate__A.png` and `salamander.approve.plate__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, wide (16:9).**
- The prompt ends with: *the body, no effects, no text.*

```text
IMAGE 1 shows ONLY the game's art style (painted finish, plate materials, lighting): take nothing of its subject, pose or shape. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. A mechanical fire SALAMANDER: a long low lizard body of blackened iron scales with glowing orange-hot seams, a flat wedge head, a long whipping tail, short splayed clawed legs that cling to walls. It is corrupted by the Eye: purple eye-lights and thin purple light in its seams. ANATOMY, exactly: four short splayed legs, one long tail, one head. Pose: standing at rest, every foot planted, alert. True side view, profile, facing LEFT. The whole body in frame with a clear margin. Background transparent (or one flat pure green #00FF00), no ground, no shadow. NO outline, NO rim light, NO glow round the body, no effects, no text.
```

## 179 - salamander.sheet.idle

- Save as: `salamander.sheet.idle__A.png`
- Attach, in this order:
  1. the picture you saved as `salamander.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical fire SALAMANDER: a long low lizard body of blackened iron scales with glowing orange-hot seams, a flat wedge head, a long whipping tail, short splayed clawed legs that cling to walls. ANATOMY in EVERY frame, never more and never fewer: four short splayed legs, one long tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) standing at rest; 2) breathing in, chest rising; 3) breathing out; 4) turning its head to look one way; 5) looking back the other way; 6) shifting its weight; 7) flicking its tail; 8) back to rest. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 180 - salamander.sheet.walk

- Save as: `salamander.sheet.walk__A.png`
- Attach, in this order:
  1. the picture you saved as `salamander.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical fire SALAMANDER: a long low lizard body of blackened iron scales with glowing orange-hot seams, a flat wedge head, a long whipping tail, short splayed clawed legs that cling to walls. ANATOMY in EVERY frame, never more and never fewer: four short splayed legs, one long tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - WALK cycle. Frame by frame: 1) near foreleg reaching forward; 2) near foreleg planting, far hind leg pushing; 3) body passing over the near foreleg; 4) far foreleg lifting; 5) far foreleg reaching forward; 6) far foreleg planting, near hind leg pushing; 7) body passing over the far foreleg; 8) near foreleg lifting again. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 181 - salamander.sheet.run

- Save as: `salamander.sheet.run__A.png`
- Attach, in this order:
  1. the picture you saved as `salamander.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical fire SALAMANDER: a long low lizard body of blackened iron scales with glowing orange-hot seams, a flat wedge head, a long whipping tail, short splayed clawed legs that cling to walls. ANATOMY in EVERY frame, never more and never fewer: four short splayed legs, one long tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - RUN cycle. Frame by frame: 1) all four legs gathered under the body; 2) hind legs pushing off; 3) stretching out, forelegs reaching; 4) fully extended in the air; 5) forelegs landing; 6) body compressing over the forelegs; 7) hind legs swinging forward past the forelegs; 8) gathered again. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 182 - salamander.sheet.air

- Save as: `salamander.sheet.air__A.png`
- Attach, in this order:
  1. the picture you saved as `salamander.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical fire SALAMANDER: a long low lizard body of blackened iron scales with glowing orange-hot seams, a flat wedge head, a long whipping tail, short splayed clawed legs that cling to walls. ANATOMY in EVERY frame, never more and never fewer: four short splayed legs, one long tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ASCENDING and DESCENDING. Frame by frame: 1) crouching to jump; 2) pushing off with the hind legs; 3) rising, forelegs tucked; 4) at the top of the leap; 5) beginning to fall, forelegs reaching down; 6) falling; 7) forelegs touching the ground; 8) landing, body absorbing the impact. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 183 - salamander.sheet.awake

- Save as: `salamander.sheet.awake__A.png`
- Attach, in this order:
  1. the picture you saved as `salamander.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical fire SALAMANDER: a long low lizard body of blackened iron scales with glowing orange-hot seams, a flat wedge head, a long whipping tail, short splayed clawed legs that cling to walls. ANATOMY in EVERY frame, never more and never fewer: four short splayed legs, one long tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - AWAKENING, EXCITED, READY TO ATTACK. Frame by frame: 1) dormant, still, lights dim; 2) stirring, lights coming on; 3) raising its head, noticing her; 4) turning to face her; 5) excited: rearing up / flaring, threatening; 6) excited: a threat display at full height; 7) settling into a low ready stance; 8) ready to attack, poised. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 184 - salamander.sheet.atk1

- Save as: `salamander.sheet.atk1__A.png`
- Attach, in this order:
  1. the picture you saved as `salamander.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical fire SALAMANDER: a long low lizard body of blackened iron scales with glowing orange-hot seams, a flat wedge head, a long whipping tail, short splayed clawed legs that cling to walls. ANATOMY in EVERY frame, never more and never fewer: four short splayed legs, one long tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ATTACK - ember spit. Frame by frame: 1) in its ready stance; 2) starting the wind-up: raises its head, throat glowing, jaws parting; 3) the wind-up deepening: raises its head, throat glowing, jaws parting; 4) the wind-up fully held - the warning the player reads: raises its head, throat glowing, jaws parting; 5) launching: spits a glob of molten ember forward; 6) the strike at full extension: spits a glob of molten ember forward; 7) follow-through: licks its jaws, seams dimming; 8) recovering back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 185 - salamander.sheet.atk2

- Save as: `salamander.sheet.atk2__A.png`
- Attach, in this order:
  1. the picture you saved as `salamander.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical fire SALAMANDER: a long low lizard body of blackened iron scales with glowing orange-hot seams, a flat wedge head, a long whipping tail, short splayed clawed legs that cling to walls. ANATOMY in EVERY frame, never more and never fewer: four short splayed legs, one long tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ATTACK - tail lash. Frame by frame: 1) in its ready stance; 2) starting the wind-up: curls its long tail round beside it; 3) the wind-up deepening: curls its long tail round beside it; 4) the wind-up fully held - the warning the player reads: curls its long tail round beside it; 5) launching: lashes the tail across; 6) the strike at full extension: lashes the tail across; 7) follow-through: tail drags back; 8) recovering back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 186 - salamander.sheet.atk3

- Save as: `salamander.sheet.atk3__A.png`
- Attach, in this order:
  1. the picture you saved as `salamander.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical fire SALAMANDER: a long low lizard body of blackened iron scales with glowing orange-hot seams, a flat wedge head, a long whipping tail, short splayed clawed legs that cling to walls. ANATOMY in EVERY frame, never more and never fewer: four short splayed legs, one long tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ATTACK - lunge bite. Frame by frame: 1) in its ready stance; 2) starting the wind-up: flattens to the ground, legs bunched; 3) the wind-up deepening: flattens to the ground, legs bunched; 4) the wind-up fully held - the warning the player reads: flattens to the ground, legs bunched; 5) launching: darts forward and bites; 6) the strike at full extension: darts forward and bites; 7) follow-through: skitters back; 8) recovering back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 187 - salamander.sheet.special1

- Save as: `salamander.sheet.special1__A.png`
- Attach, in this order:
  1. the picture you saved as `salamander.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical fire SALAMANDER: a long low lizard body of blackened iron scales with glowing orange-hot seams, a flat wedge head, a long whipping tail, short splayed clawed legs that cling to walls. ANATOMY in EVERY frame, never more and never fewer: four short splayed legs, one long tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - SPECIAL ABILITY - the WALL-RUN. Frame by frame: 1) in its ready stance; 2) beginning: scrambles straight up a wall and across a ceiling upside down, tail swinging, then drops (the wall-run); 3) building (the wall-run); 4) reaching its height (the wall-run); 5) at full power (the wall-run); 6) holding it (the wall-run); 7) releasing (the wall-run); 8) back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 188 - salamander.sheet.hide

- Save as: `salamander.sheet.hide__A.png`
- Attach, in this order:
  1. the picture you saved as `salamander.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical fire SALAMANDER: a long low lizard body of blackened iron scales with glowing orange-hot seams, a flat wedge head, a long whipping tail, short splayed clawed legs that cling to walls. ANATOMY in EVERY frame, never more and never fewer: four short splayed legs, one long tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - HIDING and DEFENDING. Frame by frame: 1) in its ready stance; 2) pulling back; 3) taking cover: flattens into a crack, only its glowing seams showing; 4) flattens into a crack, only its glowing seams showing; 5) waiting, still, watching; 6) shifting slightly, watching; 7) about to come out; 8) coming back out to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 189 - salamander.sheet.hurt

- Save as: `salamander.sheet.hurt__A.png`
- Attach, in this order:
  1. the picture you saved as `salamander.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical fire SALAMANDER: a long low lizard body of blackened iron scales with glowing orange-hot seams, a flat wedge head, a long whipping tail, short splayed clawed legs that cling to walls. ANATOMY in EVERY frame, never more and never fewer: four short splayed legs, one long tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit: recoiling sharply, head snapped back; 2) knocked back a step, a plate jarred loose; 3) staggering; 4) STUNNED: dazed, swaying, lights flickering dim; 5) stunned: swaying the other way; 6) stunned: drooping; 7) shaking it off; 8) back in its ready stance, angry. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 190 - salamander.sheet.end

- Save as: `salamander.sheet.end__A.png`
- Attach, in this order:
  1. the picture you saved as `salamander.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical fire SALAMANDER: a long low lizard body of blackened iron scales with glowing orange-hot seams, a flat wedge head, a long whipping tail, short splayed clawed legs that cling to walls. ANATOMY in EVERY frame, never more and never fewer: four short splayed legs, one long tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - DEFEATED. Frame by frame: 1) struck, recoiling; 2) staggering; 3) collapsing; 4) rolling onto its side; 5) legs twitching; 6) still; 7) eye-lights fading; 8) dark. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 191 - wyrmling.approve.plate

- Save as: `wyrmling.approve.plate__A.png` and `wyrmling.approve.plate__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, wide (16:9).**
- The prompt ends with: *the body, no effects, no text.*

```text
IMAGE 1 shows ONLY the game's art style (painted finish, plate materials, lighting): take nothing of its subject, pose or shape. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. A young mechanical WYVERN (two legs, two bat-like wings, no forelegs): soot-black plates with ember-red wing membranes of thin plate, a horned head with a furnace throat glowing through its neck seams, a barbed tail. It is corrupted by the Eye: purple eye-lights and thin purple light in its seams. ANATOMY, exactly: two legs, two wings, one tail, one head. Pose: standing at rest, every foot planted, alert. True side view, profile, facing LEFT. The whole body in frame with a clear margin. Background transparent (or one flat pure green #00FF00), no ground, no shadow. NO outline, NO rim light, NO glow round the body, no effects, no text.
```

## 192 - wyrmling.sheet.idle

- Save as: `wyrmling.sheet.idle__A.png`
- Attach, in this order:
  1. the picture you saved as `wyrmling.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A young mechanical WYVERN (two legs, two bat-like wings, no forelegs): soot-black plates with ember-red wing membranes of thin plate, a horned head with a furnace throat glowing through its neck seams, a barbed tail. ANATOMY in EVERY frame, never more and never fewer: two legs, two wings, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) hovering, wings at the top of the beat; 2) wings sweeping down; 3) wings at the bottom; 4) wings sweeping up; 5) hovering, head turning; 6) wings at the top again; 7) wings down; 8) wings up. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 193 - wyrmling.sheet.walk

- Save as: `wyrmling.sheet.walk__A.png`
- Attach, in this order:
  1. the picture you saved as `wyrmling.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A young mechanical WYVERN (two legs, two bat-like wings, no forelegs): soot-black plates with ember-red wing membranes of thin plate, a horned head with a furnace throat glowing through its neck seams, a barbed tail. ANATOMY in EVERY frame, never more and never fewer: two legs, two wings, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - GLIDE - its travelling flight. Frame by frame: 1) gliding, wings spread flat; 2) wings rising; 3) wings beating down; 4) wings at the bottom; 5) wings rising; 6) gliding; 7) banking; 8) level again. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 194 - wyrmling.sheet.run

- Save as: `wyrmling.sheet.run__A.png`
- Attach, in this order:
  1. the picture you saved as `wyrmling.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A young mechanical WYVERN (two legs, two bat-like wings, no forelegs): soot-black plates with ember-red wing membranes of thin plate, a horned head with a furnace throat glowing through its neck seams, a barbed tail. ANATOMY in EVERY frame, never more and never fewer: two legs, two wings, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - FAST FLIGHT. Frame by frame: 1) flying fast, wings at the top; 2) wings driving down; 3) wings swept back; 4) wings rising; 5) wings at the top; 6) driving down; 7) swept back; 8) rising. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 195 - wyrmling.sheet.air

- Save as: `wyrmling.sheet.air__A.png`
- Attach, in this order:
  1. the picture you saved as `wyrmling.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A young mechanical WYVERN (two legs, two bat-like wings, no forelegs): soot-black plates with ember-red wing membranes of thin plate, a horned head with a furnace throat glowing through its neck seams, a barbed tail. ANATOMY in EVERY frame, never more and never fewer: two legs, two wings, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ASCENDING and DESCENDING. Frame by frame: 1) standing or perched, wings closing; 2) crouching, wings opening; 3) leaping up, wings beating down; 4) climbing steeply; 5) at the top of the climb; 6) folding its wings to dive; 7) diving; 8) flaring its wings to land. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 196 - wyrmling.sheet.awake

- Save as: `wyrmling.sheet.awake__A.png`
- Attach, in this order:
  1. the picture you saved as `wyrmling.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A young mechanical WYVERN (two legs, two bat-like wings, no forelegs): soot-black plates with ember-red wing membranes of thin plate, a horned head with a furnace throat glowing through its neck seams, a barbed tail. ANATOMY in EVERY frame, never more and never fewer: two legs, two wings, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - AWAKENING, EXCITED, READY TO ATTACK. Frame by frame: 1) dormant, still, lights dim; 2) stirring, lights coming on; 3) raising its head, noticing her; 4) turning to face her; 5) excited: rearing up / flaring, threatening; 6) excited: a threat display at full height; 7) settling into a low ready stance; 8) ready to attack, poised. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 197 - wyrmling.sheet.atk1

- Save as: `wyrmling.sheet.atk1__A.png`
- Attach, in this order:
  1. the picture you saved as `wyrmling.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A young mechanical WYVERN (two legs, two bat-like wings, no forelegs): soot-black plates with ember-red wing membranes of thin plate, a horned head with a furnace throat glowing through its neck seams, a barbed tail. ANATOMY in EVERY frame, never more and never fewer: two legs, two wings, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ATTACK - fire breath. Frame by frame: 1) in its ready stance; 2) starting the wind-up: hovers, rears its head back, throat seams blazing; 3) the wind-up deepening: hovers, rears its head back, throat seams blazing; 4) the wind-up fully held - the warning the player reads: hovers, rears its head back, throat seams blazing; 5) launching: breathes a stream of fire forward and down; 6) the strike at full extension: breathes a stream of fire forward and down; 7) follow-through: shakes its head, smoke curling; 8) recovering back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 198 - wyrmling.sheet.atk2

- Save as: `wyrmling.sheet.atk2__A.png`
- Attach, in this order:
  1. the picture you saved as `wyrmling.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A young mechanical WYVERN (two legs, two bat-like wings, no forelegs): soot-black plates with ember-red wing membranes of thin plate, a horned head with a furnace throat glowing through its neck seams, a barbed tail. ANATOMY in EVERY frame, never more and never fewer: two legs, two wings, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ATTACK - dive claw. Frame by frame: 1) in its ready stance; 2) starting the wind-up: climbs, then folds its wings; 3) the wind-up deepening: climbs, then folds its wings; 4) the wind-up fully held - the warning the player reads: climbs, then folds its wings; 5) launching: dives, both taloned legs thrust forward; 6) the strike at full extension: dives, both taloned legs thrust forward; 7) follow-through: flares its wings, climbing away; 8) recovering back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 199 - wyrmling.sheet.atk3

- Save as: `wyrmling.sheet.atk3__A.png`
- Attach, in this order:
  1. the picture you saved as `wyrmling.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A young mechanical WYVERN (two legs, two bat-like wings, no forelegs): soot-black plates with ember-red wing membranes of thin plate, a horned head with a furnace throat glowing through its neck seams, a barbed tail. ANATOMY in EVERY frame, never more and never fewer: two legs, two wings, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ATTACK - tail barb. Frame by frame: 1) in its ready stance; 2) starting the wind-up: swings its barbed tail under its body; 3) the wind-up deepening: swings its barbed tail under its body; 4) the wind-up fully held - the warning the player reads: swings its barbed tail under its body; 5) launching: stabs the tail forward; 6) the strike at full extension: stabs the tail forward; 7) follow-through: tail recoils; 8) recovering back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 200 - wyrmling.sheet.special1

- Save as: `wyrmling.sheet.special1__A.png`
- Attach, in this order:
  1. the picture you saved as `wyrmling.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A young mechanical WYVERN (two legs, two bat-like wings, no forelegs): soot-black plates with ember-red wing membranes of thin plate, a horned head with a furnace throat glowing through its neck seams, a barbed tail. ANATOMY in EVERY frame, never more and never fewer: two legs, two wings, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - SPECIAL ABILITY - the SCREECH. Frame by frame: 1) in its ready stance; 2) beginning: hovers, wings flared wide, head thrown back, screeching (the screech); 3) building (the screech); 4) reaching its height (the screech); 5) at full power (the screech); 6) holding it (the screech); 7) releasing (the screech); 8) back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 201 - wyrmling.sheet.hide

- Save as: `wyrmling.sheet.hide__A.png`
- Attach, in this order:
  1. the picture you saved as `wyrmling.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A young mechanical WYVERN (two legs, two bat-like wings, no forelegs): soot-black plates with ember-red wing membranes of thin plate, a horned head with a furnace throat glowing through its neck seams, a barbed tail. ANATOMY in EVERY frame, never more and never fewer: two legs, two wings, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - HIDING and DEFENDING. Frame by frame: 1) in its ready stance; 2) pulling back; 3) taking cover: perches on a ledge with its wings folded over itself like a cloak; 4) perches on a ledge with its wings folded over itself like a cloak; 5) waiting, still, watching; 6) shifting slightly, watching; 7) about to come out; 8) coming back out to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 202 - wyrmling.sheet.hurt

- Save as: `wyrmling.sheet.hurt__A.png`
- Attach, in this order:
  1. the picture you saved as `wyrmling.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A young mechanical WYVERN (two legs, two bat-like wings, no forelegs): soot-black plates with ember-red wing membranes of thin plate, a horned head with a furnace throat glowing through its neck seams, a barbed tail. ANATOMY in EVERY frame, never more and never fewer: two legs, two wings, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit: recoiling sharply, head snapped back; 2) knocked back a step, a plate jarred loose; 3) staggering; 4) STUNNED: dazed, swaying, lights flickering dim; 5) stunned: swaying the other way; 6) stunned: drooping; 7) shaking it off; 8) back in its ready stance, angry. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 203 - wyrmling.sheet.end

- Save as: `wyrmling.sheet.end__A.png`
- Attach, in this order:
  1. the picture you saved as `wyrmling.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A young mechanical WYVERN (two legs, two bat-like wings, no forelegs): soot-black plates with ember-red wing membranes of thin plate, a horned head with a furnace throat glowing through its neck seams, a barbed tail. ANATOMY in EVERY frame, never more and never fewer: two legs, two wings, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - DEFEATED. Frame by frame: 1) struck, recoiling; 2) staggering; 3) collapsing; 4) rolling onto its side; 5) legs twitching; 6) still; 7) eye-lights fading; 8) dark. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 204 - orthrus.approve.plate

- Save as: `orthrus.approve.plate__A.png` and `orthrus.approve.plate__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, wide (16:9).**
- The prompt ends with: *the body, no effects, no text.*

```text
IMAGE 1 shows ONLY the game's art style (painted finish, plate materials, lighting): take nothing of its subject, pose or shape. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. ORTHRUS, a ferocious mechanical TWO-HEADED HOUND: one heavy muscular body of scorched iron plates, two snarling heads on two necks side by side, molten-orange eyes, steel fangs, a spiked collar on each neck, a whip tail. It is corrupted by the Eye: purple eye-lights and thin purple light in its seams. ANATOMY, exactly: TWO heads on two necks, four legs, one tail. Pose: standing at rest, every foot planted, alert. True side view, profile, facing LEFT. The whole body in frame with a clear margin. Background transparent (or one flat pure green #00FF00), no ground, no shadow. NO outline, NO rim light, NO glow round the body, no effects, no text.
```

## 205 - orthrus.sheet.idle

- Save as: `orthrus.sheet.idle__A.png`
- Attach, in this order:
  1. the picture you saved as `orthrus.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: ORTHRUS, a ferocious mechanical TWO-HEADED HOUND: one heavy muscular body of scorched iron plates, two snarling heads on two necks side by side, molten-orange eyes, steel fangs, a spiked collar on each neck, a whip tail. ANATOMY in EVERY frame, never more and never fewer: TWO heads on two necks, four legs, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) standing at rest; 2) breathing in, chest rising; 3) breathing out; 4) turning its head to look one way; 5) looking back the other way; 6) shifting its weight; 7) flicking its tail; 8) back to rest. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 206 - orthrus.sheet.walk

- Save as: `orthrus.sheet.walk__A.png`
- Attach, in this order:
  1. the picture you saved as `orthrus.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: ORTHRUS, a ferocious mechanical TWO-HEADED HOUND: one heavy muscular body of scorched iron plates, two snarling heads on two necks side by side, molten-orange eyes, steel fangs, a spiked collar on each neck, a whip tail. ANATOMY in EVERY frame, never more and never fewer: TWO heads on two necks, four legs, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - WALK cycle. Frame by frame: 1) near foreleg reaching forward; 2) near foreleg planting, far hind leg pushing; 3) body passing over the near foreleg; 4) far foreleg lifting; 5) far foreleg reaching forward; 6) far foreleg planting, near hind leg pushing; 7) body passing over the far foreleg; 8) near foreleg lifting again. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 207 - yeti.sheet.end

- Save as: `yeti.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/yeti/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical YETI: a huge hunched ape-like brute covered in shaggy white fibre-optic fur over grey steel plates, long arms with heavy fists, a blunt snouted face with small cold eyes, icicles hanging from its arms. ANATOMY in EVERY frame, never more and never fewer: two legs, two long arms, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - DEFEATED. Frame by frame: 1) struck, recoiling; 2) staggering; 3) collapsing; 4) rolling onto its side; 5) legs twitching; 6) still; 7) eye-lights fading; 8) dark. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 208 - icewolf.sheet.run

- Save as: `icewolf.sheet.run__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/icewolf/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ICE WOLF of the Fenrir line: white-silver plates rimed with frost, a ruff of ice shards round its neck, pale blue eye-lights, breath steaming. ANATOMY in EVERY frame, never more and never fewer: four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - RUN cycle. Frame by frame: 1) all four legs gathered under the body; 2) hind legs pushing off; 3) stretching out, forelegs reaching; 4) fully extended in the air; 5) forelegs landing; 6) body compressing over the forelegs; 7) hind legs swinging forward past the forelegs; 8) gathered again. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 209 - icewolf.sheet.air

- Save as: `icewolf.sheet.air__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/icewolf/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ICE WOLF of the Fenrir line: white-silver plates rimed with frost, a ruff of ice shards round its neck, pale blue eye-lights, breath steaming. ANATOMY in EVERY frame, never more and never fewer: four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ASCENDING and DESCENDING. Frame by frame: 1) crouching to jump; 2) pushing off with the hind legs; 3) rising, forelegs tucked; 4) at the top of the leap; 5) beginning to fall, forelegs reaching down; 6) falling; 7) forelegs touching the ground; 8) landing, body absorbing the impact. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 210 - icewolf.sheet.awake

- Save as: `icewolf.sheet.awake__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/icewolf/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ICE WOLF of the Fenrir line: white-silver plates rimed with frost, a ruff of ice shards round its neck, pale blue eye-lights, breath steaming. ANATOMY in EVERY frame, never more and never fewer: four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - AWAKENING, EXCITED, READY TO ATTACK. Frame by frame: 1) dormant, still, lights dim; 2) stirring, lights coming on; 3) raising its head, noticing her; 4) turning to face her; 5) excited: rearing up / flaring, threatening; 6) excited: a threat display at full height; 7) settling into a low ready stance; 8) ready to attack, poised. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 211 - icewolf.sheet.atk1

- Save as: `icewolf.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/icewolf/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ICE WOLF of the Fenrir line: white-silver plates rimed with frost, a ruff of ice shards round its neck, pale blue eye-lights, breath steaming. ANATOMY in EVERY frame, never more and never fewer: four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ATTACK - lunge bite. Frame by frame: 1) in its ready stance; 2) starting the wind-up: snarls, ice ruff bristling; 3) the wind-up deepening: snarls, ice ruff bristling; 4) the wind-up fully held - the warning the player reads: snarls, ice ruff bristling; 5) launching: lunges and bites; 6) the strike at full extension: lunges and bites; 7) follow-through: skids back; 8) recovering back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 212 - icewolf.sheet.atk2

- Save as: `icewolf.sheet.atk2__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/icewolf/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ICE WOLF of the Fenrir line: white-silver plates rimed with frost, a ruff of ice shards round its neck, pale blue eye-lights, breath steaming. ANATOMY in EVERY frame, never more and never fewer: four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ATTACK - frost breath. Frame by frame: 1) in its ready stance; 2) starting the wind-up: lowers its head, breath frosting; 3) the wind-up deepening: lowers its head, breath frosting; 4) the wind-up fully held - the warning the player reads: lowers its head, breath frosting; 5) launching: breathes a puff of frost; 6) the strike at full extension: breathes a puff of frost; 7) follow-through: shakes its head; 8) recovering back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 213 - icewolf.sheet.atk3

- Save as: `icewolf.sheet.atk3__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/icewolf/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ICE WOLF of the Fenrir line: white-silver plates rimed with frost, a ruff of ice shards round its neck, pale blue eye-lights, breath steaming. ANATOMY in EVERY frame, never more and never fewer: four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ATTACK - pack howl rush. Frame by frame: 1) in its ready stance; 2) starting the wind-up: howls; 3) the wind-up deepening: howls; 4) the wind-up fully held - the warning the player reads: howls; 5) launching: rushes in low; 6) the strike at full extension: rushes in low; 7) follow-through: circles off; 8) recovering back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 214 - icewolf.sheet.special1

- Save as: `icewolf.sheet.special1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/icewolf/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ICE WOLF of the Fenrir line: white-silver plates rimed with frost, a ruff of ice shards round its neck, pale blue eye-lights, breath steaming. ANATOMY in EVERY frame, never more and never fewer: four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - SPECIAL ABILITY - the HOWL. Frame by frame: 1) in its ready stance; 2) beginning: sits back and howls at the sky, ice ruff bristling (the howl); 3) building (the howl); 4) reaching its height (the howl); 5) at full power (the howl); 6) holding it (the howl); 7) releasing (the howl); 8) back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 215 - icewolf.sheet.hide

- Save as: `icewolf.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/icewolf/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ICE WOLF of the Fenrir line: white-silver plates rimed with frost, a ruff of ice shards round its neck, pale blue eye-lights, breath steaming. ANATOMY in EVERY frame, never more and never fewer: four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - HIDING and DEFENDING. Frame by frame: 1) in its ready stance; 2) pulling back; 3) taking cover: lies low in the snow, only its eyes showing; 4) lies low in the snow, only its eyes showing; 5) waiting, still, watching; 6) shifting slightly, watching; 7) about to come out; 8) coming back out to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 216 - icewolf.sheet.hurt

- Save as: `icewolf.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/icewolf/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ICE WOLF of the Fenrir line: white-silver plates rimed with frost, a ruff of ice shards round its neck, pale blue eye-lights, breath steaming. ANATOMY in EVERY frame, never more and never fewer: four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit: recoiling sharply, head snapped back; 2) knocked back a step, a plate jarred loose; 3) staggering; 4) STUNNED: dazed, swaying, lights flickering dim; 5) stunned: swaying the other way; 6) stunned: drooping; 7) shaking it off; 8) back in its ready stance, angry. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 217 - icewolf.sheet.end

- Save as: `icewolf.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/icewolf/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ICE WOLF of the Fenrir line: white-silver plates rimed with frost, a ruff of ice shards round its neck, pale blue eye-lights, breath steaming. ANATOMY in EVERY frame, never more and never fewer: four legs, one tail, one head. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - DEFEATED. Frame by frame: 1) struck, recoiling; 2) staggering; 3) collapsing; 4) rolling onto its side; 5) legs twitching; 6) still; 7) eye-lights fading; 8) dark. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 218 - griffin.approve.plate

- Save as: `griffin.approve.plate__A.png` and `griffin.approve.plate__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *the body, no effects, no text.*

```text
IMAGE 1 shows ONLY the game's art style (painted finish, plate materials, lighting): take nothing of its subject, pose or shape. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights. It is corrupted by the Eye: purple eye-lights and thin purple light in its seams. ANATOMY, exactly: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Pose: standing at rest, every foot planted, alert. True side view, profile, facing LEFT. The whole body in frame with a clear margin. Background transparent (or one flat pure green #00FF00), no ground, no shadow. NO outline, NO rim light, NO glow round the body, no effects, no text.
```

## 219 - griffin.sheet.idle

- Save as: `griffin.sheet.idle__A.png`
- Attach, in this order:
  1. the picture you saved as `griffin.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights. ANATOMY in EVERY frame, never more and never fewer: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) standing at rest; 2) breathing in, chest rising; 3) breathing out; 4) turning its head to look one way; 5) looking back the other way; 6) shifting its weight; 7) flicking its tail; 8) back to rest. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 220 - griffin.sheet.walk

- Save as: `griffin.sheet.walk__A.png`
- Attach, in this order:
  1. the picture you saved as `griffin.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights. ANATOMY in EVERY frame, never more and never fewer: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - WALK cycle. Frame by frame: 1) near foreleg reaching forward; 2) near foreleg planting, far hind leg pushing; 3) body passing over the near foreleg; 4) far foreleg lifting; 5) far foreleg reaching forward; 6) far foreleg planting, near hind leg pushing; 7) body passing over the far foreleg; 8) near foreleg lifting again. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 221 - griffin.sheet.run

- Save as: `griffin.sheet.run__A.png`
- Attach, in this order:
  1. the picture you saved as `griffin.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights. ANATOMY in EVERY frame, never more and never fewer: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - RUN cycle. Frame by frame: 1) all four legs gathered under the body; 2) hind legs pushing off; 3) stretching out, forelegs reaching; 4) fully extended in the air; 5) forelegs landing; 6) body compressing over the forelegs; 7) hind legs swinging forward past the forelegs; 8) gathered again. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 222 - griffin.sheet.air

- Save as: `griffin.sheet.air__A.png`
- Attach, in this order:
  1. the picture you saved as `griffin.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights. ANATOMY in EVERY frame, never more and never fewer: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ASCENDING and DESCENDING. Frame by frame: 1) crouching, wings opening; 2) springing up, wings beating down; 3) rising; 4) flying up; 5) at the top; 6) starting down; 7) descending, legs reaching; 8) landing heavily. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 223 - griffin.sheet.awake

- Save as: `griffin.sheet.awake__A.png`
- Attach, in this order:
  1. the picture you saved as `griffin.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights. ANATOMY in EVERY frame, never more and never fewer: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - AWAKENING, EXCITED, READY TO ATTACK. Frame by frame: 1) dormant, still, lights dim; 2) stirring, lights coming on; 3) raising its head, noticing her; 4) turning to face her; 5) excited: rearing up / flaring, threatening; 6) excited: a threat display at full height; 7) settling into a low ready stance; 8) ready to attack, poised. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 224 - griffin.sheet.atk1

- Save as: `griffin.sheet.atk1__A.png`
- Attach, in this order:
  1. the picture you saved as `griffin.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights. ANATOMY in EVERY frame, never more and never fewer: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ATTACK - ice dive. Frame by frame: 1) in its ready stance; 2) starting the wind-up: climbs high and hangs, wings spread, then folds them; 3) the wind-up deepening: climbs high and hangs, wings spread, then folds them; 4) the wind-up fully held - the warning the player reads: climbs high and hangs, wings spread, then folds them; 5) launching: dives steeply, talons and beak first; 6) the strike at full extension: dives steeply, talons and beak first; 7) follow-through: pulls out of the dive, wings flaring; 8) recovering back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 225 - griffin.sheet.atk2

- Save as: `griffin.sheet.atk2__A.png`
- Attach, in this order:
  1. the picture you saved as `griffin.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights. ANATOMY in EVERY frame, never more and never fewer: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ATTACK - feather blades. Frame by frame: 1) in its ready stance; 2) starting the wind-up: beats its wings back, the ice blades of its feathers glinting; 3) the wind-up deepening: beats its wings back, the ice blades of its feathers glinting; 4) the wind-up fully held - the warning the player reads: beats its wings back, the ice blades of its feathers glinting; 5) launching: flings its wings forward, a fan of ice feathers leaving them; 6) the strike at full extension: flings its wings forward, a fan of ice feathers leaving them; 7) follow-through: wings recovering; 8) recovering back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 226 - griffin.sheet.atk3

- Save as: `griffin.sheet.atk3__A.png`
- Attach, in this order:
  1. the picture you saved as `griffin.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights. ANATOMY in EVERY frame, never more and never fewer: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ATTACK - talon rake. Frame by frame: 1) in its ready stance; 2) starting the wind-up: rears, taloned forelegs high; 3) the wind-up deepening: rears, taloned forelegs high; 4) the wind-up fully held - the warning the player reads: rears, taloned forelegs high; 5) launching: rakes both talons down; 6) the strike at full extension: rakes both talons down; 7) follow-through: lands on all fours; 8) recovering back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 227 - griffin.sheet.atk4

- Save as: `griffin.sheet.atk4__A.png`
- Attach, in this order:
  1. the picture you saved as `griffin.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights. ANATOMY in EVERY frame, never more and never fewer: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ATTACK - beak strike. Frame by frame: 1) in its ready stance; 2) starting the wind-up: draws its head back; 3) the wind-up deepening: draws its head back; 4) the wind-up fully held - the warning the player reads: draws its head back; 5) launching: strikes with its hooked beak; 6) the strike at full extension: strikes with its hooked beak; 7) follow-through: jerks back; 8) recovering back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 228 - griffin.sheet.special1

- Save as: `griffin.sheet.special1__A.png`
- Attach, in this order:
  1. the picture you saved as `griffin.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights. ANATOMY in EVERY frame, never more and never fewer: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - SPECIAL ABILITY - the BLIZZARD WINGS. Frame by frame: 1) in its ready stance; 2) beginning: hovers, beating its wings in great strokes, snow whirling round it (the blizzard wings); 3) building (the blizzard wings); 4) reaching its height (the blizzard wings); 5) at full power (the blizzard wings); 6) holding it (the blizzard wings); 7) releasing (the blizzard wings); 8) back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 229 - griffin.sheet.special2

- Save as: `griffin.sheet.special2__A.png`
- Attach, in this order:
  1. the picture you saved as `griffin.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights. ANATOMY in EVERY frame, never more and never fewer: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - SPECIAL ABILITY - the SCREECH. Frame by frame: 1) in its ready stance; 2) beginning: rears, wings wide, screeching (the screech); 3) building (the screech); 4) reaching its height (the screech); 5) at full power (the screech); 6) holding it (the screech); 7) releasing (the screech); 8) back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 230 - griffin.sheet.hide

- Save as: `griffin.sheet.hide__A.png`
- Attach, in this order:
  1. the picture you saved as `griffin.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights. ANATOMY in EVERY frame, never more and never fewer: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - HIDING and DEFENDING. Frame by frame: 1) in its ready stance; 2) pulling back; 3) taking cover: folds its wings over itself and crouches like a statue of ice; 4) folds its wings over itself and crouches like a statue of ice; 5) waiting, still, watching; 6) shifting slightly, watching; 7) about to come out; 8) coming back out to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 231 - griffin.sheet.hurt

- Save as: `griffin.sheet.hurt__A.png`
- Attach, in this order:
  1. the picture you saved as `griffin.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights. ANATOMY in EVERY frame, never more and never fewer: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit: recoiling sharply, head snapped back; 2) knocked back a step, a plate jarred loose; 3) staggering; 4) STUNNED: dazed, swaying, lights flickering dim; 5) stunned: swaying the other way; 6) stunned: drooping; 7) shaking it off; 8) back in its ready stance, angry. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 232 - griffin.sheet.end

- Save as: `griffin.sheet.end__A.png`
- Attach, in this order:
  1. the picture you saved as `griffin.approve.plate__A.png` (drawn in an earlier block of this file)
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HOARFROST, the ice GRIFFIN, a mini-boss of the Unicorn Kingdom: the head, wings and taloned forelegs of a great eagle and the hind body and legs of a lion, all of frost-white and silver plates, wing feathers ending in blades of clear ice, a hooked beak, pale blue eye-lights. ANATOMY in EVERY frame, never more and never fewer: eagle head, two eagle forelegs with talons, two lion hind legs, two great wings, one tail. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - DEFEATED. Frame by frame: 1) struck, staggering; 2) forelegs buckling; 3) kneeling on its forelegs, head low; 4) breathing hard; 5) rising slowly; 6) turning away; 7) walking into the rock; 8) half gone into the rock, looking back. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 233 - rider.plate

- Save as: `rider.plate__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/alpha/approve_plate_0.webp
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
  4. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/ride/ride_contact.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the bodies (eye-lights, seams).*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back or in her paws, NO jets, NO thrusters - only her red scarf and cape (she has no sword yet in this scene, and the game adds what she has earned). IMAGE 2 is THE ALPHA, the wolf she rides: keep his design exactly - every plate, colour, marking, the deeper chest and the fuller crest; redesign nothing; he now wears a plain riding harness (a strap band round the chest and a padded seat-plate over the shoulders) and nothing else new. IMAGE 3 shows ONLY the game's art style: take nothing of its subject. IMAGE 4 shows how she sits on his back and how the pair are framed: take only that, not the poses. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. THE RIDER: the small white robot cat on THE ALPHA's shoulders, drawn together as ONE combined sprite - one picture of one body group - so the two never overlap wrongly: she sits upright just behind his shoulder crest with her paws on the harness, her red scarf streaming behind her, her feet tucked against his ribs; his near foreleg and the harness are in front of her legs, she is in front of his crest; the SAME layering in every frame. ANATOMY: one robot cat, one wolf with four legs, one tail, one head. Draw ONE PLATE: the pair standing at rest, true side view facing LEFT (the way the Alpha's own sheets face), the whole pair in frame with a margin, standing on a flat baseline. This plate is the reference every other rider sheet is made from. No borders, no grid lines, no numbers, no letters, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow or halo round the bodies, no motion lines, no dust, sparks, smoke or effects of any kind. Light only inside the bodies (eye-lights, seams).
```

## 234 - rider.sheet.idle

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

## 235 - rider.sheet.walk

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

## 236 - rider.sheet.run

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

## 237 - rider.sheet.jump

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

## 238 - rider.sheet.land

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

## 239 - rider.sheet.scratch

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

## 240 - rider.sheet.lunge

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

## 241 - rider.sheet.howl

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

## 242 - rider.sheet.hurt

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

## 243 - rider.sheet.tired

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

## 244 - rider.sheet.mount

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

## 245 - rider.sheet.dismount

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

## 246 - rider.sheet.thrown_off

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

## 247 - widowloom.sheet.atk2

- Save as: `widowloom.sheet.atk2__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/widowloom/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: WIDOWLOOM, a giant mechanical BLACK WIDOW spider: glossy black lacquered plates with ivory joint rings and bronze ball joints, a big glossy ROUND abdomen with a red hourglass on its underside, a smaller head-body in front with eight purple eye-lights and two short fangs, EIGHT long thin legs with high-arched knees all coming from the front body part - true spider anatomy, standing on the ground. ANATOMY in EVERY frame, never more and never fewer: eight legs all from the front body, a small front body joined to one big round abdomen. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - ATTACK - swing. Frame by frame: 1) in its ready stance; 2) starting the wind-up: pulls back on her thread; 3) the wind-up deepening: pulls back on her thread; 4) the wind-up fully held - the warning the player reads: pulls back on her thread; 5) launching: swings through at bite height; 6) the strike at full extension: swings through at bite height; 7) follow-through: swings back; 8) recovering back to its ready stance. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 248 - pitmaw.sheet.walk

- Save as: `pitmaw.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pitmaw/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: PITMAW: a giant mechanical ANTLION larva, a fat bristled body, a huge head with long curved sickle jaws. ANATOMY in EVERY frame, never more and never fewer: six legs, one head with two sickle jaws. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - WALK cycle. Frame by frame: 1) moving under the sand, a ripple; 2) ripple; 3) ripple; 4) ripple; 5) ripple; 6) ripple; 7) ripple; 8) ripple. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 249 - pitmaw.sheet.hurt

- Save as: `pitmaw.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pitmaw/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: PITMAW: a giant mechanical ANTLION larva, a fat bristled body, a huge head with long curved sickle jaws. ANATOMY in EVERY frame, never more and never fewer: six legs, one head with two sickle jaws. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit: recoiling sharply, head snapped back; 2) knocked back a step, a plate jarred loose; 3) staggering; 4) STUNNED: dazed, swaying, lights flickering dim; 5) stunned: swaying the other way; 6) stunned: drooping; 7) shaking it off; 8) back in its ready stance, angry. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 250 - theeye.sheet.awake

- Save as: `theeye.sheet.awake__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/theeye/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/eye/lens.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE EYE, the machine intelligence that once routed Mother's Song between the kingdoms and stole it when the world stopped needing it - the final enemy. Not an animal: a cold, perfect machine, the opposite of the world's rust. ONE enormous lens-eye, its iris made of overlapping black shutter blades that open and close like a camera aperture, a deep violet-red light far inside it. The lens sits in a polished ring frame of white porcelain-ceramic and black obsidian glass. Below it hangs a long spine of stacked relay d. ANATOMY in EVERY frame, never more and never fewer: ONE great lens-eye with an iris of shutter blades, set in ONE ring frame, a spine of stacked relays below it, FOUR long jointed crane arms, cables trailing up out of frame; NO animal shape, NO face other than the one lens. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - AWAKENING, EXCITED, READY TO ATTACK. Frame by frame: 1) dormant, still, lights dim; 2) stirring, lights coming on; 3) raising its head, noticing her; 4) turning to face her; 5) excited: rearing up / flaring, threatening; 6) excited: a threat display at full height; 7) settling into a low ready stance; 8) ready to attack, poised. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

## 251 - theeye.sheet.hurt

- Save as: `theeye.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/theeye/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/eye/lens.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only inside the body (eye-lights, seams).*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour, marking and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling action game of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE EYE, the machine intelligence that once routed Mother's Song between the kingdoms and stole it when the world stopped needing it - the final enemy. Not an animal: a cold, perfect machine, the opposite of the world's rust. ONE enormous lens-eye, its iris made of overlapping black shutter blades that open and close like a camera aperture, a deep violet-red light far inside it. The lens sits in a polished ring frame of white porcelain-ceramic and black obsidian glass. Below it hangs a long spine of stacked relay d. ANATOMY in EVERY frame, never more and never fewer: ONE great lens-eye with an iris of shutter blades, set in ONE ring frame, a spine of stacked relays below it, FOUR long jointed crane arms, cables trailing up out of frame; NO animal shape, NO face other than the one lens. Draw ONE ANIMATION SHEET: a grid of 8 frames, 4 across and 2 down, read left to right then top to bottom, showing ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit: recoiling sharply, head snapped back; 2) knocked back a step, a plate jarred loose; 3) staggering; 4) STUNNED: dazed, swaying, lights flickering dim; 5) stunned: swaying the other way; 6) stunned: drooping; 7) shaking it off; 8) back in its ready stance, angry. Each frame differs clearly from the one before it, so the motion plays smoothly when the frames are shown in order. Every frame: the SAME character at the SAME size and scale, true side view facing LEFT, standing on the same baseline in each row unless it is in the air, the whole body inside its own cell with a margin, the cells evenly spaced. No borders, no grid lines, no numbers, no letters, no text. Background transparent (or one flat pure green #00FF00). NO outline, NO rim light, NO glow or halo round the body, no motion lines, no speed lines, no dust, sparks, smoke or effects of any kind (the game draws those). Light only inside the body (eye-lights, seams).
```

# Part 5 - the elemental effect library (41 blocks, 41 pictures)

## 252 - vfx.fire.burst

- Save as: `vfx.fire.burst__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FIRE BURST from the centre of the cell: a compact explosion of flame with a white-hot core, deep orange and crimson petals, and a spray of bright embers. 1) a tight white-hot spark; 2) a small orange blossom opening; 3) the burst widening, first embers leaving; 4) a full fireball, white-hot core, orange-crimson petals; 5) the burst at its widest, embers spraying outward; 6) the flames peeling back, embers still flying; 7) the body breaking into rising tongues; 8) last tongues and cooling embers; 9) only a few faint ember motes fading. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 253 - vfx.fire.flame_loop

- Save as: `vfx.fire.flame_loop__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A standing FLAME LOOP, a column of fire held in the centre of the cell: a white-hot core, rolling orange and crimson tongues, small embers rising and dying. The 9 frames are one seamless LOOP: the tongues lick and re-form, the core pulses from white-hot to deep orange, embers rise and fade; frame 9 leads back into frame 1 with no jump. Same size every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 254 - vfx.fire.breath_stream

- Save as: `vfx.fire.breath_stream__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FIRE BREATH STREAM travelling LEFT to RIGHT: a jet of flame with a white-hot core and rolling orange-crimson billows, embers peeling off the top edge, a thin thread of black smoke along the upper back. 1) ignition at the left, a tight white-hot jet; 2) the jet lengthening to the right; 3) a full stream, rolling billows, white-hot core; 4) the stream at full force, embers peeling off; 5) still full, the billows rolling; 6) the stream thinning from the left; 7) the burning tail still reaching toward the right; 8) last tongues and embers at the right, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 255 - vfx.fire.embers

- Save as: `vfx.fire.embers__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). DRIFTING EMBERS: many small glowing motes and thin ash flakes, some bright orange-white, some cooling to deep red, scattered across the cell, drifting UP and slightly to the RIGHT. The 8 frames are one seamless LOOP: embers rise, cool, fade and new ones appear from below; frame 8 leads back into frame 1 with no jump. No single clump - a loose field of embers. Same density every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 256 - vfx.ice.shard_burst

- Save as: `vfx.ice.shard_burst__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). An ICE SHARD BURST from the centre of the cell: sharp shards of clear blue-white ice and a puff of frost mist, small glinting icicle splinters flying outward. 1) a tight blue-white glint; 2) the first crystal shards exploding outward; 3) the burst opening, shards and frost mist; 4) the burst at its widest, long shards flying, a mist halo; 5) shards still flying, the mist thinning; 6) shards arcing over; 7) shards falling, smaller and dimmer; 8) last chips and a little frost; 9) only faint frost motes fading. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 257 - vfx.ice.frost_nova

- Save as: `vfx.ice.frost_nova__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FROST NOVA RING expanding from the centre of the cell: a sharp rim of clear blue-white ice crystals, frost mist filling the inside of the ring, tiny shards breaking off the rim as it grows. 1) a tight ice spark at the centre; 2) a small ring of frost crystals; 3) the ring growing, crystals along its rim; 4) a wider ring, frost mist inside; 5) the full nova, a sharp crystal rim, mist filling the ring; 6) the ring thinning, crystals breaking off; 7) the ring fading, shards falling inward and out; 8) last frost dust; 9) almost gone, a faint icy trace. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 258 - vfx.ice.freezing_breath

- Save as: `vfx.ice.freezing_breath__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FREEZING BREATH STREAM travelling LEFT to RIGHT: a pale cyan-white cone of frost, ice crystals forming in the stream, rime and glitter building toward the right, a thin mist along its edges. 1) a tight cyan-white jet at the left; 2) the cone lengthening, first crystals forming; 3) a full frost stream, crystals catching the light; 4) the stream at full force, rime thickening at its nose; 5) still full, mist billowing along the edges; 6) the stream thinning from the left; 7) a fading tail of frost and crystals toward the right; 8) last glitter and mist at the right, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 259 - vfx.ice.encase_hit

- Save as: `vfx.ice.encase_hit__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). An ICE-ENCASE HIT at the centre of the cell: frost and clear blue-white ice rapidly forming a rough crystal shell around a hidden body (the body is NOT drawn - only the ice), then the shell cracking and shattering. 1) first frost crawling outward from a central point; 2) ice plates forming, locking together; 3) a thicker ice shell, seams of blue-white light; 4) fully encased in a rough crystal shell, a bright flash in the core; 5) the shell holding, the light pulsing once; 6) cracks spreading across the shell; 7) the shell shattering outward into shards; 8) shards falling, only a faint frost trace left. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 260 - vfx.snow.snowfall_loop

- Save as: `vfx.snow.snowfall_loop__A.png`
- Attach, in this order:
  (nothing)
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a gentle SNOWFALL LOOP: many soft painted snowflakes of different sizes, white and pale blue-grey, drifting DOWN and slightly to the RIGHT, evenly scattered through the whole cell, no ground and no pile at the bottom. The 8 frames are one seamless LOOP: flakes travel down and new ones enter at the top; frame 8 leads back into frame 1 with no jump. Same density every frame. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame - only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 261 - vfx.snow.snowflake_sprites

- Save as: `vfx.snow.snowflake_sprites__A.png`
- Attach, in this order:
  (nothing)
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE SPRITE SHEET of individual SNOWFLAKE SPRITES, not an animation: 8 different painted snowflakes, one centred in each cell, each a unique design and size - some lacy six-armed stars, some simpler clusters, some tiny dots, some larger ornate flakes - white and pale blue-grey, 3D-shaded, catching a little light, crisp edges. Each flake wholly inside its cell with a margin, no two alike. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame - only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 262 - vfx.snow.blizzard_gust

- Save as: `vfx.snow.blizzard_gust__A.png`
- Attach, in this order:
  (nothing)
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a BLIZZARD GUST travelling LEFT to RIGHT: dense driven snow, long white streaks mixed with tumbling flakes, a thick pale blue-white gust that swirls as it crosses the cell. 1) the first streaks entering from the left; 2) the gust thickening; 3) a dense driven wall of snow; 4) the gust at its fullest, swirling flakes and streaks; 5) still dense, the swirl rolling; 6) the gust thinning from the left; 7) a fading tail of streaks toward the right; 8) last flakes, almost gone. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame - only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 263 - vfx.wind.whoosh_slash

- Save as: `vfx.wind.whoosh_slash__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A WIND WHOOSH SLASH travelling LEFT to RIGHT: a long curved crescent of pale white-cyan wind with a razor-thin bright edge, trailing soft curling air and a few fine dust motes from its back edge - a whoosh, not a blade of metal. 1) a tight pale spark at the left; 2) the crescent starting to sweep to the right; 3) the crescent lengthening, a clear leading edge; 4) the full long arc at its strongest, motes trailing; 5) the arc still full, the trailing air curling; 6) the crescent thinning from the left; 7) a fading smear of wind toward the right; 8) last motes, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 264 - vfx.wind.gust_trails

- Save as: `vfx.wind.gust_trails__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). HORIZONTAL GUST TRAILS: several translucent pale white-cyan wind ribbons and fine dust streaks flowing to the RIGHT, held across the middle of the cell, a few tiny motes caught in them. The 8 frames are one seamless LOOP: the ribbons shimmer and re-form, the streaks surge and ease, motes drift; frame 8 leads back into frame 1 with no jump. Same size every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 265 - vfx.wind.tornado_loop

- Save as: `vfx.wind.tornado_loop__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A TORNADO HURRICANE LOOP: a tight spinning column of pale white-cyan wind and dust, tapering toward the bottom, small debris motes orbiting the funnel, held in the centre of the cell. The 9 frames are one seamless LOOP: the funnel twists and slightly wavers, orbiting motes travel around it, the column pulses in thickness; frame 9 leads back into frame 1 with no jump. Same size every frame. No ground - the funnel simply tapers at the bottom. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 266 - vfx.earth.dirt_kickup

- Save as: `vfx.earth.dirt_kickup__A.png`
- Attach, in this order:
  (nothing)
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a DIRT AND DUST KICK-UP, seen from the side: brown soil clods, ochre dust and a few small stones thrown UP and out to BOTH sides from the bottom centre of each cell (whatever struck the ground is NOT drawn - only what it throws up). Kept reasonably low, never taller than two-thirds of the cell. 1) the first clods leaving the ground line; 2) dust and stones rising; 3) the burst at its widest, clods and dust to both sides; 4) pieces still flying, the dust cloud opening; 5) pieces arcing over and falling; 6) falling, the dust thinning; 7) last clods near the bottom, a low dust haze; 8) almost settled, a faint dust trace. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame - only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 267 - vfx.earth.rock_eruption

- Save as: `vfx.earth.rock_eruption__A.png`
- Attach, in this order:
  (nothing)
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a ROCK ERUPTION bursting UP from the bottom centre of each cell: grey-brown jagged rocks of several sizes, packed dirt, and a column of brown dust. No ground drawn - the rocks simply erupt from the bottom edge. 1) the first split, a few rocks punching upward; 2) a rising column of rocks and dirt; 3) the column taller, mixed sizes; 4) the eruption at its peak, large and small rocks, dust filling the upper cell; 5) rocks spreading outward and beginning to fall; 6) rocks falling, dust still rising; 7) last rocks near the bottom, thinning dust; 8) almost settled, a faint dust haze. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame - only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 268 - vfx.earth.ground_crack

- Save as: `vfx.earth.ground_crack__A.png`
- Attach, in this order:
  (nothing)
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a GROUND CRACK AND DEBRIS spreading LEFT and RIGHT from the centre along the bottom of the cell: a dark jagged fissure opening through packed earth, small rocks and dirt jumping up from the crack, then settling. A thin broken ground line may sit along the bottom edge, nothing above it except the debris. 1) a tight split at the centre; 2) the crack lengthening both ways, first debris jumping; 3) the fissure longer, more rocks and dirt thrown up; 4) the crack at its longest, debris at its highest; 5) debris still in the air, the crack held open; 6) debris falling back; 7) last small stones settling, a little dust; 8) the open crack remains, almost no debris left in the air. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame - only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 269 - vfx.water.splash

- Save as: `vfx.water.splash__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/splash_ref.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *inside its cell with a margin.*

```text
IMAGE 1 shows ONLY how the water looks (its teal-green colour, its white-green foam, how its drops catch the light): take nothing of its shape or framing. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET of a LARGE IMPACT SPLASH of a heavy body hitting still water, seen from the side at water level: 1) the surface just broken, a low ring of white-green foam; 2) a tall crown of teal-green water rising, thin and opening; 3) the crown taller and opening outward, drops leaving its rim; 4) the crown at its full height, a heavy spray of drops above it; 5) the crown's walls thinning and falling outward, a central column rising; 6) the column falling back, drops raining down; 7) foam spreading flat on the surface, a few last drops; 8) a low ring of foam fading on the surface. The water line is at the SAME height in every frame, the splash centred in each frame. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Same scale in every frame, evenly spaced. Drawn on ONE flat pure BLACK background #000000, nothing else. No glow, no light round it, no text, no numbers, no grid lines, no borders. Every frame wholly inside its cell with a margin.
```

## 270 - vfx.water.waterfall_loop

- Save as: `vfx.water.waterfall_loop__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/splash_ref.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *inside its cell with a margin.*

```text
IMAGE 1 shows ONLY how the water looks (its teal-green colour, its white-green foam, how its drops catch the light): take nothing of its shape or framing. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET of a WATERFALL LOOP TILE, seen from the side: a vertical band of falling teal-green water down the centre of each cell, white-green foam and streaks, a little mist at the edges, black on both sides of the band. The 8 frames are one seamless LOOP that can be tiled as a vertical column: water travels down, and the pattern at the bottom of the cell matches the pattern at the top so a copy of the sheet can sit above or below with no jump; frame 8 leads back into frame 1 with no jump. The water band is the same width and place every frame. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Same scale in every frame, evenly spaced. Drawn on ONE flat pure BLACK background #000000, nothing else. No glow, no light round it, no text, no numbers, no grid lines, no borders. Every frame wholly inside its cell with a margin.
```

## 271 - vfx.water.rain

- Save as: `vfx.water.rain__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/splash_ref.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *inside its cell with a margin.*

```text
IMAGE 1 shows ONLY how the water looks (its teal-green colour, its white-green foam, how its drops catch the light): take nothing of its shape or framing. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET of a RAIN LOOP: many thin painted rain streaks and a few clear drops, teal-green water catching the light, falling DOWN and slightly to the RIGHT, scattered through the whole cell, no ground and no puddle. The 8 frames are one seamless LOOP: streaks travel down and new ones enter at the top; frame 8 leads back into frame 1 with no jump. Same density every frame. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Same scale in every frame, evenly spaced. Drawn on ONE flat pure BLACK background #000000, nothing else. No glow, no light round it, no text, no numbers, no grid lines, no borders. Every frame wholly inside its cell with a margin.
```

## 272 - vfx.magma.pool_loop

- Save as: `vfx.magma.pool_loop__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A BUBBLING MAGMA POOL LOOP, seen from the side at the surface: a horizontal band of molten lava across the lower half of each cell, a dark cooled crust broken by orange-white bubbles that rise, swell and burst, a hot glow under the crust, small embers and a little steam at the bursts. The 8 frames are one seamless LOOP: bubbles form, burst and new ones rise; frame 8 leads back into frame 1 with no jump. The surface line is at the SAME height every frame. No container, no shore - only the magma band and black above it. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 273 - vfx.magma.lava_burst

- Save as: `vfx.magma.lava_burst__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LAVA BURST from the bottom centre of the cell: a spray of molten orange-white magma, dark crusted chunks, dripping filaments of lava, and a shower of embers. 1) a tight white-hot breach at the bottom; 2) the first molten spray punching upward; 3) a rising column of lava and crust chunks; 4) the burst at its peak, dripping filaments, embers flying; 5) lava still high, beginning to fall back; 6) heavy drips falling, chunks arcing out; 7) last drips and falling embers; 8) a low molten splash and cooling crust; 9) faint embers and a little glow fading. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 274 - vfx.steam.vent_puff

- Save as: `vfx.steam.vent_puff__A.png`
- Attach, in this order:
  (nothing)
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a STEAM VENT PUFF LOOP: white-grey translucent vapor pulsing upward from the bottom centre of each cell (the vent itself is NOT drawn), billowing, shredding into wisps as it rises. The 8 frames are one seamless LOOP of a continuous vent: a puff swells, rises and shreds, and a new puff is already forming below; frame 8 leads back into frame 1 with no jump. Soft edges, no hard outline, no glow ring. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame - only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 275 - vfx.steam.cloud_dissipate

- Save as: `vfx.steam.cloud_dissipate__A.png`
- Attach, in this order:
  (nothing)
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a STEAM CLOUD DISSIPATING: a dense white-grey translucent cloud held in the centre of the cell, shredding into wisps and fading to nothing. Soft edges, no hard outline, no glow ring. 1) a dense compact cloud; 2) the cloud swelling slightly, edges starting to shred; 3) holes opening in the cloud, wisps pulling away; 4) the cloud breaking into several wisps; 5) wisps thinning and drifting apart; 6) a few faint wisps; 7) almost gone; 8) only a trace of haze, then empty. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame - only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 276 - vfx.light.godrays

- Save as: `vfx.light.godrays__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GOD-RAY BEAMS: several slanted shafts of warm gold-white light cutting across the cell from upper left to lower right, soft edges, fine dust motes floating inside the beams, deep black between them. The 8 frames are one seamless LOOP: the shafts gently pulse in brightness, shift a little in width, and the motes drift; frame 8 leads back into frame 1 with no jump. Same place every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 277 - vfx.light.lens_glints

- Save as: `vfx.light.lens_glints__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). LENS GLINTS AND REFLECTIONS: a small kit of bright painted glints held in place across the sheet - star-bursts, short anamorphic bars, soft bloom sparks and tiny white-gold motes - twinkling on and off. The 8 frames are one seamless LOOP: different glints bloom, hold a frame, and fade while others appear; frame 8 leads back into frame 1 with no jump. Each glint stays in the same place when it is visible, so the frames can also be cut into separate sparkles. Crisp and self-luminous, no large fog filling the cell. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 278 - vfx.light.glow_pulse

- Save as: `vfx.light.glow_pulse__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A GLOW PULSE at the centre of the cell: a soft self-luminous disc of warm white-gold light with a brighter core and a smooth falloff, no hard ring and no sharp edge. The 9 frames are one seamless LOOP: the glow swells, brightens, then shrinks and dims; frame 9 leads back into frame 1 with no jump. Same place every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 279 - vfx.laser.beam

- Save as: `vfx.laser.beam__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LASER BEAM travelling LEFT to RIGHT, white-hot core, electric-cyan body and a pale violet fringe, a few fine spark motes along its length. The 8 frames are one continuous firing with a usable start, a mid section that can loop, and an end: 1) a tight charge spark at the left (START); 2) the beam just firing, a short jet to the right (START); 3) the full beam across the cell, core and fringe steady (LOOP); 4) the full beam, filaments flickering along it (LOOP); 5) the full beam, motes shifting (LOOP); 6) the beam beginning to break up from the left (END); 7) a fading tail toward the right (END); 8) last sparks at the right, almost gone (END). Frames 3 to 5 should match closely enough to loop as a held beam. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 280 - vfx.laser.charge_orb

- Save as: `vfx.laser.charge_orb__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LASER CHARGE-UP ORB at the centre of the cell: a bright sphere with a white-hot core, electric-cyan body and a pale violet fringe, orbiting spark motes and short static filaments. 1) a tiny spark at the centre; 2) a small orb forming, first motes gathering; 3) the orb growing, motes orbiting; 4) larger, short filaments crackling; 5) the orb nearly full, bright and tight; 6) fully charged, white-hot core, fringe and motes; 7) the charged orb pulsing slightly brighter; 8) the charged orb holding, filaments flickering; 9) the charged orb holding, motes orbiting. Frames 7 to 9 should match closely enough to loop as a held charge. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 281 - vfx.electric.lightning_arc

- Save as: `vfx.electric.lightning_arc__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LIGHTNING ARC striking LEFT to RIGHT: forked cyan-white lightning with a white-hot core, branching filaments, and a brief afterglow of pale sparks. 1) a faint fork just appearing from the left; 2) the main bolt striking across, first branches; 3) the brightest strike, multiple forks filling the cell; 4) the bolt flickering, new forks replacing old ones; 5) a second bright strike, slightly different forks; 6) the bolt fading, a few filaments left; 7) last faint filaments and sparks; 8) only a few pale afterglow motes, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 282 - vfx.electric.sparks

- Save as: `vfx.electric.sparks__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). ELECTRIC SPARKS: crackling cyan-white sparks and short forked arcs jumping from a point a little left of centre, steel-bright flecks scattering to the RIGHT and up, then dying. The 8 frames are one seamless LOOP of ongoing sparking, as if a live machine were arcing: bursts jump, fade, and new ones strike; frame 8 leads back into frame 1 with no jump. No single huge flash filling a cell. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 283 - vfx.explode.small

- Save as: `vfx.explode.small__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A SMALL EXPLOSION at the centre of the cell: a tight orange-white flash, small fire petals, and a short spray of sparks - quick and compact, no shockwave ring, no heavy smoke column. 1) a tight white-hot spark; 2) a small fire blossom; 3) the burst at its widest, sparks leaving; 4) fire petals peeling back, sparks flying; 5) the fire shrinking, sparks arcing; 6) last small flames and falling sparks; 7) cooling embers; 8) faint motes; 9) almost nothing left. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 284 - vfx.explode.medium

- Save as: `vfx.explode.medium__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A MEDIUM EXPLOSION at the centre of the cell: a white-hot core, an orange-crimson fireball, a modest puff of dark smoke, sparks and a few debris motes - no shockwave ring. 1) a tight white-hot flash; 2) the fireball opening, first sparks; 3) a full fireball, smoke starting to lift; 4) the fireball at its widest, sparks and debris flying, smoke billowing; 5) fire peeling into smoke, sparks arcing; 6) smoke rising, last flames; 7) a thinning smoke puff and falling embers; 8) faint smoke and cooling motes; 9) almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 285 - vfx.explode.large

- Save as: `vfx.explode.large__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LARGE EXPLOSION WITH SHOCKWAVE at the centre of the cell: a blinding white-hot core, a wide orange-crimson fireball, a column of dark smoke, flying embers, and ONE thin circular shockwave of compressed air and dust expanding with the blast. The shockwave is a single faint ring, not a comic outline, and appears only in this effect. 1) a tight white-hot core; 2) the fireball opening, the first hint of a ring; 3) a full fireball, the shockwave starting to expand; 4) the fireball and the shockwave both widening; 5) the shockwave at its widest, fire peeling into a rising smoke column; 6) the shockwave fading, smoke and fire rising, debris falling; 7) a smoke column, last flames and falling rocks of debris; 8) thinning smoke and embers; 9) faint smoke, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 286 - vfx.meteor.trail

- Save as: `vfx.meteor.trail__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FALLING METEOR TRAIL held in the middle of the cell: a small burning rock (no creature, no face) with a white-hot leading face toward the LOWER RIGHT, and a long tapering trail of fire, ember streaks and thin black smoke toward the UPPER LEFT. The 8 frames are one seamless LOOP of the meteor in flight: the trail flickers and rolls, embers peel off, the core pulses; same size and place every frame; frame 8 leads back into frame 1 with no jump. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 287 - vfx.meteor.impact

- Save as: `vfx.meteor.impact__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A METEOR IMPACT EXPLOSION at the centre of the cell: a burning rock slams in from the top, then a white-hot blast, a fireball, flying rock debris, embers, a modest shockwave ring, and rising smoke. 1) the meteor entering from the top, just meeting the centre; 2) a white-hot impact flash, the rock breaking; 3) a fireball opening, debris and a thin shockwave leaving the centre; 4) the blast at its widest, fire, rocks and the shockwave expanding; 5) the shockwave fading, fire rising, rocks still flying; 6) a rising fire-and-smoke column, debris falling; 7) smoke and last rocks; 8) thinning smoke and embers; 9) faint dust and cooling motes. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 288 - vfx.juice.hit_sparks

- Save as: `vfx.juice.hit_sparks__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GENERIC HIT SPARKS: a short spray of hot white-yellow sparks streaking and cooling to deep orange, seen from the side, the point of contact a little left of the centre of each cell, everything thrown to the RIGHT and up (the blow travelled left to right), then falling. Only sparks and their own light - no screws, no shards, no ring. 1) the first contact, a tight hot point; 2) the first sparks leaving; 3) the spray at its widest; 4) sparks still flying, the light already cooling; 5) sparks arcing over and falling; 6) falling, smaller and dimmer; 7) the last few sparks near the bottom; 8) almost nothing left, a faint trace. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 289 - vfx.juice.impact_rings

- Save as: `vfx.juice.impact_rings__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). IMPACT FLASH RINGS expanding from the centre of the cell: a tight white-hot flash and one or two thin self-luminous rings of pale white-cyan light, crisp and brief, not a comic outline and not a shockwave of dust. 1) a tight white flash at the centre; 2) the first thin ring leaving the flash; 3) the ring expanding, a second tighter ring forming inside; 4) two rings, the flash still bright; 5) the rings thinning as they grow; 6) the outer ring large and faint, the inner ring fading; 7) a last faint outer ring; 8) a soft shimmer; 9) almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 290 - vfx.juice.buff_aura

- Save as: `vfx.juice.buff_aura__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A BUFF AURA LOOP around an empty centre (a character would stand there, but NO body is drawn): a soft vertical envelope of electric-cyan and pale gold light, rising motes and faint upward streaks, a gentle shimmer close to where a small figure's outline would be. The 9 frames are one seamless LOOP: motes rise, the glow breathes in and out, streaks flicker; frame 9 leads back into frame 1 with no jump. Same size and place every frame. The centre of the cell stays empty and dark. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 291 - vfx.juice.heal_shield

- Save as: `vfx.juice.heal_shield__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, square.**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A HEAL AND SHIELD BUBBLE at the centre of the cell: a translucent spherical shell of warm gold and pale teal, soft hexagonal facets catching the light, small white-gold motes travelling over its surface, an empty dark centre (no character inside). 1) first gold motes gathering into a faint outline; 2) a thin bubble forming; 3) the shell closing, facets appearing; 4) a full bubble, motes running over it; 5) the bubble holding, a gentle pulse of gold light; 6) still holding, teal facets catching light; 7) a slightly brighter pulse; 8) holding, motes drifting; 9) holding, a soft glow. Frames 5 to 9 should match closely enough to loop as a held shield. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

## 292 - vfx.juice.dash_mirage

- Save as: `vfx.juice.dash_mirage__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *real contrast with deep true blacks.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A DASH AFTERIMAGE AND MIRAGE travelling LEFT to RIGHT: stacked translucent cyan-violet motion ghosts, stretched horizontal slashes and fading plate-shaped silhouettes - a smear of speed, not a readable body or face, no limbs, no head, no character. 1) a tight pale streak appearing at the left; 2) the first stretched afterimage leaving a trail; 3) several stacked ghosts smearing to the right; 4) the mirage at its longest, layered slashes and dissolving plates; 5) the leading edge still moving right, older ghosts fading on the left; 6) the smear thinning from the left; 7) a fading tail of violet-cyan light toward the right; 8) last motes, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous - not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```

# Part 6 - every kingdom's roof edge, wall edge and second textures (42 blocks, 84 pictures)

## 293 - world.meadows.ceil_fringe

- Save as: `world.meadows.ceil_fringe__A.png` and `world.meadows.ceil_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Thin cable roots, beards of moss and a few water beads hanging down, along the underside of packed earth and stone shot through with cable roots and old pipes. A long horizontal STRIP that edges the UNDERSIDE of a roof or overhang, about 8 times as wide as tall, seen side-on: its upper TWO THIRDS are the dense roof material itself, opaque, which the game sinks into the roof; its lower third breaks up into what hangs from it, named above, hanging DOWNWARD. Lit from the upper left like the rest of the game. It tiles seamlessly left to right. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 294 - world.meadows.wall_fringe

- Save as: `world.meadows.wall_fringe__A.png` and `world.meadows.wall_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Moss and creeping cable vines over packed earth. A long VERTICAL STRIP that edges the side of a wall face where it meets open air, about 4 times as tall as wide, seen side-on with the open air to the LEFT: its right TWO THIRDS are the dense wall material itself, opaque, which the game sinks into the wall; its left third breaks up into the growth named above. Lit from the upper left. It tiles seamlessly top to bottom. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 295 - world.conduits.ceil_fringe

- Save as: `world.conduits.ceil_fringe__A.png` and `world.conduits.ceil_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Dripping wet moss, strands of green algae and falling water drops, along the underside of old wet brick and concrete of a sewer vault, moss and rust streaks, water stains. A long horizontal STRIP that edges the UNDERSIDE of a roof or overhang, about 8 times as wide as tall, seen side-on: its upper TWO THIRDS are the dense roof material itself, opaque, which the game sinks into the roof; its lower third breaks up into what hangs from it, named above, hanging DOWNWARD. Lit from the upper left like the rest of the game. It tiles seamlessly left to right. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 296 - world.conduits.wall_fringe

- Save as: `world.conduits.wall_fringe__A.png` and `world.conduits.wall_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Wet moss, algae and rust streaks over stone. A long VERTICAL STRIP that edges the side of a wall face where it meets open air, about 4 times as tall as wide, seen side-on with the open air to the LEFT: its right TWO THIRDS are the dense wall material itself, opaque, which the game sinks into the wall; its left third breaks up into the growth named above. Lit from the upper left. It tiles seamlessly top to bottom. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 297 - world.dragon.ceil_fringe

- Save as: `world.dragon.ceil_fringe__A.png` and `world.dragon.ceil_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Hardened drips of black slag, soot and a few glowing ember tips, along the underside of heat-blackened basalt and forge brick with glowing veins. A long horizontal STRIP that edges the UNDERSIDE of a roof or overhang, about 8 times as wide as tall, seen side-on: its upper TWO THIRDS are the dense roof material itself, opaque, which the game sinks into the roof; its lower third breaks up into what hangs from it, named above, hanging DOWNWARD. Lit from the upper left like the rest of the game. It tiles seamlessly left to right. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 298 - world.dragon.wall_fringe

- Save as: `world.dragon.wall_fringe__A.png` and `world.dragon.wall_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. A crust of slag with glowing ember cracks over basalt. A long VERTICAL STRIP that edges the side of a wall face where it meets open air, about 4 times as tall as wide, seen side-on with the open air to the LEFT: its right TWO THIRDS are the dense wall material itself, opaque, which the game sinks into the wall; its left third breaks up into the growth named above. Lit from the upper left. It tiles seamlessly top to bottom. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 299 - world.unicorn.ceil_fringe

- Save as: `world.unicorn.ceil_fringe__A.png` and `world.unicorn.ceil_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Icicles of many lengths and feathery frost, along the underside of blue glacier ice with frozen bubbles and dark rock inside it. A long horizontal STRIP that edges the UNDERSIDE of a roof or overhang, about 8 times as wide as tall, seen side-on: its upper TWO THIRDS are the dense roof material itself, opaque, which the game sinks into the roof; its lower third breaks up into what hangs from it, named above, hanging DOWNWARD. Lit from the upper left like the rest of the game. It tiles seamlessly left to right. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 300 - world.unicorn.wall_fringe

- Save as: `world.unicorn.wall_fringe__A.png` and `world.unicorn.wall_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Rime frost and small ice crystals over rock. A long VERTICAL STRIP that edges the side of a wall face where it meets open air, about 4 times as tall as wide, seen side-on with the open air to the LEFT: its right TWO THIRDS are the dense wall material itself, opaque, which the game sinks into the wall; its left third breaks up into the growth named above. Lit from the upper left. It tiles seamlessly top to bottom. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 301 - world.crystal.ceil_fringe

- Save as: `world.crystal.ceil_fringe__A.png` and `world.crystal.ceil_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Small hanging crystal points, rose-pink and violet, along the underside of dark rock with glowing crystal veins. A long horizontal STRIP that edges the UNDERSIDE of a roof or overhang, about 8 times as wide as tall, seen side-on: its upper TWO THIRDS are the dense roof material itself, opaque, which the game sinks into the roof; its lower third breaks up into what hangs from it, named above, hanging DOWNWARD. Lit from the upper left like the rest of the game. It tiles seamlessly left to right. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 302 - world.crystal.wall_fringe

- Save as: `world.crystal.wall_fringe__A.png` and `world.crystal.wall_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Small crystal outcrops along the rock face. A long VERTICAL STRIP that edges the side of a wall face where it meets open air, about 4 times as tall as wide, seen side-on with the open air to the LEFT: its right TWO THIRDS are the dense wall material itself, opaque, which the game sinks into the wall; its left third breaks up into the growth named above. Lit from the upper left. It tiles seamlessly top to bottom. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 303 - world.hum.ceil_fringe

- Save as: `world.hum.ceil_fringe__A.png` and `world.hum.ceil_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Drips of wax and honey and a few strands of fine silk, along the underside of golden wax comb with small hexagon cells and brass seams, honey shine. A long horizontal STRIP that edges the UNDERSIDE of a roof or overhang, about 8 times as wide as tall, seen side-on: its upper TWO THIRDS are the dense roof material itself, opaque, which the game sinks into the roof; its lower third breaks up into what hangs from it, named above, hanging DOWNWARD. Lit from the upper left like the rest of the game. It tiles seamlessly left to right. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 304 - world.hum.wall_fringe

- Save as: `world.hum.wall_fringe__A.png` and `world.hum.wall_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. A broken edge of wax comb with cells. A long VERTICAL STRIP that edges the side of a wall face where it meets open air, about 4 times as tall as wide, seen side-on with the open air to the LEFT: its right TWO THIRDS are the dense wall material itself, opaque, which the game sinks into the wall; its left third breaks up into the growth named above. Lit from the upper left. It tiles seamlessly top to bottom. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 305 - world.nest.ceil_fringe

- Save as: `world.nest.ceil_fringe__A.png` and `world.nest.ceil_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, very wide (21:9; if not offered, the widest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Violet tendrils and slick drooping membranes, along the underside of ribbed machinery under violet growth and veins. A long horizontal STRIP that edges the UNDERSIDE of a roof or overhang, about 8 times as wide as tall, seen side-on: its upper TWO THIRDS are the dense roof material itself, opaque, which the game sinks into the roof; its lower third breaks up into what hangs from it, named above, hanging DOWNWARD. Lit from the upper left like the rest of the game. It tiles seamlessly left to right. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 306 - world.nest.wall_fringe

- Save as: `world.nest.wall_fringe__A.png` and `world.nest.wall_fringe__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, tall (9:16; if not offered, the tallest there is).**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Violet growth and veins creeping over machinery. A long VERTICAL STRIP that edges the side of a wall face where it meets open air, about 4 times as tall as wide, seen side-on with the open air to the LEFT: its right TWO THIRDS are the dense wall material itself, opaque, which the game sinks into the wall; its left third breaks up into the growth named above. Lit from the upper left. It tiles seamlessly top to bottom. Background ONE flat pure green #00FF00. No straight edges, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 307 - world.meadows.ground_body_2

- Save as: `world.meadows.ground_body_2__A.png` and `world.meadows.ground_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Dark rich soil packed over crushed scrap, small bolts and plate fragments in it, roots and moss threads. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 308 - world.meadows.ground_body_3

- Save as: `world.meadows.ground_body_3__A.png` and `world.meadows.ground_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Dark rich soil packed over crushed scrap, small bolts and plate fragments in it, roots and moss threads. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 309 - world.meadows.wall_body_2

- Save as: `world.meadows.wall_body_2__A.png` and `world.meadows.wall_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Packed earth and stone shot through with cable roots and old pipes. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the cave WALL and ROOF mass of this place, seen flat-on, filling the frame edge to edge and tiling perfectly on all four edges; darker than the ground; no straight lines, no bricks unless named, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 310 - world.conduits.ground_body_2

- Save as: `world.conduits.ground_body_2__A.png` and `world.conduits.ground_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Wet dark stone and concrete worn smooth by water, moss in the hollows, rust stains, puddles. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 311 - world.conduits.ground_body_3

- Save as: `world.conduits.ground_body_3__A.png` and `world.conduits.ground_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Wet dark stone and concrete worn smooth by water, moss in the hollows, rust stains, puddles. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 312 - world.conduits.swamp_body_2

- Save as: `world.conduits.swamp_body_2__A.png` and `world.conduits.swamp_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Dark wet swamp mud over sunken scrap, roots, reed stems. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 313 - world.conduits.swamp_body_3

- Save as: `world.conduits.swamp_body_3__A.png` and `world.conduits.swamp_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Dark wet swamp mud over sunken scrap, roots, reed stems. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 314 - world.conduits.wall_body_2

- Save as: `world.conduits.wall_body_2__A.png` and `world.conduits.wall_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Old wet brick and concrete of a sewer vault, moss and rust streaks, water stains. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the cave WALL and ROOF mass of this place, seen flat-on, filling the frame edge to edge and tiling perfectly on all four edges; darker than the ground; no straight lines, no bricks unless named, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 315 - world.dragon.ground_body_2

- Save as: `world.dragon.ground_body_2__A.png` and `world.dragon.ground_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Black basalt and cooled slag crust, glassy in places, with thin glowing orange ember seams. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 316 - world.dragon.ground_body_3

- Save as: `world.dragon.ground_body_3__A.png` and `world.dragon.ground_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Black basalt and cooled slag crust, glassy in places, with thin glowing orange ember seams. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 317 - world.dragon.wall_body_2

- Save as: `world.dragon.wall_body_2__A.png` and `world.dragon.wall_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Heat-blackened basalt and forge brick with glowing veins. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the cave WALL and ROOF mass of this place, seen flat-on, filling the frame edge to edge and tiling perfectly on all four edges; darker than the ground; no straight lines, no bricks unless named, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 318 - world.unicorn.ground_body_2

- Save as: `world.unicorn.ground_body_2__A.png` and `world.unicorn.ground_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Packed snow over frozen steel, blue shadows, crusted ice. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 319 - world.unicorn.ground_body_3

- Save as: `world.unicorn.ground_body_3__A.png` and `world.unicorn.ground_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Packed snow over frozen steel, blue shadows, crusted ice. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 320 - world.unicorn.wall_body_2

- Save as: `world.unicorn.wall_body_2__A.png` and `world.unicorn.wall_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Blue glacier ice with frozen bubbles and dark rock inside it. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the cave WALL and ROOF mass of this place, seen flat-on, filling the frame edge to edge and tiling perfectly on all four edges; darker than the ground; no straight lines, no bricks unless named, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 321 - world.crystal.ground_body_2

- Save as: `world.crystal.ground_body_2__A.png` and `world.crystal.ground_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Dark grey rock with small rose crystal grains and veins. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 322 - world.crystal.ground_body_3

- Save as: `world.crystal.ground_body_3__A.png` and `world.crystal.ground_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Dark grey rock with small rose crystal grains and veins. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 323 - world.crystal.wall_body_2

- Save as: `world.crystal.wall_body_2__A.png` and `world.crystal.wall_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Dark rock with glowing crystal veins. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the cave WALL and ROOF mass of this place, seen flat-on, filling the frame edge to edge and tiling perfectly on all four edges; darker than the ground; no straight lines, no bricks unless named, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 324 - world.hum.hive_body_2

- Save as: `world.hum.hive_body_2__A.png` and `world.hum.hive_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Golden wax comb with small hexagon cells and brass seams, honey shine. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 325 - world.hum.hive_body_3

- Save as: `world.hum.hive_body_3__A.png` and `world.hum.hive_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Golden wax comb with small hexagon cells and brass seams, honey shine. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 326 - world.hum.leaf_body_2

- Save as: `world.hum.leaf_body_2__A.png` and `world.hum.leaf_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Forest-floor soil with leaf litter of tiny metal leaves, pebbles and roots. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 327 - world.hum.leaf_body_3

- Save as: `world.hum.leaf_body_3__A.png` and `world.hum.leaf_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Forest-floor soil with leaf litter of tiny metal leaves, pebbles and roots. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 328 - world.hum.catacomb_body_2

- Save as: `world.hum.catacomb_body_2__A.png` and `world.hum.catacomb_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Grey papery wasp-nest material in curving layered bands, dry and fragile. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 329 - world.hum.catacomb_body_3

- Save as: `world.hum.catacomb_body_3__A.png` and `world.hum.catacomb_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Grey papery wasp-nest material in curving layered bands, dry and fragile. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 330 - world.hum.sand_body_2

- Save as: `world.hum.sand_body_2__A.png` and `world.hum.sand_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Rusty scrap sand with small gears and chitin shards. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 331 - world.hum.sand_body_3

- Save as: `world.hum.sand_body_3__A.png` and `world.hum.sand_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Rusty scrap sand with small gears and chitin shards. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 332 - world.nest.ground_body_2

- Save as: `world.nest.ground_body_2__A.png` and `world.nest.ground_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Violet flesh-like growth over metal plating, veins, small polyps. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 333 - world.nest.ground_body_3

- Save as: `world.nest.ground_body_3__A.png` and `world.nest.ground_body_3__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Violet flesh-like growth over metal plating, veins, small polyps. This is VARIANT 3 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the GROUND MATERIAL itself, seen flat-on, filling the whole frame edge to edge, tiling perfectly on all four edges; even soft light from the top-left; no horizon, no perspective, no objects standing on it, no grid, no tiles, no straight lines, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 334 - world.nest.wall_body_2

- Save as: `world.nest.wall_body_2__A.png` and `world.nest.wall_body_2__B.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 2 separate images, square.**
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Ribbed machinery under violet growth and veins. This is VARIANT 2 of the same material: identical material, colours, scale and light, a different arrangement of its pieces, so the tiles can alternate with the first one without a visible repeat. A SEAMLESS TILEABLE square texture of the cave WALL and ROOF mass of this place, seen flat-on, filling the frame edge to edge and tiling perfectly on all four edges; darker than the ground; no straight lines, no bricks unless named, no text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

# Part 7 - the enemies' move sheets and the NPCs (152 blocks, 152 pictures)

## 335 - hornback.sheet.hide

- Save as: `hornback.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hornback/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: HORNBACK: a mechanical STAG BEETLE, a heavy armoured front, huge branched mandibles, a glossy dark brown-bronze shell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - tucked tight under its shell, legs pulled in. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) tucked tight under its shell, legs pulled in; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 336 - skipper.sheet.hide

- Save as: `skipper.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/skipper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: SKIPPER: a mechanical CRICKET, long folded jumping hind legs, long antennae, green-bronze plates. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - tucked tight under its shell, legs pulled in. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) tucked tight under its shell, legs pulled in; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 337 - pill.sheet.hide

- Save as: `pill.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pill/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: PILL: a mechanical PILL BUG, a dome of overlapping slate plates, many short legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - tucked tight under its shell, legs pulled in. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) tucked tight under its shell, legs pulled in; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 338 - twigling.sheet.hide

- Save as: `twigling.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/twigling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: TWIGLING: a mechanical STICK INSECT, a long thin twig-like body of bark-brown plates, long thin legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - tucked tight under its shell, legs pulled in. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) tucked tight under its shell, legs pulled in; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 339 - pack_wolf_foe.sheet.walk

- Save as: `pack_wolf_foe.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pack_wolf_foe/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT WOLF of the graphite-and-ivory pack breed: lean, long-legged, armour plates over the shoulders and back, a crest of plates down the neck. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WALK cycle. Frame by frame: 1) near foreleg reaching; 2) near foreleg planting, far hind leg pushing; 3) body passing over; 4) far foreleg lifting; 5) far foreleg reaching; 6) far foreleg planting, near hind leg pushing; 7) body passing over; 8) near foreleg lifting again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 340 - pack_wolf_foe.sheet.atk1

- Save as: `pack_wolf_foe.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pack_wolf_foe/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT WOLF of the graphite-and-ivory pack breed: lean, long-legged, armour plates over the shoulders and back, a crest of plates down the neck. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the lunging bite. Frame by frame: 1) in its ready stance; 2) starting: crouches, weight back, jaws opening - the warning; 3) the wind-up held: crouches, weight back, jaws opening - the warning; 4) launching: lunges forward and bites; 5) the strike at full reach: lunges forward and bites; 6) follow-through: lands, shakes its head; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 341 - pack_wolf_foe.sheet.hurt

- Save as: `pack_wolf_foe.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pack_wolf_foe/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT WOLF of the graphite-and-ivory pack breed: lean, long-legged, armour plates over the shoulders and back, a crest of plates down the neck. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 342 - pack_wolf_foe.sheet.end

- Save as: `pack_wolf_foe.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pack_wolf_foe/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT WOLF of the graphite-and-ivory pack breed: lean, long-legged, armour plates over the shoulders and back, a crest of plates down the neck. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 343 - pack_wolf_foe.sheet.hide

- Save as: `pack_wolf_foe.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pack_wolf_foe/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT WOLF of the graphite-and-ivory pack breed: lean, long-legged, armour plates over the shoulders and back, a crest of plates down the neck. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - crouched low, head tucked behind its shoulder plates. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) crouched low, head tucked behind its shoulder plates; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 344 - pack_wolf_foe.sheet.idle

- Save as: `pack_wolf_foe.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/pack_wolf_foe/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT WOLF of the graphite-and-ivory pack breed: lean, long-legged, armour plates over the shoulders and back, a crest of plates down the neck. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 345 - flier.sheet.walk

- Save as: `flier.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/flier/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small ROBOT EAGLE of TALONHOST's flock: steel feather-plates, hooked beak, strong talons. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - FLIGHT cycle. Frame by frame: 1) wings high; 2) wings sweeping down; 3) wings level; 4) wings low, body lifted; 5) wings folding at the bottom; 6) wings rising; 7) wings half up; 8) wings high again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 346 - flier.sheet.atk1

- Save as: `flier.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/flier/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small ROBOT EAGLE of TALONHOST's flock: steel feather-plates, hooked beak, strong talons. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the dive. Frame by frame: 1) in its ready stance; 2) starting: rises and folds its wings - the warning; 3) the wind-up held: rises and folds its wings - the warning; 4) launching: dives with talons forward; 5) the strike at full reach: dives with talons forward; 6) follow-through: pulls up, wings beating; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 347 - flier.sheet.hurt

- Save as: `flier.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/flier/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small ROBOT EAGLE of TALONHOST's flock: steel feather-plates, hooked beak, strong talons. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 348 - flier.sheet.end

- Save as: `flier.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/flier/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small ROBOT EAGLE of TALONHOST's flock: steel feather-plates, hooked beak, strong talons. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 349 - flier.sheet.hide

- Save as: `flier.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/flier/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small ROBOT EAGLE of TALONHOST's flock: steel feather-plates, hooked beak, strong talons. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - wings folded forward like a shield. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) wings folded forward like a shield; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 350 - flier.sheet.idle

- Save as: `flier.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/flier/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small ROBOT EAGLE of TALONHOST's flock: steel feather-plates, hooked beak, strong talons. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 351 - turret.sheet.walk

- Save as: `turret.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/turret/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A bolted cannon TURRET emplacement: a squat armoured base, a rotating head with one barrel, purple coils around the breech. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WORKING CYCLE, the machine running. Frame by frame: 1) at rest, parts still; 2) its parts beginning to turn; 3) turning; 4) at full run; 5) a pulse of its lights; 6) turning; 7) slowing; 8) at rest again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 352 - turret.sheet.atk1

- Save as: `turret.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/turret/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A bolted cannon TURRET emplacement: a squat armoured base, a rotating head with one barrel, purple coils around the breech. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - its attack. Frame by frame: 1) in its ready stance; 2) starting: its lights brightening, parts winding up - the warning; 3) the wind-up held: its lights brightening, parts winding up - the warning; 4) launching: fires or slams at full power; 5) the strike at full reach: fires or slams at full power; 6) follow-through: vents and winds down; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 353 - turret.sheet.hurt

- Save as: `turret.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/turret/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A bolted cannon TURRET emplacement: a squat armoured base, a rotating head with one barrel, purple coils around the breech. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 354 - turret.sheet.end

- Save as: `turret.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/turret/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A bolted cannon TURRET emplacement: a squat armoured base, a rotating head with one barrel, purple coils around the breech. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 355 - turret.sheet.hide

- Save as: `turret.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/turret/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A bolted cannon TURRET emplacement: a squat armoured base, a rotating head with one barrel, purple coils around the breech. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - shutters closed, parts locked. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) shutters closed, parts locked; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 356 - turret.sheet.idle

- Save as: `turret.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/turret/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A bolted cannon TURRET emplacement: a squat armoured base, a rotating head with one barrel, purple coils around the breech. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 357 - breaker.sheet.walk

- Save as: `breaker.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/breaker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE BREAKER: a squat electrical breaker drum bolted to a conduit rail, cooling fins on top. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WORKING CYCLE, the machine running. Frame by frame: 1) at rest, parts still; 2) its parts beginning to turn; 3) turning; 4) at full run; 5) a pulse of its lights; 6) turning; 7) slowing; 8) at rest again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 358 - breaker.sheet.atk1

- Save as: `breaker.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/breaker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE BREAKER: a squat electrical breaker drum bolted to a conduit rail, cooling fins on top. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - its attack. Frame by frame: 1) in its ready stance; 2) starting: its lights brightening, parts winding up - the warning; 3) the wind-up held: its lights brightening, parts winding up - the warning; 4) launching: fires or slams at full power; 5) the strike at full reach: fires or slams at full power; 6) follow-through: vents and winds down; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 359 - breaker.sheet.hurt

- Save as: `breaker.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/breaker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE BREAKER: a squat electrical breaker drum bolted to a conduit rail, cooling fins on top. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 360 - breaker.sheet.end

- Save as: `breaker.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/breaker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE BREAKER: a squat electrical breaker drum bolted to a conduit rail, cooling fins on top. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 361 - breaker.sheet.hide

- Save as: `breaker.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/breaker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE BREAKER: a squat electrical breaker drum bolted to a conduit rail, cooling fins on top. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - shutters closed, parts locked. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) shutters closed, parts locked; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 362 - breaker.sheet.idle

- Save as: `breaker.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/breaker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE BREAKER: a squat electrical breaker drum bolted to a conduit rail, cooling fins on top. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 363 - cheetah.sheet.walk

- Save as: `cheetah.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cheetah/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT CHEETAH: lean, long-legged, brushed gold and tan plates with a dark spine, a long balancing tail. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WALK cycle. Frame by frame: 1) near foreleg reaching; 2) near foreleg planting, far hind leg pushing; 3) body passing over; 4) far foreleg lifting; 5) far foreleg reaching; 6) far foreleg planting, near hind leg pushing; 7) body passing over; 8) near foreleg lifting again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 364 - cheetah.sheet.atk1

- Save as: `cheetah.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cheetah/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT CHEETAH: lean, long-legged, brushed gold and tan plates with a dark spine, a long balancing tail. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the lunging bite. Frame by frame: 1) in its ready stance; 2) starting: crouches, weight back, jaws opening - the warning; 3) the wind-up held: crouches, weight back, jaws opening - the warning; 4) launching: lunges forward and bites; 5) the strike at full reach: lunges forward and bites; 6) follow-through: lands, shakes its head; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 365 - cheetah.sheet.hurt

- Save as: `cheetah.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cheetah/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT CHEETAH: lean, long-legged, brushed gold and tan plates with a dark spine, a long balancing tail. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 366 - cheetah.sheet.end

- Save as: `cheetah.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cheetah/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT CHEETAH: lean, long-legged, brushed gold and tan plates with a dark spine, a long balancing tail. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 367 - cheetah.sheet.hide

- Save as: `cheetah.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cheetah/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT CHEETAH: lean, long-legged, brushed gold and tan plates with a dark spine, a long balancing tail. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - crouched low, head tucked behind its shoulder plates. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) crouched low, head tucked behind its shoulder plates; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 368 - cheetah.sheet.idle

- Save as: `cheetah.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/cheetah/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT CHEETAH: lean, long-legged, brushed gold and tan plates with a dark spine, a long balancing tail. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 369 - kiln.sheet.walk

- Save as: `kiln.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/kiln/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE KILN VENT: a squat iron casting pot plumbed into the floor, a heavy lid. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WORKING CYCLE, the machine running. Frame by frame: 1) at rest, parts still; 2) its parts beginning to turn; 3) turning; 4) at full run; 5) a pulse of its lights; 6) turning; 7) slowing; 8) at rest again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 370 - kiln.sheet.atk1

- Save as: `kiln.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/kiln/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE KILN VENT: a squat iron casting pot plumbed into the floor, a heavy lid. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - its attack. Frame by frame: 1) in its ready stance; 2) starting: its lights brightening, parts winding up - the warning; 3) the wind-up held: its lights brightening, parts winding up - the warning; 4) launching: fires or slams at full power; 5) the strike at full reach: fires or slams at full power; 6) follow-through: vents and winds down; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 371 - kiln.sheet.hurt

- Save as: `kiln.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/kiln/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE KILN VENT: a squat iron casting pot plumbed into the floor, a heavy lid. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 372 - kiln.sheet.end

- Save as: `kiln.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/kiln/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE KILN VENT: a squat iron casting pot plumbed into the floor, a heavy lid. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 373 - kiln.sheet.hide

- Save as: `kiln.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/kiln/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE KILN VENT: a squat iron casting pot plumbed into the floor, a heavy lid. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - shutters closed, parts locked. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) shutters closed, parts locked; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 374 - kiln.sheet.idle

- Save as: `kiln.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/kiln/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE KILN VENT: a squat iron casting pot plumbed into the floor, a heavy lid. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 375 - blob.sheet.walk

- Save as: `blob.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/blob/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SLAG CRAWLER: a mound of cooling molten slag with a red-hot core, walking on many stubby stone legs like a crab. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WORKING CYCLE, the machine running. Frame by frame: 1) at rest, parts still; 2) its parts beginning to turn; 3) turning; 4) at full run; 5) a pulse of its lights; 6) turning; 7) slowing; 8) at rest again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 376 - blob.sheet.atk1

- Save as: `blob.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/blob/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SLAG CRAWLER: a mound of cooling molten slag with a red-hot core, walking on many stubby stone legs like a crab. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - its attack. Frame by frame: 1) in its ready stance; 2) starting: its lights brightening, parts winding up - the warning; 3) the wind-up held: its lights brightening, parts winding up - the warning; 4) launching: fires or slams at full power; 5) the strike at full reach: fires or slams at full power; 6) follow-through: vents and winds down; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 377 - blob.sheet.hurt

- Save as: `blob.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/blob/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SLAG CRAWLER: a mound of cooling molten slag with a red-hot core, walking on many stubby stone legs like a crab. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 378 - blob.sheet.end

- Save as: `blob.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/blob/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SLAG CRAWLER: a mound of cooling molten slag with a red-hot core, walking on many stubby stone legs like a crab. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 379 - blob.sheet.hide

- Save as: `blob.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/blob/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SLAG CRAWLER: a mound of cooling molten slag with a red-hot core, walking on many stubby stone legs like a crab. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - shutters closed, parts locked. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) shutters closed, parts locked; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 380 - blob.sheet.idle

- Save as: `blob.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/blob/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SLAG CRAWLER: a mound of cooling molten slag with a red-hot core, walking on many stubby stone legs like a crab. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 381 - guard.sheet.walk

- Save as: `guard.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/guard/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SHIELD-WALKER: a squat two-legged riot mech behind a tall riveted steel door-shield with hazard stripes and a red sensor slit. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WALK cycle. Frame by frame: 1) near foot reaching; 2) near foot planting; 3) weight passing over it; 4) far foot lifting; 5) far foot reaching; 6) far foot planting; 7) weight passing over it; 8) near foot lifting again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 382 - guard.sheet.atk1

- Save as: `guard.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/guard/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SHIELD-WALKER: a squat two-legged riot mech behind a tall riveted steel door-shield with hazard stripes and a red sensor slit. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the heavy strike. Frame by frame: 1) in its ready stance; 2) starting: draws its arm back high - the warning; 3) the wind-up held: draws its arm back high - the warning; 4) launching: steps in and strikes down; 5) the strike at full reach: steps in and strikes down; 6) follow-through: pulls back to its stance; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 383 - guard.sheet.hurt

- Save as: `guard.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/guard/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SHIELD-WALKER: a squat two-legged riot mech behind a tall riveted steel door-shield with hazard stripes and a red sensor slit. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 384 - guard.sheet.end

- Save as: `guard.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/guard/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SHIELD-WALKER: a squat two-legged riot mech behind a tall riveted steel door-shield with hazard stripes and a red sensor slit. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 385 - guard.sheet.hide

- Save as: `guard.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/guard/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SHIELD-WALKER: a squat two-legged riot mech behind a tall riveted steel door-shield with hazard stripes and a red sensor slit. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - braced behind its raised arm plates. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) braced behind its raised arm plates; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 386 - guard.sheet.idle

- Save as: `guard.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/guard/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A SHIELD-WALKER: a squat two-legged riot mech behind a tall riveted steel door-shield with hazard stripes and a red sensor slit. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 387 - rime.sheet.walk

- Save as: `rime.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/rime/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE RIME COIL: a waisted condenser bobbin bolted to the floor, frosted. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WORKING CYCLE, the machine running. Frame by frame: 1) at rest, parts still; 2) its parts beginning to turn; 3) turning; 4) at full run; 5) a pulse of its lights; 6) turning; 7) slowing; 8) at rest again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 388 - rime.sheet.atk1

- Save as: `rime.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/rime/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE RIME COIL: a waisted condenser bobbin bolted to the floor, frosted. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - its attack. Frame by frame: 1) in its ready stance; 2) starting: its lights brightening, parts winding up - the warning; 3) the wind-up held: its lights brightening, parts winding up - the warning; 4) launching: fires or slams at full power; 5) the strike at full reach: fires or slams at full power; 6) follow-through: vents and winds down; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 389 - rime.sheet.hurt

- Save as: `rime.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/rime/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE RIME COIL: a waisted condenser bobbin bolted to the floor, frosted. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 390 - rime.sheet.end

- Save as: `rime.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/rime/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE RIME COIL: a waisted condenser bobbin bolted to the floor, frosted. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 391 - rime.sheet.hide

- Save as: `rime.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/rime/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE RIME COIL: a waisted condenser bobbin bolted to the floor, frosted. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - shutters closed, parts locked. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) shutters closed, parts locked; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 392 - rime.sheet.idle

- Save as: `rime.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/rime/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE RIME COIL: a waisted condenser bobbin bolted to the floor, frosted. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 393 - bat.sheet.walk

- Save as: `bat.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/bat/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT BAT: a riveted gunmetal barrel body, one amber optic, leathery metal wings. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - FLIGHT cycle. Frame by frame: 1) wings high; 2) wings sweeping down; 3) wings level; 4) wings low, body lifted; 5) wings folding at the bottom; 6) wings rising; 7) wings half up; 8) wings high again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 394 - bat.sheet.atk1

- Save as: `bat.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/bat/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT BAT: a riveted gunmetal barrel body, one amber optic, leathery metal wings. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the dive. Frame by frame: 1) in its ready stance; 2) starting: rises and folds its wings - the warning; 3) the wind-up held: rises and folds its wings - the warning; 4) launching: dives with talons forward; 5) the strike at full reach: dives with talons forward; 6) follow-through: pulls up, wings beating; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 395 - bat.sheet.hurt

- Save as: `bat.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/bat/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT BAT: a riveted gunmetal barrel body, one amber optic, leathery metal wings. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 396 - bat.sheet.end

- Save as: `bat.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/bat/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT BAT: a riveted gunmetal barrel body, one amber optic, leathery metal wings. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 397 - bat.sheet.hide

- Save as: `bat.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/bat/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT BAT: a riveted gunmetal barrel body, one amber optic, leathery metal wings. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - wings wrapped round its body. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) wings wrapped round its body; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 398 - bat.sheet.idle

- Save as: `bat.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/bat/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A ROBOT BAT: a riveted gunmetal barrel body, one amber optic, leathery metal wings. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 399 - worker.sheet.walk

- Save as: `worker.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/worker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical HONEYBEE: graphite and honey-ochre banded abdomen, a fuzzy-looking thorax of fine brass bristles, wings of opaque smoky-amber membrane in bronze frames, six legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on six legs. Frame by frame: 1) three legs reaching; 2) body sliding forward; 3) the other three legs reaching; 4) body sliding forward; 5) three legs reaching; 6) body sliding forward; 7) the other three reaching; 8) body sliding forward. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 400 - worker.sheet.atk1

- Save as: `worker.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/worker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical HONEYBEE: graphite and honey-ochre banded abdomen, a fuzzy-looking thorax of fine brass bristles, wings of opaque smoky-amber membrane in bronze frames, six legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the charge and sting. Frame by frame: 1) in its ready stance; 2) starting: rears back, abdomen curling - the warning; 3) the wind-up held: rears back, abdomen curling - the warning; 4) launching: darts forward and stabs; 5) the strike at full reach: darts forward and stabs; 6) follow-through: backs off, wings or legs settling; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 401 - worker.sheet.hurt

- Save as: `worker.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/worker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical HONEYBEE: graphite and honey-ochre banded abdomen, a fuzzy-looking thorax of fine brass bristles, wings of opaque smoky-amber membrane in bronze frames, six legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 402 - worker.sheet.end

- Save as: `worker.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/worker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical HONEYBEE: graphite and honey-ochre banded abdomen, a fuzzy-looking thorax of fine brass bristles, wings of opaque smoky-amber membrane in bronze frames, six legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 403 - worker.sheet.hide

- Save as: `worker.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/worker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical HONEYBEE: graphite and honey-ochre banded abdomen, a fuzzy-looking thorax of fine brass bristles, wings of opaque smoky-amber membrane in bronze frames, six legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - tucked tight under its shell, legs pulled in. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) tucked tight under its shell, legs pulled in; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 404 - worker.sheet.idle

- Save as: `worker.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/worker/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical HONEYBEE: graphite and honey-ochre banded abdomen, a fuzzy-looking thorax of fine brass bristles, wings of opaque smoky-amber membrane in bronze frames, six legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 405 - lancer.sheet.walk

- Save as: `lancer.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/lancer/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A slim mechanical WASP: long narrow body with a thin waist, yellow-ochre and black bands, opaque wings, a long straight sting. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on six legs. Frame by frame: 1) three legs reaching; 2) body sliding forward; 3) the other three legs reaching; 4) body sliding forward; 5) three legs reaching; 6) body sliding forward; 7) the other three reaching; 8) body sliding forward. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 406 - lancer.sheet.atk1

- Save as: `lancer.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/lancer/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A slim mechanical WASP: long narrow body with a thin waist, yellow-ochre and black bands, opaque wings, a long straight sting. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the charge and sting. Frame by frame: 1) in its ready stance; 2) starting: rears back, abdomen curling - the warning; 3) the wind-up held: rears back, abdomen curling - the warning; 4) launching: darts forward and stabs; 5) the strike at full reach: darts forward and stabs; 6) follow-through: backs off, wings or legs settling; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 407 - lancer.sheet.hurt

- Save as: `lancer.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/lancer/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A slim mechanical WASP: long narrow body with a thin waist, yellow-ochre and black bands, opaque wings, a long straight sting. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 408 - lancer.sheet.end

- Save as: `lancer.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/lancer/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A slim mechanical WASP: long narrow body with a thin waist, yellow-ochre and black bands, opaque wings, a long straight sting. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 409 - lancer.sheet.hide

- Save as: `lancer.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/lancer/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A slim mechanical WASP: long narrow body with a thin waist, yellow-ochre and black bands, opaque wings, a long straight sting. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - tucked tight under its shell, legs pulled in. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) tucked tight under its shell, legs pulled in; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 410 - lancer.sheet.idle

- Save as: `lancer.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/lancer/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A slim mechanical WASP: long narrow body with a thin waist, yellow-ochre and black bands, opaque wings, a long straight sting. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 411 - grub.sheet.walk

- Save as: `grub.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/grub/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical bee LARVA: pale ivory segmented plates curled in a C, a small mouth plate at the front, lying in a hexagonal wax cell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - CRAWL, its body in waves. Frame by frame: 1) body in an S; 2) the wave travelling back; 3) head sliding forward; 4) the S reversed; 5) the wave travelling back; 6) head sliding forward; 7) body in an S; 8) the wave travelling back. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 412 - grub.sheet.atk1

- Save as: `grub.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/grub/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical bee LARVA: pale ivory segmented plates curled in a C, a small mouth plate at the front, lying in a hexagonal wax cell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the strike. Frame by frame: 1) in its ready stance; 2) starting: coils back, head raised - the warning; 3) the wind-up held: coils back, head raised - the warning; 4) launching: shoots its head forward; 5) the strike at full reach: shoots its head forward; 6) follow-through: recoils into its S; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 413 - grub.sheet.hurt

- Save as: `grub.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/grub/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical bee LARVA: pale ivory segmented plates curled in a C, a small mouth plate at the front, lying in a hexagonal wax cell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 414 - grub.sheet.end

- Save as: `grub.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/grub/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical bee LARVA: pale ivory segmented plates curled in a C, a small mouth plate at the front, lying in a hexagonal wax cell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 415 - grub.sheet.hide

- Save as: `grub.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/grub/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical bee LARVA: pale ivory segmented plates curled in a C, a small mouth plate at the front, lying in a hexagonal wax cell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - coiled tight, head hidden in the coil. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) coiled tight, head hidden in the coil; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 416 - grub.sheet.idle

- Save as: `grub.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/grub/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical bee LARVA: pale ivory segmented plates curled in a C, a small mouth plate at the front, lying in a hexagonal wax cell. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 417 - nurse.sheet.walk

- Save as: `nurse.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/nurse/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A rounder, softer mechanical NURSE BEE: honey and ivory plates, opaque wings, carrying a small wax pot in its front legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on six legs. Frame by frame: 1) three legs reaching; 2) body sliding forward; 3) the other three legs reaching; 4) body sliding forward; 5) three legs reaching; 6) body sliding forward; 7) the other three reaching; 8) body sliding forward. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 418 - nurse.sheet.atk1

- Save as: `nurse.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/nurse/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A rounder, softer mechanical NURSE BEE: honey and ivory plates, opaque wings, carrying a small wax pot in its front legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the charge and sting. Frame by frame: 1) in its ready stance; 2) starting: rears back, abdomen curling - the warning; 3) the wind-up held: rears back, abdomen curling - the warning; 4) launching: darts forward and stabs; 5) the strike at full reach: darts forward and stabs; 6) follow-through: backs off, wings or legs settling; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 419 - nurse.sheet.hurt

- Save as: `nurse.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/nurse/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A rounder, softer mechanical NURSE BEE: honey and ivory plates, opaque wings, carrying a small wax pot in its front legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 420 - nurse.sheet.end

- Save as: `nurse.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/nurse/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A rounder, softer mechanical NURSE BEE: honey and ivory plates, opaque wings, carrying a small wax pot in its front legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 421 - nurse.sheet.hide

- Save as: `nurse.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/nurse/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A rounder, softer mechanical NURSE BEE: honey and ivory plates, opaque wings, carrying a small wax pot in its front legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - tucked tight under its shell, legs pulled in. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) tucked tight under its shell, legs pulled in; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 422 - nurse.sheet.idle

- Save as: `nurse.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/nurse/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A rounder, softer mechanical NURSE BEE: honey and ivory plates, opaque wings, carrying a small wax pot in its front legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 423 - dangler.sheet.walk

- Save as: `dangler.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/dangler/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical SPIDER: black and ivory plates, a round abdomen, eight jointed legs, fangs; the body is real-spider anatomy, two body parts, legs from the front part only. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on eight legs. Frame by frame: 1) front pairs reaching; 2) body gliding forward; 3) rear pairs gathering; 4) body gliding; 5) front pairs reaching; 6) body gliding; 7) rear pairs gathering; 8) body gliding. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 424 - dangler.sheet.atk1

- Save as: `dangler.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/dangler/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical SPIDER: black and ivory plates, a round abdomen, eight jointed legs, fangs; the body is real-spider anatomy, two body parts, legs from the front part only. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the pounce and bite. Frame by frame: 1) in its ready stance; 2) starting: lowers its body, front legs raised - the warning; 3) the wind-up held: lowers its body, front legs raised - the warning; 4) launching: pounces, fangs forward; 5) the strike at full reach: pounces, fangs forward; 6) follow-through: lands and resets its legs; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 425 - dangler.sheet.hurt

- Save as: `dangler.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/dangler/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical SPIDER: black and ivory plates, a round abdomen, eight jointed legs, fangs; the body is real-spider anatomy, two body parts, legs from the front part only. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 426 - dangler.sheet.end

- Save as: `dangler.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/dangler/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical SPIDER: black and ivory plates, a round abdomen, eight jointed legs, fangs; the body is real-spider anatomy, two body parts, legs from the front part only. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 427 - dangler.sheet.hide

- Save as: `dangler.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/dangler/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical SPIDER: black and ivory plates, a round abdomen, eight jointed legs, fangs; the body is real-spider anatomy, two body parts, legs from the front part only. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - legs drawn in over its body like a cage. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) legs drawn in over its body like a cage; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 428 - dangler.sheet.idle

- Save as: `dangler.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/dangler/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical SPIDER: black and ivory plates, a round abdomen, eight jointed legs, fangs; the body is real-spider anatomy, two body parts, legs from the front part only. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 429 - spiderling.sheet.walk

- Save as: `spiderling.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/spiderling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical SPIDERLING: black and ivory plates, low to the ground on eight legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on eight legs. Frame by frame: 1) front pairs reaching; 2) body gliding forward; 3) rear pairs gathering; 4) body gliding; 5) front pairs reaching; 6) body gliding; 7) rear pairs gathering; 8) body gliding. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 430 - spiderling.sheet.atk1

- Save as: `spiderling.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/spiderling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical SPIDERLING: black and ivory plates, low to the ground on eight legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the pounce and bite. Frame by frame: 1) in its ready stance; 2) starting: lowers its body, front legs raised - the warning; 3) the wind-up held: lowers its body, front legs raised - the warning; 4) launching: pounces, fangs forward; 5) the strike at full reach: pounces, fangs forward; 6) follow-through: lands and resets its legs; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 431 - spiderling.sheet.hurt

- Save as: `spiderling.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/spiderling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical SPIDERLING: black and ivory plates, low to the ground on eight legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 432 - spiderling.sheet.end

- Save as: `spiderling.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/spiderling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical SPIDERLING: black and ivory plates, low to the ground on eight legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 433 - spiderling.sheet.hide

- Save as: `spiderling.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/spiderling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical SPIDERLING: black and ivory plates, low to the ground on eight legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - legs drawn in over its body like a cage. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) legs drawn in over its body like a cage; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 434 - spiderling.sheet.idle

- Save as: `spiderling.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/spiderling/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A small mechanical SPIDERLING: black and ivory plates, low to the ground on eight legs. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 435 - jumper.sheet.walk

- Save as: `jumper.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/jumper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical JUMPING SPIDER: compact and stocky, a big squarish head-body with two huge forward-facing round eye-lenses and smaller eyes beside them, short strong legs, the front pair thicker, a fuzzy-looking coat of fine dark bristle-plates with pale bands, a rounded abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on eight legs. Frame by frame: 1) front pairs reaching; 2) body gliding forward; 3) rear pairs gathering; 4) body gliding; 5) front pairs reaching; 6) body gliding; 7) rear pairs gathering; 8) body gliding. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 436 - jumper.sheet.atk1

- Save as: `jumper.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/jumper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical JUMPING SPIDER: compact and stocky, a big squarish head-body with two huge forward-facing round eye-lenses and smaller eyes beside them, short strong legs, the front pair thicker, a fuzzy-looking coat of fine dark bristle-plates with pale bands, a rounded abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the pounce and bite. Frame by frame: 1) in its ready stance; 2) starting: lowers its body, front legs raised - the warning; 3) the wind-up held: lowers its body, front legs raised - the warning; 4) launching: pounces, fangs forward; 5) the strike at full reach: pounces, fangs forward; 6) follow-through: lands and resets its legs; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 437 - jumper.sheet.hurt

- Save as: `jumper.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/jumper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical JUMPING SPIDER: compact and stocky, a big squarish head-body with two huge forward-facing round eye-lenses and smaller eyes beside them, short strong legs, the front pair thicker, a fuzzy-looking coat of fine dark bristle-plates with pale bands, a rounded abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 438 - jumper.sheet.end

- Save as: `jumper.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/jumper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical JUMPING SPIDER: compact and stocky, a big squarish head-body with two huge forward-facing round eye-lenses and smaller eyes beside them, short strong legs, the front pair thicker, a fuzzy-looking coat of fine dark bristle-plates with pale bands, a rounded abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 439 - jumper.sheet.hide

- Save as: `jumper.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/jumper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical JUMPING SPIDER: compact and stocky, a big squarish head-body with two huge forward-facing round eye-lenses and smaller eyes beside them, short strong legs, the front pair thicker, a fuzzy-looking coat of fine dark bristle-plates with pale bands, a rounded abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - legs drawn in over its body like a cage. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) legs drawn in over its body like a cage; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 440 - jumper.sheet.idle

- Save as: `jumper.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/jumper/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical JUMPING SPIDER: compact and stocky, a big squarish head-body with two huge forward-facing round eye-lenses and smaller eyes beside them, short strong legs, the front pair thicker, a fuzzy-looking coat of fine dark bristle-plates with pale bands, a rounded abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 441 - trapdoor.sheet.walk

- Save as: `trapdoor.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/trapdoor/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical TRAPDOOR SPIDER: heavy, glossy dark brown-black plates, thick legs, big downward fangs, a stout abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on eight legs. Frame by frame: 1) front pairs reaching; 2) body gliding forward; 3) rear pairs gathering; 4) body gliding; 5) front pairs reaching; 6) body gliding; 7) rear pairs gathering; 8) body gliding. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 442 - trapdoor.sheet.atk1

- Save as: `trapdoor.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/trapdoor/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical TRAPDOOR SPIDER: heavy, glossy dark brown-black plates, thick legs, big downward fangs, a stout abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the pounce and bite. Frame by frame: 1) in its ready stance; 2) starting: lowers its body, front legs raised - the warning; 3) the wind-up held: lowers its body, front legs raised - the warning; 4) launching: pounces, fangs forward; 5) the strike at full reach: pounces, fangs forward; 6) follow-through: lands and resets its legs; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 443 - trapdoor.sheet.hurt

- Save as: `trapdoor.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/trapdoor/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical TRAPDOOR SPIDER: heavy, glossy dark brown-black plates, thick legs, big downward fangs, a stout abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 444 - trapdoor.sheet.end

- Save as: `trapdoor.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/trapdoor/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical TRAPDOOR SPIDER: heavy, glossy dark brown-black plates, thick legs, big downward fangs, a stout abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 445 - trapdoor.sheet.hide

- Save as: `trapdoor.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/trapdoor/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical TRAPDOOR SPIDER: heavy, glossy dark brown-black plates, thick legs, big downward fangs, a stout abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - legs drawn in over its body like a cage. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) legs drawn in over its body like a cage; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 446 - trapdoor.sheet.idle

- Save as: `trapdoor.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/trapdoor/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical TRAPDOOR SPIDER: heavy, glossy dark brown-black plates, thick legs, big downward fangs, a stout abdomen; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 447 - weaver.sheet.walk

- Save as: `weaver.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/weaver/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ORB-WEAVER spider: a large bulbous abdomen patterned in pale ochre and dark bands, long thin banded legs, a small head-body; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on eight legs. Frame by frame: 1) front pairs reaching; 2) body gliding forward; 3) rear pairs gathering; 4) body gliding; 5) front pairs reaching; 6) body gliding; 7) rear pairs gathering; 8) body gliding. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 448 - weaver.sheet.atk1

- Save as: `weaver.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/weaver/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ORB-WEAVER spider: a large bulbous abdomen patterned in pale ochre and dark bands, long thin banded legs, a small head-body; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the pounce and bite. Frame by frame: 1) in its ready stance; 2) starting: lowers its body, front legs raised - the warning; 3) the wind-up held: lowers its body, front legs raised - the warning; 4) launching: pounces, fangs forward; 5) the strike at full reach: pounces, fangs forward; 6) follow-through: lands and resets its legs; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 449 - weaver.sheet.hurt

- Save as: `weaver.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/weaver/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ORB-WEAVER spider: a large bulbous abdomen patterned in pale ochre and dark bands, long thin banded legs, a small head-body; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 450 - weaver.sheet.end

- Save as: `weaver.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/weaver/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ORB-WEAVER spider: a large bulbous abdomen patterned in pale ochre and dark bands, long thin banded legs, a small head-body; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 451 - weaver.sheet.hide

- Save as: `weaver.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/weaver/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ORB-WEAVER spider: a large bulbous abdomen patterned in pale ochre and dark bands, long thin banded legs, a small head-body; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - legs drawn in over its body like a cage. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) legs drawn in over its body like a cage; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 452 - weaver.sheet.idle

- Save as: `weaver.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/weaver/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical ORB-WEAVER spider: a large bulbous abdomen patterned in pale ochre and dark bands, long thin banded legs, a small head-body; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 453 - huntsman.sheet.walk

- Save as: `huntsman.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/huntsman/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical HUNTSMAN spider: flat and very wide, long crab-like legs spread sideways, mottled grey-brown plates, fast and low; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - SCUTTLE on eight legs. Frame by frame: 1) front pairs reaching; 2) body gliding forward; 3) rear pairs gathering; 4) body gliding; 5) front pairs reaching; 6) body gliding; 7) rear pairs gathering; 8) body gliding. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 454 - huntsman.sheet.atk1

- Save as: `huntsman.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/huntsman/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical HUNTSMAN spider: flat and very wide, long crab-like legs spread sideways, mottled grey-brown plates, fast and low; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - the pounce and bite. Frame by frame: 1) in its ready stance; 2) starting: lowers its body, front legs raised - the warning; 3) the wind-up held: lowers its body, front legs raised - the warning; 4) launching: pounces, fangs forward; 5) the strike at full reach: pounces, fangs forward; 6) follow-through: lands and resets its legs; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 455 - huntsman.sheet.hurt

- Save as: `huntsman.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/huntsman/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical HUNTSMAN spider: flat and very wide, long crab-like legs spread sideways, mottled grey-brown plates, fast and low; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 456 - huntsman.sheet.end

- Save as: `huntsman.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/huntsman/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical HUNTSMAN spider: flat and very wide, long crab-like legs spread sideways, mottled grey-brown plates, fast and low; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 457 - huntsman.sheet.hide

- Save as: `huntsman.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/huntsman/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical HUNTSMAN spider: flat and very wide, long crab-like legs spread sideways, mottled grey-brown plates, fast and low; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - legs drawn in over its body like a cage. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) legs drawn in over its body like a cage; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 458 - huntsman.sheet.idle

- Save as: `huntsman.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/huntsman/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: A mechanical HUNTSMAN spider: flat and very wide, long crab-like legs spread sideways, mottled grey-brown plates, fast and low; true spider anatomy, eight legs from the front body part. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 459 - snare.sheet.walk

- Save as: `snare.sheet.walk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/snare/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE NEST SNARE: a thorned polyp of machine and flesh rooted to the ground, tendrils. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - WORKING CYCLE, the machine running. Frame by frame: 1) at rest, parts still; 2) its parts beginning to turn; 3) turning; 4) at full run; 5) a pulse of its lights; 6) turning; 7) slowing; 8) at rest again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 460 - snare.sheet.atk1

- Save as: `snare.sheet.atk1__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/snare/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE NEST SNARE: a thorned polyp of machine and flesh rooted to the ground, tendrils. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - ATTACK - its attack. Frame by frame: 1) in its ready stance; 2) starting: its lights brightening, parts winding up - the warning; 3) the wind-up held: its lights brightening, parts winding up - the warning; 4) launching: fires or slams at full power; 5) the strike at full reach: fires or slams at full power; 6) follow-through: vents and winds down; 7) recovering; 8) ready again. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 461 - snare.sheet.hurt

- Save as: `snare.sheet.hurt__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/snare/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE NEST SNARE: a thorned polyp of machine and flesh rooted to the ground, tendrils. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - HURT and STUNNED. Frame by frame: 1) hit, recoiling; 2) knocked back; 3) a plate jarred loose; 4) stunned, swaying, lights flickering; 5) swaying the other way; 6) drooping; 7) shaking it off; 8) ready, angry. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 462 - snare.sheet.end

- Save as: `snare.sheet.end__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/snare/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE NEST SNARE: a thorned polyp of machine and flesh rooted to the ground, tendrils. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - DEFEATED - it breaks and falls. Frame by frame: 1) hit hard; 2) staggering; 3) buckling; 4) falling; 5) plates cracking; 6) a last twitch; 7) its lights fading; 8) still, broken. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 463 - snare.sheet.hide

- Save as: `snare.sheet.hide__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/snare/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE NEST SNARE: a thorned polyp of machine and flesh rooted to the ground, tendrils. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - GUARDING - shutters closed, parts locked. Frame by frame: 1) in its ready stance; 2) pulling back; 3) closing up; 4) shutters closed, parts locked; 5) holding, watching; 6) holding; 7) opening up again; 8) ready. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 464 - snare.sheet.idle

- Save as: `snare.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/snare/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE NEST SNARE: a thorned polyp of machine and flesh rooted to the ground, tendrils. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small twitch; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 465 - ratchet.sheet.idle

- Save as: `ratchet.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/ratchet/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: RATCHET the tinker: an old, heavy, rusty humanoid robot smith twice the hero's size, broad shoulders, thick hands, a marble-stone necklace. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 466 - ratchet.sheet.talk

- Save as: `ratchet.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/ratchet/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: RATCHET the tinker: an old, heavy, rusty humanoid robot smith twice the hero's size, broad shoulders, thick hands, a marble-stone necklace. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 467 - servo.sheet.idle

- Save as: `servo.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/servo/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: OLD SERVO: a squat domed old robot on treads, amber rectangular eyes, a bent antenna, its lower half sunk into a big cable-winding drum. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 468 - servo.sheet.talk

- Save as: `servo.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/servo/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: OLD SERVO: a squat domed old robot on treads, amber rectangular eyes, a bent antenna, its lower half sunk into a big cable-winding drum. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 469 - mono.sheet.idle

- Save as: `mono.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/mono/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: MONO the Oracle: an old robot whose head is a CRT monitor, standing on a shroud of dead cables in place of legs, a merchant's stature. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 470 - mono.sheet.talk

- Save as: `mono.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/mono/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: MONO the Oracle: an old robot whose head is a CRT monitor, standing on a shroud of dead cables in place of legs, a merchant's stature. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 471 - rivet.sheet.idle

- Save as: `rivet.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/rivet/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: RIVET the pipe-smith: a squat rusty robot plumber in a diving helmet with a welding visor, a valve wheel on its chest, a big wrench, a gas tank on its back. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 472 - rivet.sheet.talk

- Save as: `rivet.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/rivet/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: RIVET the pipe-smith: a squat rusty robot plumber in a diving helmet with a welding visor, a valve wheel on its chest, a big wrench, a gas tank on its back. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 473 - bilge.sheet.idle

- Save as: `bilge.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/bilge/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: BILGE the ferryman: an old robot FROG standing upright, a wide-brimmed hat, holding a long ferry pole. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 474 - bilge.sheet.talk

- Save as: `bilge.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/bilge/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: BILGE the ferryman: an old robot FROG standing upright, a wide-brimmed hat, holding a long ferry pole. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 475 - patch.sheet.idle

- Save as: `patch.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/patch/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: PATCH-7: a robot in a copper diving helmet with green goggles, a leather apron, one arm ending in a welding torch. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 476 - patch.sheet.talk

- Save as: `patch.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/patch/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: PATCH-7: a robot in a copper diving helmet with green goggles, a leather apron, one arm ending in a welding torch. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 477 - archivist.sheet.idle

- Save as: `archivist.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/archivist/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE NINE-LIVES SAGE, the Archivist: a porcelain orb inside slowly turning rings, on a segmented metal stalk. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 478 - archivist.sheet.talk

- Save as: `archivist.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/archivist/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: THE NINE-LIVES SAGE, the Archivist: a porcelain orb inside slowly turning rings, on a segmented metal stalk. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 479 - kerf.sheet.idle

- Save as: `kerf.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/kerf/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: KERF, the last cutter: a low, wide, heavy, deaf lapidary robot, a dark dome body on four short legs, no ears. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 480 - kerf.sheet.talk

- Save as: `kerf.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/kerf/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: KERF, the last cutter: a low, wide, heavy, deaf lapidary robot, a dark dome body on four short legs, no ears. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 481 - wick.sheet.idle

- Save as: `wick.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/wick/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: WICK, an old wax-chandler robot who kept the hive's light. Friendly, soft cyan eye-lights. Short, round and stooped; ivory ceramic and brass, hardened wax drips on his shoulders, a leather apron, a belt of candle moulds and a ladle. On his head a small lamp: a warm flame inside a glass chimney (light inside the glass only). Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 482 - wick.sheet.talk

- Save as: `wick.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/wick/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: WICK, an old wax-chandler robot who kept the hive's light. Friendly, soft cyan eye-lights. Short, round and stooped; ivory ceramic and brass, hardened wax drips on his shoulders, a leather apron, a belt of candle moulds and a ladle. On his head a small lamp: a warm flame inside a glass chimney (light inside the glass only). Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 483 - mulch.sheet.idle

- Save as: `mulch.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/mulch/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: MULCH: a friendly robot WOODLOUSE, a dome of overlapping grey plates, many small legs, two antennae, soft cyan eye-lights. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 484 - mulch.sheet.talk

- Save as: `mulch.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/mulch/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: MULCH: a friendly robot WOODLOUSE, a dome of overlapping grey plates, many small legs, two antennae, soft cyan eye-lights. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 485 - lumen.sheet.idle

- Save as: `lumen.sheet.idle__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/lumen/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: LUMEN, the lost nymph: a slender light-spirit robot wrapped in leaves, a petal skirt. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - IDLE - at rest, breathing, looking about. Frame by frame: 1) at rest; 2) a slow breath; 3) looking one way; 4) looking back; 5) shifting its weight; 6) a small fidget of its hands; 7) settling; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```

## 486 - lumen.sheet.talk

- Save as: `lumen.sheet.talk__A.png`
- Attach, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/lumen/approve_plate_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
- Say first: **Use this prompt exactly, do not rewrite it. Make 1 separate image, wide (16:9).**
- The prompt ends with: *only in its eyes and seams.*

```text
IMAGE 1 is THIS character: keep its design exactly - every plate, colour and proportion; redesign nothing. IMAGE 2 shows ONLY the game's art style: take nothing of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Every creature is a ROBOT built of armoured plates, with ball joints at every joint. The character: LUMEN, the lost nymph: a slender light-spirit robot wrapped in leaves, a petal skirt. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - TALKING - speaking to her with its hands. Frame by frame: 1) at rest, facing her; 2) leaning in to speak; 3) a hand lifting to gesture; 4) gesturing wide; 5) pointing the way; 6) nodding; 7) the hand lowering; 8) at rest. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, true side view facing LEFT, on the same baseline unless in the air, the whole body inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no dust or effects (the game draws those); light only in its eyes and seams.
```
