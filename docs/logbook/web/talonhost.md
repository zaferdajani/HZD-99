# TALONHOST, REMADE — a real peregrine, its aerie, its purification (owner, 2026-12-07)

Owner, 2026-12-07: "when I defeated it, purifying it needed a better video ... it needs a whole new artwork for
the game, for the play, for the fights, for everything. Just like we did for the other bosses ... it was so bad
and so basic. Everything about it ... Even by the way, the background, the environment ... needs a wider screen,
needs so much interaction ... You need to download a lot of real falcons images in multiple motions in their
attacks and learn from it to do the artwork that we need."

**IN THE GAME (2026-12-09):** the owner's ChatGPT round for 001-017 is drawn by `js/talon.js` (cut by `tools/talon-cut.py`); the aerie is its arena (`js/aerie.js`, B4 46 wide); the film (018) is still owed.

**The full GPT pack (18 prompts, the sage set: plate, 13 move sheets, its thrown feather, the arena, the film; with every reference) is `docs/handoff/talonhost_gpt/` — start at its `READ_FIRST_FOR_GPT.md`. The blocks below are the first draft it grew from.**

What is in the game today (`assets/characters/eagle_parts.webp`): a heraldic eagle seen FROM THE FRONT, wings
spread like a crest, hung from a ceiling cable. No side view, no real flight, no stoop. Everything below replaces
it: a robotic PEREGRINE seen side-on, flying the way a peregrine flies.

## What the photos teach (36 iNaturalist photos, `assets/source/reference/falcon/`)

Contact sheet: `assets/source/reference/falcon/_study.jpg` (credits in `SOURCES.json`).

1. **The stoop is a teardrop.** Wings folded tight to the body, wrists out a little, tail closed to a point;
   the bird is a dart, head first. It does not flap at all in the dive.
2. **Before the stoop it climbs and turns over**: powerful deep strokes upward, then a half-roll, then the fold.
3. **Closing in, the wings sweep back into a W/anchor shape** (wrists forward, tips back), not straight out.
4. **The strike is with the feet**, thrown forward at the last instant, toes open, the body pitched back and the
   wings flared up to brake. The beak is not the weapon.
5. **Braking and landing**: wings straight up and forward, tail fanned wide and down, legs reaching.
6. **Binding**: it grips the prey and carries it with deep slow strokes, legs hanging under the body.
7. **Mantling**: on the ground over prey it hunches and spreads its wings like a cloak, head low, staring out.
8. **Take-off**: a crouch, a jump, wings swung down in one huge stroke.
9. **The shape of a peregrine**: long pointed wings, short tail, a compact heavy chest, a dark "helmet" hood and a
   dark moustache stripe under the eye, barred underparts, big yellow feet.

The game's fight already has these beats (code, 2026-12-07): climb → STOOP → bind/carry → release; glide and
swoop; land and rest; the art below is drawn for those beats one-to-one.

## Rules for every sheet below

- Character: **TALONHOST**, a robotic peregrine falcon infected by the Eye. Slate-blue armour plates barred with
  pale steel like a peregrine's breast, a dark gunmetal hood and moustache visor, a brass beak tip and cere, brass
  feet with steel talons, ONE infected red eye (the left one stays dim blue). The infection: thin red cracks
  running from the eye down the neck plates. Long pointed wings of overlapping metal feather blades.
- Size: in the game it is about **two times the hero's height** standing, wingspan about **five times** her height.
- The sheets are 16 frames, 4 across, 4 down, on flat pure green `#00FF00`, cut by `tools/sheet16-cut.py`.
- Every prompt names the palette in words. No outline, no rim light, no glow round the body.

## 001 — talonhost.approve.plate_v2

- Lands in `assets/source/logbook/talonhost/approve_plate_v2_0.webp`
- Aspect ratio **16:9** - **1 image** (the plate every later sheet copies)
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/reference/falcon/_study.jpg
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/beasts/alpha2/green_plate.jpg
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- The prompt ends with: *dim blue.*

