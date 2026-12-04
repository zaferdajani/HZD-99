#!/usr/bin/env python3
"""HOARFROST'S EYE, FOUND IN EVERY CELL (tools/eyespecs.cjs reads the answer as hand-checked `at` points).

The griffin's eye is a few lit lavender pixels; its purple seams are the same hue, darker, and the eye map's colour
search keeps landing on them. So: the eye is the BRIGHT lavender blob (lit, blue over green, red over green) in the
head's corner of the body (the art faces LEFT: the front third, the upper half), the one nearest where the head is.
A cell where the head is hidden (buried in the wings, turned away) has none, and says so.

    python3 -I tools/hoarfrost-eyes.py [--sheet out.png]     writes tools/hoarfrost-eyes.json: the `at` table (fractions of the cell)
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
MOVES = ['idle', 'walk', 'run', 'air', 'awake', 'atk1', 'atk2', 'atk3', 'atk4', 'special1', 'special2', 'hide', 'hurt']
s = open(os.path.join(ROOT, 'js/hoarfrost-art.js')).read()
ART = json.loads(s[s.index('{'):s.index('};') + 1])


def find(C, front, AX, AY):
    a = C[..., 3].astype(float); r, g, b = (C[..., i].astype(float) for i in range(3))
    body = a > 160
    ys, xs = np.nonzero(body)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    # VIOLET-NESS (blue over red or green: violet while infected, cyan as it wakes), and where it stands out as a small round glow from what is round it: a
    # difference of blurs at the eye's size. A seam is a line (it spreads into the wide blur), a feather is grey.
    v = np.where(body, b - np.minimum(r, g) + 0.5 * np.maximum(0, r - g), 0) * (b / 255.0)
    dog = ndimage.gaussian_filter(v, 1.6) - ndimage.gaussian_filter(v, 5.0)
    dog[~body] = 0
    yy0, xx0 = np.mgrid[0:C.shape[0], 0:C.shape[1]]
    # on the head: near the beak tip the cutter measured (the eye sits ~25 px behind it, ~8 above)...
    fx, fy = AX + front[0] + 25, AY + front[1] - 8
    near = (xx0 - fx) ** 2 + (yy0 - fy) ** 2 < 24 ** 2
    # ...unless a much stronger eye-glow is elsewhere on the body: where the cutter's "front" was a wing or a claw
    # (the dive, the rearing strike) the beak-side window holds only a seam, and the head is wherever the glow is
    dn = np.where(near & body, dog, -1e9); kn = np.unravel_index(np.argmax(dn), dn.shape)
    # (the head always leads: the front 45% of the body; the ice-blue wing tips trail behind it)
    front_part = body & (xx0 < x0 + (x1 - x0) * 0.45)
    da = np.where(front_part, dog, -1e9); ka = np.unravel_index(np.argmax(da), da.shape)
    k = kn if dn[kn] >= 0.75 * da[ka] else ka
    return (float(dog[k]), float(k[1]), float(k[0])) if dog[k] > 9 else None


# where the eye ties with the seams and was placed by looking at the cell (cell px): the screech, head thrown back
# and the one cell where its neck seam outshone it (walk 2): between its neighbours' eyes, where the head is
AT = {('atk4', 3): (109, 107), ('walk', 2): (69, 157)}


def main():
    sheet = sys.argv[sys.argv.index('--sheet') + 1] if '--sheet' in sys.argv else None
    cw, ch = ART['cw'], ART['ch']
    at, rows = {}, []
    for mv in MOVES:
        im = np.asarray(Image.open(os.path.join(ROOT, ART['moves'][mv]['file'])).convert('RGBA'))
        W = im.shape[1] // 8; pts = {}
        for i in range(8):
            f = find(im[:, i * W:(i + 1) * W], ART['moves'][mv]['cells'][i]['front'], ART['ax'], ART['ay'])
            if (mv, i) in AT: f = (0,) + AT[(mv, i)]
            if f: pts[i] = [round(f[1] / W, 4), round(f[2] / im.shape[0], 4)]
        at['hf_' + mv] = pts; rows.append((mv, im, W, pts))
        print('%-9s eye in %d/8: missing %s' % (mv, len(pts), [i for i in range(8) if i not in pts]), file=sys.stderr)
    if sheet:
        out = Image.new('RGB', (8 * 200, len(rows) * 170), (40, 40, 40))
        for j, (mv, im, W, pts) in enumerate(rows):
            for i in range(8):
                c = Image.new('RGBA', (W, im.shape[0]), (40, 40, 40, 255)); c.alpha_composite(Image.fromarray(im[:, i * W:(i + 1) * W]))
                f = ART['moves'][mv]['cells'][i]['front']; hx, hy = int(ART['ax'] + f[0] + 25), int(ART['ay'] + f[1] - 8)
                if i in pts: hx, hy = int(pts[i][0] * W), int(pts[i][1] * im.shape[0])
                c = c.crop((hx - 50, hy - 42, hx + 50, hy + 43)).resize((200, 170), Image.LANCZOS)
                d = ImageDraw.Draw(c)
                if i in pts:
                    x, y = (pts[i][0] * W - hx + 50) * 2, (pts[i][1] * im.shape[0] - hy + 42) * 2; d.ellipse([x - 9, y - 9, x + 9, y + 9], outline=(0, 255, 0, 255), width=2)
                d.text((4, 4), '%s %d' % (mv, i), fill=(255, 255, 0, 255))
                out.paste(c.convert('RGB'), (i * 200, j * 170))
        out.save(sheet)
    json.dump(at, open(os.path.join(ROOT, 'tools/hoarfrost-eyes.json'), 'w'), separators=(',', ':'))
    print('tools/hoarfrost-eyes.json written', file=sys.stderr)


if __name__ == '__main__':
    main()
