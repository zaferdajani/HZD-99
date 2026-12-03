#!/usr/bin/env python3
"""RATCHET AT WORK, CUT INTO STRIPS (owner, 2026-12-03, of Ratchet in his den: "Like give it multiple tasks to be
doing in the background as if it's actually doing something until I talk to it. Creating a boot, hammering an axe,
creating a weapon, a shield ... every time I go inside, it should be doing something different").

ChatGPT drew six 4x2 loops of him at a real job on flat green (docs/logbook/web/npc_work.md; archived in
assets/source/logbook/ratchet/work_<job>_0.webp). This keys the green (a pixel's alpha from how much greener it is
than red and blue, the green spill pulled out of the edge), cuts the eight frames along each sheet's own boundaries (a
minimum-energy seam near each grid line through the emptiest pixels, so a blade reaching over the line stays with its
frame: a frame is never clipped to fit the grid), and lays them in one row:
  - every frame of a job at ONE scale, his feet on ONE floor line (the lowest opaque row of each frame)
  - each frame keeps where the sheet drew it across: the stand and the piece stay put, he moves
  - meta: per job, the cell size, where he and his stand stand across the cell (bodyX: the centre of the largest
    connected body, which is him and the stand together where they touch), its height, and the strike frames with
    where the blow lands (JOBS `at`), which js/game.js reads for the sparks and the sound
Writes assets/characters/npc/ratchet/work/<job>8.webp and work.json. Masters are not touched.

    python3 -I tools/ratchet-work.py [<folder of ratchet.work.<job>__A.png originals>]
"""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = sys.argv[1] if len(sys.argv) > 1 else None
OUT = os.path.join(ROOT, 'assets/characters/npc/ratchet/work')
CH = 300            # the cell height of every strip (he is drawn ~140 px tall in the den)
PAD = 4
# the frames where the tool meets the piece (1-based, as the prompt lists them) and the sound of it
# `at`: where the tool meets the piece, as fractions of the cut cell, READ OFF THE STRIKE FRAMES against a 10% grid
# (2026-12-03). Measuring it failed: his body and the stand touch in most frames, so no part can be told apart from him.
# (the shield is left out until it is drawn again: its first sheet's eight frames are 94-99% one picture)
JOBS = {
    'boot':     {'strike': [3, 5], 'sound': 'tink_strike', 'at': [0.70, 0.55]},
    'axe':      {'strike': [3, 6], 'sound': 'tink_strike', 'at': [0.64, 0.61]},
    'gauntlet': {'strike': [2, 3, 7], 'sound': 'tink_screw', 'at': [0.66, 0.47]},
    'blade':    {'strike': [2, 3, 5], 'sound': 'tink_grind', 'at': [0.61, 0.56]},
    'helmet':   {'strike': [2, 4, 6], 'sound': 'tink_tap', 'at': [0.77, 0.48]},
}


def key(rgb):
    a = rgb.astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    over = g - np.maximum(r, b)                      # how much greener than the rest
    alpha = np.clip(1 - (over - 18) / 70.0, 0, 1)    # the field (over ~90+) goes, the body (over <18) stays
    g2 = np.where(alpha < 1, np.minimum(g, np.maximum(r, b) + 8), g)   # the spill on the edge
    out = np.dstack([r, g2, b, alpha * 255]).clip(0, 255).astype(np.uint8)
    return out


