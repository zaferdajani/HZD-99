"""THE JUICE, CUT: every body's own hit and fall, every guardian's own wind-up, her feet on every dry
surface (owner, 2026-11-30: "I need juice to be in the game for all kingdoms and enemies").

The ledger's row: "An enemy is HEARD over the score, on a phone, as a real animal or a real material --
recorded, never oscillators, never the same hit twice". Every take here is cut from a CC0 recording
archived unchanged with its page and licence: assets/source/audio/juice/ (tools/juice-fetch.py,
SOURCES.json), and the swamp's, hive's and fight's archives where a recording there already says it
(the squelches, the sand, the yelping dog, the cats, the gravel steps, the rock jump, the cloth, the
plate scratch, the heavy body fall). Materials: struck and shattered GLASS (a neon tube), ICE (icicles,
ice under pressure), CHITIN (nut shells, egg shells), the nest's ICHOR (slug, mud, slime), SLAG (fire
combusting, embers sizzling, rock crumbling), METAL (scrap crashing, a welder's sparks), a struck BELL.

Each take is faded in 4 ms and out over its tail, brought up to LOUD by a soft limiter where its body is
thin (a phone speaker hears the body, not the peak), high-passed so it says something above 400 Hz, and
its loudest tenth of a second is written to cuts.json -- js/juice.js sets the level each take is played
at from that number (JUICE_RMS), so a take is never trusted at the level typed. Run from the repo root:

    python3 -I tools/juice-audio.py

then node tools/aactier.cjs (the AAC copies) and node build.cjs.
"""
import json
import subprocess
from pathlib import Path
import numpy as np

J = Path('assets/source/audio/juice')
FT = Path('assets/source/audio/fight')
HM = Path('assets/source/audio/hum')
OUT = 'assets/sfx/juice/'
SR = 44100
LOUD = 0.16

GLASS = J / 'glass_neon_shatter_kyles_453499.mp3'
ICE = J / 'icicles_breaking_augustsandberg_677717.mp3'
CRK = J / 'ice_crackles_wigglesworth_838106.mp3'
NUT = J / 'nut_shells_breaking_craigsmith_481915.mp3'
EGG = J / 'egg_shell_crunching_greenlinker_757512.mp3'
SLUG = J / 'slug_splat_breviceps_447929.mp3'
MUD = J / 'mud_splat_breviceps_445109.mp3'
BOOTS = J / 'muddy_boots_breviceps_447928.mp3'
COMB = J / 'combust_grimgrum_412558.mp3'
SIZZ = J / 'embers_sizzle_bassimat_870180.mp3'
ROCK = J / 'rocks_crumbling_allanz10d_155934.mp3'
SCRAP = J / 'scrap_metal_crash_samsterbirdies_587443.mp3'
WELD = J / 'welding_bursts_ivolipa_385993.mp3'
SNOW = J / 'snow_crunch_jrwentertainment_614137.mp3'
SAND = J / 'sand_steps_felixblume_705743.mp3'
GRASS = J / 'grass_steps_chloepieterse_764531.mp3'
SCUFF = J / 'grass_gravel_scuff_danilosfx_672743.mp3'
METAL = J / 'metal_steps_ienba_834029.mp3'
GRAVEL = J / 'gravel_jump_land_deqsterslab_819656.mp3'
TAPE = J / 'tape_peel_jarebear1223_618541.mp3'
LION = J / 'lion_mad_brazilio123_663856.mp3'
HAWK = J / 'hawk_denalwa_582183.mp3'
BELL = J / 'bonsho_bell_vurca_397352.mp3'
RUB = J / 'wine_glass_rub_animusic_198403.mp3'
SLIME = J / 'slime_monster_qubodup_200279.mp3'
YELP = FT / 'dog_yelping_unfa_160478.mp3'
CLOTH = FT / 'cloth_rustle_brandondelehoy_494797.mp3'
SCRATCH = FT / 'metal_plate_scratch_ridderick_707638.mp3'
STEPS = FT / 'heavy_steps_gravel_ilmotografo_679108.mp3'
BOOTROCK = FT / 'boots_rock_jump_noxsound_558477.mp3'
FALL = FT / 'body_fall_heavy_dirt_leonelmail_504626.mp3'
SQ1 = HM / 'squelch_quantumfellow_734836.mp3'
SQ2 = HM / 'squelch_sounddesignforyou_649982.mp3'
SDIG = HM / 'sand_dig_digpro120_859916.mp3'
SHAND = HM / 'sand_hands_schneidi67_662864.mp3'
ROACH = HM / 'cockroach_scurry_thabzmalik_767054.mp3'

