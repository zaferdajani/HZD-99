# CLAWBYTE — elemental VFX (41 blocks)

**For the browser agent working the Higgsfield website on the owner's account.** Model **GPT Image 2.6**, the **Unlimited** pack only (never spend credits; stop and tell the owner if one would), quality Medium and 2K, the aspect ratio given, **1 image** each. Attach the references in the order listed (skip the References line when there are none), paste the prompt exactly, as one paragraph. Report at the end how many finished and which failed, with the reason.

Why (owner, 2026-12-02): he wants a reusable, customizable library of elemental effects for the robot side-scroller — for the ice and dragon/fire kingdoms and beyond — that can be used as skills, after-effects, mirages/afterimages, hits, and ambient weather. The list he named: fire, ice, snow and snowflakes, wind and hurricanes, earth and dirt, water and waterfalls, magma, steam, light reflections and beams, lasers, lightning, explosions, meteors, and juice (whooshes, hits, auras, a dash mirage).

These are animation sheets, not character plates. They are played as light (`'lighter'`, like `js/bossvfx.js` and the existing juice and skill sheets), so the background must be pure black `#000000`. Black adds nothing under additive blend; do not use the green `#00FF00` key used on creature plates.

This pack is new, and is not a redo of the material-hit juice (`docs/logbook/web/juicefx.md`, `assets/fx/juice/`) or the existing water step/wade splashes (`docs/logbook/web/waterfx.md`, `assets/fx/water/`). The water splash here is a large impact splash. The hit sparks are generic (no screws or metal shards). Only the large explosion sheet allows a shockwave ring.

Sounds are listed in `SOUNDS.md` in the same pack, to be made later with a free sound tool. This pack is pictures only.

Take-in (once a picture exists): match it in Higgsfield history by the exact prompt below; archive it with `tools/logbook-take.cjs` the same way as juice and skill; put the raw take at `assets/source/logbook/vfx/<short>__0.webp`; after the owner approves it on the approval page (`docs/logbook/approved.json`), copy it to the landing path given on each block. Add `assets/fx/vfx/cuts.json` in the same shape as `assets/fx/skill/cuts.json` (cells, cw, ch, hot), allowing for three layouts: 8 cells in 4×2, 8 cells in one row, and 9 cells in 3×3. Approved art only goes into the game.

---

## 001 — vfx.fire.burst

*lands in `assets/fx/vfx/fire_burst.webp`*

*skill / hit. 9 frames, 3×3, L→R then T→B. one-shot. Blend `lighter`. Sound: `fire.burst`.*

- Model: **GPT Image 2.6** · aspect ratio **1:1** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FIRE BURST from the centre of the cell: a compact explosion of flame with a white-hot core, deep orange and crimson petals, and a spray of bright embers. 1) a tight white-hot spark; 2) a small orange blossom opening; 3) the burst widening, first embers leaving; 4) a full fireball, white-hot core, orange-crimson petals; 5) the burst at its widest, embers spraying outward; 6) the flames peeling back, embers still flying; 7) the body breaking into rising tongues; 8) last tongues and cooling embers; 9) only a few faint ember motes fading. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 002 — vfx.fire.flame_loop

*lands in `assets/fx/vfx/flame_loop.webp`*

*ambient loop / skill. 9 frames, 3×3, L→R then T→B. loops. Blend `lighter`. Sound: `fire.flame_loop`.*

- Model: **GPT Image 2.6** · aspect ratio **1:1** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A standing FLAME LOOP, a column of fire held in the centre of the cell: a white-hot core, rolling orange and crimson tongues, small embers rising and dying. The 9 frames are one seamless LOOP: the tongues lick and re-form, the core pulses from white-hot to deep orange, embers rise and fade; frame 9 leads back into frame 1 with no jump. Same size every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 003 — vfx.fire.breath_stream

*lands in `assets/fx/vfx/breath_stream.webp`*

*skill. 8 frames in one row, L→R. one-shot. Blend `lighter`. Sound: `fire.breath_stream`.*

- Model: **GPT Image 2.6** · aspect ratio **21:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FIRE BREATH STREAM travelling LEFT to RIGHT: a jet of flame with a white-hot core and rolling orange-crimson billows, embers peeling off the top edge, a thin thread of black smoke along the upper back. 1) ignition at the left, a tight white-hot jet; 2) the jet lengthening to the right; 3) a full stream, rolling billows, white-hot core; 4) the stream at full force, embers peeling off; 5) still full, the billows rolling; 6) the stream thinning from the left; 7) the burning tail still reaching toward the right; 8) last tongues and embers at the right, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 004 — vfx.fire.embers

*lands in `assets/fx/vfx/embers.webp`*

