"""THE CRYSTAL SWORD, CUT OUT OF ITS MENU PICTURE (owner, 2026-11-29: "hero should change look
according to gear").

The menu's two sword pictures (assets/ui/menu/swordSingle.webp, swordJoined.webp) are the canon
crystal blades rendered on black, with a floor glow, smoke and sparks round them. To carry the blade
on her back in the Gear portrait it has to be the blade alone: this cuts it.

  - the silhouette is the bright crystal plus the rim-lit hilt, kept only inside a capsule along the
    blade's own axis (found from the brightest pixels, so the sparks and the floor glow fall away);
  - holes are filled (the dark metal of the hilt is enclosed by its own highlights), the edge is
    feathered one pixel, and NOTHING round the silhouette is kept: no glow, no halo (ledger);
  - the result is turned so the blade points straight UP, hilt at the bottom (single), or lies
    level (joined), and cropped tight. The game turns it to whatever angle it carries it at.

  python3 -I tools/bladecut.py       -> assets/characters/gear/blade_single.webp, blade_joined.webp
"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')


def cut(src, out, vertical, rim=120, core_w=0.045, cap=0.12):
    im = Image.open(os.path.join(ROOT, src)).convert('RGB')
    a = np.asarray(im).astype(np.float32)
    L = a.mean(2)
    # the blade's axis: the brightest pixels, the floor glow excluded by being the biggest bright blob
    # (every hot pixel, not one blob: the joined sword's two blades are two blobs either side of its grip)
    hot = ndimage.binary_opening(L > 225, iterations=2)
    ys, xs = np.nonzero(hot)
    P = np.stack([xs, ys], 1).astype(np.float64)
    c = P.mean(0)
    _, _, vt = np.linalg.svd(P - c, full_matrices=False)
    ax, nx = vt[0], vt[1]
    H, W = L.shape
    gy, gx = np.mgrid[0:H, 0:W]
    d = np.stack([gx - c[0], gy - c[1]], -1)
    along, across = d @ ax, d @ nx
    span = max(W, H)
    # bright crystal within the capsule, and anything at all on the axis itself (the dark hilt, the
    # pommel): the glow round the blade is dimmer than RIM and off the axis, so it falls away
    sil = ((L > rim) & (np.abs(across) < cap * span)) | ((L > 30) & (np.abs(across) < core_w * span))
    sil = ndimage.binary_opening(sil, iterations=2)
    lab, n = ndimage.label(sil)
    sizes = ndimage.sum(sil, lab, range(1, n + 1))
    sil = lab == (1 + int(np.argmax(sizes)))
    sil = ndimage.binary_closing(sil, iterations=4)
    sil = ndimage.binary_fill_holes(sil)
    alpha = Image.fromarray((sil * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
    rgba = im.copy(); rgba.putalpha(alpha)
    # turn it: the axis to vertical (tip up) or level (left to right)
    ang = np.degrees(np.arctan2(ax[1], ax[0]))
    rot = rgba.rotate(ang + (90 if vertical else 0), resample=Image.BICUBIC, expand=True)
    bb = rot.split()[-1].point(lambda v: 255 if v > 8 else 0).getbbox()
    rot = rot.crop(bb)
    if vertical:
        # tip up: the brighter half of the blade is the crystal, the darker the hilt
        A = np.asarray(rot.convert('L')).astype(np.float32); h = A.shape[0]
        if A[: h // 2].mean() < A[h // 2:].mean(): rot = rot.rotate(180)
    rot.save(os.path.join(ROOT, out), 'WEBP', quality=92, method=6)
    print(out, rot.size, 'axis', ax.round(3))


if __name__ == '__main__':
    cut('assets/ui/menu/swordSingle.webp', 'assets/characters/gear/blade_single.webp', True)
    cut('assets/ui/menu/swordJoined.webp', 'assets/characters/gear/blade_joined.webp', False, core_w=0.03, cap=0.06)
