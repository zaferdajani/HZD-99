"""HOARFROST'S FOUR EFFECTS, KEYED AND CUT (2026-12-03): the ice feather (B: turning end over end), the dive's
impact on the ground, the hail gust (block 092) and the screech, ChatGPT's sheets from the CLAWBYTE-Art handoff
(art-handoff-2026-12-03, its own sha256 sums), archived in assets/source/logbook/griffin/fx_*_0.webp.
The owner reviewed the cut copies and said finish; they go into the game with HOARFROST's fight (js/bossvfx.js
draws only what an attack asks for: tests/boss-vfx.cjs B). Shipped since 2026-12-04: tools/hoarfrost-cut.py runs this into a scratch
folder and scales its strips into assets/fx/boss/hf_*.webp for the fight (js/hoarfrost.js).

    python3 -I tools/hoarfrost-fx.py <outdir> [<source dir of griffin.fx.<name>.png originals>]

Read only on its sources. Faults in the drawings, measured on 2026-12-03 and left as drawn (never repainted):
  dive_impact  frame 5's burst is cut off at the picture's left edge, frame 4's at its right edge
  screech      the origin flare of frames 1 and 5 is cut off at the picture's left edge; frames 5-7 share
               faint frost (under 5% opacity where the seams part them)
  hail_gust    its root wanders about 36 px across and 30 px down and back over the 8 frames
Frame boundaries are found in each sheet's own pixels: the empty band between its rows, and between
frames a minimum-energy seam (a path through the darkest pixels) near each cell line, never a straight
grid cut. Output: /tmp/clawbyte-art-handoff/hoarfrost/<fx>/ (frames, strip, contact sheets, previews, report)."""
import json, math, os, sys, hashlib, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy import ndimage

REPO = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..') + '/'
OUT = (sys.argv[1] if len(sys.argv) > 1 else '/tmp/hoarfrost-fx').rstrip('/') + '/'
ST = (sys.argv[2].rstrip('/') + '/') if len(sys.argv) > 2 else None   # the PNG originals; else the archived masters
FX = {'ice_feather': 'object', 'dive_impact': 'glow', 'hail_gust': 'glow', 'screech': 'glow'}
FLOOR = 2          # the near-black noise floor of the field (values 0-2): below it is background
PAD = 10
FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 22) if os.path.exists('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf') else ImageFont.load_default()


def key(rgb, kind):
    """rgb uint8 HxWx3 -> float RGBA in 0..1, colour un-premultiplied off the black field"""
    c = np.clip(rgb.astype(np.float32) - FLOOR, 0, None) / (255.0 - FLOOR)
    m = c.max(2)
    if kind == 'glow':
        a = m.copy()
    else:
        # an opaque painted object: solid inside its silhouette (holes filled), soft only at the very edge
        body = ndimage.binary_fill_holes(ndimage.binary_closing(m > 12 / 255.0, iterations=2))
        a = np.where(body, 1.0, np.clip(m * 6, 0, 1))
    col = np.where(a[..., None] > 1e-4, c / np.maximum(a[..., None], 1e-4), 0)
    return np.dstack([np.clip(col, 0, 1), np.clip(a, 0, 1)])


def seam(energy, x0, x1):
    """minimum-energy top-to-bottom path within columns x0..x1 (moves at most one column per row)"""
    e = energy[:, x0:x1].astype(np.float64)
    H, W = e.shape
    cost = e.copy()
    back = np.zeros((H, W), np.int8)
    for y in range(1, H):
        prev = cost[y - 1]
        l = np.r_[np.inf, prev[:-1]]
        r = np.r_[prev[1:], np.inf]
        stack = np.vstack([l, prev, r])
        k = stack.argmin(0)
        cost[y] += stack[k, np.arange(W)]
        back[y] = k - 1
    xs = np.zeros(H, int)
    xs[-1] = int(cost[-1].argmin())
    for y in range(H - 1, 0, -1):
        xs[y - 1] = xs[y] + back[y, xs[y]]
    return xs + x0


