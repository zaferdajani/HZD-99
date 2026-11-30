# CLAWBYTE — the water's effects and the Foundry's melt (9 blocks)

**For the browser agent working the Higgsfield website on the owner's account.** Model **GPT Image 2.6**, the **Unlimited** pack only (never spend credits; stop and tell the owner if one would), quality High and 2K if offered, the aspect ratio given, the number of images given. Attach the references in the order listed, paste the prompt exactly. Report at the end how many finished and which failed, with the reason.

Why (owner, 2026-11-30): "water that has lines in it instead of actual water texture with water effects, maybe some waves" · "splashing sounds, ripple in the water when I walk on, or splashes, all of that. I need juice to be in the game for all kingdoms." The water is now drawn from the generated plates (`js/water.js`); the splash is ONE still per take, grown and thinned by `tools/waterfx.py` — a stand-in. These sheets replace it with real motion, and give the Foundry's melt its own plate instead of the water's recoloured.

---

## 001 — water.vfx.splash_seq

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality High · 2K · **2 images**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/splash_ref.jpg

Prompt:

```text
IMAGE 1 shows ONLY how the water looks (its colour, its white-green foam, how its drops catch the light): take nothing of its shape or framing. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous SPLASH of a small body falling into still water, seen from the side at water level: 1) the surface just broken, a low ring of foam; 2) a crown of water rising, thin and narrow; 3) the crown taller and opening outward, drops leaving its rim; 4) the crown at its full height, a spray of drops above it; 5) the crown's walls thinning and falling outward, a central column rising; 6) the column falling back, drops raining down; 7) foam spreading flat on the surface, a few last drops; 8) a low ring of foam fading on the surface. The water line is at the SAME height in every frame, the splash centred in each frame, same size and scale throughout, evenly spaced, no grid lines, no numbers. Drawn on ONE flat pure BLACK background #000000, nothing else. No glow, no light round it, no text.
```

## 002 — water.vfx.wade_wake

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality High · 2K · **2 images**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/water/env_surface_0.webp

Prompt:

```text
IMAGE 1 shows ONLY how the water looks (its teal-green colour, its painted waves and highlights): take nothing of its framing. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous loop of the water's SURFACE where a small figure WADES through it, seen from the side, very low, almost level with the surface: a band of water surface across the middle of each frame, with a bow wave pushed up in front of a gap where the legs are and a V-shaped wake of ripples trailing behind, the ripples spreading and flattening as they move away; the cycle repeats seamlessly from frame 8 back to frame 1. ONLY the water: no figure, no legs, no creature. Same scale in every frame, the surface line at the same height, evenly spaced, no grid lines, no numbers. Drawn on ONE flat pure BLACK background #000000 above and below the water band. No glow, no outlines, no rings of light, no text.
```

## 003 — water.vfx.droplets

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality High · 2K · **2 images**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/water/vfx_splash_1.webp

Prompt:

```text
IMAGE 1 shows ONLY how the water's drops look (clear water catching light, white-green foam): take nothing of its shape or framing. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous SPRAY OF DROPLETS thrown up from a point at the bottom centre of each frame and falling back: 1) a tight burst of drops just leaving the point; 2) drops fanning upward and outward; 3) the fan wider, drops stretched by their speed; 4) the drops at the top of their arcs, round; 5) beginning to fall; 6) falling, spreading wider; 7) the last drops near the bottom; 8) a few tiny drops left. Same scale in every frame, evenly spaced, no grid lines, no numbers. Drawn on ONE flat pure BLACK background #000000, nothing else. No glow, no light round it, no motion lines, no text.
```

## 004 — water.vfx.sparkle

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality High · 2K · **2 images**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/water/env_surface_0.webp

Prompt:

```text
IMAGE 1 shows ONLY how the light lies on this water (warm yellow-green glints on teal waves): take nothing of its framing. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous loop of SUNLIGHT GLINTING on a wavy water surface, seen from the side, low: only the glints — small bright broken highlights lying along the crests of the waves across the middle of each frame — appearing, brightening, sliding a little along the crests and fading, so the eight frames loop seamlessly. Only the glints, never the water body, never a continuous line. Same scale in every frame, evenly spaced, no grid lines, no numbers. Drawn on ONE flat pure BLACK background #000000, nothing else. No stars, no lens flares, no rings, no text.
```

## 005 — melt.env.surface

- Model: **GPT Image 2.6** · aspect ratio **21:9** · quality High · 2K · **2 images**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/water/env_surface_0.webp

Prompt:

