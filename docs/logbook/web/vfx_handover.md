You are working on the owner's game HZD-99 (internal art name CLAWBYTE), a 2D side-scrolling action game of machines. Please take in a new elemental VFX library and wire it the same way you already take in logbook art. Do not spend Higgsfield credits. Do not push to GitHub, merge, or publish anything until the owner says so. Do not put a sheet into the running game until he has approved it.

THE CONCEPT AND WHY

The owner wants a reusable, customizable library of elemental visual effects he can use across the game — especially the ice kingdom and the dragon/fire kingdom, and anywhere else they fit. He asked for sheets he can use as skills, after-effects, mirages/afterimages, hits, and ambient weather: fire, ice, snow and snowflakes, wind and hurricanes, earth and dirt, water and waterfalls, magma, steam, light reflections and beams, lasers, lightning, explosions, meteors, and juice (whooshes, hit sparks, flash rings, a buff aura, a heal/shield bubble, a dash mirage).

This pack is 41 animation sheets, one picture each. It is new work, not a redo of the existing material-hit juice (`docs/logbook/web/juicefx.md`, `assets/fx/juice/`) or the existing water step/wade splashes (`docs/logbook/web/waterfx.md`, `assets/fx/water/`). The water splash in this pack is a large impact splash. The hit sparks are generic (no screws or metal shards). Only the large explosion sheet allows a shockwave ring.

STYLE AND HOW TO DRAW THEM IN THE GAME

Painted, 3D-shaded, smooth and finished — not pixel art, not flat vector, not a cartoon. No characters, no weapons, no text, no grid lines, no frame borders.

The background is pure black #000000, not the green #00FF00 used on creature plates. Play these sheets as light, the same way as the existing skill and juice sheets and `js/bossvfx.js`: blend mode `'lighter'` (additive). Black adds nothing under that blend, so the effect sits cleanly on the scene. Do not chroma-key green on these sheets, and do not convert the black to transparency unless you have a specific reason and keep the additive look.

Frames are laid out to be cut into animation cells. Read left to right, then top to bottom (or left to right along a single row for the wide strips). Keep the effect in the same place and scale in every cell, with a margin.

THE LOGBOOK FILE

The full logbook document, in the same format as `docs/logbook/web/juicefx.md` and `docs/logbook/web/skillfx.md`, is `vfx.md`. Add it to the repo as `docs/logbook/web/vfx.md`. Every block's exact Higgsfield prompt is in that file, as one paragraph, ready to match. Generation settings: model GPT Image 2.6 Sunburst, Unlimited, Medium quality, 2K, 1 image per block. References, when used, are `slash_style.jpg` or `splash_ref.jpg` from `assets/source/logbook/refs/`.

HOW TO FIND EACH PICTURE IN HIGGSFIELD

The pictures are generated on the owner's Higgsfield account (not by you spending credits). Look them up with a read-only history browse (`show_generations`, type image).

