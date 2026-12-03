#!/usr/bin/env python3
"""THE KINGDOMS' OWN BEASTS, CUT INTO STRIPS (2026-12-03).

The owner, 2026-12-03: "analyze whatever you have so far from GPT that you approve and push it to the game."
The Foundry's salamander and the Frozen Archives' Fenrir pup came back from ChatGPT as whole move sets: one
4x2 sheet per move, eight frames read row by row, on transparency (assets/source/logbook/<beast>/sheet_*).
This cuts each move into a horizontal strip the beast renderer draws (js/wolves.js drawBeastPlate), the way
the pack's and the cats' filmed strips are cut:

  - every strip of one beast at ONE scale: each sheet is scaled so the beast's silhouette has the same
    area as on its idle sheet (the frames of a sheet are drawn at one size; the sheets are not, between
    them), measured on its standing frames
  - every grounded frame's lowest pixel on ONE floor line (`pad` px above the cell's foot), so its paws
    are on the ground in every cell; the jump is laid by its own arc about the cell's middle
  - every frame keeps where the sheet drew it ACROSS: the sheet's own centre line is the cell's, so a
    lunge travels forward and a hurt jerks back, as drawn
  - the attack is cut in two: its first four frames are the wind-up (coil), its last four the strike

A sheet that is not a clean grid (Grok's Fenrir idle and walk overlap their cell lines) is cut by its
eight largest bodies instead, read row by row.

Writes assets/characters/beasts/<beast>_<move><cells>.webp and assets/characters/beasts/kbeast.json
(per strip: cells, cell size, pad, and the idle body's height and length in the strip's pixels), which
js/wolves.js reads through build.cjs. Masters are not touched.

  python3 tools/kbeast-strips.py
"""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = os.path.join(ROOT, 'assets/source/logbook')
OUT = os.path.join(ROOT, 'assets/characters/beasts')
CH = 160          # the cell height every strip is cut at: the beasts are drawn 45-115 px tall at the game's 540 lines, and the phone's front-loaded low tier has a fixed budget (tests/lowres.cjs); the masters stay in assets/source
PAD = 4           # px left under the floor line
A_MIN = 40        # alpha that counts as body

# move -> (sheet, cells taken, grounded?)
MOVES = {
    'idle': ('idle', range(8), True), 'walk': ('walk', range(8), True), 'run': ('run', range(8), True),
    'coil': ('atk1', range(0, 4), True), 'lunge': ('atk1', range(4, 8), True),
    'air': ('air', range(8), False), 'hurt': ('hurt', range(8), True), 'end': ('end', range(8), True),
    # the openings: spent after the lunge (the hurt's low middle, head down) and the landing that takes the drop
    'winded': ('hurt', range(2, 6), True), 'land': ('air', range(4, 8), True),
}
# the Foundry's flier, the cinder wyrmling (js/entities.js drawFlierMini): its flight is laid by the sheet's
# own arc, only its standing and its fall stand on the floor; its attack is the talon dive (atk2)
WYRM_MOVES = {
    'idle': ('idle', range(8), True), 'glide': ('walk', range(8), False), 'fly': ('run', range(8), False),
    'coil': ('atk2', range(0, 4), False), 'lunge': ('atk2', range(4, 8), False),
    'air': ('air', range(8), False), 'hurt': ('hurt', range(8), False), 'end': ('end', range(8), True),
}
BEASTS = ['salamander', 'icewolf', 'wyrmling']
MOVES_OF = {'wyrmling': WYRM_MOVES}
OUT_DIR = os.environ.get('KBEAST_OUT') or OUT


def cells_of(im):
    """the eight frames of a sheet, each as (rgba array, x0, y0) in sheet pixels, row by row"""
    a = np.array(im)
    H, W = a.shape[:2]
    al = a[:, :, 3] > A_MIN
    grid_clean = all(al[:, int(W * i / 4) - 2:int(W * i / 4) + 2].mean() < 0.0005 for i in (1, 2, 3)) \
        and al[int(H / 2) - 2:int(H / 2) + 2, :].mean() < 0.0005
    out = []
    if grid_clean:
        for r in range(2):
            for c in range(4):
                x0, x1, y0, y1 = int(W * c / 4), int(W * (c + 1) / 4), int(H * r / 2), int(H * (r + 1) / 2)
                out.append((a[y0:y1, x0:x1], x0, y0))
        return out, 'grid'
    # by bodies: close small gaps, keep the eight biggest, order by row then x
    lab, n = ndimage.label(ndimage.binary_closing(al, iterations=6))
    sizes = ndimage.sum(al, lab, range(1, n + 1))
    keep = [i + 1 for i in np.argsort(sizes)[::-1][:8]]
    boxes = []
    for i in keep:
        ys, xs = np.nonzero(lab == i)
        boxes.append((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1, i))
    boxes.sort(key=lambda b: ((b[1] + b[3]) / 2 > H / 2, (b[0] + b[2]) / 2))
    for x0, y0, x1, y1, i in boxes:
        m = 12
        X0, Y0, X1, Y1 = max(0, x0 - m), max(0, y0 - m), min(W, x1 + m), min(H, y1 + m)
        sub = a[Y0:Y1, X0:X1].copy()
        sub[:, :, 3] = np.where(lab[Y0:Y1, X0:X1] == i, sub[:, :, 3], 0)
        out.append((sub, X0, Y0))
    return out, 'bodies'