```text
IMAGE 1 is a sheet of PHOTOS of real peregrine falcons: take from it ONLY the anatomy - the compact heavy chest, the long pointed wings, the short tail, the dark hood and moustache stripe, the big feet - take nothing else. IMAGE 2 is a finished game plate of another machine animal in this game: copy its MATERIAL, LIGHTING and FINISH exactly (painted, 3D-shaded metal, smooth and finished), take nothing of its shape. IMAGE 3 is the hero, a small robot cat, drawn ONLY for scale: draw her small at the bottom-left, standing, exactly as she is, at the scale described below. Game art for CLAWBYTE, a 2D side-scrolling metroidvania in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE CHARACTER PLATE of TALONHOST, a ROBOTIC PEREGRINE FALCON, standing on the ground in a true side view facing LEFT, wings half open as if about to take off, the way a real peregrine stands: upright, chest forward, feet gripping. Its body is built of slate-blue armour plates barred across the chest with pale steel bands like a peregrine's barred breast; a dark gunmetal hood over the head and a dark gunmetal moustache plate running down under the eye; a short hooked beak with a brass tip and a brass cere; brass legs and feet with long curved steel talons; long pointed wings of overlapping slate-blue metal feather blades with pale steel bars, the tips darker; a short squared tail of metal feathers. It is infected: its near eye glows a deep red with thin red cracks running from the eye down the neck plates; its far eye is dim blue. Standing, it is about two times the hero's height. Pure black background. No ground line, no cast shadow, no text. NO outline, NO rim light, NO glow round the body; light only in its eyes and the red cracks; the far eye is dim blue.
```

## 002 — talonhost.sheet.flight

Glide, power strokes, banking turn: the fight's `glide` and `swoop` and the climb between moves.

- Lands in `assets/source/logbook/talonhost/sheet_flight_0.webp`
- Aspect ratio **16:9** - **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/talonhost/approve_plate_v2_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/reference/falcon/_study.jpg
- The prompt ends with: *no effects.*

```text
IMAGE 1 is TALONHOST, a robotic peregrine falcon: keep its design exactly - every plate, the slate-blue barred armour, the dark hood and moustache, the brass beak and feet, the red infected eye; redesign nothing. IMAGE 2 is a sheet of PHOTOS of real peregrines in flight: take from it ONLY how the wings and body move, nothing of its look. Game art for CLAWBYTE, a 2D side-scrolling metroidvania: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET: 16 frames, 4 across and 4 down, read left to right then top to bottom, TALONHOST FLYING, true side view facing LEFT. Frames 1-8 are ONE LOOPING WINGBEAT of a real peregrine: 1) wings fully up, tips high; 2-3) the deep powerful downstroke, wings driving down and a little forward, the feather blades bending; 4) wings fully down below the body; 5-6) the upstroke, wrists leading, the wing tips trailing and folding a little; 7) wings level, gliding; 8) wings rising back to frame 1. Frames 9-12 a LONG GLIDE: wings held flat and straight out, then swept back into an anchor shape, wrists forward and tips back, closing in fast. Frames 13-16 a BANKING TURN: the body rolls, the near wing dipping and the far wing rising, the tail fanning to steer, back level on 16. Legs tucked up under the body in every frame, talons closed. Every frame: the SAME falcon at the SAME size, its body in the SAME place in every cell, the whole bird inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no effects.
```

## 003 — talonhost.sheet.stoop

Its signature move: the climb, the turn-over, the fold, the dive, the pull-out. The fight's `stoopclimb` → `stoop`.

- Lands in `assets/source/logbook/talonhost/sheet_stoop_0.webp`
- Aspect ratio **16:9** - **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/talonhost/approve_plate_v2_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/reference/falcon/_study.jpg
- The prompt ends with: *no effects.*

