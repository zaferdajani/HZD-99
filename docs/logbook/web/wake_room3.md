# THE WAKE, ROUND 3 — her unplugging, with the cable she pulls (owner, 2026-12-04)

Owner, 2026-12-04: "When you say unplug, there are no wires to unplug from. So the correct sequence is to unplug while I'm on the chair, create artwork for hand to go up, or at least to make a sound of unplugging and removing cables, then just get down and continue with the game."

The unplug sheet she has (hero.sheet.unplug) was asked for with "no chair, no cables", so nothing in her paw is ever pulled out of anything. Until this sheet is in, the game plays that sheet seated (her paw goes up behind her head), changes the Cradle to its loose-cables picture at the pull, and plays two recorded cable pulls. This sheet draws the cable itself, so the pull is seen.

## 001 — hero.sheet.unplug_cable

- Lands in `assets/source/logbook/hero/sheet_unplug_cable_0.webp`
- Aspect ratio **16:9** - **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/characters/wake/cradle_released.webp
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back, NO jets - only her red scarf and cape. IMAGE 2 shows ONLY the cables of the chair she sleeps in: copy the look of those thick black cables and their brass plugs exactly, take nothing else of it. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET: 8 frames, 4 across and 2 down, read left to right then top to bottom, ONE continuous motion - UNPLUGGING WHILE STILL SEATED, sitting reclined as if in an invisible chair, true side view facing RIGHT. In frames 1 to 4 ONE thick black cable with a brass plug is plugged into a socket in the BACK OF HER HEAD; the cable runs from the plug out of the cell's top-left edge. Frame by frame: 1) seated, the cable plugged into the back of her head, she is still; 2) her near paw rises up behind her head; 3) her paw grips the brass plug; 4) she pulls hard, the plug coming out of the socket, her head tipping forward; 5) the plug is out and in her paw, the cable slack; 6) she lets go and the cable swings down and away out of the cell's top-left edge; 7) she touches the back of her head where the socket is, now empty; 8) she sits up, alert, ready to get down. Each frame differs clearly from the one before it, so the motion plays smoothly. Every frame: the SAME character at the SAME size, the whole body inside its own cell with a margin, her body in the SAME place in every cell. No chair and no other props (the game draws the chair). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 002 — hero.sheet.chair_down

Owner, 2026-12-06: "in the beginning, I still see the hero standing up very slowly in very minimal frame rates instead of smooth standing from the chair going down. It looks like slow, disconnected." Today the climb-down is four cells of hero.sheet.unplug (5-8) carried across the floor; this sheet replaces them with one continuous 16-frame motion, the chair's seat height to the floor.

- Lands in `assets/source/logbook/hero/sheet_chair_down_0.webp`
- **IN THE GAME (2026-12-06):** the owner's GPT take arrived, archived as made (lossless); cut by
  `tools/sheet16-cut.py` to `characters/hero/wake_down.webp` (16 cells of 320, her standing height matched to
  her unplug strip's) and played by `js/wakeroom.js` (WR.down, 1.15 s): cells 2-15, on the seat as she sits up,
  carried over the leg rest as she crawls, on the floor once her paws are. `tests/wake-room.cjs` D
- Aspect ratio **16:9** - **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/characters/wake/cradle_released.webp
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back, NO jets - only her red scarf and cape. IMAGE 2 shows ONLY the chair she is getting out of: take from it only the HEIGHT of its seat above the floor and where its leg rest ends, draw nothing of it. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET: 16 frames, 4 across and 4 down, read left to right then top to bottom, ONE continuous, smooth motion - GETTING DOWN FROM A HIGH RECLINED CHAIR, true side view facing RIGHT, the way a cat gets down: frames 1-3 she sits up from the recline and gathers herself, paws on the seat's edge; frames 4-6 she shifts her weight forward and lets her hind legs slide over the edge; frames 7-9 she drops, body stretched, front paws reaching for the floor; frames 10-12 her front paws touch down, then her hind paws, her knees bending to take the landing; frames 13-15 she rises from the crouch onto her feet; frame 16 she stands steady, looking ahead to the right. In frames 1-6 her body is at the seat's height; from frame 7 it comes down, and from frame 10 her feet are on ONE floor line shared by every later cell. Each frame moves on clearly from the one before it, so the motion plays smoothly with no jumps. Every frame: the SAME character at the SAME size, the whole body inside its own cell with a margin. No chair, no floor and no other props (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no effects; light only in her eyes and core.
```

## 003 — hero.sheet.chair_slide

Owner, 2026-12-06, seeing the chair: "It would be cute for the hero to slide on the long chair, because it is
longer than it. Like giving it a pose of sliding like a kid ... Or sliding, like going down a board, snowboard or
surfing board." She gets down by surfing the Cradle's long leg rest: up on her feet on the seat, onto the leg
rest side-on, down it in a surfer's stance, off its end in a little jump, landed. Drawn IN PLACE (the game carries
her down the leg rest's slope); it replaces 002's climb-down when it is in.

- Lands in `assets/source/logbook/hero/sheet_chair_slide_0.webp`
- Aspect ratio **16:9** - **1 image**
- References, in this order:
  1. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/source/logbook/hero/gear_bare_0.webp
  2. https://raw.githubusercontent.com/zaferdajani/HZD-99/main/assets/characters/wake/cradle_released.webp
- The prompt ends with: *only in her eyes and core.*

```text
IMAGE 1 is the hero (shown facing left; draw her facing as said below): keep her design exactly - every plate, colour, the red scarf, her proportions; redesign nothing. She carries NOTHING: NO sword, NO weapon, nothing on her back, NO jets, NO board - only her red scarf and cape. IMAGE 2 shows ONLY the chair she gets out of: take from it only the SLOPE of its long leg rest (it runs down to the right at about 35 degrees), draw nothing of it. Game art for CLAWBYTE, a 2D side-scrolling metroidvania about a small robot cat in a world of machines: painted, 3D-shaded, smooth and finished - not pixel art, not flat vector, not a cartoon. Draw ONE ANIMATION SHEET: 16 frames, 4 across and 4 down, read left to right then top to bottom, ONE continuous, smooth, playful motion - A KID SURFING DOWN A SLIDE: she rides the chair's long sloping leg rest down on her own two feet like a surfer or snowboarder, true side view facing RIGHT. Frames 1-2 she sits up and hops onto her feet, crouched; frames 3-4 she steps out and plants her feet apart, side-on, like standing on a surfboard; frames 5-10 she slides down the slope: knees bent, low and balanced, arms out wide, leaning forward into the ride, her scarf and cape streaming out behind her, a happy, delighted face, her stance changing a little each frame as she rides; frames 11-12 at the end she springs off in a little jump, arms up; frames 13-14 she lands, knees bending to take it; frames 15-16 she straightens and stands steady, pleased, looking ahead to the right. In frames 3-10 her two feet stand on ONE straight line sloping down to the right at about 35 degrees (her front foot lower than her back foot), as if on the leg rest. Draw her IN PLACE: her whole body about the same spot in every cell (the game moves her down the slope), the SAME character at the SAME size, the whole body inside its own cell with a margin. Each frame moves on clearly from the one before it, so the motion plays smoothly with no jumps. No chair, no slope, no board, no floor and no other props (the game draws them). No borders, no grid lines, no text. Background ONE flat pure green #00FF00. NO outline, NO rim light, NO glow round the body, no motion lines, no effects; light only in her eyes and core.
```