def frames_of(K):
    """the 8 frames of a 4x2 sheet as (rgba crop, x_off, y_off, row, col, info)"""
    a = K[..., 3]
    H, W = a.shape
    rows = (a > 0.01).sum(1)
    mid = [y for y in range(int(H * 0.3), int(H * 0.7)) if rows[y] == 0]
    ysplit = (mid[0] + mid[-1]) // 2 if mid else int(np.argmin(rows[int(H * .3):int(H * .7)]) + H * .3)
    out, info = [], {'row_split': ysplit, 'row_gap_px': (mid[-1] - mid[0] + 1) if mid else 0, 'seams': []}
    cw = W / 4
    for ri, (y0, y1) in enumerate([(0, ysplit), (ysplit, H)]):
        band = a[y0:y1]
        cuts = []
        for b in (1, 2, 3):
            bx = int(round(cw * b)); half = int(cw * 0.22)
            xs = seam(band, max(1, bx - half), min(W - 1, bx + half))
            on = band[np.arange(band.shape[0]), xs]
            cuts.append(xs)
            info['seams'].append({'row': ri + 1, 'between': [ri * 4 + b, ri * 4 + b + 1], 'x_range': [int(xs.min()), int(xs.max())],
                                  'max_alpha_on_seam': round(float(on.max()), 3), 'sum_alpha_on_seam': round(float(on.sum()), 2)})
        Y = np.arange(band.shape[0])[:, None]
        X = np.arange(W)[None, :]
        left = [np.zeros(band.shape[0], int) - 1] + cuts
        right = cuts + [np.full(band.shape[0], W)]
        for ci in range(4):
            reg = (X > left[ci][:, None]) & (X <= right[ci][:, None]) if ci < 3 else (X > left[ci][:, None])
            sub = K[y0:y1].copy()
            sub[..., 3] *= reg
            ys, xs_ = np.nonzero(sub[..., 3] > 1.5 / 255)
            bb = (xs_.min(), ys.min(), xs_.max() + 1, ys.max() + 1)
            crop = sub[bb[1]:bb[3], bb[0]:bb[2]]
            # what reaches the canvas edge (a frame cut off by the picture itself, not by us)
            edge = {}
            if bb[0] == 0: edge['left'] = round(float(sub[:, 0, 3].max()), 3)
            if bb[2] == W: edge['right'] = round(float(sub[:, W - 1, 3].max()), 3)
            if ri == 0 and bb[1] == 0: edge['top'] = round(float(sub[0, :, 3].max()), 3)
            if ri == 1 and bb[3] == y1 - y0: edge['bottom'] = round(float(sub[-1, :, 3].max()), 3)
            out.append({'rgba': crop, 'x': int(bb[0]), 'y': int(bb[1] + y0), 'row': ri, 'col': ci, 'edge': edge,
                        'cell_x': int(cw * ci), 'cell_y': int(y0)})
    return out, info


def to_img(rgba):
    return Image.fromarray((np.clip(rgba, 0, 1) * 255 + 0.5).astype(np.uint8), 'RGBA')


def weighted_centroid(alpha):
    ys, xs = np.mgrid[:alpha.shape[0], :alpha.shape[1]]
    s = alpha.sum()
    return float((xs * alpha).sum() / s), float((ys * alpha).sum() / s)


def measure_feather(fr):
    res = []
    for f in fr:
        rgba = f['rgba']; a = rgba[..., 3]; col = rgba[..., :3] * 255
        body = a > 0.5
        r, g, b = col[..., 0], col[..., 1], col[..., 2]
        violet = body & (b > g + 25) & (r > g + 12)
        ys, xs = np.nonzero(body)
        cx, cy = xs.mean(), ys.mean()
        pts = np.c_[xs - cx, ys - cy]
        w, v = np.linalg.eigh(np.cov(pts.T))
        major = v[:, 1]
        proj = pts @ major
        L = proj.max() - proj.min(); Wd = (pts @ v[:, 0]).max() - (pts @ v[:, 0]).min()
        if violet.sum() > 20:
            vy, vx = np.nonzero(violet); qx, qy = vx.mean(), vy.mean()
        else:
            qx, qy = cx, cy
        d = (xs - qx) ** 2 + (ys - qy) ** 2
        k = d.argmax(); tx, ty = xs[k], ys[k]
        ang = math.degrees(math.atan2(-(ty - qy), tx - qx)) % 360
        res.append({'tip_angle_deg': round(ang, 1), 'length_px': round(float(L), 1), 'width_px': round(float(Wd), 1),
                    'violet_px': int(violet.sum())})
    steps = [round(((res[i]['tip_angle_deg'] - res[i - 1]['tip_angle_deg'] + 180) % 360) - 180, 1) for i in range(1, 8)]
    lens = [r['length_px'] for r in res]; wids = [r['width_px'] for r in res]
    return res, {'turn_per_frame_deg': steps,
                 'one_direction': all(s < 0 for s in steps) or all(s > 0 for s in steps),
                 'length_spread_pct': round(100 * (max(lens) - min(lens)) / np.mean(lens), 1),
                 'width_spread_pct': round(100 * (max(wids) - min(wids)) / np.mean(wids), 1)}