- Model: GPT Image 2.6 Sunburst (`gpt_image_2_6`).
- When: the evening of 2 December 2026 (Asia/Amman).
- How to match: each block's exact prompt is in `vfx.md`. Match a generation to a block by the prompt's opening words, especially the unique effect title in capitals (listed below, for example “A FIRE BURST from the centre of the cell”). Many sheets share the same style preface (“IMAGE 1 is this game's own effect sheet…”), so do not stop at that preface — use the unique title.
- If a block is not in the history yet, it is still pending. Leave it, and take it later the same way when it appears. A later refresh of the pictures will also still match by these prompts.

TAKE-IN, THE SAME WAY AS THE LOGBOOK

Once you have a finished picture for a block:

1. Match it to the block by the exact prompt in `vfx.md`.
2. Archive it with `tools/logbook-take.cjs`, the same way as juice and skill.
3. Put the raw take at `assets/source/logbook/vfx/<short>__0.webp` (there is only one image per block, so the index is 0). The short name and the final landing path are in the list below.
4. Put the takes on the approval page. Approvals belong in `docs/logbook/approved.json`. Only approved art goes into the game.
5. After approval, copy the sheet to `assets/fx/vfx/<short>.webp`.
6. Add `assets/fx/vfx/cuts.json` in the same shape as `assets/fx/skill/cuts.json` (`src`, `cells`, `cw`, `ch`, `hot`). There are three layouts: 8 cells in 4 across × 2 down (16:9), 8 cells in one horizontal row (21:9), and 9 cells in 3 across × 3 down (1:1). Measure cell size from the finished sheet.

Sounds are not in this pack (the Unlimited pack was pictures only). A matching sound list lives in `SOUNDS.md` beside `vfx.md`, one line per effect, to be made later with a free sound tool (for example sfxr, chipTone, or Audacity). The sound id for each block is in the list below.

THE 41 BLOCKS

Each line is: id, name, element, in-game use, aspect ratio, frame layout and whether it loops, blend, matching sound, landing path, and the prompt words to search for.

001  vfx.fire.burst  |  fire  |  skill / hit  |  1:1  |  9 frames, 3×3, L→R then T→B; one-shot  |  blend `lighter`  |  sound `fire.burst`  |  lands in `assets/fx/vfx/fire_burst.webp`  |  find by: “A FIRE BURST from the centre of the cell”
002  vfx.fire.flame_loop  |  fire  |  ambient loop / skill  |  1:1  |  9 frames, 3×3, L→R then T→B; loops  |  blend `lighter`  |  sound `fire.flame_loop`  |  lands in `assets/fx/vfx/flame_loop.webp`  |  find by: “A standing FLAME LOOP”
003  vfx.fire.breath_stream  |  fire  |  skill  |  21:9  |  8 frames in one row, L→R; one-shot  |  blend `lighter`  |  sound `fire.breath_stream`  |  lands in `assets/fx/vfx/breath_stream.webp`  |  find by: “A FIRE BREATH STREAM travelling LEFT to RIGHT”
004  vfx.fire.embers  |  fire  |  ambient loop / after-effect  |  16:9  |  8 frames, 4×2, L→R then T→B; loops  |  blend `lighter`  |  sound `fire.embers`  |  lands in `assets/fx/vfx/embers.webp`  |  find by: “DRIFTING EMBERS”
005  vfx.ice.shard_burst  |  ice  |  skill / hit  |  1:1  |  9 frames, 3×3, L→R then T→B; one-shot  |  blend `lighter`  |  sound `ice.shard_burst`  |  lands in `assets/fx/vfx/shard_burst.webp`  |  find by: “An ICE SHARD BURST from the centre of the cell”
006  vfx.ice.frost_nova  |  ice  |  skill  |  1:1  |  9 frames, 3×3, L→R then T→B; one-shot  |  blend `lighter`  |  sound `ice.frost_nova`  |  lands in `assets/fx/vfx/frost_nova.webp`  |  find by: “A FROST NOVA RING expanding from the centre of the cell”
007  vfx.ice.freezing_breath  |  ice  |  skill  |  21:9  |  8 frames in one row, L→R; one-shot  |  blend `lighter`  |  sound `ice.freezing_breath`  |  lands in `assets/fx/vfx/freezing_breath.webp`  |  find by: “A FREEZING BREATH STREAM travelling LEFT to RIGHT”
008  vfx.ice.encase_hit  |  ice  |  skill / hit  |  16:9  |  8 frames, 4×2, L→R then T→B; one-shot  |  blend `lighter`  |  sound `ice.encase_hit`  |  lands in `assets/fx/vfx/encase_hit.webp`  |  find by: “An ICE-ENCASE HIT at the centre of the cell”
009  vfx.snow.snowfall_loop  |  snow  |  ambient loop  |  16:9  |  8 frames, 4×2, L→R then T→B; loops  |  blend `lighter`  |  sound `snow.snowfall_loop`  |  lands in `assets/fx/vfx/snowfall_loop.webp`  |  find by: “a gentle SNOWFALL LOOP”
010  vfx.snow.snowflake_sprites  |  snow  |  ambient (cuttable flake kit)  |  16:9  |  8 frames, 4×2, one unique flake per cell; sprites, not a cycle  |  blend `lighter`  |  sound `(none — use snow.snowfall_loop if needed)`  |  lands in `assets/fx/vfx/snowflake_sprites.webp`  |  find by: “individual SNOWFLAKE SPRITES, not an animation”
011  vfx.snow.blizzard_gust  |  snow  |  ambient / skill  |  21:9  |  8 frames in one row, L→R; one-shot  |  blend `lighter`  |  sound `snow.blizzard_gust`  |  lands in `assets/fx/vfx/blizzard_gust.webp`  |  find by: “a BLIZZARD GUST travelling LEFT to RIGHT”
012  vfx.wind.whoosh_slash  |  wind  |  skill / after-effect  |  21:9  |  8 frames in one row, L→R; one-shot  |  blend `lighter`  |  sound `wind.whoosh_slash`  |  lands in `assets/fx/vfx/whoosh_slash.webp`  |  find by: “A WIND WHOOSH SLASH travelling LEFT to RIGHT”
013  vfx.wind.gust_trails  |  wind  |  ambient loop / after-effect  |  16:9  |  8 frames, 4×2, L→R then T→B; loops  |  blend `lighter`  |  sound `wind.gust_trails`  |  lands in `assets/fx/vfx/gust_trails.webp`  |  find by: “HORIZONTAL GUST TRAILS”
014  vfx.wind.tornado_loop  |  wind  |  skill / ambient loop  |  1:1  |  9 frames, 3×3, L→R then T→B; loops  |  blend `lighter`  |  sound `wind.tornado_loop`  |  lands in `assets/fx/vfx/tornado_loop.webp`  |  find by: “A TORNADO HURRICANE LOOP”
015  vfx.earth.dirt_kickup  |  earth  |  hit / after-effect  |  16:9  |  8 frames, 4×2, L→R then T→B; one-shot  |  blend `lighter`  |  sound `earth.dirt_kickup`  |  lands in `assets/fx/vfx/dirt_kickup.webp`  |  find by: “a DIRT AND DUST KICK-UP”
016  vfx.earth.rock_eruption  |  earth  |  skill  |  16:9  |  8 frames, 4×2, L→R then T→B; one-shot  |  blend `lighter`  |  sound `earth.rock_eruption`  |  lands in `assets/fx/vfx/rock_eruption.webp`  |  find by: “a ROCK ERUPTION bursting UP”
017  vfx.earth.ground_crack  |  earth  |  skill / after-effect  |  21:9  |  8 frames in one row, L→R; one-shot (crack remains in last frame)  |  blend `lighter`  |  sound `earth.ground_crack`  |  lands in `assets/fx/vfx/ground_crack.webp`  |  find by: “a GROUND CRACK AND DEBRIS”
018  vfx.water.splash  |  water  |  hit  |  16:9  |  8 frames, 4×2, L→R then T→B; one-shot  |  blend `lighter`  |  sound `water.splash`  |  lands in `assets/fx/vfx/splash.webp`  |  find by: “a LARGE IMPACT SPLASH”
019  vfx.water.waterfall_loop  |  water  |  ambient loop  |  16:9  |  8 frames, 4×2, L→R then T→B; loops (vertically tileable)  |  blend `lighter`  |  sound `water.waterfall_loop`  |  lands in `assets/fx/vfx/waterfall_loop.webp`  |  find by: “a WATERFALL LOOP TILE”
020  vfx.water.rain  |  water  |  ambient loop  |  16:9  |  8 frames, 4×2, L→R then T→B; loops  |  blend `lighter`  |  sound `water.rain`  |  lands in `assets/fx/vfx/rain.webp`  |  find by: “a RAIN LOOP”
021  vfx.magma.pool_loop  |  magma  |  ambient loop  |  16:9  |  8 frames, 4×2, L→R then T→B; loops  |  blend `lighter`  |  sound `magma.pool_loop`  |  lands in `assets/fx/vfx/pool_loop.webp`  |  find by: “A BUBBLING MAGMA POOL LOOP”
022  vfx.magma.lava_burst  |  magma  |  skill / hit  |  1:1  |  9 frames, 3×3, L→R then T→B; one-shot  |  blend `lighter`  |  sound `magma.lava_burst`  |  lands in `assets/fx/vfx/lava_burst.webp`  |  find by: “A LAVA BURST from the bottom centre”
023  vfx.steam.vent_puff  |  steam  |  ambient loop  |  16:9  |  8 frames, 4×2, L→R then T→B; loops  |  blend `lighter`  |  sound `steam.vent_puff`  |  lands in `assets/fx/vfx/vent_puff.webp`  |  find by: “a STEAM VENT PUFF LOOP”
024  vfx.steam.cloud_dissipate  |  steam  |  after-effect  |  16:9  |  8 frames, 4×2, L→R then T→B; one-shot  |  blend `lighter`  |  sound `steam.cloud_dissipate`  |  lands in `assets/fx/vfx/cloud_dissipate.webp`  |  find by: “a STEAM CLOUD DISSIPATING”
025  vfx.light.godrays  |  light  |  ambient loop  |  16:9  |  8 frames, 4×2, L→R then T→B; loops  |  blend `lighter`  |  sound `light.godrays`  |  lands in `assets/fx/vfx/godrays.webp`  |  find by: “GOD-RAY BEAMS”
026  vfx.light.lens_glints  |  light  |  after-effect / ambient loop  |  16:9  |  8 frames, 4×2, L→R then T→B; loops  |  blend `lighter`  |  sound `light.lens_glints`  |  lands in `assets/fx/vfx/lens_glints.webp`  |  find by: “LENS GLINTS AND REFLECTIONS”
027  vfx.light.glow_pulse  |  light  |  after-effect / ambient loop  |  1:1  |  9 frames, 3×3, L→R then T→B; loops  |  blend `lighter`  |  sound `light.glow_pulse`  |  lands in `assets/fx/vfx/glow_pulse.webp`  |  find by: “A GLOW PULSE at the centre of the cell”
028  vfx.laser.beam  |  laser  |  skill  |  21:9  |  8 frames in one row, L→R; start 1–2 / loop 3–5 / end 6–8  |  blend `lighter`  |  sound `laser.beam`  |  lands in `assets/fx/vfx/beam.webp`  |  find by: “A LASER BEAM travelling LEFT to RIGHT”
029  vfx.laser.charge_orb  |  laser  |  skill / after-effect  |  1:1  |  9 frames, 3×3, L→R then T→B; charge 1–6 / loop 7–9  |  blend `lighter`  |  sound `laser.charge_orb`  |  lands in `assets/fx/vfx/charge_orb.webp`  |  find by: “A LASER CHARGE-UP ORB at the centre of the cell”
030  vfx.electric.lightning_arc  |  electric  |  skill / hit  |  21:9  |  8 frames in one row, L→R; one-shot  |  blend `lighter`  |  sound `electric.lightning_arc`  |  lands in `assets/fx/vfx/lightning_arc.webp`  |  find by: “A LIGHTNING ARC striking LEFT to RIGHT”
031  vfx.electric.sparks  |  electric  |  after-effect / ambient loop  |  16:9  |  8 frames, 4×2, L→R then T→B; loops  |  blend `lighter`  |  sound `electric.sparks`  |  lands in `assets/fx/vfx/sparks.webp`  |  find by: “ELECTRIC SPARKS”
032  vfx.explode.small  |  explode  |  hit / skill  |  1:1  |  9 frames, 3×3, L→R then T→B; one-shot  |  blend `lighter`  |  sound `explode.small`  |  lands in `assets/fx/vfx/explode_small.webp`  |  find by: “A SMALL EXPLOSION at the centre of the cell”
033  vfx.explode.medium  |  explode  |  hit / skill  |  1:1  |  9 frames, 3×3, L→R then T→B; one-shot  |  blend `lighter`  |  sound `explode.medium`  |  lands in `assets/fx/vfx/explode_medium.webp`  |  find by: “A MEDIUM EXPLOSION at the centre of the cell”
034  vfx.explode.large  |  explode  |  skill  |  1:1  |  9 frames, 3×3, L→R then T→B; one-shot (this sheet alone has a shockwave ring)  |  blend `lighter`  |  sound `explode.large`  |  lands in `assets/fx/vfx/explode_large.webp`  |  find by: “A LARGE EXPLOSION WITH SHOCKWAVE”
035  vfx.meteor.trail  |  meteor  |  skill / after-effect  |  21:9  |  8 frames in one row, L→R; loops (held in flight)  |  blend `lighter`  |  sound `meteor.trail`  |  lands in `assets/fx/vfx/meteor_trail.webp`  |  find by: “A FALLING METEOR TRAIL held in the middle of the cell”
036  vfx.meteor.impact  |  meteor  |  hit / skill  |  1:1  |  9 frames, 3×3, L→R then T→B; one-shot  |  blend `lighter`  |  sound `meteor.impact`  |  lands in `assets/fx/vfx/meteor_impact.webp`  |  find by: “A METEOR IMPACT EXPLOSION at the centre of the cell”
037  vfx.juice.hit_sparks  |  juice  |  hit  |  16:9  |  8 frames, 4×2, L→R then T→B; one-shot  |  blend `lighter`  |  sound `juice.hit_sparks`  |  lands in `assets/fx/vfx/hit_sparks.webp`  |  find by: “GENERIC HIT SPARKS”
038  vfx.juice.impact_rings  |  juice  |  hit / after-effect  |  1:1  |  9 frames, 3×3, L→R then T→B; one-shot  |  blend `lighter`  |  sound `juice.impact_rings`  |  lands in `assets/fx/vfx/impact_rings.webp`  |  find by: “IMPACT FLASH RINGS expanding from the centre of the cell”
039  vfx.juice.buff_aura  |  juice  |  after-effect / ambient loop  |  1:1  |  9 frames, 3×3, L→R then T→B; loops  |  blend `lighter`  |  sound `juice.buff_aura`  |  lands in `assets/fx/vfx/buff_aura.webp`  |  find by: “A BUFF AURA LOOP around an empty centre”
040  vfx.juice.heal_shield  |  juice  |  after-effect / skill  |  1:1  |  9 frames, 3×3, L→R then T→B; form 1–4 / loop 5–9  |  blend `lighter`  |  sound `juice.heal_shield`  |  lands in `assets/fx/vfx/heal_shield.webp`  |  find by: “A HEAL AND SHIELD BUBBLE at the centre of the cell”
041  vfx.juice.dash_mirage  |  juice  |  mirage / after-effect  |  21:9  |  8 frames in one row, L→R; one-shot  |  blend `lighter`  |  sound `juice.dash_mirage`  |  lands in `assets/fx/vfx/dash_mirage.webp`  |  find by: “A DASH AFTERIMAGE AND MIRAGE travelling LEFT to RIGHT”

That is the whole library. Add `vfx.md` to the repo, take in whatever pictures are already in Higgsfield history, leave any missing block marked pending, and wait for the owner's approval before the sheets go into the game.
