#!/usr/bin/env python3
"""THE KINGDOMS' OWN GROUND, FROM THE GENERATED PLATES (owner, 2026-11-30: "Why is there a decline in the terrain
when you created the next kingdoms? ... sharp edges and straight lines for the ground"; 2026-12-01: "go with the
finished art. Apply it").

The world pages (docs/logbook/web/world_*.md, tools/world-web.cjs) fired a ground body, a wall body and a fringe per
kingdom. They are archived by the logbook intake in assets/source/logbook/world/<kingdom>_<id>_<take>.webp and cut
here into the files js/kingdom-ground.js already wears when they are on disk (build.cjs window.WORLD_ART):

  ground_body / wall_body   the plate's centre square, made SEAMLESS on all four edges (each edge cross-faded into
                            the opposite one over a sixth of the side), 1024 square
  fringe                    the strip on black keyed to transparency (alpha from its distance to the black: the
                            painted dark plates keep their body, only the field goes), made seamless left to right,
                            2048 wide, its root at the bottom

What is cut is listed in CUT below, by the kingdom's page id and the take chosen; a plate that is off its kingdom (the
style reference dragged the meadow's moss and ferns into the Foundry's fringe) is left out and said so. Scale, crop,
fade and alpha only; nothing is drawn. Run from the repo root:

    python3 tools/worldart.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image

SRC = Path('assets/source/logbook/world')
OUT = Path('assets/world')

# (page id, take) -> target; a target left out is not cut (see the notes)
CUT = {
    'A/ground_body.webp': ('meadows_ground_body', 0),
    'A/fringe.webp': ('meadows_ground_fringe', 0),
    'cave_A/wall_body.webp': ('meadows_wall_body', 0),
    'cave_A/fringe.webp': ('meadows_cave_fringe', 0),
    'B/ground_body.webp': ('conduits_ground_body', 0),
    'B/fringe.webp': ('conduits_ground_fringe', 0),
    'B_swamp/ground_body.webp': ('conduits_swamp_body', 0),
    'B_swamp/fringe.webp': ('conduits_swamp_fringe', 0),
    'cave_B/wall_body.webp': ('conduits_wall_body', 0),
    'C/ground_body.webp': ('dragon_ground_body', 0),
    'cave_C/wall_body.webp': ('dragon_wall_body', 0),
    'D/ground_body.webp': ('unicorn_ground_body', 0),
    'D/fringe.webp': ('unicorn_ground_fringe', 0),
    'cave_D/wall_body.webp': ('unicorn_wall_body', 0),
    'X/ground_body.webp': ('crystal_ground_body', 0),
    'X/wall_body.webp': ('crystal_wall_body', 0),
    # the ledges ChatGPT drew again as solid slabs with a flat-cut base (2026-12-03, its own hash check passed):
    # one portrait plate, three ledges top to bottom, small, middle, long, on transparency
    'C/ledge_*.webp': ('dragon_ledges', 4),
    'E/ledge_*.webp': ('nest_ledges', 0),
}
# not cut, and why (2026-12-01):
#   C/fringe    the Foundry's fringe came back as the meadow's green moss and ferns with smoke: off its kingdom
#   X/fringe    the Cache's fringe came back with red roses on it: off its kingdom
#   ledge_*     (but C and E, below) every kingdom's ledges came back as FLOATING ISLANDS with hanging undersides — the ledger's
#               "a deck only where it is the way up, and solid": the ledge stands on its stem, it is not an island
#   F, E        (E's ledges are cut, above) the Hum's pieces are named for its four grounds (hive/leaf/catacomb/sand), which kingdom-ground does
#               not wear yet; the Nest's ground pieces were not fired yet


def load(name, take):
    return np.asarray(Image.open(SRC / ('%s_%d.webp' % (name, take))).convert('RGB')).astype(np.float32)


def seam(a, axis, frac=1 / 6):
    n = a.shape[axis]
    B = int(n * frac)
    a = np.moveaxis(a, axis, 0)
    out = a[:n - B].copy()
    w = np.linspace(0, 1, B, dtype=np.float32).reshape((B,) + (1,) * (a.ndim - 1))
    out[:B] = a[n - B:] * (1 - w) + a[:B] * w
    return np.moveaxis(out, 0, axis)


def body(a):
    H, W = a.shape[:2]
    s = min(H, W)
    a = a[(H - s) // 2:(H - s) // 2 + s, (W - s) // 2:(W - s) // 2 + s]
    a = seam(seam(a, 1), 0)
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), 'RGB').resize((1024, 1024), Image.LANCZOS)


def fringe(a):
    L = a.max(2)
    al = np.clip((L - 10) / 22.0, 0, 1)
    rows = np.nonzero(al.max(1) > 0.5)[0]
    cols = np.nonzero(al.max(0) > 0.5)[0]
    a, al = a[rows.min():rows.max() + 1, cols.min():cols.max() + 1], al[rows.min():rows.max() + 1, cols.min():cols.max() + 1]
    rgba = np.concatenate([a, al[..., None] * 255], 2)
    rgba = seam(rgba, 1, 1 / 8)
    h = round(rgba.shape[0] * 2048 / rgba.shape[1])
    return Image.fromarray(np.clip(rgba, 0, 255).astype(np.uint8), 'RGBA').resize((2048, max(64, h)), Image.LANCZOS)


def ledges(name, take):
    """the three ledges of a portrait plate, top to bottom (small, middle, long), each trimmed to its own body with
    its walkable top on the picture's top edge (drawPlatRock lays the top edge on her feet's line)"""
    a = np.asarray(Image.open(SRC / ('%s_%d.webp' % (name, take))).convert('RGBA'))
    al = a[:, :, 3] > 40
    rows = al.sum(1) > 3
    bands, y0 = [], None
    for y, on in enumerate(list(rows) + [False]):
        if on and y0 is None:
            y0 = y
        if not on and y0 is not None:
            if y - y0 > a.shape[0] * 0.02:
                bands.append((y0, y))
            y0 = None
    assert len(bands) == 3, '%s: expected three ledges, found %d' % (name, len(bands))
    out = []
    for b0, b1 in bands:
        sub = al[b0:b1]
        cols = np.nonzero(sub.any(0))[0]
        x0, x1 = cols.min(), cols.max() + 1
        w = x1 - x0
        # the walkable top: the first row solid over a third of the middle 80% (a stray tip above it goes; the
        # painted crest stays whole: cutting at the full slab sliced a straight line across the small ledge)
        m0, m1 = x0 + int(w * 0.1), x1 - int(w * 0.1)
        top = next((y for y in range(b1 - b0) if sub[y, m0:m1].mean() > 0.33), 0)
        im = Image.fromarray(a[b0 + top:b1, x0:x1], 'RGBA')
        k = min(1.0, 1024 / im.width)
        out.append(im.resize((round(im.width * k), max(1, round(im.height * k))), Image.LANCZOS))
    return out


rep = {}
for tgt, (name, take) in CUT.items():
    if not (SRC / ('%s_%d.webp' % (name, take))).exists():
        continue
    if '*' in tgt:
        for sz, im in zip('sml', ledges(name, take)):
            t2 = tgt.replace('*', sz)
            p = OUT / t2
            p.parent.mkdir(parents=True, exist_ok=True)
            im.save(p, 'WEBP', quality=86, method=6)
            rep[t2] = dict(src='%s_%d' % (name, take), size=list(im.size), bytes=p.stat().st_size)
        continue
    a = load(name, take)
    im = fringe(a) if tgt.endswith('fringe.webp') else body(a)
    p = OUT / tgt
    p.parent.mkdir(parents=True, exist_ok=True)
    im.save(p, 'WEBP', quality=82, method=6)
    rep[tgt] = dict(src='%s_%d' % (name, take), size=list(im.size), bytes=p.stat().st_size)
(OUT / 'cuts.json').write_text(json.dumps(rep, indent=1) + '\n')
print(json.dumps(rep, indent=1))
