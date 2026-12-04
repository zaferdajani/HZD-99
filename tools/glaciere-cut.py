#!/usr/bin/env python3
"""GLACIERE'S BODY, CUT INTO STRIPS (owner, 2026-12-03: "The unicorn glacier was flying like a floating leaflet
instead of actually unicorn flying ... a unicorn that jumps between ice platforms ... previously the art was so bad
that it did not actually move. It floated without any motions").

ChatGPT drew her moves as 4x2 sheets on flat green (handoff 2026-12-03, archived by tools/logbook-take.cjs as
assets/source/logbook/glaciere/sheet_<move>_<take>.webp, the take whose `hf` is gpt:glaciere.sheet.<move>__A.png in
docs/logbook/takes.json; the handoff's notes in assets/source/logbook/glaciere/handoff_2026-12-03/). This keys the
green, cuts the eight frames of each sheet along the sheet's own boundaries (a minimum-energy seam near each grid line
through the emptiest pixels, so a horn or a tail reaching over the line stays with its frame — tools/ratchet-work.py's
cut), and lays each move in one row of eight cells:

  - ONE body scale for every sheet, locked to the plate: each sheet's frames are scaled so the body's median area
    matches the idle sheet's (the area of one body barely changes with its pose; the supplementary sheets were drawn
    at another size), then one global factor sets the idle standing height to BODY_PX
  - every cell registered on a COMMON ROOT at one point of the cell (AX, AY): a planted frame's lowest opaque row (her
    hooves) on the root line, an airborne frame's centre of mass where a planted body's centre of mass stands over
    its feet (`air` cells, per move below) — so a jump's rising cells hang from the chest, not from the feet
  - horn and tail margins kept: one cell size for all moves, from the widest/tallest frame of any of them
  - meta per cell: the horn tip (the point of the body furthest along the horn: up-and-forward, art faces LEFT), the
    lowest hoof, the centre of mass, all in cell px from the root — written as js/glaciere-art.js (GLC_ART), which
    build.cjs concatenates like any source, so nothing reads a file at run time

Scale, crop, key and placement only; nothing is drawn. The masters are not touched.

    python3 -I tools/glaciere-cut.py [<motion_b folder>]

MOTION_B (owner, 2026-12-04: "I am rebuilding Glacier ... you will be using that new art to replace what we have"):
her body is now the MOTION_B sheets, archived in the private art record zaferdajani/CLAWBYTE-Art, branch
handoff/motion-b-sages-20261204, folder motion_b/ (checksums in motion_b/manifests). The default source is that
record checked out beside this repo (../clawbyte-art/motion_b). The old 2026-12-03 sheets are not used.
"""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, '..', 'clawbyte-art', 'motion_b')
OUT = os.path.join(ROOT, 'assets/characters/glaciere')
JS = os.path.join(ROOT, 'js/glaciere-art.js')
BODY_PX = 190        # the idle body's standing height (horn tip to hoof) in strip px
PAD = 10             # margin round the widest frame of all
# the runtime moves; `air`: the frames (0-based) in which no hoof is on the ground
# `src`: the MOTION_B sheet it is cut from (glaciere/body/glaciere.body.<src>__MOTION_B01.png; the leap is the
# approved D3 strip, references/glaciere.leap_review.png). `turn` is a real yaw through the front: its art faces LEFT
# in cells 0-2 and RIGHT in cells 5-7, so it is drawn unflipped and its horn/eye meta is not used.
MOVES = {
    'idle': {'src': 'idle'}, 'walk': {'src': 'walk'}, 'run': {'src': 'run', 'air': [3]},
    'air': {'src': '@references/glaciere.leap_review.png', 'air': [2, 3, 4, 5]},
    'awake': {'src': 'awake'}, 'atk1': {'src': 'lance', 'hornLow': 1}, 'atk2': {'src': 'shard_fan'},
    'atk3': {'src': 'frost_dash', 'hornLow': 1}, 'atk4': {'src': 'frost_nova'},
    'special1': {'src': 'absolute_zero'}, 'special2': {'src': 'ice_cage', 'hornLow': 1}, 'hurt': {'src': 'hurt'},
    'stagger': {'src': 'stagger'}, 'orbs': {'src': 'void_orbs'}, 'datacorrupt': {'src': 'data_corruption'},
    'thunderbolt': {'src': 'thunderbolt'}, 'snowstorm': {'src': 'snowstorm'}, 'turn': {'src': 'turn', 'rescale': 1,
             # the head swings through a front view, which the muzzle search cannot follow: each cell's eye read off the
             # art (cell px from the root, the side that faces the player in the 3/4 and front cells)
             'eyes': [[-90.5, -143], [-66, -139], [-42, -143], [5.5, -155], [42, -146.5], [72, -149], [85, -145], [96, -144]]},
    'collapse': {'src': 'collapse'}, 'purify': {'src': 'purify'}, 'brace': {'src': 'brace'},
}