```text
IMAGE 1 shows ONLY the layout to follow (a wavy surface across the top and the body below it, seen from the side at eye level): take nothing of its colour or material — this one is MOLTEN IRON, not water. A long horizontal band of MOLTEN METAL in a foundry trench seen from the side at eye level: the slow heavy wavy surface across the top fifth, glowing yellow-white where it is hottest, plates of dark cooling crust drifting on it with bright cracks between them, below the surface the thick orange-red melt darkening to deep red at the bottom, slow convection swirls, a few rising bubbles. Rich saturated colour, deep contrast, never washed out or grey. The left and right edges must join seamlessly when tiled side by side. No sparks flying out of frame, no flames above it, no creatures, no text.
```

## 006 — melt.vfx.splash_seq

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality High · 2K · **2 images**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/splash_ref.jpg

Prompt:

```text
IMAGE 1 shows ONLY the shape and timing of a splash: take nothing of its colour or material — this one is MOLTEN IRON, thick and heavy, not water. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous SPLASH of something falling into a pool of molten metal, seen from the side at its surface: 1) the surface broken, a ring of glowing melt; 2) a thick crown of molten metal rising, yellow-white at its edges; 3) the crown taller, heavy drops of glowing metal leaving its rim, a puff of flame; 4) at full height, drops and a burst of fire above it; 5) the crown falling back, the drops cooling orange as they fall; 6) the melt sloshing back, small flames; 7) the surface settling, dark crust re-forming; 8) a few last glowing drops and a wisp of smoke. The surface line at the SAME height in every frame, centred, same scale throughout, evenly spaced, no grid lines, no numbers. Drawn on ONE flat pure BLACK background #000000, nothing else. No text.
```

## 007 — water.vfx.splash_step

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality High · 2K · **2 images**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/splash_ref.jpg

Prompt:

```text
IMAGE 1 shows ONLY how the water looks (its colour, its white-green foam, how its drops catch the light): take nothing of its shape or framing. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous a STEP SPLASH, seen from the side at water level, of a small robot foot stepping down into shallow water and lifting out again: 1) the foot's print just breaking the surface; 2) a low fan of water thrown forward and back; 3) the fan at its widest, small drops leaving it; 4) the fan falling, a little crown; 5) drops raining back; 6) a small ripple of foam; 7) the foam spreading flat; 8) almost calm. Small and quick, low to the surface. The water line is at the SAME height in every frame, the effect centred in each frame, same size and scale throughout, evenly spaced, no grid lines, no numbers. Drawn on ONE flat pure BLACK background #000000, nothing else. No glow, no light round it, no text.
```

## 008 — water.vfx.splash_breach

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality High · 2K · **2 images**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/splash_ref.jpg

Prompt:

```text
IMAGE 1 shows ONLY how the water looks (its colour, its white-green foam, how its drops catch the light): take nothing of its shape or framing. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous a FISH BREACH, seen from the side at water level, of a fish bursting UP out of the water and the water it tears up with it (the fish itself NOT drawn, only the water): 1) the surface bulging up; 2) the surface tearing open, a tall narrow column of water and spray rising; 3) the column at full height with a sheet of water peeling off it; 4) spray thrown up and outward; 5) the column collapsing, drops falling; 6) a ring of foam and falling drops; 7) foam spreading; 8) foam fading. The water line is at the SAME height in every frame, the effect centred in each frame, same size and scale throughout, evenly spaced, no grid lines, no numbers. Drawn on ONE flat pure BLACK background #000000, nothing else. No glow, no light round it, no text.
```

## 009 — water.vfx.splash_out

- Model: **GPT Image 2.6** · aspect ratio **16:9** · quality High · 2K · **2 images**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/refs/splash_ref.jpg

Prompt:

```text
IMAGE 1 shows ONLY how the water looks (its colour, its white-green foam, how its drops catch the light): take nothing of its shape or framing. Game visual effect, the effect ALONE: Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, one continuous a CLIMBING-OUT SPLASH, seen from the side at water level, of a small body pulling itself up and out of the water: 1) water heaving up as it rises; 2) a sheet of water pouring off upward and sideways; 3) water streaming down in ropes and drops; 4) drops falling back, a skirt of foam; 5) drips falling; 6) a small ring of foam; 7) foam spreading; 8) almost calm. The water line is at the SAME height in every frame, the effect centred in each frame, same size and scale throughout, evenly spaced, no grid lines, no numbers. Drawn on ONE flat pure BLACK background #000000, nothing else. No glow, no light round it, no text.
```
