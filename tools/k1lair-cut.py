#!/usr/bin/env python3
"""KINGDOM 1 — THE LION'S LAIR (A4), CUT FROM THE OWNER'S GPT HANDOFF (2026-12-04).

The owner's order (2026-12-04): "At A4, Nullfang wakes on the higher rock, lands, and starts the real fight without
replaying the comic ... continuous foliage cover, with only the chosen exit leaves shaking before the ambush. Move the
existing exit under the same rock." The art came as three handoffs (private record: zaferdajani/CLAWBYTE-Art
handoff/kingdom1-nullfang-lair-20261204 k1/ and handoff/stage-art-20261204 stage/CLAWBYTE_Kingdom_1_Independent_Art_Layers):

  NULLFANG (4x2 sheets on flat green, art facing LEFT, the shipped A2 silhouette)
    nullfang.body.wake.png   -> assets/characters/beast/lair-wake.webp   asleep on the rock .. standing
    nullfang.body.drop.png   -> assets/characters/beast/lair-drop.webp   load, push, flight, fore then hind contact, settle
    05_Nullfang_Grounded_Impact_Debris_8_Poses.png -> assets/fx/nullfang/impact-debris.webp  (material tail at contact)
  THE LAIR
    01_Registered_Clear_Socket.png        -> assets/backgrounds/lair_a4.webp     the room plate: the warm lair, the raised
                                                                                 rock, the gate socket under it (no arch)
    03_Oblique_Climbing_Vine_Curtain.png  -> assets/backgrounds/lair_curtain.webp over the entrance until purified
    Hedge_Continuous_Base.png             -> assets/characters/cover/hedge.webp  the continuous near cover band
    Vine_Fronds_Attack_Tell.png           -> assets/characters/cover/frond.webp  the frond at a launch point

Body sheets: keyed, the eight frames cut along a minimum-energy seam near each grid line (tools/glaciere-cut.py's cut),
ONE scale for both sheets locked to the filmed lion the fight already draws (its standing height in studio-idle.webp's
256-px cells), each frame registered on one root: a planted frame's lowest paw on the root line, an airborne frame
hung from its body's centre of mass where a standing body's centre stands over its paws; x is the body's centre of mass
(the tail, a thin column, left out). Cells are CW x CH with the root PADB above the cell floor (beast.js draws them with
that offset). Effects keep the sheet's own placement in each cell (the dust does not wander) on one ground line.
Plates: cropped to their alpha, the red key fringe on soft edges taken back to the leaf's own green, downscaled.
Scale, crop, key and placement only; nothing is drawn. Measures go to js/k1lair-art.js (LAIR_ART).

  THE SAME MOUNTAIN (START HERE pack, 2026-12-05: CLAUDE_REVISED_SAME_MOUNTAIN.md, ASSET_MAP.tsv)
    03_Oblique_Conduits_Gate_Cutout.png   -> assets/backgrounds/lair_gate.webp   the one gate (its ring without its boulder:
                                                                                 gate_matte), set in the socket
    01_Gloom_City_Parallax.png            -> assets/backgrounds/k1_gloom_city.webp the far city, the kingdom's far plane
    06_Cave_Passage_Matched_City.png      -> assets/backgrounds/a3_passage.webp  the dark city to the lair, A3's east end
  ...and archived for the GPT blocks' references (assets/source/k1lair/, 1024 px): 02 revealed, 07 concealed, the
  collage, 05 terrain source, 01, 06, 03.

  THE THREE BLOCKS, PAINTED (the owner's GPT art, 2026-12-05; the PNGs, their README and QA in assets/source/k1lair/)
    A4_Meadow_Wide_Clean_Socket.png       -> assets/backgrounds/lair_a4.webp     the 01 plate, its west and top strips
                                                                                 added (wide_plate): no mirror anywhere
    A4_Continuous_Broadleaf_Hedge.png     -> assets/characters/cover/hedge.webp  the one hedge strip, full size
    A4_Natural_Rooted_Rock_Perch.png      -> assets/backgrounds/lair_perch.webp  the perch, its contact line measured

    python3 -I tools/k1lair-cut.py <k1 folder> <kingdom-1-layers folder> [<kingdom-1-final folder> [<A4 art folder>]]
"""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
K1, LAY = sys.argv[1], sys.argv[2]
FIN = sys.argv[3] if len(sys.argv) > 3 else None
A4 = sys.argv[4] if len(sys.argv) > 4 else None
JS = os.path.join(ROOT, 'js/k1lair-art.js')
PADB = 28            # the root line's height over the cell floor (an airborne frame's paws hang below a planted one's)
CH = 256 + PADB      # the studio cells are 256 tall with the paws on the floor; ours carry PADB more under the root
CW = 448
# airborne frames (0-based) of each move
MOVES = {'wake': {'src': 'CLAWBYTE_Nullfang_01_Entrance_and_Claude_Handover/sheets/nullfang.body.wake.png', 'air': []},
         'drop': {'src': 'CLAWBYTE_Nullfang_01_Entrance_and_Claude_Handover/sheets/nullfang.body.drop.png', 'air': [2, 3, 4]}}


