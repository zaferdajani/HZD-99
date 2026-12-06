#!/usr/bin/env python3
"""GLACIERE'S SNOWSTORM, FROM THE KINGDOM'S OWN GENERATED SNOW (owner, 2026-12-03: "Glacier has Thunderbolt now and
other skills such as Tornado or Snowstorm that slows me").

The Frozen Archives' world page (docs/logbook/web/world_unicorn.md, blocks 017 fx_snow and 018 fx_gust) fired two
looping effect sheets on black, 4x2, archived as assets/source/logbook/world/unicorn_fx_{snow,gust}_<take>.webp. This
cuts take 0 of each into a one-row strip of eight cells for js/bossvfx.js (drawn 'lighter', so black adds nothing):

  glc_storm_snow   the swirling flakes, each cell its square middle
  glc_storm_gust   the streaming gust, each cell cropped to the band the gust occupies in ANY of its eight cells
                   (one crop for all eight, so the loop does not jump)

Crop, scale and a black floor lift only (the sheet's near-black field to true black); nothing is drawn.

AND HER FEET ON THE ICE, HEARD (ledger: "real animal or a real material - recorded, never oscillators, never the same
hit twice"): edits of the CC0 recordings the game already archives and credits (assets/source/audio/juice, fight),
cut, pitched, filtered and layered - nothing synthesised:
  glc_push      the push-off: a boot leaving rock under a snow crunch, pitched down for her weight
  glc_land0/1   the hooves coming down: the gravel jump-landing and a snow crunch, two takes
  glc_hoof0/1   a step on the ice: a metal step on a snow crunch, two takes
  glc_storm_tell  the snowstorm gathering: swishes rising in pitch over ice crackling
  glc_storm_gust0/1  a gust of it: a swish stretched low and long under cloth and snow

    python3 -I tools/glaciere-storm-fx.py
"""
import os
import subprocess
import numpy as np
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = os.path.join(ROOT, 'assets/source/logbook/world')
OUT = os.path.join(ROOT, 'assets/fx/boss')


def cells(name):
    im = np.asarray(Image.open(os.path.join(SRC, name)).convert('RGBA')).astype(np.float32)
    rgb = im[..., :3] * (im[..., 3:4] / 255)          # a transparent field is black
    H, W = rgb.shape[:2]
    return [rgb[round(r * H / 2):round((r + 1) * H / 2), round(c * W / 4):round((c + 1) * W / 4)]
            for r in range(2) for c in range(4)]


def floor(a):
    return (np.maximum(a - 6, 0) * (255 / 249)).clip(0, 255).astype(np.uint8)


def strip(frames, size, out):
    canvas = Image.new('RGB', (size[0] * 8, size[1]))
    for i, f in enumerate(frames):
        canvas.paste(Image.fromarray(floor(f)).resize(size, Image.LANCZOS), (size[0] * i, 0))
    canvas.save(os.path.join(OUT, out), 'WEBP', quality=88, method=6)
    print(out, canvas.size)


