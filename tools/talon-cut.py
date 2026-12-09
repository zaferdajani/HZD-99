#!/usr/bin/env python3
"""TALONHOST, THE ROBOT PEREGRINE: ITS SHEETS CUT FOR THE FIGHT (2026-12-09).

The owner's ChatGPT round of 2026-12-09 (the pack docs/handoff/talonhost_gpt/, prompts 001-017), archived as made
in assets/source/logbook/talonhost/falcon_2026-12-09/ (webp q95 of the original PNGs; the originals' SHA-256 sums
in SHA256SUMS_originals.txt, the prompts as used in PROMPTS_as_used.md). Each move sheet is 4x2 poses on flat
#00FF00 (the stoop, atk3, is 4x4). This cuts every pose and lays each move in one row of cells:

  - keyed: alpha from how much greener a pixel is than its other channels, the green spill pulled out of the edge;
    the thin dark ground lines GPT drew under a few planted frames (2-3 px tall, a long run) are taken out
  - the poses are found as the pieces of the sheet (a loose feather stays with the frame whose cell holds it)
  - ONE body scale: the 4x2 sheets were drawn on one canvas at one scale; the 4x4 stoop on a smaller grid, so its
    climb (frames 1-4, the same wingbeat as the power-flight sheet) is scaled to the power flight's span
  - every cell registered on a COMMON ROOT (ax, ay): a planted frame's lowest opaque row (its feet) on the root
    line, under its centre of mass; an airborne frame hung from its centre of mass where a planted body's centre of
    mass stands over its feet
  - per cell, in strip px from the root (the art faces LEFT): `box`, `foot`, `com`, `front` (the beak), the talons
    (`talon`: the lowest-front quarter of the body) and `mask`, the drawn body as squares (its hit shape)

THE FEATHER: fx.feather is one metal feather blade turning 45 degrees a frame, cut to its own strip.
THE AERIE: bg.aerie is copied to assets/backgrounds/talon_aerie.webp (its deck line measured by js/talon.js's
numbers, docs/logbook/web/talonhost.md 017).

Written as js/talon-art.js (TH_ART), which build.cjs concatenates like any source. Scale, crop, key and placement
only; nothing is drawn. The masters are not touched.

    python3 -I tools/talon-cut.py
"""
import json, os
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = os.path.join(ROOT, 'assets/source/logbook/talonhost/falcon_2026-12-09')
OUT = os.path.join(ROOT, 'assets/characters/talonhost')
JS = os.path.join(ROOT, 'js/talon-art.js')
BODY_PX = 200      # the idle (standing) body's height in strip px
PAD = 8
MASK = 10
# grid, and the frames (0-based) with no foot on the ground
MOVES = {
    'idle': {'air': []}, 'walk': {'air': range(8)}, 'run': {'air': range(8)},
    'air': {'air': [2, 3, 4, 5]}, 'awake': {'air': [7]},
    'atk1': {'air': range(8)}, 'atk2': {'air': range(8)}, 'atk3': {'grid': (4, 4), 'air': range(16)},
    'special1': {'air': []}, 'bind': {'air': range(8)}, 'stuck': {'air': []},
    'hide': {'air': []}, 'hurt': {'air': []}, 'end': {'air': []},
}


def key(rgb):
    r, g, b = [rgb[..., i].astype(float) for i in range(3)]
    d = g - np.maximum(r, b)
    a = np.clip(1 - (d - 18) / 60, 0, 1)
    a[d < 18] = 1
    out = rgb.astype(float).copy()
    soft = a < 1
    out[..., 1] = np.where(soft, np.minimum(g, np.maximum(r, b) + 6), g)
    return np.dstack([np.clip(out, 0, 255), a * 255]).astype(np.uint8)


def drop_lines(A):
    """the ground lines: opaque, at most 3 px tall, in a horizontal run of 60 px or more"""
    m = A[..., 3] > 40
    thick = ndimage.binary_opening(m, structure=np.ones((5, 1)))
    thin = m & ~thick
    line = ndimage.binary_opening(thin, structure=np.ones((1, 60)))
    line = ndimage.binary_dilation(line, structure=np.ones((3, 3)))
    A = A.copy(); A[..., 3] = np.where(line & ~thick, 0, A[..., 3])
    return A


