"""THE PIRANHAS ARE HEARD AS REAL TEETH AND REAL WATER (owner, 2026-11-30: the drowned canal's
schools, js/piranha.js).

The ledger's row: "An enemy is HEARD over the score, on a phone, as a real animal or a real
material -- recorded, never oscillators, never the same hit twice". Every cue here is cut from a
CC0 recording already archived for the swamp and the fight (assets/source/audio/swamp/ and
assets/source/audio/fight/, each with SOURCES.json and its page): Wigglesworth's teeth biting at
air, Fission9's rock into a creek, kyles' hand slaps on water, qubodup's dog teeth clattering.
A piranha is a small animal with a big bite, so the teeth are pitched up a little and a little
water rides under each one; three bites so no two in a row are the same. Each cue is faded in
4 ms and out over its tail, brought up to LOUD by a soft limiter where its body is thin, and the
level it is heard at is set where it is played (js/piranha.js PIR_VOICE, from the RMS measured
here). Run from the repo root:

    python3 tools/piranha-audio.py

then node tools/aactier.cjs (the AAC copies) and node build.cjs.
"""
import json
import subprocess
from pathlib import Path
import numpy as np

SW = Path('assets/source/audio/swamp')
FT = Path('assets/source/audio/fight')
OUT = 'assets/sfx/swamp/'
SR = 44100
LOUD = 0.16

JAW = SW / 'jaw_snap_wigglesworth_830093.mp3'
ROCK = SW / 'lunge_splash_rock_fission9_583348.mp3'
SLAP = SW / 'tail_slap_kyles_637974.mp3'
TEETH = FT / 'dog_teeth_clatter_qubodup_841350.mp3'

# cue -> (out file, [layer, ...]); a layer is (source, start s, end s, gain, delay s, highpass Hz, rate, lowpass Hz)
CUTS = {
    # ---- the bite: teeth closing, with the water it is in under them ----
    'pr_bite1': (OUT + 'pr_bite1.ogg', [(JAW, 1.00, 1.34, 1, 0, 180, 1.14, 0),
                                       (SLAP, 0.46, 0.80, 0.42, 0.0, 200, 1.2, 0)]),
    'pr_bite2': (OUT + 'pr_bite2.ogg', [(JAW, 2.30, 2.64, 1, 0, 180, 1.2, 0),
                                       (SLAP, 5.70, 6.05, 0.38, 0.01, 200, 1.25, 0)]),
    'pr_bite3': (OUT + 'pr_bite3.ogg', [(JAW, 6.10, 6.44, 1, 0, 180, 1.08, 0),
                                       (ROCK, 0.30, 0.62, 0.3, 0.0, 250, 1.3, 0)]),
    # ---- the tell: a fin cutting the surface, a small flick of water ----
    'pr_fin': (OUT + 'pr_fin.ogg', [(SLAP, 3.60, 3.98, 1, 0, 320, 1.35, 0)]),
    # ---- the leap: the surface breaking under a body coming out of it ----
    'pr_leap': (OUT + 'pr_leap.ogg', [(ROCK, 0.0, 0.52, 1, 0, 160, 1.28, 0)]),
    # ---- ...and falling back into it ----
    'pr_back': (OUT + 'pr_back.ogg', [(ROCK, 0.62, 1.05, 1, 0, 200, 1.35, 0)]),
    # ---- the school round her: teeth clattering, heard through the water (low-passed) ----
    'pr_chatter': (OUT + 'pr_chatter.ogg', [(TEETH, 0.30, 1.25, 1, 0, 150, 1.12, 3200)]),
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


report = {}
for cue, (out, layers) in CUTS.items():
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
    W0 = int(0.1 * SR)
    def body(a): return max(float(np.sqrt(np.mean(a[i:i + W0] ** 2))) for i in range(0, max(1, len(a) - W0), W0 // 2))
    k, base = 1.0, mix.copy()
    while body(mix) < LOUD and k < 14:
        k *= 1.25
        mix = (np.tanh(k * base / 0.89) / np.tanh(k) * 0.89).astype(np.float32)
    att = min(len(mix), int(0.004 * SR))
    rel = min(len(mix) - att, int(min(0.12, 0.25 * len(mix) / SR) * SR))
    mix[:att] *= np.linspace(0, 1, att)
    mix[-rel:] *= np.linspace(1, 0, rel) ** 2
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-',
                    '-c:a', 'libvorbis', '-q:a', '5', '-map_metadata', '-1', out], input=mix.tobytes(), check=True)
    W = int(0.1 * SR)
    loud = max(float(np.sqrt(np.mean(mix[i:i + W] ** 2))) for i in range(0, max(1, len(mix) - W), W // 2))
    report[cue] = dict(out=out, layers=[str(l[0]) for l in layers], seconds=round(len(mix) / SR, 3), loudest_100ms_rms=round(loud, 3))
(SW / 'piranha-cuts.json').write_text(json.dumps(report, indent=1) + '\n')
print(json.dumps(report, indent=1))