def key(rgb):
    a = rgb.astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    over = g - np.maximum(r, b)
    alpha = np.clip(1 - (over - 18) / 70.0, 0, 1)
    g2 = np.where(alpha < 1, np.minimum(g, np.maximum(r, b) + 8), g)
    return np.dstack([r, g2, b, alpha * 255]).clip(0, 255).astype(np.uint8)


def seams(A):
    """the eight frames of a 4x2 sheet, each cut along the emptiest path near its grid line"""
    H, W = A.shape[:2]
    cw, chh = W / 4, H / 2
    out = []
    for row in range(2):
        y0, y1 = int(chh * row), int(chh * (row + 1))
        band = A[y0:y1, :, 3].astype(np.float64) / 255
        cuts = []
        for bnd in (1, 2, 3):
            bx, half = int(cw * bnd), int(cw * 0.18)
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
            reg = (X > lo) & (X <= hi)
            C = A[y0:y1].copy(); C[..., 3] = np.where(reg, C[..., 3], 0)
            m = C[..., 3] > 40
            lab, n = ndimage.label(m)
            if n:
                sz = ndimage.sum(m, lab, range(1, n + 1))
                keep = np.isin(lab, [k + 1 for k in range(n) if sz[k] >= max(300, 0.02 * sz.max())])
                C[..., 3] = np.where(keep, C[..., 3], 0)
            ys, xs = np.nonzero(C[..., 3] > 40)
            out.append(C[ys.min():ys.max() + 1, xs.min():xs.max() + 1])
    return out


def measure(C):
    a = C[..., 3].astype(np.float64) / 255
    m = a > 0.16
    ys, xs = np.nonzero(m)
    # the body without the tail: columns at least a quarter as tall as the tallest
    colh = m.sum(0)
    body = colh >= 0.25 * colh.max()
    mb = m & body[None, :]
    yb, xb = np.nonzero(mb)
    com = (float(xb.mean()), float(yb.mean()))
    # the paws: the lowest opaque rows; fore = the leftmost of them (art faces LEFT), hind = the rightmost body paw
    foot = float(ys.max())
    low = mb & (np.arange(m.shape[0])[:, None] >= foot - 6)
    _, lx = np.nonzero(low)
    return {'com': com, 'foot': foot, 'h': C.shape[0], 'w': C.shape[1], 'standH': float(foot - ys.min()),
            'pawL': float(lx.min()) if len(lx) else com[0], 'pawR': float(lx.max()) if len(lx) else com[0],
            'nose': float(xs.min())}


def studio_stand_h():
    im = np.asarray(Image.open(os.path.join(ROOT, 'assets/characters/beast/studio-idle.webp')).convert('RGBA'))
    cw = im.shape[1] // 24
    hs = []
    for i in range(24):
        ys, _ = np.nonzero(im[:, i * cw:(i + 1) * cw, 3] > 40)
        hs.append(ys.max() - ys.min())
    return float(np.median(hs))


