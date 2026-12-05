#!/usr/bin/env python3
"""HOARFROST, HEARD (2026-12-04): the ice griffin's voice and foley, cut from CC0 recordings — never oscillators.

  hf_screech0/1  the screech: a real red-tailed hawk's cry (denalwa, Freesound 582183, archived by the juice) pitched
                 down to a body ten times its size, two cries overlapping, ice crackle under the tail of it
  hf_tell        the wind-up: one short cry of the same hawk (FIGHT_VOICE climbs its pitch through the warning)
  hf_wing0-2     one great wing stroke each: "Giant Wings Flapping" (shatterstars, Freesound 572216, CC0)
  hf_climb       three strokes running, as it climbs to dive
  hf_dive        the fall through the air: the swish (Qvantor 877976) and a sword's swing (Nomagician 840716) slowed
  hf_impact0/1   the dive meeting the ice: icicles breaking (AugustSandberg 677717), a heavy jump landing on gravel
                 (DeqstersLab 819656), snow crunch (JRWEntertainment 614137), ice crackling (Wigglesworth 838106)
  hf_fling       the feathers leaving the wings: a fast flutter ("Wings flapping", DigPro120, Freesound 395242, CC0)
                 and the swish
  hf_fhit        an ice feather striking into the ground: icicles and crackle, short
  hf_gust        the hail gust: a wing stroke, the swish slowed, snow
  hf_rake        the talons: a metal plate scratched (ridderick 707638) under a sword's swing
  hf_beak        the beak: a sword's swing, short, over the plate scratch's bite
  hf_kneel       the body coming down: a heavy body falling on dirt (leonelmail 504626) and snow
  hf_land        landing from the air: gravel landing and snow, lighter than the dive

Cut, pitched, filtered and layered here; nothing synthesised. The two new recordings are archived unchanged (the
public HQ previews) in assets/source/audio/hoarfrost/ with SOURCES.json; the rest were archived by earlier tools.

    python3 -I tools/hoarfrost-audio.py
"""
import json, os, subprocess
import numpy as np

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SFX = os.path.join(ROOT, 'assets/sfx/hoarfrost')
SRC = os.path.join(ROOT, 'assets/source/audio/hoarfrost')
JU = os.path.join(ROOT, 'assets/source/audio/juice')
FI = os.path.join(ROOT, 'assets/source/audio/fight')
SR = 44100
CC0 = 'Creative Commons 0 (CC0 1.0), per page licence link http://creativecommons.org/publicdomain/zero/1.0/'
SOURCES = [
    {'file': 'giant_wings_flapping_shatterstars_572216.mp3', 'id': 572216, 'author': 'shatterstars', 'title': 'Giant Wings Flapping.mp3',
     'url': 'https://freesound.org/people/shatterstars/sounds/572216/', 'licence': CC0, 'used': "HOARFROST's wing strokes, the climb, the gust"},
    {'file': 'wings_flapping_digpro120_395242.mp3', 'id': 395242, 'author': 'DigPro120', 'title': 'Wings flapping.mp3',
     'url': 'https://freesound.org/people/DigPro120/sounds/395242/', 'licence': CC0, 'used': 'the feathers flung from its wings'},
]


