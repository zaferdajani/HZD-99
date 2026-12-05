#!/usr/bin/env python3
"""NULLFANG'S TURN, THROUGH THE FRONT AND THROUGH THE BACK (the owner's GPT sheets, 2026-12-05).

Owner, 2026-12-05: "Nilfang turning around needs so much more frames to show it in realistic switching instead of
looking 2D when it flips from left to right. We need to see its face, we need to see real live lion rotating, whether
it's from the back or the front." The prompts: docs/logbook/web/nullfang_turn.md. The sheets (archived as received):

  assets/source/beast/turn-gpt-2026-12-05/front_sheet.png -> assets/characters/beast/studio-turn-front.webp
  assets/source/beast/turn-gpt-2026-12-05/back_sheet.png  -> assets/characters/beast/studio-turn-back.webp

Each sheet is 4x4 poses on flat #00FF00, read left to right, top to bottom: standing facing LEFT .. facing the viewer
(front) or showing his haunches (back) .. standing facing RIGHT. Every pose stands on the sheet's own baseline (row
203 of its 448x248 cell, measured). Each becomes one 448x256 cell of a 16-cell strip in the shipped turn's frame
(characters/beast/studio-turn.webp, which the game blends into his idle and stalk): one scale for all 16, his paws on
row 255, the first pose's box centred where the shipped turn's first cell stands and the last pose's where its last
cell stands, the poses between carried on a straight line from one to the other, so he turns ON THE SPOT as the sheet
draws him. Keyed: alpha from how green a pixel is (a soft edge), the green spill pulled out of the edge.

    python3 tools/nf-turn-cut.py            # writes both strips
    python3 tools/nf-turn-cut.py --check    # measures them: 16 cells, paws on row 255, no green left on the body
"""
import sys
import numpy as np
from PIL import Image

SRC = 'assets/source/beast/turn-gpt-2026-12-05/'
OUT = 'assets/characters/beast/'
JOBS = [('front_sheet.png', 'studio-turn-front.webp'), ('back_sheet.png', 'studio-turn-back.webp')]
GRID = (4, 4)
CW, CH = 448, 256          # the shipped turn's cell
SHEET_BASE = 203           # the sheets' baseline, measured in every cell
FOOT = 255                 # the shipped turn's paw row
# the shipped turn's first and last cells: box 65..384 wide, 97..255 high (measured, tools: see --check)
FIRST_CX, LAST_CX = (65 + 384) / 2, CW - (65 + 384) / 2
SHIP_W, SHIP_H = 320, 159


def key(rgb):
    r, g, b = rgb[..., 0].astype(float), rgb[..., 1].astype(float), rgb[..., 2].astype(float)
    d = g - np.maximum(r, b)                     # how much greener than its other channels
    a = np.clip((150.0 - d) / 90.0, 0, 1)        # flat green (d=255) -> 0, the body (d<60) -> 1
    g2 = np.minimum(g, np.maximum(r, b) * 1.04)  # the spill out of the edge (the body is grey and violet)
    out = np.dstack([r, g2, b, a * 255]).clip(0, 255).astype(np.uint8)
    return out


def cut(src, dst):
    sheet = np.asarray(Image.open(SRC + src).convert('RGB'))
    H, W = sheet.shape[:2]
    cw, ch = W // GRID[0], H // GRID[1]
    cells = []
    for r in range(GRID[1]):
        for c in range(GRID[0]):
            cells.append(key(sheet[r * ch:(r + 1) * ch, c * cw:(c + 1) * cw]))
    boxes = []
    for k in cells:
        ys, xs = np.nonzero(k[..., 3] > 40)
        boxes.append((xs.min(), xs.max(), ys.min(), ys.max()))
    b0 = boxes[0]
    s = ((SHIP_W / (b0[1] - b0[0] + 1)) + (SHIP_H / (b0[3] - b0[2] + 1))) / 2    # one scale, from the standing pose
    c_first = (boxes[0][0] + boxes[0][1]) / 2
    c_last = (boxes[-1][0] + boxes[-1][1]) / 2
    n = len(cells)
    strip = Image.new('RGBA', (CW * n, CH), (0, 0, 0, 0))
    for i, k in enumerate(cells):
        t = i / (n - 1)
        src_c = c_first + (c_last - c_first) * t           # where the sheet stands him on its own line
        dst_c = FIRST_CX + (LAST_CX - FIRST_CX) * t         # ...and where the game's turn stands him
        im = Image.fromarray(k, 'RGBA')
        im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        x = round(dst_c - src_c * s)
        y = round(FOOT - SHEET_BASE * s)
        cell = Image.new('RGBA', (CW, CH), (0, 0, 0, 0))
        cell.alpha_composite(im, (max(0, x), max(0, y)), (max(0, -x), max(0, -y)))
        strip.alpha_composite(cell, (i * CW, 0))
    strip.save(OUT + dst, 'WEBP', quality=92, method=6)
    print(dst, strip.size, 'scale %.3f' % s)


def check():
    bad = 0
    for _, dst in JOBS:
        a = np.asarray(Image.open(OUT + dst).convert('RGBA')).astype(int)
        n = a.shape[1] // CW
        feet, green, edge = [], 0, 0
        for i in range(n):
            c = a[:, i * CW:(i + 1) * CW]
            al = c[..., 3]
            ys, xs = np.nonzero(al > 40)
            feet.append(int(ys.max()))
            body = al > 200
            green += int(((c[..., 1] - np.maximum(c[..., 0], c[..., 2]) > 30) & body).sum())
            edge += int((al[:, 0] > 40).sum() + (al[:, -1] > 40).sum() + (al[0] > 40).sum())
        ok = n == 16 and all(abs(f - FOOT) <= 2 for f in feet) and green < 50 and edge == 0
        print(dst, 'cells', n, 'paw rows', sorted(set(feet)), 'green px on the body', green, 'touching the cell edge', edge, 'OK' if ok else 'BAD')
        bad += 0 if ok else 1
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    if '--check' in sys.argv:
        check()
    else:
        for s, d in JOBS:
            cut(s, d)
