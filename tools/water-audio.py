"""THE WATER IS HEARD (owner, 2026-11-30: "Also, splashing sounds, ripple in the water when I walk
on, or splashes, all of that. I need juice to be in the game for all kingdoms.").

The ledger's row: heard over the score, on a phone, as a real material -- recorded, never
oscillators, never the same take twice. Every cue here is cut from a CC0 recording on Freesound,
each licence read on its own page, archived unchanged in assets/source/audio/water/ (SOURCES.json
there; assets/CREDITS.md), or one already archived for the swamp (assets/source/audio/swamp/):

  wading       ryansitz's wading in shallow water (Zoom H4N), ChristopherJngs' puddle steps
  in           Nox_Sound's three jumps into water (Tascam DR-05), bruno.auzet's 5 m dive
  out          kyles' body stepping out of a pool, the drips after it
  breach       paulprit's fish jumping and falling back
  bob          kyles' boat knocking, water lapping on its hull
  strike       kyles' hand slaps on water
  lap (loop)   TRP's lake water lapping under a dock
  under (loop) Nox_Sound's underwater ambience (Zoom H2N)
  the melt     Breviceps' hot bubbling mud pool (New Zealand), rabban625's hot shovel into water,
               hnhnh's diesel thrown on a fire

Each one-shot is faded in 4 ms and out over its tail and brought up to LOUD by a soft limiter where
its body is thin; the loops are cross-faded end into start. The loudest 100 ms of each is measured
here and written to assets/source/audio/water/cuts.json; js/water.js sets each take's level from
that measurement (AQ_RMS), so a quiet take is not trusted to the number typed. Run from the repo root:

    python3 tools/water-audio.py

then node tools/aactier.cjs (the AAC copies for the phones that cannot decode Ogg) and node build.cjs.
"""
import json
import subprocess
from pathlib import Path
import numpy as np

WA = Path('assets/source/audio/water')
SW = Path('assets/source/audio/swamp')
OUT = 'assets/sfx/water/'
SR = 44100
LOUD = 0.2      # every one-shot's loudest 100 ms brought up to this (soft limiter): an even floor across takes

WADE = WA / 'wade_shallow_ryansitz_342932.mp3'
PUDDLE = WA / 'wade_puddle_christopherjngs_861369.mp3'
JUMP = WA / 'jump_in_water_noxsound_585744.mp3'
DIVE = SW / 'lunge_splash_dive_bruno_529794.mp3'
STEPOUT = WA / 'step_out_pool_kyles_637948.mp3'
FISH1 = WA / 'fish_jump_paulprit_507092.mp3'
FISH2 = WA / 'fish_jump2_paulprit_507091.mp3'
HULL = WA / 'hull_laps_kyles_637206.mp3'
SLAP = SW / 'tail_slap_kyles_637974.mp3'
LAP = WA / 'lap_under_dock_trp_574869.mp3'
UNDER = WA / 'underwater_noxsound_482116.mp3'
MUD = WA / 'mud_bubbling_breviceps_456806.mp3'
SIZZLE = WA / 'shovel_sizzle_rabban625_436470.mp3'
FIRE = WA / 'fire_whoosh_hnhnh_244926.mp3'

# cue -> (file, [layer, ...]); a layer is (source, start s, end s, gain, delay s, highpass Hz, rate, lowpass Hz)
CUTS = {
    # ---- her feet in the water: one stroke each, four steps of one wade and one of a puddle ----
    'aq_wade1': [(WADE, 0.58, 1.08, 1, 0, 320, 1, 0)],
    'aq_wade2': [(WADE, 4.78, 5.28, 1, 0, 320, 1, 0)],
    'aq_wade3': [(WADE, 7.28, 7.78, 1, 0, 320, 1.04, 0)],
    'aq_wade4': [(WADE, 12.38, 12.88, 1, 0, 320, 0.97, 0)],
    'aq_wade5': [(PUDDLE, 3.33, 3.88, 1, 0, 320, 1, 0)],
    # ---- she falls in: three bodies into water and a dive ----
    'aq_in1': [(JUMP, 0.0, 1.35, 1, 0, 220, 1, 0)],
    'aq_in2': [(JUMP, 5.12, 6.45, 1, 0, 220, 1.03, 0)],
    'aq_in3': [(JUMP, 9.58, 10.95, 1, 0, 220, 0.98, 0)],
    'aq_in4': [(DIVE, 0.08, 1.45, 1, 0, 220, 1.05, 0)],
    # ---- she climbs out: the body leaving the water, then its drips ----
    'aq_out1': [(STEPOUT, 0.55, 2.05, 1, 0, 120, 1, 0)],
    'aq_out2': [(STEPOUT, 1.55, 3.05, 1, 0, 120, 1.05, 0)],
    'aq_out3': [(STEPOUT, 1.0, 2.4, 1, 0, 120, 0.95, 0), (HULL, 21.2, 21.7, 0.35, 0.05, 200, 1.1, 0)],
    # ---- a fish breaks the surface ----
    'aq_breach1': [(FISH1, 0.3, 1.9, 1, 0, 180, 1.12, 0)],
    'aq_breach2': [(FISH2, 0.9, 1.75, 1, 0, 180, 1.15, 0)],
    'aq_breach3': [(FISH2, 2.05, 2.9, 1, 0, 180, 1.1, 0)],
    # ---- a float takes her weight and bobs: a hull knocked, water slapping it ----
    'aq_bob1': [(HULL, 6.38, 6.98, 1, 0, 280, 1, 0)],
    'aq_bob2': [(HULL, 12.08, 12.68, 1, 0, 280, 1.05, 0)],
    'aq_bob3': [(HULL, 21.18, 21.78, 1, 0, 280, 0.96, 0)],
    # ---- her blade into the water ----
    'aq_strike1': [(SLAP, 0.44, 1.02, 1, 0, 180, 1.08, 0)],
    'aq_strike2': [(SLAP, 5.68, 6.30, 1, 0, 180, 1.02, 0)],
    # ---- the melt: a bubble of iron breaking, the sizzle of what touches it, the fire it throws ----
    'aq_bubble1': [(MUD, 1.85, 2.55, 1, 0, 260, 1.3, 0)],
    'aq_bubble2': [(MUD, 6.55, 7.25, 1, 0, 260, 1.3, 0)],
    'aq_bubble3': [(MUD, 4.30, 5.00, 1, 0, 260, 1.3, 0)],
    'aq_sizzle1': [(SIZZLE, 0.05, 1.45, 1, 0, 300, 1, 0)],
    'aq_sizzle2': [(SIZZLE, 0.9, 2.6, 1, 0, 300, 1.06, 0)],
    'aq_fire1': [(FIRE, 0.08, 1.6, 1, 0, 300, 1, 0), (JUMP, 0.0, 0.9, 0.5, 0.0, 300, 0.8, 4000)],
    'aq_fire2': [(FIRE, 1.7, 3.3, 1, 0, 300, 0.92, 0), (DIVE, 0.08, 0.9, 0.45, 0.02, 300, 0.78, 4000)],
}
# loops: (source, start, end, crossfade s, highpass, lowpass, gain)
LOOPS = {
    'amb_aqlap': (LAP, 14.0, 30.0, 1.5, 80, 0, 1),
    'amb_aqunder': (UNDER, 4.0, 16.0, 1.5, 40, 1800, 1),
    'amb_aqmelt': (MUD, 0.2, 11.5, 1.5, 40, 0, 1),
}


