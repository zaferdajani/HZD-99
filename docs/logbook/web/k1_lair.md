# CLAWBYTE - Kingdom 1, the lion's lair: what is still missing after the START HERE pack (4 blocks)

ChatGPT image generator (or Higgsfield GPT Image 2.6, quality High, 2K), **2 images** each. For each block: attach the references in order (open each link, save the picture, upload it), paste the WHOLE prompt as one paragraph, and check the box shows its last words before you send. Every reference is pinned to the new plates (START HERE pack and the independent layers, archived in `assets/source/k1lair/`). The sizes come from measurements of the game at phone scale (844x390) and at its widest view (16:9: the world view is 960x540 logical, letterboxed), at both camera limits in the room: `scratchpad r3/measure_cover.cjs`, numbers in docs/OWNER_ORDERS.md.

## world.k1.lair_west

- Lands in `assets/backgrounds/lair_a4.webp` (the room plate, extended); `js/lair.js lairDrawPlate` then draws the extension instead of the plate mirrored at its west edge
- Unblocks: the second sun and the second cart wheel on the left of the screen whenever she is in the west half of the lair (measured: 168 world px, 224 plate px, uncovered at the west camera limit in every framing; 24 world px, 31 plate px, at the top in the fight's framing; nothing at the east limit)
- Aspect ratio **21:9** - **2 images**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/k1lair/clear_socket.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/k1lair/same_mountain_collage.webp
- The prompt ends with: *NOT washed grey, NOT flat fog.*

```text
IMAGE 1 is a finished painting from this game: a warm sunset meadow with ruined stone arches and a water tank on the left, misty blue cliffs and flat-topped trees in the distance, and a raised rock shelf with a dark socket on the right. IMAGE 2 shows how this place fits the game (ONLY for its look, take nothing of its layout). Make IMAGE 1 WIDER AND A LITTLE TALLER, AND CHANGE NOTHING THAT IS ALREADY IN IT: keep every pixel of IMAGE 1 exactly where it is, same scale, same colours, and paint NEW picture only around it - a new strip on the LEFT side that is 16 percent of IMAGE 1's width, and a new strip along the TOP that is 6 percent of IMAGE 1's height. The new left strip continues what is at IMAGE 1's left edge outward, as more of the same place: the same sunset sky and clouds, the same misty meadow hills and a few more broken stone ruins further away and smaller, the grassy stone ledge along the bottom continuing at the same height with the same moss and stones. The new top strip is more of the same sky and clouds. There is ONE sun only, the one already in IMAGE 1: do NOT paint a second sun, do NOT repeat or mirror the cart wheel, the arches or the tank, do NOT add any rock shelf, cliff wall, door, cave or gate on the left. No characters, no animals, no text, no frame, no border. Hand-painted 2D game art, the same painterly finish and soft warm light as IMAGE 1, rich colour and real contrast - NOT washed grey, NOT flat fog.
```

## world.k1.lair_hedge

- Lands in `assets/characters/cover/hedge.webp` (one strip in place of the repeated tile); `js/lair.js lairHedgeTiles` then lays the one strip along the floor
- Unblocks: the hedge reading as ONE mass (owner, 2026-12-05). Measured: the band runs 1200 world px along the lair's floor (from its west edge to 110 px short of the gate) at 122 px tall, about 10 to 1; the six hiding places are along it every 186 px
- Aspect ratio **21:9** - **2 images**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/k1lair/hedge_continuous.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/k1lair/gate_concealed.webp
- The prompt ends with: *real contrast, NOT washed grey.*

```text
IMAGE 1 is this game's low broad-leaf hedge: copy its plants, its leaf shapes, its colours and its painted finish exactly. IMAGE 2 shows the place it grows (ONLY for its light and colour, take nothing of its layout). Paint ONE CONTINUOUS low hedge of these same broad-leaf plants as a single long band across the WHOLE width of the picture, edge to edge, on a fully TRANSPARENT background. The band is one mass, not a row of separate bushes: the plants overlap and lean into each other with no gaps, the crowns rise and fall in an irregular line, no plant repeats at the same size, and both ends of the band fade into a few smaller leaves so it can stand alone. The band fills the BOTTOM 30 percent of the picture; above it is nothing at all (transparent). Its bottom edge is a straight line of roots and stems going into the ground, so it can stand on a floor. Seen exactly side-on, like scenery in a 2D side-scrolling game, lit from the upper left by warm late sun. No ground, no rocks, no sky, no characters, no text. Hand-painted 2D game art in the finish of IMAGE 1, rich colour and real contrast, NOT washed grey.
```

## world.k1.lair_perch

- Lands in `assets/backgrounds/lair_perch.webp`; `js/lair.js` (the perches: `LAIR_PERCH_SET`) then draws it in place of the ledge crown on a stem of textured rock
- Unblocks: the two perches he dives from drawn as one painted rock each (owner, 2026-12-05: "paint over the silver palm ledges so they read as natural rock or roots"); now they are the START HERE terrain crown (05) on a stem shaped in code and filled with the kingdom's rock. Measured: each perch is 160 world px wide (5 tiles), its flat walkable top 128 px over the floor
- Aspect ratio **1:1** - **2 images**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/k1lair/terrain_source.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/k1lair/gate_revealed.webp
- The prompt ends with: *real contrast, NOT washed grey.*

```text
IMAGE 1 is this game's painted walkable ground: copy its grass top, its mossy brown-grey stone, its rust and its painted finish exactly. IMAGE 2 is the place it stands in (ONLY for its warm light and colour). Paint ONE natural rock outcrop to stand in a 2D side-scrolling game, seen exactly side-on, on a fully TRANSPARENT background: a solid pillar of mossy stone with a few thick old roots wrapped round it, growing up from the ground to a FLAT, LEVEL grass top that a character stands on. The outcrop is 5 units wide and 4 units tall from its foot to its flat top: the top is a straight level line of short grass across its whole width, slightly overhanging, and the pillar under it is a little narrower, with a rough broad foot at the bottom that sits on the ground. No plants taller than ankle height on the top, nothing hanging in front of the top line, no metal, no pipes, no palm. One outcrop only, centred, filling most of the picture. Lit from the upper left by warm late sun. No ground strip, no sky, no characters, no text. Hand-painted 2D game art in the finish of IMAGE 1, rich colour and real contrast, NOT washed grey.
```

## world.k1.lair_gate_rock

- Lands in `assets/backgrounds/lair_gate.webp`; `js/lair.js lairGateImg` then draws it as it is, without the warm multiply laid over the cutout
- Unblocks: the gate's stone surround in the lair's own warm rock, as 02 shows it (the START HERE cutout, 03, is cut in a cooler grey-blue stone than the plate's rock; the game lays the lair's warm light over it). Measured: in the plate the arch is 300 plate px wide, its steps' foot on the floor line; the cutout is drawn at 0.38 of its 1254 px
- Aspect ratio **1:1** - **2 images**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/k1lair/oblique_gate.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/k1lair/gate_revealed.webp
- The prompt ends with: *real contrast, NOT washed grey.*

```text
IMAGE 1 is this game's oblique machine gate cut out of rock: keep its shape, its cable-wrapped metal arch, its boxes, its steps, its dark tunnel and its outline EXACTLY, same size and same place in the picture, on the same fully TRANSPARENT background. IMAGE 2 shows the same gate set into the warm rock under a grassy shelf at sunset. Repaint ONLY the rough rock surround of IMAGE 1 so it is the rock of IMAGE 2: warm brown and ochre stone with rust stains, a little green moss in the cracks, a few thin hanging vines on the upper rim, lit warm from the upper left - instead of cold blue-grey stone. The metal arch keeps its cool steel colour, the tunnel stays dark with a faint teal glint far inside, the steps stay stone. Nothing new is added around it, no ground, no sky, no light round its edge. Hand-painted 2D game art in the finish of IMAGE 2, rich colour and real contrast, NOT washed grey.
```
