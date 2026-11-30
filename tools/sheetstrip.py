# A 4x2 GENERATED SHEET OF ONE CREATURE -> ONE ROW OF SQUARE CELLS, the body centred in each.
# (tools/gridstrip.cjs is the hero's: soles on a floor line. A swimmer or a flier has no floor: its
# body is centred, and one scale for the whole strip — set from the widest body — so nothing pumps.)
#
#   python3 -I tools/sheetstrip.py <sheet.png> <out.webp> [--cells=1,2,...] [--flip] [--cell=256] [--fill=0.74]
#
# --cells picks frames (1-based, read left to right then top to bottom); --flip mirrors (the sheets
# face LEFT, a strip the game reads may face right); --fill is the body's length over the cell's side.
# The field: real transparency if the sheet has it, else a flat green/grey keyed by distance from the
# border's median. Only each cell's LARGEST connected body is kept (stray marks dropped).
import sys
from PIL import Image, ImageFilter
import numpy as np
a = sys.argv[1:]; src, out = a[0], a[1]
opt = dict(x[2:].split('=', 1) if '=' in x else (x[2:], '1') for x in a[2:])
cell = int(opt.get('cell', 256)); fill = float(opt.get('fill', 0.74)); flip = 'flip' in opt
im = Image.open(src).convert('RGBA'); A = np.array(im)
if A[..., 3].min() > 250:
    b = np.concatenate([A[0, :, :3], A[-1, :, :3], A[:, 0, :3], A[:, -1, :3]]); med = np.median(b, 0)
    d = np.sqrt(((A[..., :3].astype(float) - med) ** 2).sum(-1)); A[..., 3] = np.clip((d - 30) * 6, 0, 255).astype(np.uint8)
H, W = A.shape[:2]; cw, ch = W // 4, H // 2
cells = [int(x) for x in opt['cells'].split(',')] if 'cells' in opt else list(range(1, 9))
from scipy import ndimage
crops = []
for k in cells:
    i = k - 1; x0, y0 = (i % 4) * cw, (i // 4) * ch
    C = A[y0:y0 + ch, x0:x0 + cw].copy(); m = C[..., 3] > 40
    lab, n = ndimage.label(m)
    if n:
        sizes = ndimage.sum(m, lab, range(1, n + 1)); keep = lab == (1 + int(np.argmax(sizes)))
        keep = ndimage.binary_dilation(keep, iterations=3); C[..., 3] = np.where(keep, C[..., 3], 0)
    ys, xs = np.nonzero(C[..., 3] > 40)
    crops.append(Image.fromarray(C).crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)))
s = fill * cell / max(max(c.width, c.height) for c in crops)
strip = Image.new('RGBA', (cell * len(crops), cell), (0, 0, 0, 0))
for j, c in enumerate(crops):
    c = c.resize((max(1, round(c.width * s)), max(1, round(c.height * s))), Image.LANCZOS)
    if flip: c = c.transpose(Image.FLIP_LEFT_RIGHT)
    strip.alpha_composite(c, (j * cell + (cell - c.width) // 2, (cell - c.height) // 2))
strip.save(out, 'WEBP', quality=90, method=6)
print(out, strip.size, 'scale', round(s, 3))