*ambient loop / after-effect. 8 frames, 4×2, L→R then T→B. loops. Blend `lighter`. Sound: `fire.embers`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). DRIFTING EMBERS: many small glowing motes and thin ash flakes, some bright orange-white, some cooling to deep red, scattered across the cell, drifting UP and slightly to the RIGHT. The 8 frames are one seamless LOOP: embers rise, cool, fade and new ones appear from below; frame 8 leads back into frame 1 with no jump. No single clump — a loose field of embers. Same density every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 005 — vfx.ice.shard_burst

*lands in `assets/fx/vfx/shard_burst.webp`*

*skill / hit. 9 frames, 3×3, L→R then T→B. one-shot. Blend `lighter`. Sound: `ice.shard_burst`.*

- Model: **GPT Image 2.6** · aspect ratio **1:1** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). An ICE SHARD BURST from the centre of the cell: sharp shards of clear blue-white ice and a puff of frost mist, small glinting icicle splinters flying outward. 1) a tight blue-white glint; 2) the first crystal shards exploding outward; 3) the burst opening, shards and frost mist; 4) the burst at its widest, long shards flying, a mist halo; 5) shards still flying, the mist thinning; 6) shards arcing over; 7) shards falling, smaller and dimmer; 8) last chips and a little frost; 9) only faint frost motes fading. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 006 — vfx.ice.frost_nova

*lands in `assets/fx/vfx/frost_nova.webp`*

*skill. 9 frames, 3×3, L→R then T→B. one-shot. Blend `lighter`. Sound: `ice.frost_nova`.*

- Model: **GPT Image 2.6** · aspect ratio **1:1** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FROST NOVA RING expanding from the centre of the cell: a sharp rim of clear blue-white ice crystals, frost mist filling the inside of the ring, tiny shards breaking off the rim as it grows. 1) a tight ice spark at the centre; 2) a small ring of frost crystals; 3) the ring growing, crystals along its rim; 4) a wider ring, frost mist inside; 5) the full nova, a sharp crystal rim, mist filling the ring; 6) the ring thinning, crystals breaking off; 7) the ring fading, shards falling inward and out; 8) last frost dust; 9) almost gone, a faint icy trace. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 007 — vfx.ice.freezing_breath

*lands in `assets/fx/vfx/freezing_breath.webp`*

*skill. 8 frames in one row, L→R. one-shot. Blend `lighter`. Sound: `ice.freezing_breath`.*

- Model: **GPT Image 2.6** · aspect ratio **21:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FREEZING BREATH STREAM travelling LEFT to RIGHT: a pale cyan-white cone of frost, ice crystals forming in the stream, rime and glitter building toward the right, a thin mist along its edges. 1) a tight cyan-white jet at the left; 2) the cone lengthening, first crystals forming; 3) a full frost stream, crystals catching the light; 4) the stream at full force, rime thickening at its nose; 5) still full, mist billowing along the edges; 6) the stream thinning from the left; 7) a fading tail of frost and crystals toward the right; 8) last glitter and mist at the right, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 008 — vfx.ice.encase_hit

*lands in `assets/fx/vfx/encase_hit.webp`*

*skill / hit. 8 frames, 4×2, L→R then T→B. one-shot. Blend `lighter`. Sound: `ice.encase_hit`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). An ICE-ENCASE HIT at the centre of the cell: frost and clear blue-white ice rapidly forming a rough crystal shell around a hidden body (the body is NOT drawn — only the ice), then the shell cracking and shattering. 1) first frost crawling outward from a central point; 2) ice plates forming, locking together; 3) a thicker ice shell, seams of blue-white light; 4) fully encased in a rough crystal shell, a bright flash in the core; 5) the shell holding, the light pulsing once; 6) cracks spreading across the shell; 7) the shell shattering outward into shards; 8) shards falling, only a faint frost trace left. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 009 — vfx.snow.snowfall_loop

*lands in `assets/fx/vfx/snowfall_loop.webp`*

*ambient loop. 8 frames, 4×2, L→R then T→B. loops. Blend `lighter`. Sound: `snow.snowfall_loop`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**

Prompt:

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished — not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a gentle SNOWFALL LOOP: many soft painted snowflakes of different sizes, white and pale blue-grey, drifting DOWN and slightly to the RIGHT, evenly scattered through the whole cell, no ground and no pile at the bottom. The 8 frames are one seamless LOOP: flakes travel down and new ones enter at the top; frame 8 leads back into frame 1 with no jump. Same density every frame. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame — only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 010 — vfx.snow.snowflake_sprites

*lands in `assets/fx/vfx/snowflake_sprites.webp`*

*ambient (cuttable flake kit). 8 frames, 4×2, one unique flake per cell. sprites, not a cycle. Blend `lighter`. Sound: `(none — use snow.snowfall_loop if needed)`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**

