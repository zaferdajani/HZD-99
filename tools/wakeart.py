# THE WAKE ROOM'S ART, CUT FROM THE ARCHIVE (owner, 2026-12-02: "start the game with the character being on
# the chair ... its own graphics from the background, its own graphics in the terrain, the chair").
#
#   python3 -I tools/wakeart.py            everything below, from assets/source/logbook/{wake,cradle,hero}/
#   python3 -I tools/wakeart.py --check    the comparison sheet of her sizes only (to /tmp/wake-scratch)
#
# Every picture here was generated (Higgsfield or ChatGPT, archived by tools/logbook-take.cjs); this only
# keys, trims, cuts and scales — nothing is drawn.
#
#   HER MOVES (ChatGPT's takes, verified: she is bare, no sword, nothing on her back) -> one row of eight
#   320-px cells each, her soles (or her seat, sitting) on row 312 like every strip of hers, ONE scale per
#   sheet so nothing pumps between cells, and each cell where the sheet's grid put it (the sheets sit on a
#   regular grid, so the motion between cells is the motion as drawn):
#     wake_seat   hero.sheet.wake take 1        asleep, the jolt, eyes on, looking round      (in the Cradle)
#     wake_rise   hero.sheet.cradle_rise take 1 sitting forward, then up on her feet; her hand to her shoulder
#     wake_unplug hero.sheet.unplug take 1      the pull and the pop, then off the seat and up
#     wake_steps  hero.sheet.first_steps take 1 her first unsteady steps
#     wake_hatch  hero.sheet.hatch_out take 1   the daylight in her eyes, through the hatch on all fours, up
#   The scale is set so she stands as tall as her idle (208 px of the 320 cell): from the standing cell of
#   the sheets that have one; the two sitting-only sheets are matched to the unplug sheet's upright sitting
#   cell (the same pose drawn in both).
#   THE CRADLE (cradle/states_meadows_1): dark, its gauge green, its cables let go; keyed off green, one frame.
#   THE ROOM (wake/world_*): far and middle planes, the ground and wall bodies (assets/world/wake/, read by
#   js/kingdom-ground.js), the floor and roof edging keyed off green, the props one by one.
#   THE EFFECTS (wake/fx_surge, fx_unplug): each 4x2 sheet into one row of eight cells, centred.
#   ROUND 2 (docs/logbook/web/wake_room2.md): the hanging bulb whole to broken, its burst, the Cradle's
#   gauge coming on green (light on black, added as light), the hatch from outside opening.
import sys, os, json
import numpy as np
from PIL import Image
from scipy import ndimage
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = os.path.join(ROOT, 'assets/source/logbook')
def P(*a): return os.path.join(ROOT, *a)

def keyed(path, lo=70, hi=150):
    """RGBA array: real transparency kept; a GREEN field keyed by how much greener than red and blue a
    pixel is (so moss, vines and her mint ears, only a little greener, stay), any other flat field by
    distance from the border's median; the green taken back out of the soft edge (despill)."""
    A = np.array(Image.open(path).convert('RGBA')).astype(np.float32)
    if A[..., 3].min() < 250:
        return A
    r, g, bl = A[..., 0], A[..., 1], A[..., 2]
    gd = g - np.maximum(r, bl)
    border = np.concatenate([gd[0], gd[-1], gd[:, 0], gd[:, -1]])
    if (border > 100).mean() > 0.2:
        a = np.clip((150 - gd) / (150 - 70), 0, 1) * 255
        A[..., 3] = a
        field = a < 128
        band = ndimage.binary_dilation(field, iterations=3) & ~field
        m = np.maximum(r, bl)
        spill = (g > m) & (band | (a < 250))
        A[..., 1] = np.where(spill, m + (g - m) * 0.15, g)
        return A
    b = np.concatenate([A[0, :, :3], A[-1, :, :3], A[:, 0, :3], A[:, -1, :3]]); med = np.median(b, 0)
    d = np.sqrt(((A[..., :3] - med) ** 2).sum(-1))
    A[..., 3] = np.clip((d - lo) / (hi - lo), 0, 1) * 255
    return A

def largest(a, thr=128):
    m = a > thr
    lab, n = ndimage.label(m)
    if not n: return m
    s = ndimage.sum(m, lab, range(1, n + 1))
    return lab == (1 + int(np.argmax(s)))

