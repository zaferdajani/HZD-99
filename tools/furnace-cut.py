#!/usr/bin/env python3
"""FURNACE CHOIR'S BODY, CUT INTO STRIPS (owner, 2026-12-04: "I am rebuilding Glacier and the dragon artwork. The ones
we had was basic for a boss ... you will be using that new art to replace what we have").

His body is the MOTION_B sheets (4x2, flat green, art faces RIGHT), archived in the private art record
zaferdajani/CLAWBYTE-Art, branch handoff/motion-b-sages-20261204, folder motion_b/ (checksums in motion_b/manifests).
The default source is that record checked out beside this repo (../clawbyte-art/motion_b). The old parts atlas
(dragon_parts.webp) is no longer his body.

Same cut as tools/glaciere-cut.py (key the green, seam-cut each frame along the sheet's emptiest pixels, drop specks),
then each move is laid in one row of eight cells at ONE scale (the sheets were drawn at one scale; no per-sheet
correction), registered on a common root (AX, AY):
  - a planted frame: the middle of its feet (the lowest rows of the body) on the root, so a wing opening never slides
    the body sideways
  - an airborne frame (`air`): its centre of mass where a planted body's centre of mass stands over its feet
Per cell, in cell px from the root (art faces RIGHT): `mouth` the muzzle tip (furthest forward point of the upper
body), `eye` the eye, `com` the centre of mass, `foot` the lowest row, `box` the bounds. Written as js/furnace-art.js (FC_ART).

Scale, crop, key and placement only; nothing is drawn. The masters are not touched.

    python3 -I tools/furnace-cut.py [<motion_b folder>]
"""
import importlib.util, json, os, sys
import numpy as np
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, '..', 'clawbyte-art', 'motion_b')
OUT = os.path.join(ROOT, 'assets/characters/furnace')
JS = os.path.join(ROOT, 'js/furnace-art.js')
BODY_PX = 170        # the idle body's standing height (wing tip to foot) in strip px
PAD = 8
_spec = importlib.util.spec_from_file_location('glccut', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'glaciere-cut.py'))
GC = importlib.util.module_from_spec(_spec); _argv = sys.argv; sys.argv = sys.argv[:1]; _spec.loader.exec_module(GC); sys.argv = _argv

# the wired moves only (BODY_STATUS.csv). The concept sheets (claw rake, wing gust, molten orb) are NOT cut: the
# handoff forbids wiring them. ground_run, ground_takeoff and yaw8_turntable are reference-only and not cut either.
MOVES = {
    'idle': {'src': 'ground_idle'}, 'walk': {'src': 'ground_walk'},
    'wing': {'src': '@references/furnace.wingbeat_review.png', 'air': list(range(8))},
    'lob': {'src': 'fireball_lob'}, 'slam': {'src': 'tail_slam'}, 'vent': {'src': 'backdraft'},
    'bell': {'src': 'forge_bell'}, 'hymn': {'src': 'forge_hymn'}, 'melt': {'src': 'meltdown'},
    'drop': {'src': 'drop', 'air': [2, 3, 4, 5]}, 'land': {'src': 'landing_settle', 'air': [0, 1]},
    'hurt': {'src': 'defense_and_hurt'}, 'stagger': {'src': 'parry_stagger'},
    'turn': {'src': 'ground_yaw_turn',
             # the head swings through a front view, which the muzzle search cannot follow: each cell's eye read off the
             # art (cell px from the root, the side that faces the player in the 3/4 and front cells)
             'eyes': [[73, -120], [63, -132], [50, -134], [28, -137], [-56, -143], [-61.5, -135.5], [-67.5, -132], [-77, -122]]},
    'collapse': {'src': 'collapse'}, 'purify': {'src': 'purify'},
    # GPT's breath sheet (docs/logbook/web/fire_breath.md 004), cut only once it is archived (`!` = a path in this repo)
    'breath': {'src': '!assets/source/logbook/furnace/sheet_fire_breath_0.webp', 'optional': 1},
}


def master(mv):
    src = MOVES[mv]['src']
    if src.startswith('!'):
        return os.path.join(ROOT, src[1:])
    p = os.path.join(SRC, src[1:]) if src.startswith('@') else os.path.join(SRC, 'furnace/body/furnace.body.%s__%s.png' % (src, 'MOTION_B01' if src in ('collapse', 'purify') else 'R01'))
    if not os.path.exists(p):
        raise SystemExit('missing MOTION_B sheet %s (check out zaferdajani/CLAWBYTE-Art beside this repo)' % p)
    return p