def ground_and_origin(a):
    """dive: the ground line (lowest row carrying a real share of the frame's light) and the burst's origin x"""
    rs = a.sum(1)
    thr = rs.max() * 0.04
    gy = int(np.nonzero(rs > thr)[0].max())
    band = a[max(0, gy - 24):gy + 1]
    cx, _ = weighted_centroid(band)
    return gy, cx


def screech_origin(a):
    cols = (a > 0.3).any(0)
    x0 = int(np.nonzero(cols)[0].min()) if cols.any() else 0
    strip = a[:, x0:x0 + 12]
    _, cy = weighted_centroid(strip + 1e-6)
    return x0, cy


def main():
    # the Frozen Archives' blue caves as the game layers them: the far layer, its mid layer over it
    far = Image.open(REPO + 'assets/source/logbook/world/unicorn_far_bluecaves_0.webp').convert('RGBA')
    mid = Image.open(REPO + 'assets/source/logbook/world/unicorn_mid_bluecaves_0.webp').convert('RGBA').resize(far.size, Image.LANCZOS)
    far.alpha_composite(mid); bg_dark = far.convert('RGB')
    bg_light = Image.open(REPO + 'assets/source/logbook/world/unicorn_concept_snowfields_1.webp').convert('RGB')
    report = {}
    for name, kind in FX.items():
        src = (ST + 'griffin.fx.%s.png' % name) if ST else (REPO + 'assets/source/logbook/griffin/fx_%s_0.webp' % name)
        raw = open(src, 'rb').read()
        rgb = np.asarray(Image.open(src).convert('RGB'))
        K = key(rgb, kind)
        fr, info = frames_of(K)
        od = OUT + name + '/'
        os.makedirs(od, exist_ok=True)
        rep = {'source': src, 'source_sha256': hashlib.sha256(raw).hexdigest(), 'size': list(rgb.shape[1::-1]), **info,
               'frames': []}
        # anchors per effect, so every frame sits where its motion says it should
        anch = []
        for f in fr:
            a = f['rgba'][..., 3]
            if name == 'ice_feather':
                cx, cy = weighted_centroid(a); anch.append((cx, cy))
            elif name == 'dive_impact':
                gy, ox = ground_and_origin(a); anch.append((ox, gy)); f['ground_sheet_y'] = f['y'] + gy; f['origin_sheet_x'] = f['x'] + ox
            elif name == 'screech':
                ox, oy = screech_origin(a); anch.append((ox, oy)); f['origin_sheet'] = (f['x'] + ox, f['y'] + oy)
            else:   # hail: kept where the sheet drew it inside its own cell
                anch.append((f['cell_x'] - f['x'], f['cell_y'] - f['y']))
        if name == 'hail_gust':
            # (2026-12-04, for the fight: the gust is anchored at its ROOT, where the streaks converge — the
            # lower-left of the peak frame, its brightest light — and every frame keeps its place in its own cell
            # about that one point, so the drawn wander of the root is left as drawn)
            pk = max(range(8), key=lambda i: fr[i]['rgba'][..., 3].sum())
            a = fr[pk]['rgba'][..., 3]; h_, w_ = a.shape
            ys_, xs_ = np.nonzero(a > 0.5)
            sel = (ys_ > ys_.max() - 0.2 * h_) & (xs_ < xs_.min() + 0.3 * w_)
            rx, ry = xs_[sel].mean() + fr[pk]['x'] - fr[pk]['cell_x'], ys_[sel].mean() + fr[pk]['y'] - fr[pk]['cell_y']
            anch = [(rx - (f['x'] - f['cell_x']), ry - (f['y'] - f['cell_y'])) for f in fr]
        # one cell for all eight: big enough for every frame about the common anchor
        L = max(ax for ax, ay in anch); T = max(ay for ax, ay in anch)
        R = max(f['rgba'].shape[1] - ax for f, (ax, ay) in zip(fr, anch)); B = max(f['rgba'].shape[0] - ay for f, (ax, ay) in zip(fr, anch))
        cw, ch = int(math.ceil(L + R)) + 2 * PAD, int(math.ceil(T + B)) + 2 * PAD
        ax0, ay0 = PAD + L, PAD + T
        cells = []
        for i, (f, (ax, ay)) in enumerate(zip(fr, anch)):
            cell = Image.new('RGBA', (cw, ch), (0, 0, 0, 0))
            cell.alpha_composite(to_img(f['rgba']), (int(round(ax0 - ax)), int(round(ay0 - ay))))
            cell.save(od + 'frame_%02d.png' % (i + 1))
            cells.append(cell)
            rep['frames'].append({'n': i + 1, 'sheet_bbox': [f['x'], f['y'], f['x'] + f['rgba'].shape[1], f['y'] + f['rgba'].shape[0]],
                                  'grid_cell': [f['cell_x'], f['cell_y'], int(f['cell_x'] + rgb.shape[1] / 4), int(f['cell_y'] + (info['row_split'] if f['row'] == 0 else rgb.shape[0] - info['row_split']))],
                                  'past_grid_cell_px': {'left': max(0, f['cell_x'] - f['x']), 'right': max(0, f['x'] + f['rgba'].shape[1] - int(f['cell_x'] + rgb.shape[1] / 4))},
                                  'touches_canvas_edge': f['edge']})
        strip = Image.new('RGBA', (cw * 8, ch), (0, 0, 0, 0))
        for i, c in enumerate(cells): strip.alpha_composite(c, (i * cw, 0))
        strip.save(od + name + '_strip8.png')
        rep['cell'] = [cw, ch]; rep['anchor_in_cell'] = [round(ax0, 1), round(ay0, 1)]
        # the checks the owner asked for
        if name == 'ice_feather':
            per, summ = measure_feather(fr)
            for r, p in zip(rep['frames'], per): r.update(p)
            rep['check'] = summ
        elif name == 'dive_impact':
            gys = [f['ground_sheet_y'] - (0 if f['row'] == 0 else info['row_split']) for f in fr]
            oxs = [f['origin_sheet_x'] - f['cell_x'] for f in fr]
            rep['check'] = {'ground_y_in_row_band': gys, 'ground_spread_row1_px': max(gys[:4]) - min(gys[:4]), 'ground_spread_row2_px': max(gys[4:]) - min(gys[4:]),
                            'origin_x_in_cell': [round(x, 1) for x in oxs], 'note': 'cut copies are laid with every frame\'s ground on one line'}
        elif name == 'screech':
            fronts, rings = [], []
            for f, (ox, oy) in zip(fr, anch):
                a = f['rgba'][..., 3]
                colsum = a.sum(0)
                front = int(np.nonzero(colsum > colsum.max() * 0.08)[0].max()) - ox
                fronts.append(front)
                yy = int(round(oy)); line = ndimage.uniform_filter1d(a[max(0, yy - 6):yy + 7].mean(0), 9)
                pk = [x for x in range(ox + 8, len(line) - 1) if line[x] > line[x - 1] and line[x] >= line[x + 1] and line[x] > max(0.06, line.max() * 0.25)]
                merged = []
                for x in pk:
                    if not merged or x - merged[-1] > 18: merged.append(x)
                rings.append(len(merged))
            rep['check'] = {'ring_front_px_from_origin': fronts, 'rings_on_centre_line': rings,
                            'front_moves_right_each_frame': all(fronts[i] >= fronts[i - 1] - 4 for i in range(1, 8)),
                            'peak_alpha_per_frame': [round(float(f['rgba'][..., 3].max()), 3) for f in fr]}
        else:
            pk = [round(float(f['rgba'][..., 3].sum() / 1000), 1) for f in fr]
            sizes = [list(f['rgba'].shape[1::-1]) for f in fr]
            rep['check'] = {'light_per_frame_k': pk, 'frame_wh': sizes,
                            'appears_builds_peaks_fades': pk.index(max(pk)) in (2, 3, 4) and pk[0] < max(pk) and pk[-1] < max(pk)}
        # contact sheets and previews, on a dark and a light Frozen Archives picture
        def backdrop(bg, w, h, light):
            s = max(w / bg.width, h / bg.height)
            b = bg.resize((int(bg.width * s + 1), int(bg.height * s + 1)), Image.LANCZOS)
            # the light one: its brightest window (the snowfield's sky and snow)
            if light:
                g = np.asarray(b.convert('L')).astype(float)
                best, bx = -1, 0
                for x in range(0, max(1, b.width - w), 16):
                    v = g[:h, x:x + w].mean() if b.height >= h else 0
                    if v > best: best, bx = v, x
                return b.crop((bx, 0, bx + w, h)).convert('RGBA')
            ox = (b.width - w) // 2; oy = (b.height - h) // 2
            return b.crop((ox, oy, ox + w, oy + h)).convert('RGBA')
        sc = min(1.0, 300 / ch)
        tw, th = int(cw * sc), int(ch * sc)
        sheet = Image.new('RGB', (tw * 8 + 9 * 6, th * 2 + 3 * 6 + 30), (24, 24, 28))
        dr = ImageDraw.Draw(sheet)
        dr.text((6, 4), 'griffin.fx.%s  (keyed copy; top: dark backdrop, bottom: light backdrop)' % name, fill=(230, 230, 230), font=FONT)
        for row, (bg, light) in enumerate([(bg_dark, False), (bg_light, True)]):
            for i, c in enumerate(cells):
                b = backdrop(bg, tw, th, light)
                b.alpha_composite(c.resize((tw, th), Image.LANCZOS))
                x, y = 6 + i * (tw + 6), 30 + 6 + row * (th + 6)
                if name == 'dive_impact':
                    d2 = ImageDraw.Draw(b); gl = int(ay0 * sc)
                    for xx in range(0, tw, 10): d2.line([(xx, gl), (xx + 4, gl)], fill=(255, 80, 80, 200), width=1)
                if name == 'screech':
                    d2 = ImageDraw.Draw(b); oxp = int(ax0 * sc)
                    d2.line([(oxp, 0), (oxp, th)], fill=(255, 80, 80, 160), width=1)
                sheet.paste(b.convert('RGB'), (x, y))
                dr.rectangle([x + 4, y + 4, x + 30, y + 30], fill=(0, 0, 0))
                dr.text((x + 10, y + 6), str(i + 1), fill=(255, 255, 255), font=FONT)
        sheet.save(od + name + '_contact.png')
        # in motion: dark and light side by side, 12 frames a second, looped
        vs = min(1.0, 480 / ch)
        vw, vh = int(cw * vs) // 2 * 2, int(ch * vs) // 2 * 2
        bd, bl = backdrop(bg_dark, vw, vh, False), backdrop(bg_light, vw, vh, True)
        tmp = od + '_vid/'; os.makedirs(tmp, exist_ok=True)
        gif = []
        n = 0
        for loop in range(4):
            for c in cells:
                c2 = c.resize((vw, vh), Image.LANCZOS)
                fd, fl = bd.copy(), bl.copy(); fd.alpha_composite(c2); fl.alpha_composite(c2)
                fm = Image.new('RGB', (vw * 2 + 8, vh), (0, 0, 0)); fm.paste(fd.convert('RGB'), (0, 0)); fm.paste(fl.convert('RGB'), (vw + 8, 0))
                fm.save(tmp + '%04d.png' % n); n += 1
                if loop == 0: gif.append(fm)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '12', '-i', tmp + '%04d.png', '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
                        '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', od + name + '_motion.mp4'], check=True)
        gif[0].save(od + name + '_motion.gif', save_all=True, append_images=gif[1:], duration=83, loop=0)
        for f_ in os.listdir(tmp): os.remove(tmp + f_)
        os.rmdir(tmp)
        json.dump(rep, open(od + 'report.json', 'w'), indent=1)
        report[name] = rep
        # the staged original must be untouched
        assert hashlib.sha256(open(src, 'rb').read()).hexdigest() == rep['source_sha256']
    json.dump(report, open(OUT + 'report.json', 'w'), indent=1)


if __name__ == '__main__':
    main()