Prompt:

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished — not pixel art, not flat vector, not a cartoon. Draw ONE SPRITE SHEET of individual SNOWFLAKE SPRITES, not an animation: 8 different painted snowflakes, one centred in each cell, each a unique design and size — some lacy six-armed stars, some simpler clusters, some tiny dots, some larger ornate flakes — white and pale blue-grey, 3D-shaded, catching a little light, crisp edges. Each flake wholly inside its cell with a margin, no two alike. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame — only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 011 — vfx.snow.blizzard_gust

*lands in `assets/fx/vfx/blizzard_gust.webp`*

*ambient / skill. 8 frames in one row, L→R. one-shot. Blend `lighter`. Sound: `snow.blizzard_gust`.*

- Model: **GPT Image 2.6** · aspect ratio **21:9** · quality Medium · 2K · **1 image**

Prompt:

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished — not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a BLIZZARD GUST travelling LEFT to RIGHT: dense driven snow, long white streaks mixed with tumbling flakes, a thick pale blue-white gust that swirls as it crosses the cell. 1) the first streaks entering from the left; 2) the gust thickening; 3) a dense driven wall of snow; 4) the gust at its fullest, swirling flakes and streaks; 5) still dense, the swirl rolling; 6) the gust thinning from the left; 7) a fading tail of streaks toward the right; 8) last flakes, almost gone. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame — only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 012 — vfx.wind.whoosh_slash

*lands in `assets/fx/vfx/whoosh_slash.webp`*

*skill / after-effect. 8 frames in one row, L→R. one-shot. Blend `lighter`. Sound: `wind.whoosh_slash`.*

- Model: **GPT Image 2.6** · aspect ratio **21:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A WIND WHOOSH SLASH travelling LEFT to RIGHT: a long curved crescent of pale white-cyan wind with a razor-thin bright edge, trailing soft curling air and a few fine dust motes from its back edge — a whoosh, not a blade of metal. 1) a tight pale spark at the left; 2) the crescent starting to sweep to the right; 3) the crescent lengthening, a clear leading edge; 4) the full long arc at its strongest, motes trailing; 5) the arc still full, the trailing air curling; 6) the crescent thinning from the left; 7) a fading smear of wind toward the right; 8) last motes, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 013 — vfx.wind.gust_trails

*lands in `assets/fx/vfx/gust_trails.webp`*

*ambient loop / after-effect. 8 frames, 4×2, L→R then T→B. loops. Blend `lighter`. Sound: `wind.gust_trails`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). HORIZONTAL GUST TRAILS: several translucent pale white-cyan wind ribbons and fine dust streaks flowing to the RIGHT, held across the middle of the cell, a few tiny motes caught in them. The 8 frames are one seamless LOOP: the ribbons shimmer and re-form, the streaks surge and ease, motes drift; frame 8 leads back into frame 1 with no jump. Same size every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 014 — vfx.wind.tornado_loop

*lands in `assets/fx/vfx/tornado_loop.webp`*

*skill / ambient loop. 9 frames, 3×3, L→R then T→B. loops. Blend `lighter`. Sound: `wind.tornado_loop`.*

- Model: **GPT Image 2.6** · aspect ratio **1:1** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A TORNADO HURRICANE LOOP: a tight spinning column of pale white-cyan wind and dust, tapering toward the bottom, small debris motes orbiting the funnel, held in the centre of the cell. The 9 frames are one seamless LOOP: the funnel twists and slightly wavers, orbiting motes travel around it, the column pulses in thickness; frame 9 leads back into frame 1 with no jump. Same size every frame. No ground — the funnel simply tapers at the bottom. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 015 — vfx.earth.dirt_kickup

*lands in `assets/fx/vfx/dirt_kickup.webp`*

*hit / after-effect. 8 frames, 4×2, L→R then T→B. one-shot. Blend `lighter`. Sound: `earth.dirt_kickup`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**

Prompt:

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished — not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a DIRT AND DUST KICK-UP, seen from the side: brown soil clods, ochre dust and a few small stones thrown UP and out to BOTH sides from the bottom centre of each cell (whatever struck the ground is NOT drawn — only what it throws up). Kept reasonably low, never taller than two-thirds of the cell. 1) the first clods leaving the ground line; 2) dust and stones rising; 3) the burst at its widest, clods and dust to both sides; 4) pieces still flying, the dust cloud opening; 5) pieces arcing over and falling; 6) falling, the dust thinning; 7) last clods near the bottom, a low dust haze; 8) almost settled, a faint dust trace. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame — only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 016 — vfx.earth.rock_eruption

*lands in `assets/fx/vfx/rock_eruption.webp`*