def frames_of(A, cols, rows):
    H, W = A.shape[:2]
    m = A[..., 3] > 40
    lab, n = ndimage.label(m)
    sz = ndimage.sum(m, lab, range(1, n + 1))
    com = ndimage.center_of_mass(m, lab, range(1, n + 1))
    cells = [[] for _ in range(cols * rows)]
    for i in range(n):
        if sz[i] < 40: continue
        cy, cx = com[i]
        ci = min(rows - 1, int(cy // (H / rows))) * cols + min(cols - 1, int(cx // (W / cols)))
        cells[ci].append(i + 1)
    out = []
    for ci, labs in enumerate(cells):
        keep = np.isin(lab, labs)
        keep = ndimage.binary_dilation(keep, iterations=2)
        C = A.copy(); C[..., 3] = np.where(keep, C[..., 3], 0)
        ys, xs = np.nonzero(C[..., 3] > 40)
        if not len(ys): raise SystemExit('empty cell %d' % ci)
        out.append(C[ys.min():ys.max() + 1, xs.min():xs.max() + 1])
    return out


def measure(C):
    a = C[..., 3].astype(np.float64) / 255
    m = a > 0.35
    ys, xs = np.nonzero(m)
    w = a[m]
    com = (float((xs * w).sum() / w.sum()), float((ys * w).sum() / w.sum()))
    up = ys < com[1]
    k = int(np.argmin(xs[up])) if up.any() else int(np.argmin(xs))
    front = (float(xs[up][k]), float(ys[up][k])) if up.any() else (float(xs[k]), float(ys[k]))
    lo = ys > com[1] + 0.25 * (ys.max() - com[1])
    talon = (float(xs[lo].mean()), float(ys[lo].max())) if lo.any() else com
    return {'com': com, 'foot': float(ys.max()), 'front': front, 'talon': talon,
            'h': m.shape[0], 'w': m.shape[1], 'm': m, 'span': float(xs.max() - xs.min())}


def mask_of(m, k, rx, ry, cellpx):
    H, W = m.shape
    S = cellpx / k
    cols, rows = int(np.ceil(W / S)), int(np.ceil(H / S))
    bits = []
    for r in range(rows):
        v = 0
        for c in range(cols):
            blk = m[int(r * S):int((r + 1) * S), int(c * S):int((c + 1) * S)]
            if blk.size and blk.mean() > 0.35: v |= 1 << c
        bits.append(format(v, 'x'))
    return {'x': round(-rx * k, 1), 'y': round(-ry * k, 1), 's': cellpx, 'c': cols, 'r': rows, 'b': bits}


def sheet(name):
    return np.asarray(Image.open(os.path.join(SRC, name + '.webp')).convert('RGB'))


def body():
    os.makedirs(OUT, exist_ok=True)
    cut = {}
    for mv, d in MOVES.items():
        cols, rows = d.get('grid', (4, 2))
        A = drop_lines(key(sheet('sheet.' + mv)))
        cut[mv] = [(C, measure(C)) for C in frames_of(A, cols, rows)]
    h_idle = float(np.median([m['h'] for _, m in cut['idle']]))
    K = BODY_PX / h_idle
    com_up = float(np.median([m['foot'] - m['com'][1] for _, m in cut['idle']]))
    # the stoop's climb is the power flight's wingbeat drawn on a smaller grid
    s_stoop = float(np.median([m['span'] for _, m in cut['run']])) / float(np.median([m['span'] for _, m in cut['atk3'][:4]]))
    sheet_s = {mv: (round(s_stoop, 3) if mv == 'atk3' else 1.0) for mv in cut}
    placed, ext = {}, [0, 0, 0, 0]
    for mv, fr in cut.items():
        air = set(MOVES[mv]['air'])
        rows = []
        for i, (C, m) in enumerate(fr):
            k = K * sheet_s[mv]
            rx = m['com'][0]
            ry = m['foot'] if i not in air else m['com'][1] + com_up / sheet_s[mv]
            ext = [max(ext[0], rx * k), max(ext[1], (m['w'] - rx) * k), max(ext[2], ry * k), max(ext[3], (m['h'] - ry) * k)]
            rows.append((C, m, k, rx, ry, i in air))
        placed[mv] = rows
    AX, AY = int(np.ceil(ext[0])) + PAD, int(np.ceil(ext[2])) + PAD
    CW, CH = AX + int(np.ceil(ext[1])) + PAD, AY + int(np.ceil(ext[3])) + PAD
    meta = {'cw': CW, 'ch': CH, 'ax': AX, 'ay': AY, 'bodyPx': BODY_PX, 'scale': sheet_s, 'moves': {}}
    for mv, rows in placed.items():
        strip = Image.new('RGBA', (CW * len(rows), CH), (0, 0, 0, 0))
        cells = []
        for i, (C, m, k, rx, ry, air) in enumerate(rows):
            im = Image.fromarray(C).resize((max(1, round(m['w'] * k)), max(1, round(m['h'] * k))), Image.LANCZOS)
            strip.alpha_composite(im, (i * CW + round(AX - rx * k), round(AY - ry * k)))
            r2 = lambda p: [round((p[0] - rx) * k, 1), round((p[1] - ry) * k, 1)]
            cells.append({'air': 1 if air else 0, 'foot': round((m['foot'] - ry) * k, 1), 'com': r2(m['com']),
                          'front': r2(m['front']), 'talon': r2(m['talon']),
                          'box': [round(-rx * k, 1), round(-ry * k, 1), round(m['w'] * k, 1), round(m['h'] * k, 1)],
                          'mask': mask_of(m['m'], k, rx, ry, MASK)})
        name = 'th_%s.webp' % mv
        strip.save(os.path.join(OUT, name), 'WEBP', quality=86, method=6)
        meta['moves'][mv] = {'file': 'assets/characters/talonhost/' + name, 'n': len(rows), 'cells': cells}
        print('%-9s s=%.3f n=%d %s' % (mv, sheet_s[mv], len(rows), strip.size))
    return meta


def feather():
    A = key(sheet('fx.feather'))
    fr = [(C, measure(C)) for C in frames_of(A, 4, 2)]
    L = 120   # the blade's length in strip px
    k = L / float(np.median([max(m['w'], m['h']) for _, m in fr]))
    side = int(np.ceil(L * 1.05)) + 4
    strip = Image.new('RGBA', (side * 8, side), (0, 0, 0, 0))
    for i, (C, m) in enumerate(fr):
        im = Image.fromarray(C).resize((max(1, round(m['w'] * k)), max(1, round(m['h'] * k))), Image.LANCZOS)
        strip.alpha_composite(im, (i * side + (side - im.width) // 2, (side - im.height) // 2))
    strip.save(os.path.join(OUT, 'th_feather.webp'), 'WEBP', quality=88, method=6)
    print('feather', strip.size)
    # frame 0 points LEFT (the quill at the right); each frame turns it 45 degrees on
    return {'file': 'assets/characters/talonhost/th_feather.webp', 'side': side, 'len': L, 'step': 45}


def aerie():
    im = Image.open(os.path.join(SRC, 'bg.aerie.webp')).convert('RGB')
    dst = os.path.join(ROOT, 'assets/backgrounds/talon_aerie.webp')
    im.save(dst, 'WEBP', quality=88, method=6)
    print('aerie', im.size)
    return {'file': 'assets/backgrounds/talon_aerie.webp', 'w': im.width, 'h': im.height}


if __name__ == '__main__':
    meta = body()
    meta['feather'] = feather()
    meta['aerie'] = aerie()
    head = ('// GENERATED by tools/talon-cut.py from the owner\'s ChatGPT sheets (2026-12-09) - do not edit by hand.\n'
            '// TALONHOST\'S STRIPS: one row of cells per move, every cell registered on one root (ax, ay): a planted\n'
            '// frame\'s feet on it, an airborne frame hung from its centre of mass. Per cell, in strip px from the root (the art\n'
            '// faces LEFT): box, foot, com, front (the beak), talon (its feet) and mask, the drawn body as squares (its hit shape).\n')
    open(JS, 'w').write(head + 'const TH_ART = ' + json.dumps(meta, separators=(',', ':')) + ';\n')
    print('wrote', JS, os.path.getsize(JS))