```text
IMAGE 1 is TALONHOST, a robotic peregrine falcon: keep its design exactly - every plate, the slate-blue barred armour, the dark hood and moustache, the brass beak and feet, the red infected eye; redesign nothing. IMAGE 2 is a sheet of PHOTOS of real peregrines: take from it ONLY how a peregrine climbs, folds and dives (the stoop), nothing of its look. Game art for CLAWBYTE, a 2D side-scrolling metroidvania: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET: 16 frames, 4 across and 4 down, read left to right then top to bottom, ONE continuous motion - THE STOOP, the peregrine's killing dive, true side view facing LEFT. Frames 1-4 the CLIMB: deep powerful wingbeats driving the body upward, its body pitched nose-up, legs tucked. Frames 5-6 at the top it TURNS OVER: a half-roll, wings open, the body tipping head-down, its red eye locked on the ground below. Frames 7-9 THE FOLD: the wings pull in tight against the body, wrists out a little, the tail closes to a point, until the bird is a TEARDROP, a metal dart pointing straight down, head first. Frames 10-12 THE DIVE: the same tight teardrop pointing straight down, the feather blades pressed flat, a little tremble along the wing edges in each frame, the red eye blazing. Frames 13-16 THE STRIKE AT THE BOTTOM: the wings snap open and up to brake, the body pitches back, and the brass legs throw forward and down, talons wide open, reaching to grab. Every frame: the SAME falcon at the SAME size, its body centre in the SAME place in every cell (the game moves it), the whole bird inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no speed lines, no effects.
```

## 004 — talonhost.sheet.bind

The catch: talons on her, the carry up, the throw. The fight's `bind` and its release.

- Lands in `assets/source/logbook/talonhost/sheet_bind_0.webp`
- Aspect ratio **16:9** - **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/talonhost/approve_plate_v2_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/reference/falcon/_study.jpg
- The prompt ends with: *no effects.*

```text
IMAGE 1 is TALONHOST, a robotic peregrine falcon: keep its design exactly - every plate, the slate-blue barred armour, the dark hood and moustache, the brass beak and feet, the red infected eye; redesign nothing. IMAGE 2 is a sheet of PHOTOS of real peregrines: take from it ONLY how a peregrine grips and carries its prey in its feet, nothing of its look. Game art for CLAWBYTE, a 2D side-scrolling metroidvania: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET: 16 frames, 4 across and 4 down, read left to right then top to bottom, ONE continuous motion - THE CARRY, true side view facing LEFT, its feet closed round an EMPTY GRIP (the game draws what it holds, so draw NOTHING in its talons: the toes curl round an empty space the size of a small cat). Frames 1-3 it has just grabbed: wings braked wide and up, legs straight down, talons clenched. Frames 4-11 it CARRIES, climbing slowly: slow deep heavy wingbeats, one full stroke over frames 4-7 and another over 8-11, the legs hanging under the body with the talons clenched, its head turned down to look at its grip. Frames 12-14 THE THROW: it swings its legs forward and opens its talons wide, flinging, the body pitching up. Frames 15-16 free of the weight, it beats up and away, legs tucking up. Every frame: the SAME falcon at the SAME size, its body in the SAME place in every cell, the whole bird inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no effects.
```

## 005 — talonhost.sheet.ground

On the ground: the stuck landing after a missed stoop (`stoopland`), the rest, mantling, hurt, the break.
These are the moments she can hit it.

- Lands in `assets/source/logbook/talonhost/sheet_ground_0.webp`
- Aspect ratio **16:9** - **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/talonhost/approve_plate_v2_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/reference/falcon/_study.jpg
- The prompt ends with: *no effects.*

```text
IMAGE 1 is TALONHOST, a robotic peregrine falcon: keep its design exactly - every plate, the slate-blue barred armour, the dark hood and moustache, the brass beak and feet, the red infected eye; redesign nothing. IMAGE 2 is a sheet of PHOTOS of real peregrines: take from it ONLY how a peregrine lands, mantles and takes off, nothing of its look. Game art for CLAWBYTE, a 2D side-scrolling metroidvania: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET: 16 frames, 4 across and 4 down, read left to right then top to bottom, true side view facing LEFT, its feet on ONE floor line shared by every cell. Frames 1-4 A MISSED STRIKE: it slams down onto the ground talons first, its talons stuck into the ground, wings thrown forward and down, then it heaves to pull its feet free, wings beating clumsily against the ground, its head low. Frames 5-8 MANTLING, resting and watchful: it hunches with its wings spread low and wide over the ground like a cloak, head low, the red eye staring out, breathing (its chest plates lift and fall). Frames 9-10 HURT: it is struck, jerking back, wings flaring, head thrown up, a few loose metal feather blades. Frames 11-13 STAGGERED: it sinks onto its chest, wings sprawled on the ground, one leg buckled, the red eye flickering. Frames 14-16 TAKE-OFF: it crouches, jumps, and swings its wings down in one huge stroke, rising off the ground. Every frame: the SAME falcon at the SAME size, the whole bird inside its own cell with a margin. No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects.
```

