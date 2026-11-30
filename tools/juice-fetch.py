"""THE JUICE'S RECORDINGS, FETCHED AND ARCHIVED UNCHANGED (owner, 2026-11-30: "I need juice to be in
the game for all kingdoms and enemies").

Every row here was chosen on Freesound with the CC0 filter on, and its licence was then read on the
sound's OWN page (the licence link http://creativecommons.org/publicdomain/zero/1.0/), title, author,
duration and tags copied off that page. The file kept is the public HQ preview MP3 (128 kbps): the
originals need a login. The preview's address carries the uploader's number, read off the page (their
avatar) or the sound's embed player. Nothing is edited here: tools/juice-audio.py cuts the takes.

    python3 -I tools/juice-fetch.py          (from the repo root; skips files already archived)

writes assets/source/audio/juice/*.mp3 and assets/source/audio/juice/SOURCES.json.
Judgements are from title, tags, description and a loudness/envelope check, not listening.
"""
import json
import time
import urllib.request
from pathlib import Path

OUT = Path('assets/source/audio/juice')
CC0 = 'Creative Commons 0 (CC0 1.0), per page licence link http://creativecommons.org/publicdomain/zero/1.0/'
# file, id, uploader no., author, title (as on its page), duration on its page, tags, what it is used for
ROWS = [
    ('glass_neon_shatter_kyles_453499.mp3', 453499, 612689, 'kyles', 'neon tube smash explode shatter glass debris.flac', '0:04.863',
     'debris explode glass neon shatter smash tube', 'crystal and glass bodies: hits, the break (prism, lens, lattice)'),
    ('icicles_breaking_augustsandberg_677717.mp3', 677717, 1934171, 'AugustSandberg', 'Breaking icicles 3', '0:13.111',
     'break breaking crack crash crush ice icicle shatter smash', 'ice: the rime coil and GLACIERE struck and broken'),
    ('ice_crackles_wigglesworth_838106.mp3', 838106, 6775466, 'Wigglesworth', 'Ice crackles under pressure', '0:02.359',
     'crackle creak crush ice pressure', "GLACIERE's wind-up; the rime coil's hit"),
    ('nut_shells_breaking_craigsmith_481915.mp3', 481915, 2524442, 'craigsmith', 'R21-39-Nut Shells Breaking.wav', '1:47.438',
     'Cracks Foley Nuts', 'chitin: the hive and the spiders struck and broken'),
    ('egg_shell_crunching_greenlinker_757512.mp3', 757512, 6812548, 'greenlinker', 'Egg shell crunching', '0:26.650',
     'crack crunch crunchy crush egg eggshell', 'chitin: a shell crushed (the spiders, the hive)'),
    ('slug_splat_breviceps_447929.mp3', 447929, 9159316, 'Breviceps', 'Step on a slug (Splat!) 1', '0:01.350',
     'boots gross mud ooze slime slug splat squish wet', 'ichor: the nest struck; her step on the nest'),
    ('mud_splat_breviceps_445109.mp3', 445109, 9159316, 'Breviceps', 'Mud Splat', '0:00.363',
     'clay gross mud ooze slime splat splatter squish wet', 'ichor: the nest burst'),
    ('muddy_boots_breviceps_447928.mp3', 447928, 9159316, 'Breviceps', 'Muddy Boots', '0:00.694',
     'boots gross mud muddy ooze slime splat squish wet', 'her landing and dash on the nest'),
    ('combust_grimgrum_412558.mp3', 412558, 6031117, 'GrimGrum', 'Combust.wav', '0:02.972',
     'Fire Flame Whoosh', 'slag and embers: a foundry body bursts'),
    ('embers_sizzle_bassimat_870180.mp3', 870180, 15636277, 'bassimat', 'Water Poured onto a Burning Fireplace - Hissing Steam and Sizzling Embers', '0:15.401',
     'burning crackling embers fire hiss hot sizzling steam', 'slag: a blow on hot slag hisses'),
    ('rocks_crumbling_allanz10d_155934.mp3', 155934, 2425857, 'ALLANZ10D', 'Rocks Crumbling from room or cave', '0:38.645',
     'rocks rocks-crumble cave crack', 'slag and rock: a body crumbles'),
    ('scrap_metal_crash_samsterbirdies_587443.mp3', 587443, 5487341, 'SamsterBirdies', 'Scrap metal dropping / crashing', '0:17.693',
     'armor break crash destroy drop impact metal scrap', 'metal: a machine comes apart'),
    ('welding_bursts_ivolipa_385993.mp3', 385993, 3474310, 'ivolipa', 'Welding_1_short_bursts.wav', '0:16.242',
     'electric electrode metal spark weld welding', "the breaker (surge): its sparks, struck and shorted out"),
    ('snow_crunch_jrwentertainment_614137.mp3', 614137, 11322941, 'JRWEntertainment', 'Snow Footsteps Crunch 1 Mono.wav', '0:16.187',
     'Footsteps Ice Snow Walking Foley', 'her landing and dash on ice and snow'),
    ('sand_steps_felixblume_705743.mp3', 705743, 1661766, 'felix.blume', 'Footsteps wearing sneakers and jeans walking on dry sand in the desert', '4:58.115',
     'desert dry footsteps sand steps walking', 'her steps and landing on sand'),
    ('grass_steps_chloepieterse_764531.mp3', 764531, 15688677, 'ChloePieterse', 'Footsteps on grass', '0:15.259',
     'foot footsteps grass step walk', 'her landing on grass'),
    ('grass_gravel_scuff_danilosfx_672743.mp3', 672743, 1357949, 'DaniloSFX', 'Footsteps and Scuffing Grass and Gravel', '0:22.079',
     'footsteps grass gravel scuff scuffing', 'her dash scuffing grass'),
    ('metal_steps_ienba_834029.mp3', 834029, 9616576, 'IENBA', 'Footsteps On Metal', '0:05.414',
     'footsteps grate iron metal step', 'her landing and dash on a metal deck'),
    ('gravel_jump_land_deqsterslab_819656.mp3', 819656, 189858, 'DeqstersLab', 'Human jumping down to gravel w/ impact', '0:02.004',
     'gravel impact jump land pebbles scrape slide thud', 'her landing and dash on rock and slag'),
    ('tape_peel_jarebear1223_618541.mp3', 618541, 11526892, 'Jarebear1223', 'Peeling and Ripping Off Tape', '0:04.160',
     'peel rip tape', 'her feet on silk: sticky, peeling'),
    ('lion_mad_brazilio123_663856.mp3', 663856, 14509684, 'Brazilio123', 'lion_mad.wav', '0:17.728',
     'growl lion monster', "NULLFANG's wind-up (a slowed bear growl, per its page)"),
    ('hawk_denalwa_582183.mp3', 582183, 723384, 'denalwa', 'hawk.wav', '1:06.742',
     'field-recording hawk screech', "TALONHOST's wind-up"),
    ('bonsho_bell_vurca_397352.mp3', 397352, 3200265, 'Vurca', 'Montbell (Bonsho) von Japan', '0:29.489',
     'bell bong clang gong hit iron metal ring strike', "FURNACE CHOIR's wind-up; CHIME's break"),
    ('wine_glass_rub_animusic_198403.mp3', 198403, 3008343, 'ani_music', 'ANI - Wine glass - Rubbing 1a', '0:03.149',
     'glass rim ring rub wine-glass', "PRISM's wind-up"),
    ('slime_monster_qubodup_200279.mp3', 200279, 71257, 'qubodup', 'Icky Worm Slime Monster', '1:01.039',
     'creature growl monster slime slimy squish', "MOTHER's wind-up; the nest's bodies"),
]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    files = []
    for (fn, sid, uid, author, title, dur, tags, use) in ROWS:
        page = 'https://freesound.org/s/%d/' % sid
        dl = 'https://cdn.freesound.org/previews/%d/%d_%d-hq.mp3' % (sid // 1000, sid, uid) if uid else None
        p = OUT / fn
        if not p.exists():
            if not dl:
                print('skip (no preview address):', fn)
                continue
            data = None
            for attempt in range(4):           # the CDN refuses a burst now and then: wait and ask again
                try:
                    data = urllib.request.urlopen(dl, timeout=40).read()
                    break
                except Exception as e:
                    print('  retry', fn, e)
                    time.sleep(10 * (attempt + 1))
            if data is None:
                print('FAILED', fn)
                continue
            p.write_bytes(data)
            time.sleep(2)
        files.append(dict(file=fn, used_for=use, title=title, author=author, page=page, download=dl,
                          licence=CC0, duration_on_page=dur, tags=tags.split()))
        print('ok', fn, p.stat().st_size)
    note = ("THE JUICE (owner, 2026-11-30): every body's own hit, fall and wind-up, and her feet on every dry "
            "surface. All Freesound files are the public HQ preview MP3s (128 kbps), not the originals (those need "
            "a login), archived unchanged. Every licence was read on the sound's own page (licence link "
            "http://creativecommons.org/publicdomain/zero/1.0/). Fetched by tools/juice-fetch.py, cut by "
            "tools/juice-audio.py (cuts.json). The cuts also use recordings already archived: assets/source/audio/"
            "hum (squelches, sand, cockroach), assets/source/audio/fight (gravel steps, rock jump, cloth, yelps, "
            "metal scratch) and the Kenney impact takes (assets/sfx/hits).")
    (OUT / 'SOURCES.json').write_text(json.dumps(dict(note=note, files=files), indent=1) + '\n')


if __name__ == '__main__':
    main()