*skill. 8 frames, 4×2, L→R then T→B. one-shot. Blend `lighter`. Sound: `earth.rock_eruption`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**

Prompt:

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished — not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a ROCK ERUPTION bursting UP from the bottom centre of each cell: grey-brown jagged rocks of several sizes, packed dirt, and a column of brown dust. No ground drawn — the rocks simply erupt from the bottom edge. 1) the first split, a few rocks punching upward; 2) a rising column of rocks and dirt; 3) the column taller, mixed sizes; 4) the eruption at its peak, large and small rocks, dust filling the upper cell; 5) rocks spreading outward and beginning to fall; 6) rocks falling, dust still rising; 7) last rocks near the bottom, thinning dust; 8) almost settled, a faint dust haze. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame — only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 017 — vfx.earth.ground_crack

*lands in `assets/fx/vfx/ground_crack.webp`*

*skill / after-effect. 8 frames in one row, L→R. one-shot (crack remains in last frame). Blend `lighter`. Sound: `earth.ground_crack`.*

- Model: **GPT Image 2.6** · aspect ratio **21:9** · quality Medium · 2K · **1 image**

Prompt:

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished — not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a GROUND CRACK AND DEBRIS spreading LEFT and RIGHT from the centre along the bottom of the cell: a dark jagged fissure opening through packed earth, small rocks and dirt jumping up from the crack, then settling. A thin broken ground line may sit along the bottom edge, nothing above it except the debris. 1) a tight split at the centre; 2) the crack lengthening both ways, first debris jumping; 3) the fissure longer, more rocks and dirt thrown up; 4) the crack at its longest, debris at its highest; 5) debris still in the air, the crack held open; 6) debris falling back; 7) last small stones settling, a little dust; 8) the open crack remains, almost no debris left in the air. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame — only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 018 — vfx.water.splash

*lands in `assets/fx/vfx/splash.webp`*

*hit. 8 frames, 4×2, L→R then T→B. one-shot. Blend `lighter`. Sound: `water.splash`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/splash_ref.jpg

Prompt:

```text
IMAGE 1 shows ONLY how the water looks (its teal-green colour, its white-green foam, how its drops catch the light): take nothing of its shape or framing. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET of a LARGE IMPACT SPLASH of a heavy body hitting still water, seen from the side at water level: 1) the surface just broken, a low ring of white-green foam; 2) a tall crown of teal-green water rising, thin and opening; 3) the crown taller and opening outward, drops leaving its rim; 4) the crown at its full height, a heavy spray of drops above it; 5) the crown's walls thinning and falling outward, a central column rising; 6) the column falling back, drops raining down; 7) foam spreading flat on the surface, a few last drops; 8) a low ring of foam fading on the surface. The water line is at the SAME height in every frame, the splash centred in each frame. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Same scale in every frame, evenly spaced. Drawn on ONE flat pure BLACK background #000000, nothing else. No glow, no light round it, no text, no numbers, no grid lines, no borders. Every frame wholly inside its cell with a margin.
```


## 019 — vfx.water.waterfall_loop

*lands in `assets/fx/vfx/waterfall_loop.webp`*

*ambient loop. 8 frames, 4×2, L→R then T→B. loops (vertically tileable). Blend `lighter`. Sound: `water.waterfall_loop`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/splash_ref.jpg

Prompt:

```text
IMAGE 1 shows ONLY how the water looks (its teal-green colour, its white-green foam, how its drops catch the light): take nothing of its shape or framing. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET of a WATERFALL LOOP TILE, seen from the side: a vertical band of falling teal-green water down the centre of each cell, white-green foam and streaks, a little mist at the edges, black on both sides of the band. The 8 frames are one seamless LOOP that can be tiled as a vertical column: water travels down, and the pattern at the bottom of the cell matches the pattern at the top so a copy of the sheet can sit above or below with no jump; frame 8 leads back into frame 1 with no jump. The water band is the same width and place every frame. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Same scale in every frame, evenly spaced. Drawn on ONE flat pure BLACK background #000000, nothing else. No glow, no light round it, no text, no numbers, no grid lines, no borders. Every frame wholly inside its cell with a margin.
```


## 020 — vfx.water.rain

*lands in `assets/fx/vfx/rain.webp`*

*ambient loop. 8 frames, 4×2, L→R then T→B. loops. Blend `lighter`. Sound: `water.rain`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/splash_ref.jpg

Prompt:

