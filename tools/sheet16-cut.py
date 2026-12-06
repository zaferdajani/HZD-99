#!/usr/bin/env python3
"""THE OWNER'S TWO GPT SHEETS OF 2026-12-06, CUT INTO THE GAME'S STRIPS.

  her climb-down from the chair (docs/logbook/web/wake_room3.md 002)
    assets/source/logbook/hero/sheet_chair_down_0.webp -> assets/characters/hero/wake_down.webp
  Ratchet turning from his bench to talk (docs/logbook/web/npc_work.md 007)
    assets/source/logbook/ratchet/turn_talk_0.webp           -> assets/characters/npc/ratchet/turn_talk.webp

Each sheet is 4x4 poses on flat #00FF00. Each pose becomes one cell of a 16-cell strip: keyed (alpha from how much
greener a pixel is than its other channels, the green spill pulled out of the edge), one scale for all 16, every
pose's lowest pixel on the strip's floor row, and the sheet's own left-right placement kept (one offset for all 16),
so the motion GPT drew is the motion played. The scale is set from a reference: her standing pose (the last) to the
standing cell of her unplug strip (209 px in a 320 cell); his first pose (bent at his work, a hammer in hand) to the
height of his body in his work sheets (282 px in a 300 cell), the reach of all sixteen centred in a 340 cell.

    python3 tools/sheet16-cut.py           # writes both strips
"""
import numpy as np
from PIL import Image

def key(rgb):
    r, g, b = [rgb[..., i].astype(float) for i in range(3)]
    d = g - np.maximum(r, b)
    a = np.clip(1 - (d - 18) / 60, 0, 1)
    a[d < 18] = 1
    out = rgb.astype(float).copy()
    spill = np.maximum(0, g - np.maximum(r, b))
    out[..., 1] = g - spill * (1 - a * 0) * (a < 1)        # pull the green out of the soft edge
    out[..., 1] = np.minimum(out[..., 1], np.maximum(r, b) + 6) * (a < 1) + out[..., 1] * (a >= 1)
    return np.dstack([np.clip(out, 0, 255), a * 255]).astype(np.uint8)

def cut(src, dst, cw, ch, floor, ref_index, ref_h, ref_cx):
    im = np.array(Image.open(src).convert('RGB'))
    H, W = im.shape[:2]; sw, sh = W // 4, H // 4
    cells = []
    for i in range(16):
        r, c = divmod(i, 4)
        k = key(im[r * sh:(r + 1) * sh, c * sw:(c + 1) * sw])
        a = k[..., 3] > 60
        ys, xs = np.where(a)
        cells.append((k, xs.min(), xs.max(), ys.min(), ys.max()))
    k0, x0, x1, y0, y1 = cells[ref_index]
    s = ref_h / (y1 - y0 + 1)
    if ref_cx is None:                                 # centre the reach of all 16 (an arm out in any frame stays in)
        ux0, ux1 = min(c[1] for c in cells), max(c[2] for c in cells)
        off = cw / 2 - (ux0 + ux1) / 2 * s
    else:
        off = ref_cx - (x0 + x1) / 2 * s                # one horizontal offset for all 16 (the sheet's own drift kept)
    strip = Image.new('RGBA', (cw * 16, ch), (0, 0, 0, 0))
    for i, (k, x0, x1, y0, y1) in enumerate(cells):
        pil = Image.fromarray(k, 'RGBA')
        pil = pil.resize((max(1, round(pil.width * s)), max(1, round(pil.height * s))), Image.LANCZOS)
        dy = floor - round(y1 * s)                       # her lowest pixel on the floor row
        tile = Image.new('RGBA', (cw, ch), (0, 0, 0, 0))
        tile.paste(pil, (int(round(off)), int(dy)), pil)
        strip.alpha_composite(tile, (i * cw, 0))
    strip.save(dst, quality=90, method=6)
    print(dst, strip.size, 'scale', round(s, 3))

cut('assets/source/logbook/hero/sheet_chair_down_0.webp', 'assets/characters/hero/wake_down.webp',
    320, 320, 309, 15, 209, (96 + 207) / 2)
cut('assets/source/logbook/ratchet/turn_talk_0.webp', 'assets/characters/npc/ratchet/turn_talk.webp',
    340, 300, 295, 0, 282, None)