# cue -> [layer, ...]; a layer is (source, start s, end s, gain, delay s, highpass Hz, rate, lowpass Hz)
CUTS = {
    # ---- GLASS AND CRYSTAL: a neon tube smashed ----
    'jg_hit0': [(GLASS, 1.03, 1.30, 1, 0, 300, 1.18, 0)],
    'jg_hit1': [(GLASS, 1.53, 1.86, 1, 0, 300, 1.3, 0)],
    'jg_shat0': [(GLASS, 1.02, 1.80, 1, 0, 140, 1.0, 0)],
    'jg_shat1': [(GLASS, 1.29, 1.95, 1, 0, 160, 0.9, 0), (GLASS, 1.03, 1.25, 0.5, 0.0, 300, 1.4, 0)],
    # ---- ICE: icicles breaking, ice cracking under load ----
    'ji_ice0': [(ICE, 10.10, 10.50, 1, 0, 250, 1.0, 0)],
    'ji_ice1': [(ICE, 8.66, 9.05, 1, 0, 250, 1.05, 0)],
    'ji_ice2': [(ICE, 8.02, 8.42, 1, 0, 250, 1.1, 0)],
    'ji_ice3': [(ICE, 7.48, 7.92, 1, 0, 250, 0.95, 0)],
    'ji_crk0': [(CRK, 1.38, 1.72, 1, 0, 300, 1.0, 0)],
    'ji_crk1': [(CRK, 1.74, 2.30, 1, 0, 300, 1.08, 0)],
    'ji_shat0': [(ICE, 10.08, 10.90, 1, 0, 160, 0.92, 0), (ICE, 8.66, 9.10, 0.7, 0.07, 200, 1.0, 0)],
    'ji_shat1': [(ICE, 7.46, 8.40, 1, 0, 160, 0.88, 0), (CRK, 1.74, 2.30, 0.6, 0.0, 300, 0.9, 0)],
    # ---- CHITIN: shells cracking ----
    'jc_nut0': [(NUT, 0.00, 0.34, 1, 0, 300, 1.0, 0)],
    'jc_nut1': [(NUT, 14.72, 15.06, 1, 0, 300, 1.08, 0)],
    'jc_nut2': [(NUT, 21.52, 21.86, 1, 0, 300, 0.95, 0)],
    'jc_nut3': [(NUT, 27.70, 28.04, 1, 0, 300, 1.12, 0)],
    'jc_nut4': [(NUT, 39.28, 39.62, 1, 0, 300, 0.9, 0)],
    'jc_nut5': [(NUT, 50.30, 50.64, 1, 0, 300, 1.04, 0)],
    'jc_egg0': [(EGG, 1.74, 2.20, 1, 0, 250, 1.0, 0)],
    'jc_egg1': [(EGG, 2.68, 3.20, 1, 0, 250, 0.94, 0)],
    'jc_egg2': [(EGG, 15.74, 16.30, 1, 0, 250, 1.06, 0)],
    'jc_brk0': [(NUT, 45.48, 46.20, 1, 0, 200, 0.92, 0), (EGG, 2.68, 3.20, 0.8, 0.05, 250, 0.9, 0)],
    'jc_brk1': [(EGG, 15.74, 16.90, 1, 0, 200, 0.9, 0), (NUT, 41.20, 41.80, 0.8, 0.02, 250, 0.95, 0)],
    'jc_brk2': [(NUT, 23.42, 24.10, 1, 0, 200, 0.85, 0), (ROACH, 0.0, 0.5, 0.5, 0.08, 400, 1.0, 0)],
    # ---- ICHOR: the nest's flesh ----
    'jo_slug': [(SLUG, 0.06, 0.70, 1, 0, 200, 1.0, 0)],
    'jo_mud': [(MUD, 0.0, 0.36, 1, 0, 200, 0.92, 0)],
    'jo_sq0': [(SQ1, 0.30, 0.57, 1, 0, 200, 0.95, 0)],
    'jo_sq1': [(SQ2, 0.22, 0.75, 1, 0, 200, 1.0, 0)],
    'jo_slime0': [(SLIME, 8.54, 9.10, 1, 0, 200, 1.0, 0)],
    'jo_slime1': [(SLIME, 9.86, 10.40, 1, 0, 200, 0.95, 0)],
    'jo_burst0': [(MUD, 0.0, 0.36, 1, 0, 150, 0.8, 0), (SLUG, 0.06, 0.9, 0.9, 0.05, 150, 0.85, 0)],
    'jo_burst1': [(SLIME, 4.14, 4.90, 1, 0, 150, 0.85, 0), (MUD, 0.0, 0.36, 0.8, 0.12, 150, 0.9, 0)],
    # ---- SLAG AND EMBERS ----
    'js_sizz0': [(SIZZ, 0.26, 0.70, 1, 0, 400, 1.0, 0), (ROCK, 3.44, 3.70, 0.6, 0, 200, 1.1, 0)],
    'js_sizz1': [(SIZZ, 1.92, 2.40, 1, 0, 400, 1.0, 0), (ROCK, 5.24, 5.50, 0.6, 0, 200, 1.1, 0)],
    'js_rock0': [(ROCK, 3.44, 3.80, 1, 0, 200, 1.0, 0)],
    'js_rock1': [(ROCK, 5.24, 5.62, 1, 0, 200, 1.05, 0)],
    'js_rock2': [(ROCK, 8.38, 8.80, 1, 0, 200, 0.95, 0)],
    'js_brk0': [(COMB, 0.34, 1.60, 1, 0, 150, 1.0, 0), (ROCK, 5.00, 6.00, 0.8, 0.04, 150, 1.0, 0)],
    'js_brk1': [(ROCK, 9.46, 10.40, 1, 0, 150, 0.95, 0), (SIZZ, 1.92, 2.60, 0.7, 0.05, 400, 1.0, 0)],
    'js_brk2': [(COMB, 0.34, 1.40, 1, 0, 150, 0.9, 0), (SIZZ, 0.26, 0.90, 0.8, 0.1, 400, 1.0, 0)],
    # ---- METAL: scrap crashing, a welder's sparks ----
    'jm_scrap0': [(SCRAP, 0.00, 0.78, 1, 0, 150, 1.0, 0)],
    'jm_scrap1': [(SCRAP, 2.48, 3.20, 1, 0, 150, 1.0, 0)],
    'jm_scrap2': [(SCRAP, 3.28, 4.00, 1, 0, 150, 1.0, 0)],
    'jm_scrap3': [(SCRAP, 4.74, 5.40, 1, 0, 150, 1.05, 0)],
    'jm_scrap4': [(SCRAP, 7.94, 8.60, 1, 0, 150, 0.95, 0)],
    'jm_scrap5': [(SCRAP, 10.78, 11.40, 1, 0, 150, 1.0, 0)],
    'jm_scrap6': [(SCRAP, 12.46, 13.20, 1, 0, 150, 0.9, 0)],
    'jm_scrap7': [(SCRAP, 15.22, 15.90, 1, 0, 150, 1.0, 0)],
    'jm_weld0': [(WELD, 10.56, 10.90, 1, 0, 400, 1.0, 0)],
    'jm_weld1': [(WELD, 12.42, 12.76, 1, 0, 400, 1.0, 0)],
    'jm_weld2': [(WELD, 14.34, 14.70, 1, 0, 400, 1.05, 0)],
    'jm_short0': [(WELD, 10.56, 11.30, 1, 0, 300, 1.0, 0), (SCRAP, 0.00, 0.60, 0.6, 0.06, 150, 1.1, 0)],
    'jm_short1': [(WELD, 7.26, 8.00, 1, 0, 300, 1.0, 0), (SCRAP, 4.74, 5.30, 0.6, 0.05, 150, 1.1, 0)],
    # ---- A BELL, A ROBE, A WOLF ----
    'jb_bell': [(BELL, 0.28, 2.60, 1, 0, 120, 1.0, 0)],
    'jb_bellbrk': [(BELL, 0.28, 2.20, 1, 0, 120, 1.12, 0), (GLASS, 1.02, 1.80, 0.7, 0.03, 200, 0.85, 0)],
    'jx_robe0': [(CLOTH, 0.0, 0.33, 1, 0, 150, 0.9, 0), (FALL, 0.38, 0.95, 0.8, 0.08, 120, 1.0, 0)],
    'jx_robe1': [(CLOTH, 0.0, 0.33, 1, 0, 150, 0.8, 0), (FALL, 1.10, 1.55, 0.8, 0.06, 120, 1.0, 0)],
    'jx_cloth': [(CLOTH, 0.0, 0.33, 1, 0, 200, 1.1, 0)],
    'al_yelp2': [(YELP, 7.74, 8.60, 1, 0, 320, 1.0, 0)],
    'al_fall': [(FALL, 0.36, 1.00, 1, 0, 150, 1.0, 0)],
    # ---- THE GUARDIANS' WIND-UPS (played rising: the climb says how long is left) ----
    'fz_tlion': [(LION, 0.22, 1.20, 1, 0, 200, 1.0, 0)],
    'fz_thawk': [(HAWK, 19.55, 20.40, 1, 0, 600, 1.0, 0)],
    'fz_tbell': [(BELL, 0.28, 1.85, 1, 0, 150, 1.0, 0)],
    # (a frost ring under the icicles cracking: a warning must CLIMB, and ice cracking alone has no pitch to climb)
    'fz_tice': [(RUB, 2.00, 2.90, 1, 0, 400, 1.15, 0), (ICE, 10.10, 10.45, 0.8, 0, 400, 1.0, 0), (ICE, 3.44, 3.90, 0.6, 0.3, 400, 1.1, 0)],
    'fz_tglass': [(RUB, 0.70, 1.80, 1, 0, 300, 1.0, 0)],
    'fz_tslime': [(SLIME, 4.14, 4.90, 1, 0, 250, 1.0, 0)],
    # ---- HER FEET, BY SURFACE: a step, a landing, a dash's scuff ----
    'jf_grass_land': [(GRASS, 11.50, 11.95, 1, 0, 120, 1.0, 0), (SCUFF, 10.06, 10.40, 0.6, 0.0, 150, 1.0, 0)],
    'jf_grass_dash': [(SCUFF, 13.66, 14.40, 1, 0, 150, 1.1, 0)],
    'jf_metal_land': [(METAL, 1.08, 1.50, 1, 0, 120, 0.85, 0)],
    'jf_metal_dash': [(SCRATCH, 0.36, 0.90, 1, 0, 300, 1.2, 0)],
    'jf_rock_land': [(BOOTROCK, 0.42, 0.80, 1, 0, 90, 1.0, 0)],
    'jf_rock_dash': [(GRAVEL, 0.60, 1.50, 1, 0, 200, 1.15, 0)],
    'jf_slag_step1': [(STEPS, 0.04, 0.40, 1, 0, 80, 0.95, 0)],
    'jf_slag_step2': [(STEPS, 2.04, 2.40, 1, 0, 80, 0.95, 0)],
    'jf_slag_land': [(GRAVEL, 0.32, 1.10, 1, 0, 120, 0.95, 0), (SIZZ, 0.26, 0.60, 0.35, 0.05, 500, 1.0, 0)],
    'jf_slag_dash': [(STEPS, 3.84, 4.40, 1, 0, 120, 1.15, 0), (SIZZ, 1.92, 2.30, 0.35, 0.03, 500, 1.0, 0)],
    'jf_ice_land': [(SNOW, 5.26, 5.70, 1, 0, 150, 1.0, 0)],
    'jf_ice_dash': [(SNOW, 13.90, 14.62, 1, 0, 200, 1.2, 0)],
    'jf_org_land': [(BOOTS, 0.44, 0.69, 1, 0, 120, 0.9, 0), (SQ2, 0.22, 0.75, 0.6, 0.02, 150, 0.9, 0)],
    'jf_org_dash': [(SLUG, 0.06, 0.60, 1, 0, 200, 1.25, 0)],
    'jf_silk_step1': [(TAPE, 1.18, 1.50, 1, 0, 250, 1.1, 0)],
    'jf_silk_step2': [(TAPE, 1.76, 2.10, 1, 0, 250, 1.15, 0)],
    'jf_silk_land': [(TAPE, 2.92, 3.50, 1, 0, 200, 0.9, 0)],
    'jf_silk_dash': [(TAPE, 1.18, 2.20, 1, 0, 250, 1.35, 0)],
    'jf_sand_step1': [(SAND, 19.12, 19.45, 1, 0, 120, 1.0, 0)],
    'jf_sand_step2': [(SAND, 37.04, 37.37, 1, 0, 120, 1.0, 0)],
    'jf_sand_land': [(SAND, 51.42, 51.85, 1, 0, 100, 0.95, 0), (SDIG, 7.90, 8.30, 0.6, 0.02, 150, 1.0, 0)],
    'jf_sand_dash': [(SHAND, 21.76, 22.60, 1, 0, 150, 1.2, 0)],
}
# the takes already in the game that the juice plays too: measured here, played at the measured level
MEASURE = {('hk_' + p.stem): str(p) for p in sorted(Path('assets/sfx/hits').glob('*.ogg'))}
MEASURE.update({'al_yelp': 'assets/sfx/alpha/yelp.ogg', 'ct_hiss1': 'assets/sfx/cat/hiss1.ogg', 'ct_hiss2': 'assets/sfx/cat/hiss2.ogg',
                'hz_land': 'assets/sfx/hz_land.ogg', 'hz_dash': 'assets/sfx/hz_dash.ogg'})