def load(src, start, end, hp, rate, lp):
    af = 'highpass=f=%d' % hp
    if lp:
        af += ',lowpass=f=%d' % lp
    if rate != 1:
        af += ',asetrate=%d,aresample=%d' % (int(SR * rate), SR)
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-ss', str(start), '-t', str(end - start),
                                   '-i', str(src), '-vn', '-af', af, '-ac', '1', '-ar', str(SR),
                                   '-f', 'f32le', '-'])
    return np.frombuffer(raw, dtype='<f4').copy()


def loudest(a, W=int(0.1 * SR)):
    return max(float(np.sqrt(np.mean(a[i:i + W] ** 2))) for i in range(0, max(1, len(a) - W), W // 2))


def write(a, out, q='5'):
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-',
                    '-c:a', 'libvorbis', '-q:a', q, '-map_metadata', '-1', out], input=a.astype(np.float32).tobytes(), check=True)


report = {}
for cue, layers in CUTS.items():
    out = OUT + cue + '.ogg'
    parts = []
    for (src, start, end, gain, delay, hp, rate, lp) in layers:
        a = load(src, start, end, hp, rate, lp)
        if float(np.max(np.abs(a))) < 0.003:
            raise ValueError('%s: %s carries no signal at %.2f-%.2f' % (cue, src.name, start, end))
        a = a / float(np.max(np.abs(a))) * gain
        parts.append((int(delay * SR), a))
    n = max(d + len(a) for d, a in parts)
    mix = np.zeros(n, dtype=np.float32)
    for d, a in parts:
        mix[d:d + len(a)] += a
    mix *= 0.89 / float(np.max(np.abs(mix)))
    k, base = 1.0, mix.copy()
    while loudest(mix) < LOUD and k < 14:
        k *= 1.25
        mix = (np.tanh(k * base / 0.89) / np.tanh(k) * 0.89).astype(np.float32)
    att = min(len(mix), int(0.004 * SR))
    rel = min(len(mix) - att, int(min(0.15, 0.3 * len(mix) / SR) * SR))
    mix[:att] *= np.linspace(0, 1, att)
    mix[-rel:] *= np.linspace(1, 0, rel) ** 2
    write(mix, out)
    report[cue] = dict(out=out, layers=[str(l[0]) for l in layers], seconds=round(len(mix) / SR, 3), loudest_100ms_rms=round(loudest(mix), 3))

for cue, (src, start, end, xf, hp, lp, gain) in LOOPS.items():
    out = OUT + cue + '.ogg'
    a = load(src, start, end + xf, hp, 1, lp)
    X = int(xf * SR)
    body = a[:len(a) - X].copy()
    tail = a[len(a) - X:]
    w = np.linspace(0, 1, X, dtype=np.float32)
    body[:X] = body[:X] * w + tail * (1 - w)          # the end runs into the start: no seam
    body *= 0.7 / float(np.max(np.abs(body)))
    write(body, out, '3')
    report[cue] = dict(out=out, layers=[str(src)], seconds=round(len(body) / SR, 3), loop=True, loudest_100ms_rms=round(loudest(body), 3),
                       mean_rms=round(float(np.sqrt(np.mean(body ** 2))), 3))

(WA / 'cuts.json').write_text(json.dumps(report, indent=1) + '\n')
print(json.dumps({k: v['loudest_100ms_rms'] for k, v in report.items()}, indent=1))