def save(img, path, q=88):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    img.save(path, 'WEBP', quality=q, method=6)
    print('  ', os.path.relpath(path, ROOT), img.size, os.path.getsize(path) // 1024, 'KB')

# ---- her strips ---------------------------------------------------------------------------------------
CELL, FLOOR, STAND = 320, 312, 208
def sheet_cells(path):
    A = keyed(path)
    H, W = A.shape[:2]; cw, ch = W / 4, H / 2
    out = []
    for i in range(8):
        x0, y0 = int(round(i % 4 * cw)), int(round(i // 4 * ch))
        C = A[y0:int(round(y0 + ch)), x0:int(round(x0 + cw))].copy()
        keep = ndimage.binary_dilation(largest(C[..., 3]), iterations=3)
        C[..., 3] = np.where(keep, C[..., 3], 0)
        ys, xs = np.nonzero(C[..., 3] > 128)
        out.append({'C': C, 'box': (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)})
    return out

def strip(cells, k, name, ref_x=None):
    floor = max(c['box'][3] for c in cells)
    cx = ref_x if ref_x is not None else float(np.median([(c['box'][0] + c['box'][2]) / 2 for c in cells]))
    o = Image.new('RGBA', (CELL * 8, CELL), (0, 0, 0, 0))
    for i, c in enumerate(cells):
        im = Image.fromarray(np.clip(c['C'], 0, 255).astype(np.uint8))
        w, h = im.size
        im = im.resize((max(1, round(w * k)), max(1, round(h * k))), Image.LANCZOS)
        # the sheet cell's own origin, carried by the one transform: (cx, floor) -> (160, FLOOR)
        ox = round(i * CELL + 160 - cx * k); oy = round(FLOOR - floor * k)
        o.alpha_composite(im, (max(0, ox), max(0, oy)), (max(0, -ox), max(0, -oy)))
    save(o, P('assets/characters/hero', name + '.webp'))
    return o

def hero():
    print('her strips')
    S = {n: sheet_cells(os.path.join(SRC, 'hero', 'sheet_%s_1.webp' % n)) for n in ['wake', 'cradle_rise', 'unplug', 'first_steps', 'hatch_out']}
    h = lambda n, i: S[n][i]['box'][3] - S[n][i]['box'][1]
    k_un = STAND / h('unplug', 7)
    sit = h('unplug', 2) * k_un                      # her upright sitting height, drawn at her size
    K = {
        'unplug': k_un,
        'first_steps': STAND / h('first_steps', 7),
        'hatch_out': STAND / h('hatch_out', 7),
        'wake': sit / float(np.median([h('wake', i) for i in (3, 4, 5, 7)])),
        'cradle_rise': STAND / h('cradle_rise', 7),
    }
    for n in K: print('  scale', n, round(K[n], 4))
    # (wake_rise retired 2026-12-04: she unplugs seated and gets down on the unplug sheet itself)
    names = {'wake': 'wake_seat', 'unplug': 'wake_unplug', 'first_steps': 'wake_steps', 'hatch_out': 'wake_hatch'}
    out = {n: strip(S[n], K[n], names[n]) for n in names}
    return out

# ---- the Cradle ---------------------------------------------------------------------------------------
def trim(A, pad=4):
    ys, xs = np.nonzero(A[..., 3] > 8)
    return A[max(0, ys.min() - pad):ys.max() + 1 + pad, max(0, xs.min() - pad):xs.max() + 1 + pad]

def plate(src, dst, width, lo=70, hi=150, one=True, q=88):
    A = keyed(src, lo, hi)
    if one:
        keep = ndimage.binary_dilation(largest(A[..., 3], 40), iterations=4)
        A[..., 3] = np.where(keep, A[..., 3], 0)
    A = trim(A)
    im = Image.fromarray(np.clip(A, 0, 255).astype(np.uint8))
    if width and im.size[0] > width: im = im.resize((width, round(im.size[1] * width / im.size[0])), Image.LANCZOS)
    save(im, dst, q)
    return im

def pieces(src, dstfmt, names, width, minpx=4000):
    """A sheet of separate objects on transparency or a flat field: each object (a connected body of a
    useful size) cut on its own, read left to right, top to bottom."""
    A = keyed(src)
    m = A[..., 3] > 40
    m2 = ndimage.binary_closing(m, iterations=6)
    lab, n = ndimage.label(m2)
    objs = ndimage.find_objects(lab)
    found = []
    for i, sl in enumerate(objs):
        if sl is None: continue
        area = (lab[sl] == i + 1).sum()
        if area < minpx: continue
        found.append((sl, i + 1))
    H = A.shape[0]
    found.sort(key=lambda f: (round((f[0][0].start + f[0][0].stop) / 2 / (H / 3)), f[0][1].start))
    out = []
    for (sl, lid), nm in zip(found, names):
        if nm is None: continue
        C = A[sl].copy(); C[..., 3] = np.where(lab[sl] == lid, C[..., 3], 0)
        im = Image.fromarray(np.clip(trim(C, 2), 0, 255).astype(np.uint8))
        if im.size[0] > width: im = im.resize((width, round(im.size[1] * width / im.size[0])), Image.LANCZOS)
        save(im, dstfmt % nm); out.append(nm)
    return out

def fxstrip(src, dst, cell, fill):
    A = keyed(src)
    H, W = A.shape[:2]; cw, ch = W // 4, H // 2
    crops = []
    for i in range(8):
        x0, y0 = i % 4 * cw, i // 4 * ch
        C = A[y0:y0 + ch, x0:x0 + cw]
        crops.append(Image.fromarray(np.clip(C, 0, 255).astype(np.uint8)))
    s = fill * cell / max(cw, ch)
    o = Image.new('RGBA', (cell * 8, round(ch * s)), (0, 0, 0, 0))
    for j, cimg in enumerate(crops):
        cimg = cimg.resize((round(cw * s), round(ch * s)), Image.LANCZOS)
        o.alpha_composite(cimg, (j * cell + (cell - cimg.size[0]) // 2, 0))
    save(o, dst, 86)

def edging():
    W = os.path.join(SRC, 'wake')
    # the floor's edging and the roof's: each strip on its own, cut to the band it occupies
    for src, dst, width in [('world_fringe_0.webp', P('assets/world/wake/fringe.webp'), 2048),
                            ('world_ceil_fringe_0.webp', P('assets/backgrounds/wake/roof.webp'), 1600)]:
        A = keyed(os.path.join(W, src))
        ys = np.nonzero((A[..., 3] > 40).sum(1) > A.shape[1] * 0.02)[0]
        A = A[max(0, ys.min() - 2):ys.max() + 3]
        # the floor's strip is a whole slab with the debris on its lip: the edging is the lip, its
        # ground line at two thirds down (kgFringeStrip sinks the strip's lower third under the curve)
        if 'fringe' in src: A = A[:round(A.shape[0] * 0.275)]
        im = Image.fromarray(np.clip(A, 0, 255).astype(np.uint8))
        if im.size[0] > width: im = im.resize((width, round(im.size[1] * width / im.size[0])), Image.LANCZOS)
        save(im, dst, 84)

def cradle_states():
    # THE CRADLE AS ITS GAUGE FILLS (cradle/states_meadows_1, ChatGPT's take: a 3x2 sheet of one Cradle in its states): dark,
    # full (its gauge lamps green-teal), released (its cables hanging free) — one scale and one foot line for the three, so
    # a crossfade between them moves nothing but the lamps
    A = keyed(os.path.join(SRC, 'cradle', 'states_meadows_1.webp'))
    H, W = A.shape[:2]; cw, ch = W / 3, H / 2
    cells = []
    picks = [0, 4, 5]                    # dark, full (the gauge green), released (cables hanging)
    for i in picks:
        C = A[int(i // 3 * ch):int((i // 3 + 1) * ch), int(i % 3 * cw):int((i % 3 + 1) * cw)].copy()
        keep = ndimage.binary_dilation(largest(C[..., 3], 40), iterations=4)
        C[..., 3] = np.where(keep, C[..., 3], 0)
        cells.append(C)
    # each cell's chair where the sheet drew it: aligned by its foot line and the middle of its base (the
    # lowest eighth of it), so the crossfade moves nothing but the lamps
    feet = []
    for C in cells:
        ys, xs = np.nonzero(C[..., 3] > 128); y1 = ys.max(); band = ys > y1 - (y1 - ys.min()) * 0.12
        feet.append((int(np.median(xs[band])), int(y1)))
    fx0, fy0 = feet[0]
    cells = [np.roll(np.roll(C, fy0 - fy, 0), fx0 - fx, 1) for C, (fx, fy) in zip(cells, feet)]
    print('  cradle feet', feet)
    boxes = []
    for C in cells:
        ys, xs = np.nonzero(C[..., 3] > 8); boxes.append((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    x0 = min(b[0] for b in boxes); y0 = min(b[1] for b in boxes); x1 = max(b[2] for b in boxes); y1 = max(b[3] for b in boxes)
    for C, name in zip(cells, ['dark', 'full', 'released']):
        im = Image.fromarray(np.clip(C[y0 - 2:y1 + 2, x0 - 2:x1 + 2], 0, 255).astype(np.uint8))
        save(im, P('assets/characters/wake/cradle_%s.webp' % name), 88)

def gridstrip(src, dst, width, black=False, q=86):
    """a 4x2 sheet drawn on a fixed grid ("the same size and place in every frame") -> one row of eight
    cells, every cell cut by the SAME window (the union of what the cells hold), so nothing moves that the
    drawing did not move. black: an effect painted on black, kept on black (the game adds it as light)"""
    if black:
        A = np.array(Image.open(src).convert('RGB')).astype(np.float32)
        a = A.max(-1)
    else:
        A = keyed(src); a = A[..., 3]
    H, W = a.shape; cw, ch = W // 4, H // 2
    m = np.zeros((ch, cw), bool)
    for i in range(8):
        x0, y0 = i % 4 * cw, i // 4 * ch
        m |= a[y0:y0 + ch, x0:x0 + cw] > (24 if black else 40)
    ys, xs = np.nonzero(m)
    bx0, by0, bx1, by1 = max(0, xs.min() - 4), max(0, ys.min() - 4), min(cw, xs.max() + 5), min(ch, ys.max() + 5)
    w, h = bx1 - bx0, by1 - by0
    o = Image.new('RGB' if black else 'RGBA', (w * 8, h), (0, 0, 0) if black else (0, 0, 0, 0))
    for i in range(8):
        x0, y0 = i % 4 * cw, i // 4 * ch
        C = A[y0 + by0:y0 + by1, x0 + bx0:x0 + bx1]
        o.paste(Image.fromarray(np.clip(C, 0, 255).astype(np.uint8)), (i * w, 0))
    if w > width: o = o.resize((width * 8, round(h * width / w)), Image.LANCZOS)
    save(o, dst, q)
    return (bx0, by0, w, h)

def round2():
    # THE WAKE, ROUND 2 (docs/logbook/web/wake_room2.md, ChatGPT): the bulb whole to broken, its burst
    # with the arc down the cable, the Cradle's gauge lamps coming on green (light only), and the hatch
    # seen from outside that she comes out of on the road
    W = os.path.join(SRC, 'wake')
    print('round 2')
    gridstrip(os.path.join(W, 'prop_bulb_0.webp'), P('assets/characters/wake/bulb.webp'), 200)
    gridstrip(os.path.join(W, 'fx_bulb_burst_0.webp'), P('assets/fx/wake/burst.webp'), 240, black=True)
    print('  gauge window', gridstrip(os.path.join(SRC, 'cradle', 'fx_gauge_green_0.webp'), P('assets/fx/wake/gauge.webp'), 200, black=True))
    gridstrip(os.path.join(W, 'prop_door_out_0.webp'), P('assets/characters/wake/door_out.webp'), 340)

def room():
    W = os.path.join(SRC, 'wake')
    print('the Cradle')
    cradle_states()
    print('the room')
    def flat(src, dst, width, q=84):
        im = Image.open(src).convert('RGB')
        if im.size[0] > width: im = im.resize((width, round(im.size[1] * width / im.size[0])), Image.LANCZOS)
        save(im, dst, q)
    flat(os.path.join(W, 'world_far_1.webp'), P('assets/backgrounds/wake/far.webp'), 1600)
    mid = Image.open(os.path.join(W, 'world_mid_0.webp')).convert('RGBA'); mid = mid.resize((1280, round(mid.size[1] * 1280 / mid.size[0])), Image.LANCZOS)
    save(mid, P('assets/backgrounds/wake/mid.webp'), 76)
    flat(os.path.join(W, 'world_ground_body_0.webp'), P('assets/world/wake/ground_body.webp'), 1024)
    flat(os.path.join(W, 'world_wall_body_0.webp'), P('assets/world/wake/wall_body.webp'), 1024)
    edging()
    round2()
    print('the props')
    pieces(os.path.join(W, 'world_props_0.webp'), P('assets/characters/wake/prop_%s.webp'),
           ['chair', None, 'coil', None, 'crate', None], 520)
    pieces(os.path.join(W, 'world_props_1.webp'), P('assets/characters/wake/prop_%s.webp'),
           ['chair2', None, None, None, None, None], 520)   # (only its second chair: another empty one in the rows behind hers)
    print('the effects')
    fxstrip(os.path.join(W, 'fx_surge_0.webp'), P('assets/fx/wake/surge.webp'), 256, 1.0)
    # (fx_unplug retired 2026-12-04: a wall-socket plug, the wrong object, too small to read)

if __name__ == '__main__':
    a = sys.argv[1:]
    S = hero()
    if '--check' in a:
        idle = Image.open(P('assets/characters/hero/idle.webp')).convert('RGBA')
        picks = [(idle, 0), (S['wake'], 4), (S['cradle_rise'], 2), (S['unplug'], 2), (S['unplug'], 7), (S['first_steps'], 7), (S['hatch_out'], 7), (S['wake'], 0)]
        o = Image.new('RGBA', (CELL * len(picks), CELL), (60, 60, 70, 255))
        for j, (im, i) in enumerate(picks):
            o.alpha_composite(im.crop((i * CELL, 0, (i + 1) * CELL, CELL)), (j * CELL, 0))
        for x in range(o.size[0]): o.putpixel((x, FLOOR), (255, 0, 0, 255))
        o.convert('RGB').save('/tmp/wake-scratch/sizes.jpg', quality=85)
    elif '--round2' in a:
        round2()
    elif '--cradle' in a:
        cradle_states()
    elif '--hero' in a:
        pass
    elif '--edging' in a:
        edging()
    else:
        room()
