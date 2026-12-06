#!/usr/bin/env python3
"""RATCHET'S STATION, LIFTED OUT OF HIS OWN WORK FRAMES (2026-12-06).

His round-1 job sheets (assets/characters/npc/ratchet/work/<job>8.webp) draw the station with him. When he turns to
her (the owner's GPT sheet ratchet.turn_talk, docs/logbook/web/npc_work.md 007) the station must stay where it was
(owner, 2026-12-06: "The station appears and disappears"), so it is taken from those frames themselves:

  1. the per-pixel MEDIAN of the job's 8 frames: the station never moves, his arm does, so the median keeps the
     station and drops most of the arm;
  2. his copper body is flood-filled from his chest and removed (grown 8 px), with everything left of his centre,
     and above the station's own top (the highest row of its right half) nothing of him is kept;
  3. of what is left, only the piece that stands on the floor is kept (a loose fragment of a hand is not a station).

No pixel is drawn: every pixel of the result is a pixel of GPT's frames. Writes
assets/characters/npc/ratchet/work/<job>_station.webp at the job cell's size, so the game draws it at the job's
cell position. Run: python3 tools/ratchet-station-cut.py
"""
import numpy as np
from collections import deque
from PIL import Image, ImageFilter

JOBS = {'boot': 0.517, 'axe': 0.519, 'gauntlet': 0.498, 'blade': 0.516, 'helmet': 0.534}
SRC = 'assets/characters/npc/ratchet/work/'


def flood(mask, seeds):
    H, W = mask.shape
    seen = np.zeros_like(mask)
    q = deque()
    for y, x in seeds:
        if mask[y, x] and not seen[y, x]:
            seen[y, x] = True; q.append((y, x))
    while q:
        y, x = q.popleft()
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ny, nx = y + dy, x + dx
            if 0 <= ny < H and 0 <= nx < W and mask[ny, nx] and not seen[ny, nx]:
                seen[ny, nx] = True; q.append((ny, nx))
    return seen


for job, bx in JOBS.items():
    im = np.array(Image.open(SRC + job + '8.webp').convert('RGBA')).astype(np.int16)
    H, W = im.shape[:2]; cw = W // 8
    med = np.median(np.stack([im[:, c * cw:(c + 1) * cw] for c in range(8)]), axis=0).astype(np.uint8)
    r, g, b, a = [med[..., i].astype(int) for i in range(4)]
    mx = np.maximum(np.maximum(r, g), b); mn = np.minimum(np.minimum(r, g), b)
    sat = (mx - mn) / np.maximum(mx, 1)
    copper = (a > 40) & (r > g) & (g >= b - 14) & ((r - b) > 28) & (sat > 0.26)
    sx = int(bx * cw * 0.85)
    body = flood(copper, [(y, sx) for y in range(int(H * 0.3), int(H * 0.6))])
    grown = np.array(Image.fromarray((body * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(17))) > 0
    gone = grown & (a > 40)
    gone[:, :int(bx * cw)] = True
    rest0 = (a > 40) & ~gone
    # the station's own top: its right half (right of the middle of what is left) is the station alone
    cols = np.where(rest0.any(axis=0))[0]
    mid = int((cols.min() + cols.max()) / 2) if len(cols) else cw // 2
    rr = np.where(rest0[:, mid:].any(axis=1))[0]
    top = int(rr.min()) - 2 if len(rr) else 0
    rest = rest0.copy(); rest[:top] = False
    # the station: what of the rest stands on the floor (its bottom rows), right of his centre
    floor = [(y, x) for y in range(H - 12, H) for x in range(int(bx * cw), cw) if rest[y, x]]
    # ...the LARGEST such piece: a toe of his that stands on the same floor is not the station
    keep = None; left = set(floor)
    while left:
        part = flood(rest, [left.pop()])
        left = {p for p in left if not part[p]}
        if keep is None or part.sum() > keep.sum(): keep = part
    out = med.copy(); out[~keep] = 0
    ys, xs = np.where(keep)
    Image.fromarray(out, 'RGBA').save(SRC + job + '_station.webp', quality=92, method=6)
    print(job, 'station', (xs.min(), ys.min(), xs.max(), ys.max()) if len(xs) else None, 'cell', cw, H)
