# GLACIERE'S THRONE HALL — the empty plate the game needs (owner, 2026-12-04)

Her throne intro works in the game (review branch `claude/glaciere-d3-throne-review`, switched off): she wakes on the crown, steps off it in a real arc and lands on a lower perch. What it cannot show yet is the HALL: GPT's 01 painting has the throne and the ledges painted into it, at places where the game's own perches are not, so used as the backdrop it would show footing that isn't there. The throne and ledges are already separate props in the game (06). This block asks for the same hall with NOTHING to stand on in it.

## 001 — world.glaciere.throne_hall_empty

- Lands in `assets/source/logbook/world/glaciere_throne_hall_empty_0.webp`
- Aspect ratio **21:9** - **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/glaciere_throne_hall_01.jpg
- The prompt ends with: *NOT washed grey, NOT flat fog, NOT desaturated.*

```text
IMAGE 1 is this game's approved painting of Glaciere's gilded ice throne hall. Paint THE SAME HALL - the same Icelandic black basalt and blue ice architecture, the tall gothic ice arches and windows, the antique gold trim, the violet light glowing under the ice, the aurora and the snowy mountains seen through the windows, the same lighting, palette and painted finish - but EMPTY: remove the throne, remove every ledge, shelf, table and pedestal, remove the creature. Nothing anyone could stand on anywhere above the floor: the space between the floor and the vaulted ceiling is open air in front of the walls and windows. Keep a flat, readable floor of dark polished ice along the whole bottom of the picture, its top edge level and straight across the full width, about one sixth of the picture's height from the bottom. Wide side view for a 2D side-scrolling action game, the camera square on to the back wall, the hall wide enough to fill the frame edge to edge with no vignette. Background art only: no characters, no creatures, no effects, no text, no frame, no UI. Rich saturated colour and real contrast with deep true blacks in the shadows - NOT washed grey, NOT flat fog, NOT desaturated.
```

## THE THRONE AT HER OWN SCALE (2026-12-06, the owner: "Do what's best")

D3's fight stays as built and tested: the crown perch is 6 tiles (192 px) and her body about 200 px nose to tail.
The throne is drawn for that crown rather than the crown widened to the reference's three body lengths (a fight and
route change). When both pictures here are in, `tools/glaciere-throne-cut.py` cuts them and the review mock is
switched on (docs/ART_QUEUE.md 2co).

## 002 — world.d3.throne_crown

- Lands in `assets/source/logbook/world/d3_throne_crown_0.webp`
- Aspect ratio **4:3** - **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/claude/glaciere-d3-throne-review/assets/world/d3_throne/throne.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/characters/glaciere/glc_idle.webp
- The prompt ends with: *no rim light, no outline, no glow round any piece.*

```text
IMAGE 1 is an ice throne for a 2D side-scrolling game: blue faceted ice crystal set in dark gold filigree, a flat seat, a fan of ice spires behind it, painted in a rich, finished, realistic fantasy style. IMAGE 2 is GLACIERE, the crystal unicorn who sleeps on this throne. Redraw THE SAME THRONE — the same ice, the same gold filigree, the same spires, the same painting style and light — but at HER scale: its flat seat, the place she lies down on, is exactly as long as her body from nose to tail in IMAGE 2, and no longer; the whole throne, arms included, is at most one and a third of her body length wide; the spires rise behind the seat to about twice the seat's height. True side view, seen from the front at the height of the seat, the seat's top edge perfectly level and clean so it reads as a place to stand and lie. Take from IMAGE 2 only her length, to size the seat: do NOT draw her. No characters, no creatures, no snow on the seat, no sky, no floor, no ground plane, no shadow on the ground, no text, no borders. Background ONE flat pure green #00FF00 edge to edge. Rich colour and real contrast; no rim light, no outline, no glow round any piece.
```