```text
IMAGE 1 shows ONLY how the water looks (its teal-green colour, its white-green foam, how its drops catch the light): take nothing of its shape or framing. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET of a RAIN LOOP: many thin painted rain streaks and a few clear drops, teal-green water catching the light, falling DOWN and slightly to the RIGHT, scattered through the whole cell, no ground and no puddle. The 8 frames are one seamless LOOP: streaks travel down and new ones enter at the top; frame 8 leads back into frame 1 with no jump. Same density every frame. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Same scale in every frame, evenly spaced. Drawn on ONE flat pure BLACK background #000000, nothing else. No glow, no light round it, no text, no numbers, no grid lines, no borders. Every frame wholly inside its cell with a margin.
```


## 021 — vfx.magma.pool_loop

*lands in `assets/fx/vfx/pool_loop.webp`*

*ambient loop. 8 frames, 4×2, L→R then T→B. loops. Blend `lighter`. Sound: `magma.pool_loop`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A BUBBLING MAGMA POOL LOOP, seen from the side at the surface: a horizontal band of molten lava across the lower half of each cell, a dark cooled crust broken by orange-white bubbles that rise, swell and burst, a hot glow under the crust, small embers and a little steam at the bursts. The 8 frames are one seamless LOOP: bubbles form, burst and new ones rise; frame 8 leads back into frame 1 with no jump. The surface line is at the SAME height every frame. No container, no shore — only the magma band and black above it. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 022 — vfx.magma.lava_burst

*lands in `assets/fx/vfx/lava_burst.webp`*

*skill / hit. 9 frames, 3×3, L→R then T→B. one-shot. Blend `lighter`. Sound: `magma.lava_burst`.*

- Model: **GPT Image 2.6** · aspect ratio **1:1** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LAVA BURST from the bottom centre of the cell: a spray of molten orange-white magma, dark crusted chunks, dripping filaments of lava, and a shower of embers. 1) a tight white-hot breach at the bottom; 2) the first molten spray punching upward; 3) a rising column of lava and crust chunks; 4) the burst at its peak, dripping filaments, embers flying; 5) lava still high, beginning to fall back; 6) heavy drips falling, chunks arcing out; 7) last drips and falling embers; 8) a low molten splash and cooling crust; 9) faint embers and a little glow fading. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 023 — vfx.steam.vent_puff

*lands in `assets/fx/vfx/vent_puff.webp`*

*ambient loop. 8 frames, 4×2, L→R then T→B. loops. Blend `lighter`. Sound: `steam.vent_puff`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**

Prompt:

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished — not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a STEAM VENT PUFF LOOP: white-grey translucent vapor pulsing upward from the bottom centre of each cell (the vent itself is NOT drawn), billowing, shredding into wisps as it rises. The 8 frames are one seamless LOOP of a continuous vent: a puff swells, rises and shreds, and a new puff is already forming below; frame 8 leads back into frame 1 with no jump. Soft edges, no hard outline, no glow ring. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame — only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 024 — vfx.steam.cloud_dissipate

*lands in `assets/fx/vfx/cloud_dissipate.webp`*

*after-effect. 8 frames, 4×2, L→R then T→B. one-shot. Blend `lighter`. Sound: `steam.cloud_dissipate`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**

Prompt:

