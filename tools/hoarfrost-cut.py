#!/usr/bin/env python3
"""HOARFROST'S BODY AND ITS FOUR EFFECTS, CUT FOR THE FIGHT (2026-12-04).

ChatGPT drew the ice griffin's moves as 4x2 sheets on a transparent ground (the ChatGPT round of 2026-12-03,
archived as assets/source/logbook/griffin/sheet_<move>_0.webp, the take whose `hf` is gpt:griffin.sheet.<move>__A.png
in docs/logbook/takes.json; the prompts are docs/logbook/web/kingdom_ice.md blocks 066-080). This cuts the eight
frames of each sheet along the sheet's own boundaries (a minimum-energy seam near each grid line through the emptiest
pixels, tools/glaciere-cut.py's cut, so a wing tip or the tail reaching over the line stays with its frame) and lays
each move in one row of eight cells:

  - ONE body scale for every sheet, locked to the idle sheet: a sheet whose first and last frames are the ready stance
    is scaled so that stance is as long as the idle body (the sheets were drawn at two canvas sizes); the rest keep
    their sheet's scale. One global factor sets the idle standing height to BODY_PX
  - every cell registered on a COMMON ROOT (AX, AY): a planted frame's lowest opaque row (its feet) on the root line,
    the root under its centre of mass; an airborne frame (`air` per move below) hung from its centre of mass where a
    planted body's centre of mass stands over its feet
  - per cell, in cell px from the root (the art faces LEFT): `box` the body's bounds, `foot` the lowest foot, `com`
    the centre of mass, `front` the front-most point of the upper body (the beak), `wing` the shoulders where the wings
    meet the body (the weak point), and `mask`: the drawn body itself as a grid of MASK px squares (hex rows, bit i =
    column i), which IS the body's hit shape in the game (js/hoarfrost.js hfMaskHit) — the ledger's "what looks sharp
    cuts: the hit is the drawn shape"

THE EFFECTS: tools/hoarfrost-fx.py keys and cuts the four archived effect sheets (into a scratch folder); their
eight-frame strips are scaled here into assets/fx/boss/hf_<fx>.webp (BOSS_VFX rows in js/bossvfx.js) with the same
per-frame mask, the anchor (`hot`) and, for the feather, the direction of its tip in each frame (it turns end over
end, 45 degrees a frame, one way).

Written as js/hoarfrost-art.js (HF_ART), which build.cjs concatenates like any source. Scale, crop, key and placement
only; nothing is drawn. The masters are not touched.

    python3 -I tools/hoarfrost-cut.py
"""
import json, os, subprocess, sys, tempfile
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = os.path.join(ROOT, 'assets/characters/hoarfrost')
FXOUT = os.path.join(ROOT, 'assets/fx/boss')
JS = os.path.join(ROOT, 'js/hoarfrost-art.js')
BODY_PX = 200      # the idle body's standing height (wing crest to foot) in strip px
PAD = 10
MASK = 10          # the hit mask's square, strip px
# the runtime moves; `air`: frames (0-based) with no foot on the ground; `ready`: frames 0 and 7 are the ready stance
MOVES = {
    'idle': {'ready': 1}, 'walk': {'ready': 1}, 'run': {'air': [2, 3]},
    'air': {'air': [1, 2, 3, 4, 5, 6]},
    'awake': {'ready': 1}, 'atk1': {'air': [2, 3, 4, 5], 'ready': 1}, 'atk2': {'ready': 1}, 'atk3': {'ready': 1},
    'atk4': {'ready': 1}, 'special1': {'ready': 1}, 'special2': {'ready': 1}, 'hide': {'ready': 1}, 'hurt': {}, 'end': {},
    # queued in docs/logbook/web/griffin_more.md: cut when a take is in, skipped until then
    'turn': {'opt': 1}, 'pure': {'air': [5, 6, 7], 'opt': 1},
}
# the effects: name -> (strip cell height in px, threshold of the mask on the keyed alpha)
FX = {'ice_feather': (150, 0.5), 'dive_impact': (224, 0.3), 'hail_gust': (224, 0.3), 'screech': (256, 0.3)}


def master(mv):
    t = json.load(open(os.path.join(ROOT, 'docs/logbook/takes.json')))
    for e in t.get('griffin.sheet.' + mv, []):
        if e and str(e.get('hf') or '').startswith('gpt:'):
            return os.path.join(ROOT, e['file'])
    raise SystemExit('no ChatGPT take of ' + mv)


def seam_cut(band, bx, half):
    e = band[:, bx - half:bx + half]
    cost = e.copy(); back = np.zeros(e.shape, np.int8)
    for y in range(1, e.shape[0]):
        prev = cost[y - 1]; l = np.r_[np.inf, prev[:-1]]; r_ = np.r_[prev[1:], np.inf]
        st = np.vstack([l, prev, r_]); kk = st.argmin(0)
        cost[y] += st[kk, np.arange(e.shape[1])]; back[y] = kk - 1
    xs = np.zeros(e.shape[0], int); xs[-1] = int(cost[-1].argmin())
    for y in range(e.shape[0] - 1, 0, -1): xs[y - 1] = xs[y] + back[y, xs[y]]
    return xs + bx - half