def main():
    os.makedirs(OUT, exist_ok=True)
    meta = {}
    for job, J in JOBS.items():
        p = os.path.join(SRC, 'ratchet.work.%s__A.png' % job) if SRC else os.path.join(ROOT, 'assets/source/logbook/ratchet/work_%s_0.webp' % job)
        A = key(np.asarray(Image.open(p).convert('RGB')))
        H, W = A.shape[:2]
        al = A[..., 3] > 40
        cw, chh = W / 4, H / 2
        gut = {'cols': [float(al[:, int(cw * i) - 2:int(cw * i) + 2].mean()) for i in (1, 2, 3)],
               'row': float(al[int(chh) - 2:int(chh) + 2].mean())}
        frames, bodyh, bodyx = [], [], []
        # each row's frames are parted by a seam through the emptiest pixels near each grid line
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
        for i in range(8):
            y0, y1, reg = regions[i]
            C = A[y0:y1].copy(); C[..., 3] = np.where(reg, C[..., 3], 0)
            # back into the frame's own coordinates: its grid column, with room either side for what crossed the line
            M, x0 = int(cw * 0.2), int(cw * (i % 4))
            C = np.pad(C, ((0, 0), (M, M), (0, 0)))[:, x0:x0 + int(cw) + 2 * M]
            m = C[..., 3] > 40
            lab, n = ndimage.label(m)
            if n:   # drop specks; keep every real part (him, the stand, the piece in his hand)
                sz = ndimage.sum(m, lab, range(1, n + 1))
                # ...and a small part at the frame's very edge is the neighbour's (a vise crank, a tong tip) that the
                # seam left on this side: it goes
                ew = int(C.shape[1] * 0.14)
                edge = [k + 1 for k in range(n) if sz[k] < 0.05 * sz.sum()
                        and ((lab[:, :ew] == k + 1).any() or (lab[:, -ew:] == k + 1).any())]
                keep = np.isin(lab, [k + 1 for k in range(n) if sz[k] >= 200 and k + 1 not in edge])
                C[..., 3] = np.where(keep, C[..., 3], 0)
                big = lab == (1 + int(np.argmax(sz)))
                ys = np.nonzero(big.any(1))[0]
                bodyh.append(ys.max() - ys.min() + 1)
                bx = np.nonzero(big.any(0))[0]
                bodyx.append((bx.min() + bx.max()) / 2)
            ys = np.nonzero((C[..., 3] > 40).any(1))[0]
            frames.append((C, int(ys.max())))
        # one crop for all eight about the floor line: every frame shifted so its lowest row sits on the line
        tops = [f[1] - int(np.nonzero((f[0][..., 3] > 40).any(1))[0].min()) for f in frames]
        xs = [np.nonzero((f[0][..., 3] > 40).any(0))[0] for f in frames]
        xl, xr = min(x.min() for x in xs), max(x.max() for x in xs) + 1
        span = max(tops) + 1
        k = (CH - PAD - 6) / span
        ow = int(np.ceil((xr - xl) * k)) + 12
        strip = Image.new('RGBA', (ow * 8, CH), (0, 0, 0, 0))
        strikes = {}
        for i, (C, low) in enumerate(frames):
            crop = Image.fromarray(C[max(0, low - span + 1):low + 1, xl:xr])
            crop = crop.resize((max(1, round(crop.width * k)), max(1, round(crop.height * k))), Image.LANCZOS)
            strip.alpha_composite(crop, (i * ow + 6, CH - PAD - crop.height))
            if i + 1 in J['strike']:
                strikes[i] = J['at']
        name = '%s8.webp' % job
        strip.save(os.path.join(OUT, name), 'WEBP', quality=88, method=6)
        meta[job] = {'file': 'assets/characters/npc/ratchet/work/' + name, 'cells': 8, 'cell': [ow, CH],
                     'bodyFrac': round(float(np.median(bodyh)) * k / CH, 3),
                     'bodyX': round((6 + (float(np.median(bodyx)) - xl) * k) / ow, 3), 'strikes': strikes, 'sound': J['sound'],
                     'gutters': {kk: (round(v, 4) if isinstance(v, float) else [round(x, 4) for x in v]) for kk, v in gut.items()}}
        print(job, strip.size, meta[job]['bodyFrac'], strikes, gut)
    json.dump(meta, open(os.path.join(OUT, 'work.json'), 'w'), indent=1)


if __name__ == '__main__':
    main()