def bodies():
    os.makedirs(os.path.join(ROOT, 'assets/characters/beast'), exist_ok=True)
    cut = {mv: [(C, measure(C)) for C in seams(key(np.asarray(Image.open(os.path.join(K1, M['src'])).convert('RGB'))))]
           for mv, M in MOVES.items()}
    # one scale: the standing lion (the drop's first frame, the wake's last) as tall as the filmed one
    stand = np.median([cut['drop'][0][1]['standH'], cut['wake'][7][1]['standH']])
    K = studio_stand_h() / stand
    com_up = float(np.median([m['foot'] - m['com'][1] for _, m in [cut['drop'][0], cut['drop'][7], cut['wake'][7]]]))
    AX, AY = CW // 2, CH - PADB
    meta = {'cw': CW, 'ch': CH, 'padb': PADB, 'k': round(K, 4), 'moves': {}}
    for mv, fr in cut.items():
        strip = Image.new('RGBA', (CW * 8, CH), (0, 0, 0, 0))
        cells = []
        for i, (C, m) in enumerate(fr):
            air = i in MOVES[mv]['air']
            rx = m['com'][0]
            ry = m['com'][1] + com_up if air else m['foot']
            im = Image.fromarray(C).resize((max(1, round(m['w'] * K)), max(1, round(m['h'] * K))), Image.LANCZOS)
            ox, oy = round(AX - rx * K), round(AY - ry * K)
            if ox < 0 or ox + im.width > CW or oy < 0 or oy + im.height > CH:
                raise SystemExit('%s %d does not fit its cell: %s %s' % (mv, i, (ox, oy), im.size))
            strip.alpha_composite(im, (i * CW + ox, oy))
            r2 = lambda v: round((v - rx) * K, 1)
            cells.append({'air': 1 if air else 0, 'foot': round((m['foot'] - ry) * K, 1),
                          'fore': r2(m['pawL']), 'hind': r2(m['pawR']), 'nose': r2(m['nose']),
                          'top': round(-ry * K, 1)})
        name = 'lair-%s.webp' % mv
        strip.save(os.path.join(ROOT, 'assets/characters/beast', name), 'WEBP', quality=88, method=6)
        meta['moves'][mv] = {'file': 'assets/characters/beast/' + name, 'cells': cells}
        print(mv, strip.size, 'K=%.4f' % K)
    return meta


def unmix(rgb):
    """a translucent subject over flat green: P = a F + (1 - a) B, solved for a from the green excess and for F, so
    thin dust keeps its own colour instead of the screen's (the opaque-subject key above tints it green)"""
    P = rgb.astype(np.float32)
    B = np.median(P.reshape(-1, 3), 0)
    exc = P[..., 1] - np.maximum(P[..., 0], P[..., 2])
    exB = B[1] - max(B[0], B[2])
    a = np.clip(1 - (exc - 6) / (exB - 6), 0, 1)
    a = np.where(a < 0.04, 0, a)
    F = (P - (1 - a[..., None]) * B) / np.maximum(a[..., None], 1e-3)
    F = np.clip(F, 0, 255)
    # what green is left in a solved pixel is the screen's, not the dust's
    F[..., 1] = np.minimum(F[..., 1], np.maximum(F[..., 0], F[..., 2]) * 0.86 + 4)
    return np.dstack([F, a * 255]).clip(0, 255).astype(np.uint8)