## 006 — talonhost.bg.aerie

The new arena. The owner asked for "a wider screen ... so much interaction": the plate is drawn 21:9 and, when it
is in, the room (B4, 32 columns today) is widened to match it, the camera sliding sideways only, framed 15% in
from whole. What she will use: three perches at different heights to stand on, the cables of the broken relay
mast that the falcon tears loose in phase two, and wind from the open side when it beats its wings over her. The
perches are drawn into the plate so the game can lay its solid ground exactly over them.

- Lands in `assets/source/logbook/talonhost/bg_aerie_0.webp`
- Aspect ratio **21:9** - **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/talonhost/approve_plate_v2_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/reference/falcon/_study.jpg
- The prompt ends with: *no characters.*

```text
IMAGE 1 is TALONHOST, the robotic peregrine falcon whose home this is: take from it ONLY its colours (slate blue, pale steel, gunmetal, brass, a little red) so the place belongs with it; do NOT draw the falcon. IMAGE 2 is a sheet of PHOTOS of real peregrines: note from it that peregrines nest on high cliff ledges and the tops of tall towers and spires; take nothing else. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE WIDE GAME BACKGROUND, true side view, for a boss fight: THE AERIE, the top of a huge broken RELAY MAST high above the clouds where an infected robot falcon nests. The playable ground across the bottom fifth: a long uneven deck of riveted brass and steel plates, bent and torn, with NO straight edges and NO right angles, rising gently at the left and sloping into a rough hollow at the centre - the falcon's nest of tangled cables and torn metal feather blades. Above the ground, three PERCHES at different heights, each a thick bent girder or a broken dish antenna sticking out from the mast, wide enough to stand on: one low at the left, one high at the centre-right, one middle at the far right. From the broken mast top at the upper middle, several thick black cables hang slack in long curves down to the deck. The right edge opens onto a sheer drop into a sea of clouds, the wind tearing past (shown only by streaming clouds). Far behind: a pale cold sky at dawn, other tall machine spires far off in the clouds, a low sun. Strong depth: the deck and perches sharp and dark in front, the far spires soft and pale. Colours: slate blue, pale steel, gunmetal, warm brass, cold dawn sky; a few faint red infection cracks in the deck plates near the nest. No text, no frame, no UI, no characters.
```

## 007 — talonhost.film.purify

The purification after the fight, in the manner of the other sages' films (ten seconds, one shot).

- Lands in `assets/video/purify_brood.mp4` (replaces the one it has)
- **Video**, 16:9, 10 s, start frame = the approved plate 001 composited on 006
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/talonhost/approve_plate_v2_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/talonhost/bg_aerie_0.webp
  3. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
- The prompt ends with: *no text.*

```text
Game cinematic for CLAWBYTE, painted 3D-shaded game art, smooth and finished, true side view, the camera held still at the falcon's height. On the torn brass deck of THE AERIE, the top of a broken relay mast above the clouds at dawn (IMAGE 2), TALONHOST, the robotic peregrine falcon of IMAGE 1, lies beaten: sprawled on its chest, wings spread limp across the deck, its near eye glowing infected red with red cracks running down its neck. The small robot cat hero of IMAGE 3, with her red scarf, steps up to it from the left and lays her paw on its head. The purification: starting at her paw, the red cracks fade and close one by one down the neck plates, and the red of the eye drains and turns a clear calm blue like its other eye. The falcon breathes; its chest plates lift. It gathers its feet under it, rises tall beside her, and slowly spreads its long wings to their full span, the dawn sun behind the feather blades. It bows its head once to her, crouches, and launches off the edge of the mast in one huge wingbeat, gliding out over the sea of clouds, free, and banking away into the sunrise. No outline, no glow round the bodies, no flash, no white-out, no comic effects, no text.
```