def key(rgb):
    a = rgb.astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    over = g - np.maximum(r, b)
    alpha = np.clip(1 - (over - 18) / 70.0, 0, 1)
    g2 = np.where(alpha < 1, np.minimum(g, np.maximum(r, b) + 8), g)
    return np.dstack([r, g2, b, alpha * 255]).clip(0, 255).astype(np.uint8)


def master(mv):
    src = MOVES[mv]['src']
    p = os.path.join(SRC, src[1:]) if src.startswith('@') else os.path.join(SRC, 'glaciere/body/glaciere.body.%s__MOTION_B01.png' % src)
    if not os.path.exists(p):
        raise SystemExit('missing MOTION_B sheet %s (check out zaferdajani/CLAWBYTE-Art beside this repo)' % p)
    return p


def frames_of(A):
    H, W = A.shape[:2]
    cw, chh = W / 4, H / 2
    regions = {}
    for row in range(2):
        y0, y1 = int(chh * row), int(chh * (row + 1))
        band = A[y0:y1, :, 3].astype(np.float64) / 255
        cuts = []
        for b in (1, 2, 3):
            bx, half = int(cw * b), int(cw * 0.18)
            e = band[:, bx - half:bx + half]
            cost = e.copy(); back = np.zeros(e.shape, np.int8)
            for y in range(1, e.shape[0]):
                prev = cost[y - 1]; l = np.r_[np.inf, prev[:-1]]; r_ = np.r_[prev[1:], np.inf]
                st = np.vstack([l, prev, r_]); kk = st.argmin(0)
                cost[y] += st[kk, np.arange(e.shape[1])]; back[y] = kk - 1
            xs = np.zeros(e.shape[0], int); xs[-1] = int(cost[-1].argmin())
            for y in range(e.shape[0] - 1, 0, -1): xs[y - 1] = xs[y] + back[y, xs[y]]
            cuts.append(xs + bx - half)
        X = np.arange(W)[None, :]
        for c in range(4):
            lo = cuts[c - 1][:, None] if c > 0 else np.full((y1 - y0, 1), -1)
            hi = cuts[c][:, None] if c < 3 else np.full((y1 - y0, 1), W)
            regions[row * 4 + c] = (y0, y1, (X > lo) & (X <= hi))
    out = []
    for i in range(8):
        y0, y1, reg = regions[i]
        C = A[y0:y1].copy(); C[..., 3] = np.where(reg, C[..., 3], 0)
        m = C[..., 3] > 40
        lab, n = ndimage.label(m)
        if n:   # the body and anything joined to it; specks and a neighbour's tip left by the seam go
            sz = ndimage.sum(m, lab, range(1, n + 1))
            keep = np.isin(lab, [k + 1 for k in range(n) if sz[k] >= max(300, 0.02 * sz.max())])
            C[..., 3] = np.where(keep, C[..., 3], 0)
        ys, xs = np.nonzero(C[..., 3] > 40)
        x0, x1, yy0, yy1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
        out.append(C[yy0:yy1, x0:x1])
    return out


def measure(C, low=False):
    low = bool(low)
    a = C[..., 3].astype(np.float64) / 255
    m = a > 0.16
    ys, xs = np.nonzero(m)
    w = a[m]
    com = (float((xs * w).sum() / w.sum()), float((ys * w).sum() / w.sum()))
    foot = float(ys.max())
    # the horn tip: the opaque point furthest up-and-forward (the art faces LEFT), searched in the front half
    H, W = m.shape
    # (a horn lowered to strike — the lance, the cage, the dash — may point below the body's middle; every other
    # pose holds it above, and the reaching forehoof of a rear must not be taken for it)
    sel = (xs < W * 0.55) & ((ys < com[1]) | low)
    sc = -xs[sel] * 1.0 - ys[sel] * 0.55
    k = int(np.argmax(sc))
    horn = (float(xs[sel][k]), float(ys[sel][k]))
    # THE EYE (the infection's smoke leaves from it, js/infection-eyes.js): her eye-light is too small and too
    # near her violet seams to be found by colour, so it is placed from the head itself. The horn and the
    # thin legs are opened away (a 9 px disc at sheet scale), the head is the solid mass nearest the horn tip,
    # and the eye sits a third of the way from the head's front to its back, a third of the way down it.
    solid = ndimage.binary_opening(m, structure=np.ones((9, 9)))
    lab, n = ndimage.label(solid)
    eye = None
    if n:
        ys2, xs2 = np.nonzero(solid)
        d2 = (xs2 - horn[0]) ** 2 + (ys2 - horn[1]) ** 2
        k2 = int(np.argmin(d2)); hx, hy = xs2[k2], ys2[k2]          # where the horn meets the head
        near = solid & ((np.arange(W)[None, :] - hx) ** 2 + (np.arange(H)[:, None] - hy) ** 2 < (0.11 * max(H, W)) ** 2)
        yy, xx = np.nonzero(near)
        if len(xx):
            x0, x1, y0, y1 = xx.min(), xx.max(), yy.min(), yy.max()
            eye = (float(x0 + (x1 - x0) * 0.42), float(y0 + (y1 - y0) * 0.38))
    return {'area': float(m.sum()), 'com': com, 'foot': foot, 'horn': horn, 'eye': eye, 'h': H, 'w': W}


