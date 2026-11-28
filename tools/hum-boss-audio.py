"""THE HUM IS HEARD AS REAL INSECTS AND REAL MATERIAL (owner, 2026-11-28; the ledger: "an enemy is
HEARD over the score, on a phone, as a real animal or a real material — recorded, never oscillators").

Cuts the voices of WAXWARD (the guard bee), WIDOWLOOM (the black widow) and VENOMSPIRE (the scorpion
sage), and the webs' silk, out of CC0 1.0 field and foley recordings on Freesound, archived unchanged
(the public HQ previews) in assets/source/audio/hum/ with SOURCES.json. The bite's teeth are the
swamp's archived jaw snap (assets/source/audio/swamp/). Every cue is one or more LAYERS of a
recording — never an oscillator — high-passed, faded in 4 ms and out over its tail, normalised to
-1 dBFS; the level each is heard at is set where it is played (js/hum-bosses.js HUM_VOICE). Real
insects where a recording of one exists: a honeybee and an angry colony, a wasp's wings and its
mandibles on wood, a Madagascar hissing cockroach (a real arthropod's hiss, for the spider and the
scorpion, pitched down for their size), a crayfish's claws and legs clicking out of water. Run from
the repo root:

    python3 tools/hum-boss-audio.py

then node tools/aactier.cjs (the AAC copies) and node build.cjs.
"""
import json
import subprocess
from pathlib import Path
import numpy as np

SRC = Path('assets/source/audio/hum')
SWAMP = Path('assets/source/audio/swamp')
SR = 44100
BEES = 'bees_aggressive_dlpcoasters_462867.mp3'
BEE = 'bee_close_felixblume_588533.mp3'
WINGS = 'wasp_wings_wakerone_398487.mp3'
CHEW = 'wasp_chew_trp_571097.mp3'
SNAP = 'band_snap_justinstroud_180149.mp3'
TWANG = 'band_twang_qvantor_882279.mp3'
LEATHER = 'leather_stress_noxsound_559079.mp3'
ROACH = 'roach_hisses_thekingofgeeks360_811205.mp3'
STEPS = 'spider_steps_cabusta9_443723.mp3'
CRAY = 'crayfish_click_felixblume_867031.mp3'
PICK = 'pick_rock_sadiquecat_855629.mp3'
DIG = 'sand_dig_digpro120_859916.mp3'
HANDS = 'sand_hands_schneidi67_662864.mp3'
JAW = SWAMP / 'jaw_snap_wigglesworth_830093.mp3'