def load(src, start, end, hp, rate, lp):
    af = 'highpass=f=%d' % hp
    if lp:
        af += ',lowpass=f=%d' % lp
    if rate != 1:
        af += ',asetrate=%d,aresample=%d' % (int(SR * rate), SR)
    args = ['ffmpeg', '-v', 'error']
    if end is not None:
        args += ['-ss', str(start), '-t', str(end - start)]
    raw = subprocess.check_output(args + ['-i', str(src), '-vn', '-af', af, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'])
    return np.frombuffer(raw, dtype='<f4').copy()


W = int(0.1 * SR)


def loudest(a):
    return max(float(np.sqrt(np.mean(a[i:i + W] ** 2))) for i in range(0, max(1, len(a) - W), W // 2))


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
    rel = min(len(mix) - att, int(min(0.12, 0.25 * len(mix) / SR) * SR))
    mix[:att] *= np.linspace(0, 1, att)
    mix[-rel:] *= np.linspace(1, 0, rel) ** 2
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-',
                    '-c:a', 'libvorbis', '-q:a', '5', '-map_metadata', '-1', out], input=mix.tobytes(), check=True)
    report[cue] = dict(out=out, layers=['%s %.2f-%.2f x%.2f' % (l[0], l[1], l[2], l[6]) for l in layers],
                       seconds=round(len(mix) / SR, 3), loudest_100ms_rms=round(loudest(mix), 3))
measured = {k: round(loudest(load(v, 0, None, 20, 1, 0)), 3) for k, v in MEASURE.items()}
(J / 'cuts.json').write_text(json.dumps(dict(cuts=report, measured=measured), indent=1) + '\n')
rms = {k: v['loudest_100ms_rms'] for k, v in report.items()}
rms.update(measured)
print('const JUICE_RMS = ' + json.dumps(rms, separators=(', ', ': ')).replace('"', '') + ';')