def bbox(arr):
    ys, xs = np.nonzero(arr[:, :, 3] > A_MIN)
    return (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1) if len(xs) else None


def area(arr):
    return float((arr[:, :, 3] > A_MIN).sum())


def main():
    meta = {}
    for beast in BEASTS:
        sheets = {}
        MV = MOVES_OF.get(beast, MOVES)
        for move, (sheet, take, grounded) in MV.items():
            if sheet not in sheets:
                p = os.path.join(SRC, beast, 'sheet_%s_0.webp' % sheet)
                sheets[sheet] = cells_of(Image.open(p).convert('RGBA'))
        # the scale of each sheet: the beast's silhouette area matched to the idle sheet's, on standing frames
        def ref(sheet):
            cells = sheets[sheet][0]
            pick = cells[:2] if sheet in ('end', 'hide') else cells
            return np.median([np.sqrt(area(c[0])) for c in pick])
        base = ref('idle')
        # the idle body, for the renderer's size: height and length at the common scale
        ib = [bbox(c[0]) for c in sheets['idle'][0]]
        body_h = np.median([b[3] - b[1] for b in ib])
        body_l = np.median([b[2] - b[0] for b in ib])
        # every frame of every move, scaled, before laying out: find the common cell
        laid = {}
        tall = 0
        half = 0
        for move, (sheet, take, grounded) in MV.items():
            cells, how = sheets[sheet]
            s = base / ref(sheet)
            frames = []
            # the sheet's centre line: the median of its frames' centres, in each frame's own cell
            cxs = [((bbox(cells[i][0])[0] + bbox(cells[i][0])[2]) / 2) for i in take]
            mid = float(np.median(cxs)) if how == 'grid' else None
            for i in take:
                arr = cells[i][0]
                b = bbox(arr)
                im = Image.fromarray(arr).crop(b)
                im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)
                # across: the frame's place against the sheet's centre line (bodies: its own centre)
                cx = ((b[0] + b[2]) / 2 - (mid if mid is not None else (b[0] + b[2]) / 2)) * s
                cy = ((b[1] + b[3]) / 2 - arr.shape[0] / 2) * s
                frames.append((im, cx, cy))
                half = max(half, abs(cx) + im.width / 2)
                tall = max(tall, im.height)
            laid[move] = (frames, grounded)
        # one cell for the whole beast, CH tall: the scale that puts its tallest frame inside it
        k = (CH - PAD - 8) / tall
        cw = int(np.ceil((half * 2) * k)) + 16
        meta[beast] = {'cell': [cw, CH], 'pad': PAD, 'bodyH': round(body_h * base / ref('idle') * k, 1),
                       'bodyL': round(body_l * k, 1), 'strips': {}}
        for move, (frames, grounded) in laid.items():
            n = len(frames)
            strip = Image.new('RGBA', (cw * n, CH), (0, 0, 0, 0))
            for j, (im, cx, cy) in enumerate(frames):
                im2 = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)
                x = round(j * cw + cw / 2 + cx * k - im2.width / 2)
                y = (CH - PAD - im2.height) if grounded else round(CH / 2 + cy * k - im2.height / 2)
                y = max(0, min(CH - im2.height, y))
                strip.alpha_composite(im2, (x, y))
            name = '%s_%s%d.webp' % (beast, move, n)
            strip.save(os.path.join(OUT_DIR, name), 'WEBP', quality=88, method=6)
            meta[beast]['strips'][move] = {'file': 'assets/characters/beasts/' + name, 'cells': n}
            print('%-28s %dx%d  scale %.3f' % (name, strip.width, strip.height, k))
    with open(os.path.join(OUT_DIR, 'kbeast.json'), 'w') as f:
        json.dump(meta, f, indent=1)
    print(json.dumps({b: {k: v for k, v in m.items() if k != 'strips'} for b, m in meta.items()}))


if __name__ == '__main__':
    main()