def frames_of(A):
    H, W = A.shape[:2]
    rows = (A[..., 3] > 40).sum(1)
    mid = [y for y in range(int(H * 0.3), int(H * 0.7)) if rows[y] == 0]
    ys = (mid[0] + mid[-1]) // 2 if mid else H // 2
    cw = W / 4
    out = []
    for (y0, y1) in [(0, ys), (ys, H)]:
        band = A[y0:y1, :, 3].astype(np.float64) / 255
        cuts = [seam_cut(band, int(cw * b), int(cw * 0.18)) for b in (1, 2, 3)]
        X = np.arange(W)[None, :]
        for c in range(4):
            lo = cuts[c - 1][:, None] if c > 0 else np.full((y1 - y0, 1), -1)
            hi = cuts[c][:, None] if c < 3 else np.full((y1 - y0, 1), W)
            reg = (X > lo) & (X <= hi)
            C = A[y0:y1].copy(); C[..., 3] = np.where(reg, C[..., 3], 0)
            m = C[..., 3] > 40
            lab, n = ndimage.label(m)
            if n:   # the body and what is joined to it; specks and a neighbour's tip left by the seam go
                sz = ndimage.sum(m, lab, range(1, n + 1))
                keep = np.isin(lab, [k + 1 for k in range(n) if sz[k] >= max(300, 0.02 * sz.max())])
                keep = ndimage.binary_dilation(keep, iterations=3)          # its own soft edge stays with it
                C[..., 3] = np.where(keep & (C[..., 3] > 6), C[..., 3], 0)
            yy, xx = np.nonzero(C[..., 3] > 40)
            out.append(C[yy.min():yy.max() + 1, xx.min():xx.max() + 1])
    return out


def measure(C):
    a = C[..., 3].astype(np.float64) / 255
    m = a > 0.35
    ys, xs = np.nonzero(m)
    w = a[m]
    com = (float((xs * w).sum() / w.sum()), float((ys * w).sum() / w.sum()))
    H, W = m.shape
    up = ys < com[1]
    k = int(np.argmin(xs[up])) if up.any() else int(np.argmin(xs))
    front = (float(xs[up][k]), float(ys[up][k])) if up.any() else (float(xs[k]), float(ys[k]))
    # the shoulders: the body's upper half, a third of the way back from the front of the body
    x0, x1 = xs.min(), xs.max()
    sel = up & (xs > x0 + 0.28 * (x1 - x0)) & (xs < x0 + 0.6 * (x1 - x0))
    wing = (float(xs[sel].mean()), float(ys[sel].mean())) if sel.any() else com
    return {'area': float(m.sum()), 'com': com, 'foot': float(ys.max()), 'front': front, 'wing': wing, 'h': H, 'w': W, 'm': m}


def mask_of(m, k, rx, ry, cellpx):
    """the opaque body as squares of cellpx (in the scaled frame), relative to the root"""
    H, W = m.shape
    # the mask in scaled px
    S = cellpx / k                                  # a mask square in source px
    cols, rows = int(np.ceil(W / S)), int(np.ceil(H / S))
    bits = []
    for r in range(rows):
        v = 0
        for c in range(cols):
            blk = m[int(r * S):int((r + 1) * S), int(c * S):int((c + 1) * S)]
            if blk.size and blk.mean() > 0.35: v |= 1 << c
        bits.append(format(v, 'x'))
    return {'x': round(-rx * k, 1), 'y': round(-ry * k, 1), 's': cellpx, 'c': cols, 'r': rows, 'b': bits}


def ready_w(fr):
    return float(np.mean([fr[0][1]['w'], fr[7][1]['w']]))