def main():
    os.makedirs(OUT, exist_ok=True)
    snow = cells('unicorn_fx_snow_0.webp')
    h, w = snow[0].shape[:2]
    s = min(h, w)
    strip([f[(h - s) // 2:(h - s) // 2 + s, (w - s) // 2:(w - s) // 2 + s] for f in snow], (256, 256), 'glc_storm_snow.webp')
    gust = cells('unicorn_fx_gust_0.webp')
    lit = np.zeros(gust[0].shape[0], bool)
    for f in gust:
        lit |= f.max(axis=(1, 2)) > 40
    ys = np.nonzero(lit)[0]
    y0, y1 = max(0, ys.min() - 8), min(gust[0].shape[0], ys.max() + 9)
    band = [f[y0:y1] for f in gust]
    bw, bh = band[0].shape[1], band[0].shape[0]
    strip(band, (384, max(32, round(384 * bh / bw))), 'glc_storm_gust.webp')


SR = 44100
JU = os.path.join(ROOT, 'assets/source/audio/juice')
FI = os.path.join(ROOT, 'assets/source/audio/fight')
SFX = os.path.join(ROOT, 'assets/sfx/glaciere')


def snd(path, at, dur, rate=1.0, high=60, low=9000):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(at), '-t', str(dur), '-i', path, '-af',
                        'aresample=%d,asetrate=%d,aresample=%d,highpass=f=%d,lowpass=f=%d' % (SR, round(SR * rate), SR, high, low),
                        '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], check=True, stdout=subprocess.PIPE)
    v = np.frombuffer(p.stdout, dtype='<f4').copy()
    if not len(v):
        return v
    v *= np.clip(np.arange(len(v)) / 90, 0, 1) * np.clip(np.arange(len(v))[::-1] / min(2600, max(1, len(v) // 3)), 0, 1)
    return v / (np.max(np.abs(v)) + 1e-7)


def mix(name, layers, seconds, peak=0.85):
    out = np.zeros(round(seconds * SR))
    for t, amp, v in layers:
        i = round(t * SR); n = min(out.size - i, v.size)
        if n > 0:
            out[i:i + n] += v[:n] * amp
    # the tail law (tests/tails.cjs: the last 25 ms 35 dB under the peak): 50 ms of fade left
    # glc_storm_tell and hf_land at -29 dB, still hot; 120 ms (or a third of a short take)
    out *= np.clip(np.arange(len(out))[::-1] / (SR * min(0.12, len(out) / SR / 3)), 0, 1)
    out = np.tanh(out * 1.6); out *= peak / (np.max(np.abs(out)) + 1e-7)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-',
                    '-c:a', 'libvorbis', '-q:a', '5', os.path.join(SFX, name + '.ogg')], input=out.astype('<f4').tobytes(), check=True)
    print(name + '.ogg', round(seconds, 2), 's')


def audio():
    os.makedirs(SFX, exist_ok=True)
    snow = os.path.join(JU, 'snow_crunch_jrwentertainment_614137.mp3')
    land = os.path.join(JU, 'gravel_jump_land_deqsterslab_819656.mp3')
    metal = os.path.join(JU, 'metal_steps_ienba_834029.mp3')
    ice = os.path.join(JU, 'ice_crackles_wigglesworth_838106.mp3')
    boot = os.path.join(FI, 'boots_rock_jump_noxsound_558477.mp3')
    swish = os.path.join(FI, 'swish_short_qvantor_877976.mp3')
    cloth = os.path.join(FI, 'cloth_rustle_brandondelehoy_494797.mp3')
    mix('glc_push', [(0, 1, snd(boot, 0.44, 0.32, 0.72, 50, 6000)), (0.01, 0.7, snd(snow, 1.82, 0.30, 0.85, 120))], 0.42)
    for i, (la, sa) in enumerate([(0.36, 6.32), (0.36, 9.42)]):
        mix('glc_land%d' % i, [(0, 1, snd(land, la, 0.5, [0.74, 0.68][i], 40, 5000)), (0.005, 0.8, snd(snow, sa, 0.4, 0.8, 90)),
                               (0.02, 0.35, snd(ice, [1.08, 1.78][i], 0.3, 0.9, 300))], 0.62)
    for i, (ma, sa) in enumerate([(0.58, 10.0), (1.6, 12.76)]):
        mix('glc_hoof%d' % i, [(0, 0.9, snd(metal, ma, 0.22, [0.62, 0.58][i], 60, 5000)), (0, 0.8, snd(snow, sa, 0.24, 0.9, 100))], 0.3, 0.7)
    mix('glc_storm_tell', [(t, g, snd(swish, 0.0, 0.85, r, 150, 7000)) for t, g, r in [(0, 0.5, 0.55), (0.22, 0.6, 0.66), (0.42, 0.75, 0.8), (0.6, 0.9, 0.95)]]
        + [(0.1, 0.45, snd(ice, 0.0, 1.0, 0.8, 300)), (0.55, 0.5, snd(ice, 1.0, 0.9, 0.85, 300))], 1.5, 0.8)
    for i in range(2):
        mix('glc_storm_gust%d' % i, [(0, 1, snd(swish, 0.0, 0.9, [0.42, 0.37][i], 80, 3800)),
                                     (0.25, 0.9, snd(swish, 0.0, 0.9, [0.47, 0.4][i], 80, 3400)),
                                     (0.1, 0.5, snd(cloth, 0.0, 0.36, 0.5, 100, 4000)),
                                     (0.35, 0.45, snd(snow, [7.32, 13.64][i], 0.9, 0.7, 200, 6000))], 1.9, 0.62)


if __name__ == '__main__':
    main()
    audio()
