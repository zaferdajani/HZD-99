"""THE HUM IS HEARD AS REAL INSECTS, SMOKE AND CHAIN (owner, 2026-11-28: the kingdom's foes and its
agent SMOKER, js/hum-foes.js and js/smoker.js).

The ledger's row: "An enemy is HEARD over the score, on a phone, as a real animal or a real
material -- recorded, never oscillators, never the same hit twice". Every cue here is cut from a
CC0 recording on Freesound (each licence read on the sound's own page; the files are the public HQ
previews, archived unchanged in assets/source/audio/hum/ with SOURCES.json): a western honeybee
close to the mic, a wasp at a window, a bumblebee, cockroaches scurrying in a cage, a rope through
air, a string snapping, a knife into a stalk, two squelches, two steam hisses, a swing's chain and
a chain set down on a hard floor. Each cue is one or more LAYERS of those -- high-passed where the
source carries handling rumble, faded in 4 ms and out over its tail, normalised to -1 dBFS (the
level it is heard at is set where it is played: js/hum-foes.js HUM_VOICE). Run from the repo root:

    python3 tools/hum-audio.py

then node tools/aactier.cjs (the AAC copies) and node build.cjs.
"""
import json
import subprocess
from pathlib import Path
import numpy as np

SRC = Path('assets/source/audio/hum')
OUT = 'assets/sfx/hum/'
SR = 44100
LOUD = 0.16          # the body every cue is brought up to (100 ms RMS), under -1 dBFS peaks

# cue -> (out file, [layer, ...]); a layer is (source file, start s, end s, gain, delay s, highpass Hz, rate)
CUTS = {
    # ---- the worker (honeybee): its wings, two different bees so no two buzzes are the same ----
    'bee1':  (OUT + 'bee1.ogg',  [('honeybee_close_thekingofgeeks360_846433.mp3', 0.25, 1.70, 1, 0, 120, 1)]),
    'bee2':  (OUT + 'bee2.ogg',  [('bee_close_drdufus_462875.mp3', 17.05, 18.35, 1, 0, 150, 1)]),
    # ---- the lancer (wasp): the hover, and the wing burst of the dive ----
    'wasp':  (OUT + 'wasp.ogg',  [('wasp_buzz_loganzsound_856766.mp3', 0.85, 2.25, 1, 0, 150, 1)]),
    'dive':  (OUT + 'dive.ogg',  [('wasp_wings_wakerone_398487.mp3', 0.05, 0.80, 1, 0, 200, 0.92)]),
    # ...and the sting going into the floor: a blade into a stalk
    'sting': (OUT + 'sting.ogg', [('knife_stab_lamamakesmusic_403532.mp3', 57.10, 57.48, 1, 0, 150, 0.9)]),
    # ---- the nurse (a bigger, slower bee) ----
    'nurse': (OUT + 'nurse.ogg', [('bumblebee_breviceps_466795.mp3', 1.30, 2.90, 1, 0, 90, 1)]),
    # ---- the grub: the spit, and the wax landing on her ----
    'spit':  (OUT + 'spit.ogg',  [('squelch_quantumfellow_734836.mp3', 0.0, 0.56, 1, 0, 200, 1),
                                  ('squelch_sounddesignforyou_649982.mp3', 0.20, 0.70, 0.55, 0.04, 200, 1.1)]),
    'wax':   (OUT + 'wax.ogg',   [('squelch_sounddesignforyou_649982.mp3', 0.18, 0.85, 1, 0, 150, 0.82)]),
    # ---- the spiders: real insects scurrying; the silk through air; the thread snapping ----
    'skit1': (OUT + 'skit1.ogg', [('cockroach_scurry_thabzmalik_767054.mp3', 8.10, 8.62, 1, 0, 300, 1)]),
    'skit2': (OUT + 'skit2.ogg', [('cockroach_scurry_thabzmalik_767054.mp3', 8.55, 9.10, 1, 0, 300, 1.08)]),
    'silk':  (OUT + 'silk.ogg',  [('rope_whoosh_noxsound_473583.mp3', 0.0, 0.43, 1, 0, 250, 1.25)]),
    'snap':  (OUT + 'snap.ogg',  [('string_snap_khenshom_537084.mp3', 15.62, 16.10, 1, 0, 150, 1)]),
    # ---- SMOKER: the smoke, the bank, the chain swung, the censer struck, the smoke put out ----
    'puff':  (OUT + 'puff.ogg',  [('steam_hiss_wubitog_234782.mp3', 0.0, 1.45, 1, 0, 200, 1)]),
    'bank':  (OUT + 'bank.ogg',  [('steam_hiss_craigsmith_438641.mp3', 5.00, 7.60, 1, 0, 150, 0.9)]),
    'chain1': (OUT + 'chain1.ogg', [('chain_rattle_nireesa_871608.mp3', 3.30, 4.05, 1, 0, 300, 1)]),
    'chain2': (OUT + 'chain2.ogg', [('chain_rustle_mafon2_347820.mp3', 0.0, 0.62, 1, 0, 250, 1)]),
    'clank': (OUT + 'clank.ogg', [('chain_setdown_99021905683_571330.mp3', 0.0, 0.60, 1, 0, 120, 1)]),
    'douse': (OUT + 'douse.ogg', [('steam_hiss_wubitog_234782.mp3', 0.55, 1.45, 1, 0, 150, 0.72),
                                  ('chain_setdown_99021905683_571330.mp3', 0.0, 0.4, 0.5, 0, 120, 0.85)]),
}


def load(name, start, end, hp, rate):
    af = 'highpass=f=%d' % hp
    if rate != 1:
        af += ',asetrate=%d,aresample=%d' % (int(SR * rate), SR)
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-ss', str(start), '-t', str(end - start),
                                   '-i', str(SRC / name), '-vn', '-af', af, '-ac', '1', '-ar', str(SR),
                                   '-f', 'f32le', '-'])
    return np.frombuffer(raw, dtype='<f4').copy()


report = {}
for cue, (out, layers) in CUTS.items():
    parts = []
    for (name, start, end, gain, delay, hp, rate) in layers:
        a = load(name, start, end, hp, rate)
        if float(np.max(np.abs(a))) < 0.003:
            raise ValueError('%s: %s carries no signal at %.2f-%.2f' % (cue, name, start, end))
        a = a / float(np.max(np.abs(a))) * gain
        parts.append((int(delay * SR), a))
    n = max(d + len(a) for d, a in parts)
    mix = np.zeros(n, dtype=np.float32)
    for d, a in parts:
        mix[d:d + len(a)] += a
    mix *= 0.89 / float(np.max(np.abs(mix)))
    # A TAKE WITH A SHARP PEAK AND A THIN BODY (a squelch, a chain's clink, a scurry) is lifted by a
    # soft limiter until its loudest tenth of a second carries LOUD: heard over the score on a phone
    # at a level under clipping (tests/hum-foes.cjs J). The recording is compressed, not replaced.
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
    report[cue] = dict(out=out, layers=[l[0] for l in layers], seconds=round(len(mix) / SR, 3), loudest_100ms_rms=round(loud, 3))
(SRC / 'cuts.json').write_text(json.dumps(report, indent=1) + '\n')
print(json.dumps(report, indent=1))