# cue -> (out file, [layer, ...]); a layer is (source, start s, end s, gain, delay s, highpass Hz, rate)
CUTS = {
    # ---- WAXWARD, the guard bee ----
    'wx_buzz':  ('assets/sfx/hum/wx_buzz.ogg',  [(BEES, 0.05, 1.45, 1, 0, 120, 0.82)]),            # the ram: the colony's roar, a big bee's wings
    'wx_tell':  ('assets/sfx/hum/wx_tell.ogg',  [(BEES, 1.45, 2.45, 1, 0, 120, 0.78), (BEE, 30.0, 30.7, 0.5, 0.15, 150, 0.9)]),
    'wx_wing':  ('assets/sfx/hum/wx_wing.ogg',  [(WINGS, 0.12, 0.98, 1, 0, 120, 0.72)]),           # the wings thrown up: the lift, the buffet
    'wx_pass':  ('assets/sfx/hum/wx_pass.ogg',  [(BEE, 41.1, 42.0, 1, 0, 150, 0.85)]),
    'wx_wax':   ('assets/sfx/hum/wx_wax.ogg',   [(CHEW, 4.6, 5.9, 1, 0, 200, 0.9), (LEATHER, 0.8, 1.5, 0.7, 0.1, 150, 0.8)]),   # mandibles working the wax
    'wx_sting': ('assets/sfx/hum/wx_sting.ogg', [(BEES, 2.55, 3.0, 1, 0, 150, 1.2), (PICK, 4.22, 4.62, 0.55, 0.06, 200, 1.1)]),
    # ---- THE WEBS ----
    'web_snap':  ('assets/sfx/hum/web_snap.ogg',  [(SNAP, 10.70, 11.10, 1, 0, 200, 1.0)]),
    'web_twang': ('assets/sfx/hum/web_twang.ogg', [(TWANG, 0.0, 0.70, 1, 0, 150, 0.9)]),
    'web_creak': ('assets/sfx/hum/web_creak.ogg', [(LEATHER, 0.80, 1.45, 1, 0, 150, 0.9)]),
    # ---- WIDOWLOOM, the black widow ----
    'wd_hiss':  ('assets/sfx/hum/wd_hiss.ogg',  [(ROACH, 1.14, 1.68, 1, 0, 200, 0.82)]),
    'wd_hiss2': ('assets/sfx/hum/wd_hiss2.ogg', [(ROACH, 4.76, 5.32, 1, 0, 200, 0.78)]),
    'wd_steps': ('assets/sfx/hum/wd_steps.ogg', [(STEPS, 0.20, 0.75, 1, 0, 200, 0.9)]),
    'wd_bite':  ('assets/sfx/hum/wd_bite.ogg',  [(JAW, 0.0, 0.42, 1, 0, 150, 0.95), (ROACH, 2.36, 2.52, 0.6, 0.0, 200, 0.8)]),
    # ---- VENOMSPIRE, the scorpion ----
    'vs_click':  ('assets/sfx/hum/vs_click.ogg',  [(CRAY, 41.9, 42.5, 1, 0, 150, 0.8)]),
    'vs_click2': ('assets/sfx/hum/vs_click2.ogg', [(CRAY, 47.8, 48.4, 1, 0, 150, 0.8)]),
    'vs_hiss':   ('assets/sfx/hum/vs_hiss.ogg',   [(ROACH, 2.94, 3.40, 1, 0, 150, 0.66)]),
    'vs_break':  ('assets/sfx/hum/vs_break.ogg',  [(ROACH, 4.78, 5.30, 1, 0, 120, 0.6), (ROACH, 6.40, 6.74, 0.9, 0.5, 120, 0.6),
                                                   (ROACH, 8.46, 9.06, 1, 0.85, 120, 0.58)]),
    'vs_stab':   ('assets/sfx/hum/vs_stab.ogg',   [(PICK, 4.22, 4.72, 1, 0, 120, 0.85), (CRAY, 42.04, 42.30, 0.5, 0.0, 200, 0.9)]),
    'vs_dig':    ('assets/sfx/hum/vs_dig.ogg',    [(DIG, 7.85, 8.40, 1, 0, 100, 0.85), (HANDS, 21.75, 22.6, 0.8, 0.08, 100, 0.85)]),
    'vs_emerge': ('assets/sfx/hum/vs_emerge.ogg', [(HANDS, 21.75, 22.65, 1, 0, 90, 0.75), (PICK, 2.26, 2.60, 0.7, 0.04, 120, 0.8)]),
    'vs_sweep':  ('assets/sfx/hum/vs_sweep.ogg',  [(HANDS, 28.30, 29.0, 1, 0, 100, 0.9)]),
    'vs_step':   ('assets/sfx/hum/vs_step.ogg',   [(CRAY, 47.9, 48.12, 1, 0, 200, 0.75)]),
}


def load(name, start, end, hp, rate):
    path = name if isinstance(name, Path) else SRC / name
    af = 'highpass=f=%d' % hp
    if rate != 1:
        af += ',asetrate=%d,aresample=%d' % (int(SR * rate), SR)
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-ss', str(start), '-t', str(end - start),
                                   '-i', str(path), '-vn', '-af', af, '-ac', '1', '-ar', str(SR),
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
    att = min(len(mix), int(0.004 * SR))
    rel = min(len(mix) - att, int(min(0.08, 0.25 * len(mix) / SR) * SR))
    mix[:att] *= np.linspace(0, 1, att)
    mix[-rel:] *= np.linspace(1, 0, rel) ** 2
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-',
                    '-c:a', 'libvorbis', '-q:a', '5', '-map_metadata', '-1', out], input=mix.tobytes(), check=True)
    W = int(0.1 * SR)
    loud = max(float(np.sqrt(np.mean(mix[i:i + W] ** 2))) for i in range(0, max(1, len(mix) - W), W // 2))
    report[cue] = dict(out=out, layers=[str(l[0]) for l in layers], seconds=round(len(mix) / SR, 3), loudest_100ms_rms=round(loud, 3))
(SRC / 'cuts-bosses.json').write_text(json.dumps(report, indent=1) + '\n')
print(json.dumps(report, indent=1))