```text
Game VFX for CLAWBYTE, a 2D side-scrolling action game of machines: painted, 3D-shaded, smooth and finished — not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET of a STEAM CLOUD DISSIPATING: a dense white-grey translucent cloud held in the centre of the cell, shredding into wisps and fading to nothing. Soft edges, no hard outline, no glow ring. 1) a dense compact cloud; 2) the cloud swelling slightly, edges starting to shred; 3) holes opening in the cloud, wisps pulling away; 4) the cloud breaking into several wisps; 5) wisps thinning and drifting apart; 6) a few faint wisps; 7) almost gone; 8) only a trace of haze, then empty. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Background PURE BLACK (#000000) edge to edge: the game adds the sheet as light, and black adds nothing. NO creature, body or character anywhere in frame — only the effect. NO halo, NO outline, NO comic action lines or speed lines, NO white-out flash filling a cell, NO text, NO numbers, NO grid lines, NO frame borders. The whole effect inside each cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 025 — vfx.light.godrays

*lands in `assets/fx/vfx/godrays.webp`*

*ambient loop. 8 frames, 4×2, L→R then T→B. loops. Blend `lighter`. Sound: `light.godrays`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GOD-RAY BEAMS: several slanted shafts of warm gold-white light cutting across the cell from upper left to lower right, soft edges, fine dust motes floating inside the beams, deep black between them. The 8 frames are one seamless LOOP: the shafts gently pulse in brightness, shift a little in width, and the motes drift; frame 8 leads back into frame 1 with no jump. Same place every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 026 — vfx.light.lens_glints

*lands in `assets/fx/vfx/lens_glints.webp`*

*after-effect / ambient loop. 8 frames, 4×2, L→R then T→B. loops. Blend `lighter`. Sound: `light.lens_glints`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). LENS GLINTS AND REFLECTIONS: a small kit of bright painted glints held in place across the sheet — star-bursts, short anamorphic bars, soft bloom sparks and tiny white-gold motes — twinkling on and off. The 8 frames are one seamless LOOP: different glints bloom, hold a frame, and fade while others appear; frame 8 leads back into frame 1 with no jump. Each glint stays in the same place when it is visible, so the frames can also be cut into separate sparkles. Crisp and self-luminous, no large fog filling the cell. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 027 — vfx.light.glow_pulse

*lands in `assets/fx/vfx/glow_pulse.webp`*

*after-effect / ambient loop. 9 frames, 3×3, L→R then T→B. loops. Blend `lighter`. Sound: `light.glow_pulse`.*

- Model: **GPT Image 2.6** · aspect ratio **1:1** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A GLOW PULSE at the centre of the cell: a soft self-luminous disc of warm white-gold light with a brighter core and a smooth falloff, no hard ring and no sharp edge. The 9 frames are one seamless LOOP: the glow swells, brightens, then shrinks and dims; frame 9 leads back into frame 1 with no jump. Same place every frame. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 028 — vfx.laser.beam

*lands in `assets/fx/vfx/beam.webp`*

*skill. 8 frames in one row, L→R. start 1–2 / loop 3–5 / end 6–8. Blend `lighter`. Sound: `laser.beam`.*

- Model: **GPT Image 2.6** · aspect ratio **21:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LASER BEAM travelling LEFT to RIGHT, white-hot core, electric-cyan body and a pale violet fringe, a few fine spark motes along its length. The 8 frames are one continuous firing with a usable start, a mid section that can loop, and an end: 1) a tight charge spark at the left (START); 2) the beam just firing, a short jet to the right (START); 3) the full beam across the cell, core and fringe steady (LOOP); 4) the full beam, filaments flickering along it (LOOP); 5) the full beam, motes shifting (LOOP); 6) the beam beginning to break up from the left (END); 7) a fading tail toward the right (END); 8) last sparks at the right, almost gone (END). Frames 3 to 5 should match closely enough to loop as a held beam. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 029 — vfx.laser.charge_orb

*lands in `assets/fx/vfx/charge_orb.webp`*

*skill / after-effect. 9 frames, 3×3, L→R then T→B. charge 1–6 / loop 7–9. Blend `lighter`. Sound: `laser.charge_orb`.*

- Model: **GPT Image 2.6** · aspect ratio **1:1** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LASER CHARGE-UP ORB at the centre of the cell: a bright sphere with a white-hot core, electric-cyan body and a pale violet fringe, orbiting spark motes and short static filaments. 1) a tiny spark at the centre; 2) a small orb forming, first motes gathering; 3) the orb growing, motes orbiting; 4) larger, short filaments crackling; 5) the orb nearly full, bright and tight; 6) fully charged, white-hot core, fringe and motes; 7) the charged orb pulsing slightly brighter; 8) the charged orb holding, filaments flickering; 9) the charged orb holding, motes orbiting. Frames 7 to 9 should match closely enough to loop as a held charge. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 030 — vfx.electric.lightning_arc

*lands in `assets/fx/vfx/lightning_arc.webp`*

*skill / hit. 8 frames in one row, L→R. one-shot. Blend `lighter`. Sound: `electric.lightning_arc`.*

- Model: **GPT Image 2.6** · aspect ratio **21:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LIGHTNING ARC striking LEFT to RIGHT: forked cyan-white lightning with a white-hot core, branching filaments, and a brief afterglow of pale sparks. 1) a faint fork just appearing from the left; 2) the main bolt striking across, first branches; 3) the brightest strike, multiple forks filling the cell; 4) the bolt flickering, new forks replacing old ones; 5) a second bright strike, slightly different forks; 6) the bolt fading, a few filaments left; 7) last faint filaments and sparks; 8) only a few pale afterglow motes, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 031 — vfx.electric.sparks

*lands in `assets/fx/vfx/sparks.webp`*

*after-effect / ambient loop. 8 frames, 4×2, L→R then T→B. loops. Blend `lighter`. Sound: `electric.sparks`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). ELECTRIC SPARKS: crackling cyan-white sparks and short forked arcs jumping from a point a little left of centre, steel-bright flecks scattering to the RIGHT and up, then dying. The 8 frames are one seamless LOOP of ongoing sparking, as if a live machine were arcing: bursts jump, fade, and new ones strike; frame 8 leads back into frame 1 with no jump. No single huge flash filling a cell. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 032 — vfx.explode.small

*lands in `assets/fx/vfx/explode_small.webp`*

*hit / skill. 9 frames, 3×3, L→R then T→B. one-shot. Blend `lighter`. Sound: `explode.small`.*

- Model: **GPT Image 2.6** · aspect ratio **1:1** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A SMALL EXPLOSION at the centre of the cell: a tight orange-white flash, small fire petals, and a short spray of sparks — quick and compact, no shockwave ring, no heavy smoke column. 1) a tight white-hot spark; 2) a small fire blossom; 3) the burst at its widest, sparks leaving; 4) fire petals peeling back, sparks flying; 5) the fire shrinking, sparks arcing; 6) last small flames and falling sparks; 7) cooling embers; 8) faint motes; 9) almost nothing left. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 033 — vfx.explode.medium

*lands in `assets/fx/vfx/explode_medium.webp`*

*hit / skill. 9 frames, 3×3, L→R then T→B. one-shot. Blend `lighter`. Sound: `explode.medium`.*

- Model: **GPT Image 2.6** · aspect ratio **1:1** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A MEDIUM EXPLOSION at the centre of the cell: a white-hot core, an orange-crimson fireball, a modest puff of dark smoke, sparks and a few debris motes — no shockwave ring. 1) a tight white-hot flash; 2) the fireball opening, first sparks; 3) a full fireball, smoke starting to lift; 4) the fireball at its widest, sparks and debris flying, smoke billowing; 5) fire peeling into smoke, sparks arcing; 6) smoke rising, last flames; 7) a thinning smoke puff and falling embers; 8) faint smoke and cooling motes; 9) almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 034 — vfx.explode.large

*lands in `assets/fx/vfx/explode_large.webp`*

*skill. 9 frames, 3×3, L→R then T→B. one-shot (this sheet alone has a shockwave ring). Blend `lighter`. Sound: `explode.large`.*

- Model: **GPT Image 2.6** · aspect ratio **1:1** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A LARGE EXPLOSION WITH SHOCKWAVE at the centre of the cell: a blinding white-hot core, a wide orange-crimson fireball, a column of dark smoke, flying embers, and ONE thin circular shockwave of compressed air and dust expanding with the blast. The shockwave is a single faint ring, not a comic outline, and appears only in this effect. 1) a tight white-hot core; 2) the fireball opening, the first hint of a ring; 3) a full fireball, the shockwave starting to expand; 4) the fireball and the shockwave both widening; 5) the shockwave at its widest, fire peeling into a rising smoke column; 6) the shockwave fading, smoke and fire rising, debris falling; 7) a smoke column, last flames and falling rocks of debris; 8) thinning smoke and embers; 9) faint smoke, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 035 — vfx.meteor.trail

*lands in `assets/fx/vfx/meteor_trail.webp`*

*skill / after-effect. 8 frames in one row, L→R. loops (held in flight). Blend `lighter`. Sound: `meteor.trail`.*

- Model: **GPT Image 2.6** · aspect ratio **21:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A FALLING METEOR TRAIL held in the middle of the cell: a small burning rock (no creature, no face) with a white-hot leading face toward the LOWER RIGHT, and a long tapering trail of fire, ember streaks and thin black smoke toward the UPPER LEFT. The 8 frames are one seamless LOOP of the meteor in flight: the trail flickers and rolls, embers peel off, the core pulses; same size and place every frame; frame 8 leads back into frame 1 with no jump. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 036 — vfx.meteor.impact

*lands in `assets/fx/vfx/meteor_impact.webp`*

*hit / skill. 9 frames, 3×3, L→R then T→B. one-shot. Blend `lighter`. Sound: `meteor.impact`.*

- Model: **GPT Image 2.6** · aspect ratio **1:1** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A METEOR IMPACT EXPLOSION at the centre of the cell: a burning rock slams in from the top, then a white-hot blast, a fireball, flying rock debris, embers, a modest shockwave ring, and rising smoke. 1) the meteor entering from the top, just meeting the centre; 2) a white-hot impact flash, the rock breaking; 3) a fireball opening, debris and a thin shockwave leaving the centre; 4) the blast at its widest, fire, rocks and the shockwave expanding; 5) the shockwave fading, fire rising, rocks still flying; 6) a rising fire-and-smoke column, debris falling; 7) smoke and last rocks; 8) thinning smoke and embers; 9) faint dust and cooling motes. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 037 — vfx.juice.hit_sparks

*lands in `assets/fx/vfx/hit_sparks.webp`*

*hit. 8 frames, 4×2, L→R then T→B. one-shot. Blend `lighter`. Sound: `juice.hit_sparks`.*

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). GENERIC HIT SPARKS: a short spray of hot white-yellow sparks streaking and cooling to deep orange, seen from the side, the point of contact a little left of the centre of each cell, everything thrown to the RIGHT and up (the blow travelled left to right), then falling. Only sparks and their own light — no screws, no shards, no ring. 1) the first contact, a tight hot point; 2) the first sparks leaving; 3) the spray at its widest; 4) sparks still flying, the light already cooling; 5) sparks arcing over and falling; 6) falling, smaller and dimmer; 7) the last few sparks near the bottom; 8) almost nothing left, a faint trace. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 038 — vfx.juice.impact_rings

*lands in `assets/fx/vfx/impact_rings.webp`*

*hit / after-effect. 9 frames, 3×3, L→R then T→B. one-shot. Blend `lighter`. Sound: `juice.impact_rings`.*

- Model: **GPT Image 2.6** · aspect ratio **1:1** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). IMPACT FLASH RINGS expanding from the centre of the cell: a tight white-hot flash and one or two thin self-luminous rings of pale white-cyan light, crisp and brief, not a comic outline and not a shockwave of dust. 1) a tight white flash at the centre; 2) the first thin ring leaving the flash; 3) the ring expanding, a second tighter ring forming inside; 4) two rings, the flash still bright; 5) the rings thinning as they grow; 6) the outer ring large and faint, the inner ring fading; 7) a last faint outer ring; 8) a soft shimmer; 9) almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 039 — vfx.juice.buff_aura

*lands in `assets/fx/vfx/buff_aura.webp`*

*after-effect / ambient loop. 9 frames, 3×3, L→R then T→B. loops. Blend `lighter`. Sound: `juice.buff_aura`.*

- Model: **GPT Image 2.6** · aspect ratio **1:1** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A BUFF AURA LOOP around an empty centre (a character would stand there, but NO body is drawn): a soft vertical envelope of electric-cyan and pale gold light, rising motes and faint upward streaks, a gentle shimmer close to where a small figure's outline would be. The 9 frames are one seamless LOOP: motes rise, the glow breathes in and out, streaks flicker; frame 9 leads back into frame 1 with no jump. Same size and place every frame. The centre of the cell stays empty and dark. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 040 — vfx.juice.heal_shield

*lands in `assets/fx/vfx/heal_shield.webp`*

*after-effect / skill. 9 frames, 3×3, L→R then T→B. form 1–4 / loop 5–9. Blend `lighter`. Sound: `juice.heal_shield`.*

- Model: **GPT Image 2.6** · aspect ratio **1:1** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A HEAL AND SHIELD BUBBLE at the centre of the cell: a translucent spherical shell of warm gold and pale teal, soft hexagonal facets catching the light, small white-gold motes travelling over its surface, an empty dark centre (no character inside). 1) first gold motes gathering into a faint outline; 2) a thin bubble forming; 3) the shell closing, facets appearing; 4) a full bubble, motes running over it; 5) the bubble holding, a gentle pulse of gold light; 6) still holding, teal facets catching light; 7) a slightly brighter pulse; 8) holding, motes drifting; 9) holding, a soft glow. Frames 5 to 9 should match closely enough to loop as a held shield. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 9 frames, 3 across and 3 down, read left to right then top to bottom, one continuous effect, the same size and place in every cell, evenly spaced. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```