def snd(path, at, dur, rate=1.0, high=60, low=9000):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(at), '-t', str(dur), '-i', path, '-af',
                        'aresample=%d,asetrate=%d,aresample=%d,highpass=f=%d,lowpass=f=%d' % (SR, round(SR * rate), SR, high, low),
                        '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], check=True, stdout=subprocess.PIPE)
    v = np.frombuffer(p.stdout, dtype='<f4').copy()
    if not len(v):
        return v
    v *= np.clip(np.arange(len(v)) / 90, 0, 1) * np.clip(np.arange(len(v))[::-1] / min(2600, max(1, len(v) // 3)), 0, 1)
    return v / (np.max(np.abs(v)) + 1e-7)


def mix(name, layers, seconds, peak=0.85, tail_seconds=0.05):
    out = np.zeros(round(seconds * SR))
    for t, amp, v in layers:
        i = round(t * SR); n = min(out.size - i, v.size)
        if n > 0:
            out[i:i + n] += v[:n] * amp
    out = np.tanh(out * 1.6); out *= peak / (np.max(np.abs(out)) + 1e-7)
    # Apply the release after limiting. Limiting after a fade can lift a busy
    # final transient back above the one-shot tail gate and make the landing
    # sound cut instead of settling into the snow.
    out *= np.clip(np.arange(len(out))[::-1] / (SR * tail_seconds), 0, 1)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-',
                    '-c:a', 'libvorbis', '-q:a', '5', os.path.join(SFX, name + '.ogg')], input=out.astype('<f4').tobytes(), check=True)
    print(name + '.ogg', round(seconds, 2), 's')


def main():
    os.makedirs(SFX, exist_ok=True)
    json.dump(SOURCES, open(os.path.join(SRC, 'SOURCES.json'), 'w'), indent=1)
    hawk = os.path.join(JU, 'hawk_denalwa_582183.mp3')
    wings = os.path.join(SRC, 'giant_wings_flapping_shatterstars_572216.mp3')
    flut = os.path.join(SRC, 'wings_flapping_digpro120_395242.mp3')
    ice = os.path.join(JU, 'ice_crackles_wigglesworth_838106.mp3')
    icicle = os.path.join(JU, 'icicles_breaking_augustsandberg_677717.mp3')
    land = os.path.join(JU, 'gravel_jump_land_deqsterslab_819656.mp3')
    snow = os.path.join(JU, 'snow_crunch_jrwentertainment_614137.mp3')
    swish = os.path.join(FI, 'swish_short_qvantor_877976.mp3')
    sword = os.path.join(FI, 'sword_swing_nomagician_840716.mp3')
    scratch = os.path.join(FI, 'metal_plate_scratch_ridderick_707638.mp3')
    fall = os.path.join(FI, 'body_fall_heavy_dirt_leonelmail_504626.mp3')
    # the screech: two cries of the hawk, a body ten times its size (slowed), the second under the first's tail
    for i, (a, b, r) in enumerate([(3.75, 4.6, 0.62), (4.6, 5.45, 0.57)]):
        mix('hf_screech%d' % i, [(0, 1, snd(hawk, a, 0.62, r, 140, 7500)), (0.32, 0.75, snd(hawk, b, 0.6, r * 0.96, 140, 7000)),
                                 (0.55, 0.3, snd(ice, 0.2, 0.6, 0.8, 300))], 1.55, 0.9)
    mix('hf_tell', [(0, 1, snd(hawk, 2.0, 0.42, 0.7, 160, 7500))], 0.75, 0.85)
    for i, at in enumerate([0.24, 0.94, 1.64]):
        mix('hf_wing%d' % i, [(0, 1, snd(wings, at, 0.62, 0.82, 50, 6000))], 0.62, 0.8)
    mix('hf_climb', [(t, 1, snd(wings, at, 0.62, 0.86, 50, 6000)) for t, at in [(0, 0.24), (0.42, 0.94), (0.82, 1.64)]], 1.5, 0.82)
    mix('hf_dive', [(0, 1, snd(swish, 0.0, 0.85, 0.55, 80, 5000)), (0.12, 0.7, snd(sword, 0.0, 0.7, 0.62, 80, 6000))], 0.9, 0.8)
    for i, (ia, la, sa, ca) in enumerate([(0.2, 0.36, 6.32, 0.1), (3.2, 0.36, 9.42, 1.2)]):
        mix('hf_impact%d' % i, [(0, 1, snd(land, la, 0.5, [0.66, 0.6][i], 40, 5000)), (0.0, 0.9, snd(icicle, ia, 0.8, 0.92, 200)),
                                (0.01, 0.7, snd(snow, sa, 0.45, 0.8, 90)), (0.05, 0.45, snd(ice, ca, 0.5, 0.85, 300))], 0.95, 0.92)
    mix('hf_fling', [(0, 1, snd(flut, 0.85, 0.5, 0.9, 80, 7000)), (0.08, 0.8, snd(swish, 0.0, 0.6, 1.05, 200, 8000))], 0.7, 0.8)
    mix('hf_fhit', [(0, 1, snd(icicle, 1.1, 0.3, 1.1, 300)), (0, 0.6, snd(ice, 0.5, 0.25, 1.0, 400))], 0.36, 0.7)
    mix('hf_gust', [(0, 1, snd(wings, 2.44, 0.62, 0.7, 40, 4000)), (0.1, 0.8, snd(swish, 0.0, 0.9, 0.42, 80, 3600)),
                    (0.3, 0.45, snd(snow, 7.32, 0.8, 0.75, 200, 6000))], 1.3, 0.8)
    mix('hf_rake', [(0, 1, snd(sword, 0.0, 0.45, 0.8, 120, 8000)), (0.1, 0.8, snd(scratch, 0.0, 0.4, 0.9, 200, 8000))], 0.6, 0.85)
    mix('hf_beak', [(0, 1, snd(sword, 0.0, 0.3, 1.1, 200, 9000)), (0.08, 0.6, snd(scratch, 0.15, 0.2, 1.2, 300, 9000))], 0.4, 0.8)
    mix('hf_kneel', [(0, 1, snd(fall, 0.0, 0.9, 0.85, 40, 5000)), (0.02, 0.6, snd(snow, 13.64, 0.6, 0.8, 120))], 1.0, 0.85)
    mix('hf_land', [(0, 1, snd(land, 0.36, 0.45, 0.72, 40, 5000)), (0.0, 0.6, snd(snow, 6.32, 0.4, 0.85, 90))], 0.5, 0.7, 0.20)


if __name__ == '__main__':
    main()