def measure(C):
    a = C[..., 3].astype(np.float64) / 255
    m = a > 0.16
    ys, xs = np.nonzero(m)
    w = a[m]
    com = (float((xs * w).sum() / w.sum()), float((ys * w).sum() / w.sum()))
    H, W = m.shape
    foot = float(ys.max())
    low = ys >= foot - max(6, 0.08 * H)
    feet_x = float(np.median(xs[low]))
    # the muzzle: the furthest-forward (right) opaque point above the body's middle, among the front half
    sel = (ys < com[1]) & (xs > W * 0.45)
    if not sel.any():
        sel = xs > W * 0.45
    sc = xs[sel] * 1.0 - ys[sel] * 0.25
    k = int(np.argmax(sc))
    mouth = (float(xs[sel][k]), float(ys[sel][k]))
    # THE EYE (the infection's smoke leaves from it): placed from the head mass nearest the muzzle, as Glaciere's is,
    # mirrored (he faces RIGHT): 58% of the way from the head's back to its front, 36% of the way down it
    from scipy import ndimage
    solid = ndimage.binary_opening(m, structure=np.ones((7, 7)))
    eye = None
    ys2, xs2 = np.nonzero(solid)
    if len(xs2):
        d2 = (xs2 - mouth[0]) ** 2 + (ys2 - mouth[1]) ** 2
        k2 = int(np.argmin(d2)); hx, hy = xs2[k2], ys2[k2]
        near = solid & ((np.arange(W)[None, :] - hx) ** 2 + (np.arange(H)[:, None] - hy) ** 2 < (0.09 * max(H, W)) ** 2)
        yy, xx = np.nonzero(near)
        if len(xx):
            eye = (float(xx.min() + (xx.max() - xx.min()) * 0.58), float(yy.min() + (yy.max() - yy.min()) * 0.36))
    # THE TAIL'S FLAME: the furthest-back opaque point (he faces RIGHT, so the smallest x), where the slam's heat gathers
    kt = int(np.argmin(xs * 1.0 + np.abs(ys - com[1]) * 0.05))
    tail = (float(xs[kt]), float(ys[kt]))
    return {'eye': eye, 'tail': tail, 'area': float(m.sum()), 'com': com, 'foot': foot, 'feet_x': feet_x, 'mouth': mouth, 'h': H, 'w': W}


def main():
    os.makedirs(OUT, exist_ok=True)
    cut = {}
    for mv in list(MOVES):
        if MOVES[mv].get('optional') and not os.path.exists(master(mv)):
            print('%-9s not drawn yet, skipped' % mv); del MOVES[mv]; continue
        A = GC.key(np.asarray(Image.open(master(mv)).convert('RGB')))
        cut[mv] = [(C, measure(C)) for C in GC.frames_of(A)]
    h_idle = float(np.median([m['h'] for _, m in cut['idle']]))
    K = BODY_PX / h_idle
    com_up = float(np.median([m['foot'] - m['com'][1] for _, m in cut['idle']]))
    placed, ext = {}, [0, 0, 0, 0]
    for mv, fr in cut.items():
        air = set(MOVES[mv].get('air', []))
        rows = []
        for i, (C, m) in enumerate(fr):
            if i in air:
                rx, ry = m['com'][0], m['com'][1] + com_up
            else:
                rx, ry = m['feet_x'], m['foot']
            l, r = rx * K, (m['w'] - rx) * K
            u, d = ry * K, (m['h'] - ry) * K
            ext = [max(ext[0], l), max(ext[1], r), max(ext[2], u), max(ext[3], d)]
            rows.append((C, m, rx, ry, i in air))
        placed[mv] = rows
    AX, AY = int(np.ceil(ext[0])) + PAD, int(np.ceil(ext[2])) + PAD
    CW, CH = AX + int(np.ceil(ext[1])) + PAD, AY + int(np.ceil(ext[3])) + PAD
    meta = {'cw': CW, 'ch': CH, 'ax': AX, 'ay': AY, 'bodyPx': BODY_PX, 'moves': {}}
    for mv, rows in placed.items():
        strip = Image.new('RGBA', (CW * 8, CH), (0, 0, 0, 0))
        cells = []
        for i, (C, m, rx, ry, air) in enumerate(rows):
            im = Image.fromarray(C).resize((max(1, round(m['w'] * K)), max(1, round(m['h'] * K))), Image.LANCZOS)
            strip.alpha_composite(im, (i * CW + round(AX - rx * K), round(AY - ry * K)))
            r2 = lambda p: [round((p[0] - rx) * K, 1), round((p[1] - ry) * K, 1)]
            cells.append({'air': 1 if air else 0, 'mouth': r2(m['mouth']), 'eye': MOVES[mv]['eyes'][i] if 'eyes' in MOVES[mv] else (r2(m['eye']) if m['eye'] else None), 'tail': r2(m['tail']), 'com': r2(m['com']),
                          'foot': round((m['foot'] - ry) * K, 1),
                          'box': [round(-rx * K, 1), round(-ry * K, 1), round(m['w'] * K, 1), round(m['h'] * K, 1)]})
        name = 'fc_%s.webp' % mv
        strip.save(os.path.join(OUT, name), 'WEBP', quality=86, method=6)
        meta['moves'][mv] = {'file': 'assets/characters/furnace/' + name, 'cells': cells}
        print('%-9s %s' % (mv, strip.size))
    json.dump(meta, open(os.path.join(OUT, 'furnace.json'), 'w'), indent=1)
    with open(JS, 'w') as f:
        f.write('// GENERATED by tools/furnace-cut.py from the MOTION_B sheets (2026-12-04, zaferdajani/CLAWBYTE-Art) - do not edit by hand.\n')
        f.write('// FURNACE CHOIR\'S STRIPS: one row of eight cells per move, every cell registered on one root (ax, ay): a planted\n')
        f.write('// frame\'s feet on it, an airborne frame hung from its chest. Per cell, in cell px from the root (art faces RIGHT):\n')
        f.write('// `mouth` the muzzle tip, `eye` the eye, `tail` the flame at the tail\'s tip, `com` the centre of mass, `foot` the lowest row, `box` the body\'s bounds.\n')
        f.write('const FC_ART = ' + json.dumps(meta, separators=(',', ':')) + ';\n')
    print('cell', CW, 'x', CH, 'root', AX, AY)


if __name__ == '__main__':
    main()
