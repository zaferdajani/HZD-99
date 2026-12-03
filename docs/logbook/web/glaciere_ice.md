# GLACIERE'S ICE — the perches she leaps between, and her tornado (owner, 2026-12-03)

Owner, 2026-12-03: "The unicorn glacier was flying like a floating leaflet instead of actually unicorn flying, which made me think it should be a unicorn that jumps between ice platforms in a snowy environment ... Glacier has Thunderbolt now and other skills such as Tornado or Snowstorm that slows me."

Two pictures still missing from her fight. D3's five perches are drawn today as a crown of the Frozen Archives' own generated ground on a rock stem (js/kingdom-ground.js drawPlatRock), because both takes of `world.unicorn.ledges` came back as floating islands with icicles hanging under them, which the ledger refuses ("a deck only where it is the way up, and solid"). The snowstorm ships on the kingdom's own `fx_snow` and `fx_gust` sheets; the tornado is NOT in the game and waits for its own sheet.

## 001 — world.unicorn.perches

- Lands in `assets/world/D/ledge_*.webp` (cut by `tools/worldart.py`, one portrait plate, three ledges top to bottom)
- Aspect ratio **9:16** - **2 images**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/backgrounds/rock_a.jpg
- The prompt ends with: *grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 shows ONLY this game's painted ground style (hand-painted material, chunky readable forms, soft painted light): copy its finish, take NOTHING of its subject. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: everything built, grown or ruined is MACHINE - plates, pipes, cables, rivets, gears - overgrown by its kingdom's own nature. Thick shelves of clear blue glacier ice with packed snow on top, frozen steel plates and a buried pipe showing faintly inside the ice. THREE separate walkable LEDGE OBJECTS stacked one above the other with wide gaps - SMALL about 4 times as wide as tall, MEDIUM about 6 times as wide as tall, LARGE about 10 times as wide as tall - seen side-on, each a SOLID block of ice whose walkable top is a gentle natural curve of packed snow, a solid ice body under the top about a third as deep as it is wide, ending at the bottom in a clean flat cut (the game draws the stem it stands on). NOT a floating island: NO icicles, drips, hanging roots, tendrils or loose chunks under it, no pointed or tapering underside, no straight edges, no square corners. Background ONE flat pure green #00FF00. No text. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## 002 — glaciere.fx.tornado

- Lands in `assets/source/logbook/glaciere/fx_tornado_0.webp`
- Aspect ratio **16:9** - **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/slash_style.jpg
- The prompt ends with: *no ground, no text, no borders.*

```text
IMAGE 1 is this game's own effect sheet: copy ONLY its finish - painted self-luminous energy, crisp tapered shapes, a few fine motes on pure black. Take NOTHING of its shapes, layout or colours (use the colours named below). Game art for CLAWBYTE, a 2D side-scrolling metroidvania of machine animals. A TORNADO OF SNOW AND ICE raised by a crystal unicorn's horn: a tall narrow funnel of white and pale ice-blue wind, thin at its foot where it touches the ground and wide at its top, spinning, carrying snow flakes and small shards of ice round it, faint violet light deep inside. ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom: frames 1-2 the funnel rising out of a swirl of snow on the ground, frames 3-6 the full funnel spinning (one continuous loop: 6 leads back into 3), frames 7-8 the funnel unwinding and the snow falling away. The funnel stands upright and centred in every cell, its foot on the same baseline at the bottom of each cell, the same height in frames 3-6, about 3 times as tall as wide. Pure flat black background #000000 edge to edge. Premium hand-painted game VFX. No characters, no creature, no ground, no text, no borders.
```