## 041 — vfx.juice.dash_mirage

*lands in `assets/fx/vfx/dash_mirage.webp`*

*mirage / after-effect. 8 frames in one row, L→R. one-shot. Blend `lighter`. Sound: `juice.dash_mirage`.*

- Model: **GPT Image 2.6** · aspect ratio **21:9** · quality Medium · 2K · **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg

Prompt:

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish — painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). A DASH AFTERIMAGE AND MIRAGE travelling LEFT to RIGHT: stacked translucent cyan-violet motion ghosts, stretched horizontal slashes and fading plate-shaped silhouettes — a smear of speed, not a readable body or face, no limbs, no head, no character. 1) a tight pale streak appearing at the left; 2) the first stretched afterimage leaving a trail; 3) several stacked ghosts smearing to the right; 4) the mirage at its longest, layered slashes and dissolving plates; 5) the leading edge still moving right, older ghosts fading on the left; 6) the smear thinning from the left; 7) a fading tail of violet-cyan light toward the right; 8) last motes, almost gone. Side view, for a 2D side-scrolling action game. ONE ANIMATION SHEET: 8 frames in a single horizontal row, read left to right, evenly spaced, the same height and vertical place in every cell. Pure flat black background #000000 edge to edge: the game adds the sheet as light, and black adds nothing. Premium hand-painted game VFX: painted, 3D-shaded, smooth and finished, crisp, high contrast, self-luminous — not pixel art, not flat vector, not a cartoon, no comic speed lines. NO character, NO body, NO weapon, NO ground, NO environment, NO text, NO numbers, NO grid lines, NO frame borders. Every frame wholly inside its cell with a margin. Rich saturated colour and real contrast with deep true blacks.
```