def body():
    os.makedirs(OUT, exist_ok=True)
    cut = {}
    for mv in MOVES:
        try:
            src = master(mv)
        except SystemExit:
            if MOVES[mv].get('opt'):
                print('%-9s not drawn yet (queued)' % mv); continue
            raise
        A = np.asarray(Image.open(src).convert('RGBA'))
        fr = frames_of(A)
        cut[mv] = [(C, measure(C)) for C in fr]
    w_idle = float(np.median([m['w'] for _, m in cut['idle']]))
    h_idle = float(np.median([m['h'] for _, m in cut['idle']]))
    K = BODY_PX / h_idle
    com_up = float(np.median([m['foot'] - m['com'][1] for _, m in cut['idle']]))
    sheet_s, placed, ext = {}, {}, [0, 0, 0, 0]
    for mv, fr in cut.items():
        s = w_idle / ready_w(fr) if MOVES[mv].get('ready') else 1.0
        s = 1.0 if abs(s - 1) < 0.03 else s
        sheet_s[mv] = round(s, 3)
        air = set(MOVES[mv].get('air', []))
        rows = []
        for i, (C, m) in enumerate(fr):
            k = K * s
            rx = m['com'][0]
            ry = m['foot'] if i not in air else m['com'][1] + com_up / s
            ext = [max(ext[0], rx * k), max(ext[1], (m['w'] - rx) * k), max(ext[2], ry * k), max(ext[3], (m['h'] - ry) * k)]
            rows.append((C, m, k, rx, ry, i in air))
        placed[mv] = rows
    AX, AY = int(np.ceil(ext[0])) + PAD, int(np.ceil(ext[2])) + PAD
    CW, CH = AX + int(np.ceil(ext[1])) + PAD, AY + int(np.ceil(ext[3])) + PAD
    meta = {'cw': CW, 'ch': CH, 'ax': AX, 'ay': AY, 'bodyPx': BODY_PX, 'scale': sheet_s, 'moves': {}}
    for mv, rows in placed.items():
        strip = Image.new('RGBA', (CW * 8, CH), (0, 0, 0, 0))
        cells = []
        for i, (C, m, k, rx, ry, air) in enumerate(rows):
            im = Image.fromarray(C).resize((max(1, round(m['w'] * k)), max(1, round(m['h'] * k))), Image.LANCZOS)
            strip.alpha_composite(im, (i * CW + round(AX - rx * k), round(AY - ry * k)))
            r2 = lambda p: [round((p[0] - rx) * k, 1), round((p[1] - ry) * k, 1)]
            cells.append({'air': 1 if air else 0, 'foot': round((m['foot'] - ry) * k, 1), 'com': r2(m['com']),
                          'front': r2(m['front']), 'wing': r2(m['wing']),
                          'box': [round(-rx * k, 1), round(-ry * k, 1), round(m['w'] * k, 1), round(m['h'] * k, 1)],
                          'mask': mask_of(m['m'], k, rx, ry, MASK)})
        name = 'hf_%s.webp' % mv
        strip.save(os.path.join(OUT, name), 'WEBP', quality=86, method=6)
        meta['moves'][mv] = {'file': 'assets/characters/hoarfrost/' + name, 'cells': cells}
        print('%-9s s=%.3f  %s' % (mv, sheet_s[mv], strip.size))
    return meta


def effects():
    tmp = tempfile.mkdtemp(prefix='hoarfrost-fx-')
    subprocess.run([sys.executable, '-I', os.path.join(ROOT, 'tools/hoarfrost-fx.py'), tmp], check=True)
    rep = json.load(open(os.path.join(tmp, 'report.json')))
    out = {}
    for name, (CHt, thr) in FX.items():
        r = rep[name]
        cw, ch = r['cell']; ax, ay = r['anchor_in_cell']
        k = CHt / ch
        W2, H2 = max(1, round(cw * k)), CHt
        strip = Image.new('RGBA', (W2 * 8, H2), (0, 0, 0, 0))
        masks, tips = [], []
        for i in range(8):
            fr = Image.open(os.path.join(tmp, name, 'frame_%02d.png' % (i + 1))).convert('RGBA').resize((W2, H2), Image.LANCZOS)
            strip.alpha_composite(fr, (i * W2, 0))
            a = np.asarray(fr)[..., 3].astype(np.float64) / 255
            masks.append(mask_of(a > thr, 1.0, ax * k, ay * k, 6))
            if name == 'ice_feather':
                tips.append(r['frames'][i].get('tip_angle_deg'))
        fn = 'hf_%s.webp' % name
        strip.save(os.path.join(FXOUT, fn), 'WEBP', quality=88, method=6)
        out[name] = {'file': 'assets/fx/boss/' + fn, 'cw': W2, 'ch': H2, 'hot': [round(ax * k / W2, 3), round(ay * k / H2, 3)],
                     'masks': masks}
        if tips:
            out[name]['tip'] = tips
            out[name]['len'] = round(float(np.median([f['length_px'] for f in r['frames']])) * k, 1)
        print('fx %-12s cell %dx%d hot %s' % (name, W2, H2, out[name]['hot']))
    return out


def main():
    meta = body()
    meta['fx'] = effects()
    json.dump(meta, open(os.path.join(OUT, 'hoarfrost.json'), 'w'), indent=1)
    with open(JS, 'w') as f:
        f.write('// GENERATED by tools/hoarfrost-cut.py from ChatGPT\'s sheets (2026-12-03) - do not edit by hand.\n')
        f.write('// HOARFROST\'S STRIPS: one row of eight cells per move, every cell registered on one root (ax, ay): a planted\n')
        f.write('// frame\'s feet on it, an airborne frame hung from its centre of mass. Per cell, in strip px from the root (the art\n')
        f.write('// faces LEFT): box, foot, com, front (the beak), wing (the shoulders: the weak point) and mask, the drawn body as\n')
        f.write('// squares (its hit shape). `fx`: the four effects\' strips (js/bossvfx.js hf_*), with each frame\'s mask.\n')
        f.write('const HF_ART = ' + json.dumps(meta, separators=(',', ':')) + ';\n')
    print('wrote', JS, os.path.getsize(JS), 'bytes')


if __name__ == '__main__':
    main()
