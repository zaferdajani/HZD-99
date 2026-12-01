"""THE WATER IS THE GENERATED PLATE, NOT LINES (owner, 2026-11-30, on the drowned canal SW7:
"water that has lines in it instead of actual water texture with water effects, maybe some waves").

Every picture the water is drawn from (js/water.js) is cut here from the owner's Higgsfield run of
2026-11-30, archived unchanged in assets/source/logbook/water/:

  env_surface_0.webp  an underwater plate: a lit, wavy surface over light shafts
  env_surface_1.webp  the same subject at a lower horizon
  vfx_splash_0/1.webp one big splash each, on black

and written to assets/fx/water/:

  body_a.webp, body_b.webp   the water under the surface, from each plate: everything below its waves,
                             made seamless left to right (the ends cross-faded over a sixth of the width)
                             so it can scroll as two parallax layers
  shafts.webp                the plate's own light shafts alone (its luminance over a wide blur of
                             itself, kept where it is brighter), on black, added as light
  surf.webp                  the band of waves cut from env_surface_0, seamless, its top feathered over
                             a few pixels and its foot fading into the body: the surface the engine
                             displaces with travelling waves (never a stroked line)
  splash_0.webp, splash_1.webp  each splash still keyed off its black (alpha = its brightness, colour
                             un-premultiplied) and cut into EIGHT frames: the crown thrown up from the
                             surface (growing out of its foot), then thinning (the thin sheets and drops
                             go first: an erosion of its own blurred alpha) and falling back
  melt_body.webp, melt_surf.webp  the Foundry's melt: the same plates' structure gradient-mapped to molten
                             iron (dark crust -> orange -> yellow-white). A stand-in until the molten
                             plate on docs/logbook/web/waterfx.md is fired.

Scale, fade and alpha only; nothing here is drawn. Run from the repo root:

    python3 tools/waterfx.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

SRC = Path('assets/source/logbook/water')
OUT = Path('assets/fx/water')
OUT.mkdir(parents=True, exist_ok=True)


def load(name, mode='RGB'):
    return np.asarray(Image.open(SRC / (name + '.webp')).convert(mode)).astype(np.float32)


def seamless(a, frac=1 / 6):
    """cross-fade the right end over the left so the strip tiles left to right"""
    W = a.shape[1]
    B = int(W * frac)
    out = a[:, :W - B].copy()
    w = np.linspace(0, 1, B, dtype=np.float32)[None, :, None] if a.ndim == 3 else np.linspace(0, 1, B, dtype=np.float32)[None, :]
    out[:, :B] = a[:, W - B:] * (1 - w) + a[:, :B] * w
    return out


def save(a, name, q=80, size=None):
    a = np.clip(a, 0, 255).astype(np.uint8)
    im = Image.fromarray(a, 'RGBA' if a.shape[2] == 4 else 'RGB')
    if size:
        im = im.resize(size, Image.LANCZOS)
    p = OUT / (name + '.webp')
    im.save(p, 'WEBP', quality=q, method=6)
    return dict(file=str(p), size=im.size, bytes=p.stat().st_size)


def blur(a, r):
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(r))).astype(np.float32)


report = {}
s0 = load('env_surface_0')     # 2048 x 878: waves rows ~40-170, body below
s1 = load('env_surface_1')     # sky 0-210, waves 210-290, body below

# ---- the body, two layers ----
A = seamless(s0[176:, :])
Bb = seamless(s1[292:, :])
report['body_a'] = save(A, 'body_a', 78, (1024, round(A.shape[0] * 1024 / A.shape[1])))
report['body_b'] = save(Bb, 'body_b', 78, (1024, round(Bb.shape[0] * 1024 / Bb.shape[1])))

# ---- the shafts: the plate's luminance over a wide blur of itself ----
L = A.mean(2)
hi = np.clip(blur(L, 3) - blur(L, 40), 0, None)
hi = hi / max(1.0, np.percentile(hi, 99.7)) * 255
col = A / np.maximum(1, A.max(2, keepdims=True)) * 255     # the plate's own hue at full value
S = col * (hi[..., None] / 255)
# no edge of light at its top: the shafts come in from under the surface band
ramp_top = np.clip(np.arange(S.shape[0]) / (S.shape[0] * 0.10), 0, 1) ** 1.5
S = S * ramp_top[:, None, None]
report['shafts'] = save(S, 'shafts', 75, (1024, round(S.shape[0] * 1024 / S.shape[1])))

# ---- the surface band: the waves of env_surface_0 ----
band = seamless(s0[64:200, :])   # below the far horizon: squashed, its far crests close into a bright strip
H = band.shape[0]
alpha = np.ones(H, np.float32)
top = int(H * 0.07)
alpha[:top] = np.linspace(0, 1, top) ** 0.7
foot = int(H * 0.55)
alpha[H - foot:] = np.linspace(1, 0, foot) ** 1.8
# no bright rim along the top: the water's edge against the air is the waves' own shading,
# never a lit line (the old surface was one)
shade = np.ones(H, np.float32)
rim = int(H * 0.22)
shade[:rim] = 0.72 + 0.28 * np.linspace(0, 1, rim) ** 0.8
band = band * shade[:, None, None]
band4 = np.concatenate([band, (alpha[:, None] * 255 * np.ones(band.shape[1]))[..., None]], 2)
# sized to how it is drawn (1024 world px a repeat, ~22 px deep): no minification, so a column
# set a pixel lower than its neighbour does not show the plate's fine wave lines as a stair
band4 = np.concatenate([blur(band4[..., :3], 1.6), band4[..., 3:4]], 2)


def vsoft(a, w, h, sig=1.3):
    # resized to how it is drawn, then softened DOWN only: squashed, the plate's crest
    # highlights would otherwise close into thin horizontal stripes
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), 'RGBA' if a.shape[2] == 4 else 'RGB').resize((w, h), Image.LANCZOS)
    b = np.asarray(im).astype(np.float32)
    k = np.exp(-0.5 * (np.arange(-3, 4) / sig) ** 2); k /= k.sum()
    out = np.zeros_like(b)
    for i, kv in enumerate(k):
        out += kv * np.roll(b, i - 3, axis=0)
    out[:3] = b[:3]; out[-3:] = b[-3:]
    return out


band4 = vsoft(band4, 1024, 48)
report['surf'] = save(band4, 'surf', 84)

# ---- the splash: keyed, then eight frames ----
FW, FH = 320, 181


def key_black(a):
    m = a.max(2)
    al = np.clip((m - 10) / 150, 0, 1) ** 0.85
    rgb = np.where(al[..., None] > 0.01, a / np.maximum(al[..., None], 0.01), 0)
    rgb = np.minimum(rgb, 255)
    return np.concatenate([rgb, al[..., None] * 255], 2)


for i in (0, 1):
    sp = key_black(load('vfx_splash_%d' % i))
    im = Image.fromarray(np.clip(sp, 0, 255).astype(np.uint8), 'RGBA').resize((FW, FH), Image.LANCZOS)
    base = np.asarray(im).astype(np.float32)
    al = base[..., 3]
    soft = blur(al, 3.5)                      # thick sheets keep a high blurred alpha, drops do not
    strip = np.zeros((FH, FW * 8, 4), np.float32)
    for f in range(8):
        if f < 4:
            k = (f + 1) / 4                       # the crown thrown up out of its foot
            sy, sx = 0.28 + 0.72 * k ** 0.8, 0.62 + 0.38 * k ** 0.6
            fade, cut, drop = 1.0, 0, 0
        else:
            k = (f - 3) / 4                       # thinning and falling back
            sy, sx = 1.0 - 0.22 * k, 1.0 + 0.12 * k
            fade, cut, drop = 1 - 0.75 * k ** 1.3, 255 * 0.55 * k, int(FH * 0.10 * k)
        w, h = max(1, round(FW * sx)), max(1, round(FH * sy))
        fr = Image.fromarray(base.astype(np.uint8), 'RGBA').resize((w, h), Image.LANCZOS)
        fa = np.asarray(fr).astype(np.float32)
        if cut:
            sf = np.asarray(Image.fromarray(np.clip(soft, 0, 255).astype(np.uint8)).resize((w, h), Image.LANCZOS)).astype(np.float32)
            keep = np.clip((sf - cut) / 40, 0, 1)
            fa[..., 3] *= keep
        fa[..., 3] *= fade
        cell = np.zeros((FH, FW, 4), np.float32)
        x0 = (FW - w) // 2
        y1 = FH - 0 + drop                        # the foot stays on the surface line
        y0 = y1 - h
        sx0, sy0 = max(0, -x0), max(0, -y0)
        dx0, dy0 = max(0, x0), max(0, y0)
        cw = min(w - sx0, FW - dx0)
        ch = min(h - sy0, FH - dy0)
        if cw > 0 and ch > 0:
            cell[dy0:dy0 + ch, dx0:dx0 + cw] = fa[sy0:sy0 + ch, sx0:sx0 + cw]
        strip[:, f * FW:(f + 1) * FW] = cell
    report['splash_%d' % i] = save(strip, 'splash_%d' % i, 80)


# ---- REAL SPLASH SEQUENCES (owner, 2026-11-30: "The splash needs a real animation, not one picture growing
# ... multiple frames"). When the 8-frame sheets from waterfx.md are archived (tools/logbook-take.cjs names them
# vfx_splash_seq_<take>, vfx_splash_step_<take>, ...), each 4x2 sheet is cut into the same 8-cell strip the game
# plays, keyed off its black, every cell cropped by ONE box (the union of all eight) so the water line and the
# scale never jump between frames, and its foot laid on the strip's bottom edge. They REPLACE the grown still.
def seq_strip(src):
    a = key_black(load(src))
    H, W = a.shape[:2]
    cw, ch = W // 4, H // 2
    cells = [a[(f // 4) * ch:(f // 4 + 1) * ch, (f % 4) * cw:(f % 4 + 1) * cw] for f in range(8)]
    m = np.zeros((ch, cw), bool)
    for c in cells:
        m |= c[..., 3] > 24
    ys, xs = np.nonzero(m)
    if not len(ys):
        return None
    pad = 4
    y0, y1 = max(0, ys.min() - pad), min(ch, ys.max() + pad)
    x0, x1 = max(0, xs.min() - pad), min(cw, xs.max() + pad)
    bw, bh = x1 - x0, y1 - y0
    s = min(FW / bw, FH / bh)
    w, h = max(1, round(bw * s)), max(1, round(bh * s))
    strip = np.zeros((FH, FW * 8, 4), np.float32)
    for f, c in enumerate(cells):
        fr = Image.fromarray(np.clip(c[y0:y1, x0:x1], 0, 255).astype(np.uint8), 'RGBA').resize((w, h), Image.LANCZOS)
        dx, dy = f * FW + (FW - w) // 2, FH - h
        strip[dy:dy + h, dx:dx + w] = np.asarray(fr).astype(np.float32)
    return strip


SEQ = [('vfx_splash_seq', 'splash'), ('vfx_splash_step', 'splash_step'), ('vfx_splash_breach', 'splash_breach'),
       ('vfx_splash_out', 'splash_out'), ('../melt/vfx_splash_seq', 'melt_splash')]
# takes that are not cut (2026-12-01, the run's sheets looked at one by one): both splash_step takes drew a
# robot's FOOT in the water (the prompt said no body: the ledger, no character in an effect); splash_out_1
# drew a figure inside the water; splash_breach_0 came back as a grey matte fill, not water (the ledger:
# never washed grey). Their kind falls back to the plain sequence until a clean take is fired.
REJECT = {'vfx_splash_step_0', 'vfx_splash_step_1', 'vfx_splash_out_1', 'vfx_splash_breach_0'}
for src, out in SEQ:
    for i in (0, 1):
        if not (SRC / ('%s_%d.webp' % (src, i))).exists() or ('%s_%d' % (src, i)) in REJECT:
            continue
        st = seq_strip('%s_%d' % (src, i))
        if st is not None:
            report['%s_%d' % (out, i)] = save(st, '%s_%d' % (out, i), 82)

# ---- the melt: the plates' structure, gradient-mapped to molten iron ----
RAMP = np.array([[0.00, 18, 4, 2], [0.30, 70, 14, 4], [0.50, 170, 44, 6], [0.68, 245, 110, 18],
                 [0.84, 255, 186, 70], [1.00, 255, 246, 210]], np.float32)


def ramp(v):
    v = np.clip(v, 0, 1)
    out = np.zeros(v.shape + (3,), np.float32)
    for c in range(3):
        out[..., c] = np.interp(v, RAMP[:, 0], RAMP[:, c + 1])
    return out


def melt(a, lo, hi_, gamma):
    Lm = a.mean(2)
    detail = Lm - blur(Lm, 30) * 0.65            # the structure, not the plate's depth darkening
    v = (detail - np.percentile(detail, lo)) / max(1e-3, np.percentile(detail, hi_) - np.percentile(detail, lo))
    return ramp(0.22 + 0.78 * np.clip(v, 0, 1) ** gamma)   # never below dull red: it is molten throughout


mb = melt(A, 2, 99.5, 1.15)
# hotter toward the surface (the top of the body), crusting as it goes down
depth = np.linspace(1.0, 0.55, mb.shape[0])[:, None, None]
report['melt_body'] = save(mb * depth, 'melt_body', 78, (1024, round(mb.shape[0] * 1024 / mb.shape[1])))
ms = melt(band, 1, 99.7, 0.9)
msurf = vsoft(np.concatenate([blur(ms, 1.6), np.ones(ms.shape[:2] + (1,), np.float32) * 255], 2), 1024, 48)
msurf[..., 3] = band4[..., 3]
report['melt_surf'] = save(msurf, 'melt_surf', 84)

# ---- the flotsam: env_flotsam_0's six objects, each cut out on its own alpha ----
# (left to right: a rusted drum lying on its side, a broken steel plate, a hazard crate, a ball buoy,
# a pipe elbow, a mossy plank) -- what drifts on SW7's current
fl = load('env_flotsam_0', 'RGBA')
colmask = fl[..., 3].max(0) > 24
runs, a = [], None
for x, on in enumerate(list(colmask) + [False]):
    if on and a is None:
        a = x
    if not on and a is not None:
        if x - a > 40:
            runs.append((a, x))
        a = None
NAMES = ['drum', 'lid', 'crate', 'buoy', 'elbow', 'plank']
if len(runs) != len(NAMES):
    raise ValueError('flotsam: %d objects found, %d expected' % (len(runs), len(NAMES)))
for (x0, x1), nm in zip(runs, NAMES):
    sub = fl[:, x0:x1]
    rows = np.where(sub[..., 3].max(1) > 24)[0]
    y0, y1 = rows[0], rows[-1] + 1
    obj = sub[max(0, y0 - 4):y1 + 4]
    w = 160
    report['flot_' + nm] = save(obj, 'flot_' + nm, 82, (w, max(1, round(obj.shape[0] * w / obj.shape[1]))))

(OUT / 'cuts.json').write_text(json.dumps(dict(source=str(SRC), frames=dict(n=8, w=FW, h=FH), out=report), indent=1) + '\n')
print(json.dumps(report, indent=1))