def main():
    os.makedirs(OUT, exist_ok=True)
    cut = {}
    for mv in MOVES:
        A = key(np.asarray(Image.open(master(mv)).convert('RGB')))
        fr = frames_of(A)
        cut[mv] = [(C, measure(C, MOVES[mv].get('hornLow'))) for C in fr]
        print(mv, A.shape[1], 'x', A.shape[0], 'frames', [C.shape[:2] for C in fr][:2], '...')
    area_idle = float(np.median([m['area'] for _, m in cut['idle']]))
    h_idle = float(np.median([m['h'] for _, m in cut['idle']]))
    K = BODY_PX / h_idle
    # where a planted body's centre of mass stands over its feet (idle, the reference)
    com_up = float(np.median([m['foot'] - m['com'][1] for _, m in cut['idle']]))
    sheet_s = {}
    placed = {}
    ext = [0, 0, 0, 0]   # left, right, up, down of the root, strip px
    for mv, fr in cut.items():
        s = (area_idle / float(np.median([m['area'] for _, m in fr]))) ** 0.5
        # (a sheet drawn at the plate's own size measures ~1.0; only a real mismatch is corrected)
        s = 1.0 if abs(s - 1) < 0.04 else s
        # MOTION_B was drawn at ONE scale (her body measures 380-420 px long in every sheet's standing frame); the
        # area of a body changes with its pose, so correcting by area would make her jump in size between moves
        # ("Why is the hero in two sizes?"). Only a sheet marked `rescale` (the turn, drawn ~5% larger) is corrected.
        if not MOVES[mv].get('rescale'):
            s = 1.0
        sheet_s[mv] = round(s, 3)
        air = set(MOVES[mv].get('air', []))
        rows = []
        for i, (C, m) in enumerate(fr):
            k = K * s
            rx = m['com'][0]
            ry = m['foot'] if i not in air else m['com'][1] + com_up / s
            l, r = rx * k, (m['w'] - rx) * k
            u, d = ry * k, (m['h'] - ry) * k
            ext = [max(ext[0], l), max(ext[1], r), max(ext[2], u), max(ext[3], d)]
            rows.append((C, m, k, rx, ry, i in air))
        placed[mv] = rows
    AX, AY = int(np.ceil(ext[0])) + PAD, int(np.ceil(ext[2])) + PAD
    CW, CH = AX + int(np.ceil(ext[1])) + PAD, AY + int(np.ceil(ext[3])) + PAD
    meta = {'cw': CW, 'ch': CH, 'ax': AX, 'ay': AY, 'bodyPx': BODY_PX, 'scale': sheet_s, 'moves': {}}
    for mv, rows in placed.items():
        strip = Image.new('RGBA', (CW * 8, CH), (0, 0, 0, 0))
        cells = []
        for i, (C, m, k, rx, ry, air) in enumerate(rows):
            im = Image.fromarray(C)
            im = im.resize((max(1, round(m['w'] * k)), max(1, round(m['h'] * k))), Image.LANCZOS)
            ox, oy = round(AX - rx * k), round(AY - ry * k)
            strip.alpha_composite(im, (i * CW + ox, oy))
            r2 = lambda p: [round((p[0] - rx) * k, 1), round((p[1] - ry) * k, 1)]
            cells.append({'air': 1 if air else 0, 'horn': r2(m['horn']), 'eye': MOVES[mv]['eyes'][i] if 'eyes' in MOVES[mv] else (r2(m['eye']) if m['eye'] else None), 'foot': round((m['foot'] - ry) * k, 1),
                          'com': r2(m['com']), 'box': [round(-rx * k, 1), round(-ry * k, 1), round(m['w'] * k, 1), round(m['h'] * k, 1)]})
        name = 'glc_%s.webp' % mv
        strip.save(os.path.join(OUT, name), 'WEBP', quality=86, method=6)
        meta['moves'][mv] = {'file': 'assets/characters/glaciere/' + name, 'cells': cells}
        print('%-12s s=%.3f  %s' % (mv, sheet_s[mv], strip.size))
    json.dump(meta, open(os.path.join(OUT, 'glaciere.json'), 'w'), indent=1)
    with open(JS, 'w') as f:
        f.write('// GENERATED by tools/glaciere-cut.py from the MOTION_B sheets (2026-12-04, zaferdajani/CLAWBYTE-Art) - do not edit by hand.\n')
        f.write('// GLACIERE\'S STRIPS: one row of eight cells per move, every cell registered on one root (ax, ay): a\n')
        f.write('// planted frame\'s hooves on it, an airborne frame hung from its chest. Per cell, in cell px from the root:\n')
        f.write('// `horn` the horn tip, `eye` the eye (placed from the head mass), `foot` the lowest hoof, `com` the centre of mass, `box` the body\'s bounds (art faces LEFT).\n')
        f.write('const GLC_ART = ' + json.dumps(meta, separators=(',', ':')) + ';\n')
    print('cell', CW, 'x', CH, 'root', AX, AY, 'scale', sheet_s)


if __name__ == '__main__':
    main()