def fx_debris():
    """the eight contact poses on one ground line, each cell the sheet's own placement"""
    A = unmix(np.asarray(Image.open(os.path.join(LAY, '05_Nullfang_Grounded_Impact_Debris_8_Poses.png')).convert('RGB')))
    H, W = A.shape[:2]
    cw, chh = W // 4, H // 2
    cells = [A[(i // 4) * chh:(i // 4 + 1) * chh, (i % 4) * cw:(i % 4 + 1) * cw] for i in range(8)]
    # the ground line: the lowest row any pose reaches (in cell rows), and the tallest reach above it
    lows, highs, lefts, rights = [], [], [], []
    for C in cells:
        ys, xs = np.nonzero(C[..., 3] > 30)
        if len(ys): lows.append(ys.max()); highs.append(ys.min()); lefts.append(xs.min()); rights.append(xs.max())
    g = int(np.percentile(lows, 75)) + 3
    top = max(0, min(highs) - 4)
    x0, x1 = max(0, min(lefts) - 4), min(cw, max(rights) + 5)
    S = 0.6
    ow, oh = round((x1 - x0) * S), round((g - top) * S)
    strip = Image.new('RGBA', (ow * 8, oh), (0, 0, 0, 0))
    for i, C in enumerate(cells):
        im = Image.fromarray(C[top:g, x0:x1]).resize((ow, oh), Image.LANCZOS)
        strip.alpha_composite(im, (i * ow, 0))
    os.makedirs(os.path.join(ROOT, 'assets/fx/nullfang'), exist_ok=True)
    strip.save(os.path.join(ROOT, 'assets/fx/nullfang/impact-debris.webp'), 'WEBP', quality=86, method=6)
    # where the contact is: the middle of the cell, on its foot; the sheet's width in source px for the world scale
    print('debris', strip.size)
    return {'file': 'assets/fx/nullfang/impact-debris.webp', 'cw': ow, 'ch': oh, 'srcW': x1 - x0, 'cx': round((cw / 2 - x0) * S, 1)}


def defringe(a):
    """a soft edge keyed off red: the leaf's own colour, not a red rim (the generator's matte)"""
    a = a.astype(np.int16)
    r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
    soft = (al < 235) & (al > 0) & (r > g + 18)
    a[..., 0] = np.where(soft, np.minimum(r, g), r)
    return a.clip(0, 255).astype(np.uint8)


# THE GATE IS CUT INTO HIS ROCK, NOT STOOD ON THE MEADOW (review, 2026-12-05: "the gate stands on the meadow as a
# separate boulder ring, cooler than the plate. In 02 it is recessed into the cliff under the shelf"). 03 is the gate
# with a boulder of its own round it; the room plate (01, the registered clear socket) already has the cliff and the
# socket. So the boulder is taken off: the cutout keeps only the metal ring, its boxes, its steps and the tunnel, inside
# this outline (03 px, traced along the ring's outer cables and the steps' plinth), pulled in by GATE_MATTE_IN px and
# softened by GATE_MATTE_SOFT px, so the socket's own rock (the plate, drawn under it) comes over the ring's outer edge
# at its sides and top. A matte on the owner's art: nothing is drawn.
GATE_RING = [(307, 1172), (301, 1093), (341, 1009), (334, 903), (326, 752), (326, 589), (339, 483), (366, 376), (371, 291),
             (439, 266), (508, 246), (579, 198), (677, 173), (790, 183), (868, 221), (925, 278), (981, 341), (1013, 424),
             (1086, 439), (1093, 514), (1109, 589), (1124, 702), (1124, 828), (1106, 928), (1131, 1003), (1181, 1066),
             (1176, 1131), (1104, 1185), (752, 1206), (502, 1206)]
GATE_MATTE_IN, GATE_MATTE_SOFT = 16, 5


def gate_matte(a):
    from PIL import ImageDraw, ImageFilter
    m = Image.new('L', (a.shape[1], a.shape[0]), 0)
    ImageDraw.Draw(m).polygon(GATE_RING, fill=255)
    m = m.filter(ImageFilter.MinFilter(2 * GATE_MATTE_IN + 1)).filter(ImageFilter.GaussianBlur(GATE_MATTE_SOFT))
    a = a.copy()
    a[..., 3] = (a[..., 3].astype(np.float32) * np.asarray(m, np.float32) / 255).round().astype(np.uint8)
    return a


def plate(src, out, scale, crop=True, rgb=False, matte=None, keyed=True):
    im = Image.open(src)
    if rgb:
        im = im.convert('RGB')
        meta = {'w': im.width, 'h': im.height, 'src': [im.width, im.height], 'off': [0, 0]}
    else:
        a = np.asarray(im.convert("RGBA")); a = defringe(a) if keyed else a.copy()
        if matte:
            a = matte(a)
        ys, xs = np.nonzero(a[..., 3] > 8)
        x0, y0, x1, y1 = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1) if crop else (0, 0, a.shape[1], a.shape[0])
        im = Image.fromarray(a[y0:y1, x0:x1])
        meta = {'src': [int(a.shape[1]), int(a.shape[0])], 'off': [int(x0), int(y0)], 'crop': [int(x1 - x0), int(y1 - y0)]}
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    os.makedirs(os.path.dirname(os.path.join(ROOT, out)), exist_ok=True)
    im.save(os.path.join(ROOT, out), 'WEBP', quality=86, method=6)
    meta.update({'file': out, 'w': im.width, 'h': im.height, 'scale': scale})
    print(out, im.size)
    return meta


def archive(src, out, px=1024):
    """a reference copy for the GPT blocks: the long side at most px, webp q90"""
    im = Image.open(src)
    im = im.convert('RGBA' if im.mode == 'RGBA' else 'RGB')
    im.thumbnail((px, px), Image.LANCZOS)
    im.save(os.path.join(ROOT, out), 'WEBP', quality=90, method=6)
    print(out, im.size)


def wide_plate(full, wide, out):
    """THE ROOM PLATE, WIDER (the owner's GPT art, 2026-12-05: A4_Meadow_Wide_Clean_Socket.png, 1188 x 612 - the
    1024 x 577 clear socket exactly at (164, 35), new picture painted only to its left and above it). The game's
    plate is the 1671 x 941 original (01); it is not downgraded: the wide picture is registered on it (measured: the
    same picture, mean difference 2.5 of 255 at no shift), scaled by the plate's own factor (1671/1024) and only its
    new strips are taken from it; every pixel of the original stays the original's, but for a soft join of FEATHER px
    inside its west and top edges where the two meet (the same picture there, one of them resampled)."""
    F = Image.open(full).convert('RGB')
    W = Image.open(wide).convert('RGB')
    kx, ky = F.width / 1024, F.height / 577
    ox, oy = round(164 * kx), round(35 * ky)
    big = W.resize((F.width + ox, F.height + oy), Image.LANCZOS)
    a = np.asarray(big).astype(np.float32).copy()
    f = np.asarray(F).astype(np.float32)
    FEATHER = 24
    # the weight of the original: 1 inside, falling to 0 over FEATHER px at its west and top edges
    wx = np.clip(np.arange(F.width) / FEATHER, 0, 1)[None, :]
    wy = np.clip(np.arange(F.height) / FEATHER, 0, 1)[:, None]
    w = (np.minimum(wx, wy))[..., None]
    reg = a[oy:, ox:]
    a[oy:, ox:] = f * w + reg * (1 - w)
    im = Image.fromarray(a.round().clip(0, 255).astype(np.uint8))
    im.save(os.path.join(ROOT, out), 'WEBP', quality=86, method=6)
    print(out, im.size, 'original at', (ox, oy))
    return {'w': im.width, 'h': im.height, 'src': [F.width, F.height], 'off': [ox, oy], 'file': out, 'scale': 1.0}


def perch(src, out):
    """THE PERCH (the owner's GPT art, 2026-12-05: A4_Natural_Rooted_Rock_Perch.png): cropped to its silhouette; its
    level grass contact line (canvas row ~52) and the width of that line are measured for js/lair.js, which lays the
    line on each perch's walkable top and the line's width on the deck's standable span"""
    m = plate(src, out, 1.0, keyed=False)
    a = np.asarray(Image.open(src).convert('RGBA'))[..., 3]
    ox, oy = m['off']
    # the contact line: the first row whose opaque run is at least 90% of the widest row (the grass top, not its tips)
    widths = [(int((a[y] > 128).sum())) for y in range(a.shape[0])]
    wmax = max(widths)
    top = next(y for y in range(a.shape[0]) if widths[y] >= 0.9 * wmax)
    xs = np.nonzero(a[top] > 128)[0]
    m.update({'line': int(top - oy), 'lineX': [int(xs.min() - ox), int(xs.max() - ox)]})
    print('perch contact line', m['line'], 'span', m['lineX'])
    return m


def main():
    meta = bodies()
    meta['debris'] = fx_debris()
    L03 = os.path.join(K1, 'CLAWBYTE_Lions_Lair_03_Route_and_Continuous_Ambush/lion-lair-route-ambush')
    if A4:
        meta['plate'] = wide_plate(os.path.join(LAY, '01_Registered_Clear_Socket.png'), os.path.join(A4, 'A4_Meadow_Wide_Clean_Socket.png'), 'assets/backgrounds/lair_a4.webp')
        meta['hedge'] = plate(os.path.join(A4, 'A4_Continuous_Broadleaf_Hedge.png'), 'assets/characters/cover/hedge.webp', 1.0, keyed=False)
        meta['perch'] = perch(os.path.join(A4, 'A4_Natural_Rooted_Rock_Perch.png'), 'assets/backgrounds/lair_perch.webp')
    else:
        meta['plate'] = plate(os.path.join(LAY, '01_Registered_Clear_Socket.png'), 'assets/backgrounds/lair_a4.webp', 1.0, rgb=True)
        meta['hedge'] = plate(os.path.join(L03, 'Hedge_Continuous_Base.png'), 'assets/characters/cover/hedge.webp', 0.5)
    meta['curtain'] = plate(os.path.join(LAY, '03_Oblique_Climbing_Vine_Curtain.png'), 'assets/backgrounds/lair_curtain.webp', 0.5)
    meta['frond'] = plate(os.path.join(L03, 'Vine_Fronds_Attack_Tell.png'), 'assets/characters/cover/frond.webp', 0.5)
    if FIN:
        meta['gate'] = plate(os.path.join(FIN, '03_Oblique_Conduits_Gate_Cutout.png'), 'assets/backgrounds/lair_gate.webp', 0.5, crop=False, matte=gate_matte)
        meta['gloom'] = plate(os.path.join(FIN, '01_Gloom_City_Parallax.png'), 'assets/backgrounds/k1_gloom_city.webp', 1.0, rgb=True)
        meta['passage'] = plate(os.path.join(FIN, '06_Cave_Passage_Matched_City.png'), 'assets/backgrounds/a3_passage.webp', 1.0, rgb=True)
        for f, o in (('02_Pride_Rock_Gate_Revealed.png', 'gate_revealed'), ('07_Gate_Concealed_Same_Arena_Study.png', 'gate_concealed'),
                     ('Lions_Lair_Revised_Kingdom_Collage.jpg', 'same_mountain_collage'), ('05_Painted_Walkable_Terrain_Source.png', 'terrain_source'),
                     ('01_Gloom_City_Parallax.png', 'gloom_city'), ('06_Cave_Passage_Matched_City.png', 'cave_passage'),
                     ('03_Oblique_Conduits_Gate_Cutout.png', 'oblique_gate')):
            archive(os.path.join(FIN, f), 'assets/source/k1lair/' + o + '.webp')
    with open(JS, 'w') as f:
        f.write('// GENERATED by tools/k1lair-cut.py from the owner\'s GPT handoff (2026-12-04) - do not edit by hand.\n')
        f.write('// LAIR_ART: NULLFANG\'s wake and drop strips (cw x ch cells, the root `padb` over the cell floor; per cell in\n')
        f.write('// strip px from the root: `foot` the lowest paw, `fore`/`hind` the front and rear paw, `nose`, `top`; art faces\n')
        f.write('// LEFT), the contact debris strip, and the lair\'s plates (source size, crop offset, shipped size).\n')
        f.write('const LAIR_ART = ' + json.dumps(meta, separators=(',', ':'), default=lambda o: o.item() if hasattr(o, 'item') else str(o)) + ';\n')
    print('wrote', JS)


if __name__ == '__main__':
    main()
