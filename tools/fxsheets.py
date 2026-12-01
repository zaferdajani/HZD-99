#!/usr/bin/env python3
"""HER SKILLS AND THE FIGHT'S JUICE, IN GENERATED LIGHT.

Owner, 2026-11-30, of the Neural Tree's Rising Cut card: "Why do I still see the line coming up from the
character instead of the actual power, which has its own special effects that I asked to be generated ...
not just for this one, for several ones"; and "I need juice to be in the game for all kingdoms and enemies".

The sheets fired from docs/logbook/web/skillfx.md and docs/logbook/web/juicefx.md (archived by the logbook
intake in assets/source/logbook/{skillfx,juicefx}/, 4 x 2 frames on black) are cut here into the 8-cell
strips js/bossvfx.js plays with the 'lighter' blend, exactly as the bosses' strips are: black adds nothing,
so a strip needs no matte and has no edge to show.

  - the sheet's near-black is crushed to zero (a grey field would lay a rectangle over the room)
  - every cell is cropped by ONE box, the union of all eight, so the effect never jumps or rescales
  - the HOT POINT (where the game places the strip) is measured and written to <out>/cuts.json:
      skills   the light's centre at its brightest frame; the plunge on its floor line; the thrust at the
               point its jet leaves (her feet)
      impacts  the first frame's contact point (the prompt put it there)
      breaks   the centre of the first frame's light
      dust     the centre of the light, on its floor line (the strip stands on the ground)

Scale, crop and black only; nothing is drawn. Run from the repo root:

    python3 tools/fxsheets.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image

BLACK = 22
# which take each strip is cut from (both are archived; take 0 unless it was the weaker)
TAKE = {}


def crush(a):
    return np.clip((a - BLACK) * (255.0 / (255 - BLACK)), 0, 255)


def centroid(L):
    L = L.astype(np.float64) ** 2
    s = L.sum()
    if s <= 0:
        return 0.5, 0.5
    yy, xx = np.mgrid[0:L.shape[0], 0:L.shape[1]]
    return float((L * xx).sum() / s) / L.shape[1], float((L * yy).sum() / s) / L.shape[0]


def cut(src, out, name, anchor, CH):
    take = TAKE.get(name, 0)
    if not src.exists():
        return None
    a = crush(np.asarray(Image.open(src).convert('RGB')).astype(np.float32))
    H, W = a.shape[:2]
    cw, ch = W // 4, H // 2
    cells = [a[(f // 4) * ch:(f // 4 + 1) * ch, (f % 4) * cw:(f % 4 + 1) * cw] for f in range(8)]
    lum = [c.max(2) for c in cells]
    m = np.zeros((ch, cw), bool)
    for L in lum:
        m |= L > 30
    ys, xs = np.nonzero(m)
    if not len(ys):
        return None
    pad = 6
    y0, y1 = max(0, ys.min() - pad), min(ch, ys.max() + pad)
    x0, x1 = max(0, xs.min() - pad), min(cw, xs.max() + pad)
    bw, bh = x1 - x0, y1 - y0
    w = max(8, round(bw * CH / bh))
    strip = np.zeros((CH, w * 8, 3), np.uint8)
    for f, c in enumerate(cells):
        fr = Image.fromarray(np.clip(c[y0:y1, x0:x1], 0, 255).astype(np.uint8), 'RGB').resize((w, CH), Image.LANCZOS)
        strip[:, f * w:(f + 1) * w] = np.asarray(fr)
    crop = [L[y0:y1, x0:x1] for L in lum]
    tot = [float(L.sum()) for L in crop]
    if anchor == 'first':                  # the contact point: the first frame that has any light
        k = next(i for i, t in enumerate(tot) if t > max(tot) * 0.02)
        hx, hy = centroid(crop[k])
    elif anchor == 'floor':                # the line it strikes / stands on: the brightest row of the full frame
        k = int(np.argmax(tot))
        hx, _ = centroid(crop[k])
        hy = float(np.argmax(crop[k].sum(1))) / bh
    elif anchor == 'foot':                 # it stands on the ground: the lowest row with real light
        U = sum(crop)
        rows = np.nonzero(U.max(1) > 60)[0]
        hx, _ = centroid(U)
        hy = float(rows.max()) / bh if len(rows) else 0.9
    elif anchor == 'top':                  # a jet out of a point at the top (her feet)
        L0 = sum(crop[:3])
        rows = np.nonzero(L0.max(1) > 40)[0]
        r0 = rows.min() if len(rows) else 0
        hy = float(r0) / bh
        hx = float(np.argmax(L0[r0:r0 + 8].sum(0))) / bw
    else:                                  # the light's centre at its brightest
        hx, hy = centroid(crop[int(np.argmax(tot))])
    out.mkdir(parents=True, exist_ok=True)
    Image.fromarray(strip, 'RGB').save(out / ('%s.webp' % name), 'WEBP', quality=84, method=6)
    return dict(src=str(src), cells=8, cw=w, ch=CH, hot=[round(hx, 3), round(hy, 3)])


def run(table, out):
    rep = {}
    for name, (src, anchor, CH) in table.items():
        r = cut(Path(src), out, name, anchor, CH)
        if r:
            rep[name] = r
    (out / 'cuts.json').write_text(json.dumps(rep, indent=1) + '\n')
    return rep


SK = 'assets/source/logbook/skillfx/%s__%d.webp'
SKILLS = {n: (SK % (n, TAKE.get(n, 0)), anc, 224) for n, anc in [
    ('risecut', None), ('plunge', 'floor'), ('purity', None), ('wave', None), ('reach', None),
    ('emp', None), ('thrust', 'top'), ('reflex', 'first'), ('boomer', None)]}
JU = 'assets/source/logbook/juicefx/%s_%s_%d.webp'
MATS = ['metal', 'plate', 'spark', 'crystal', 'ice', 'slag', 'ichor', 'chitin', 'wax', 'cloth']
SURF = ['grass', 'metal', 'rock', 'slag', 'ice', 'org', 'silk', 'sand']
JUICE = {}
for m in MATS:
    JUICE[m + '_impact'] = (JU % (m, 'impact', TAKE.get(m + '_impact', 0)), 'first', 192)
    JUICE[m + '_break'] = (JU % (m, 'break', TAKE.get(m + '_break', 0)), None, 224)
for s in SURF:
    JUICE['dust_' + s] = (JU % ('dust', s, TAKE.get('dust_' + s, 0)), 'foot', 128)

if __name__ == '__main__':
    r = {'skill': run(SKILLS, Path('assets/fx/skill')), 'juice': run(JUICE, Path('assets/fx/juice'))}
    print(json.dumps({k: {n: [v['cw'], v['ch'], v['hot']] for n, v in d.items()} for k, d in r.items()}))
