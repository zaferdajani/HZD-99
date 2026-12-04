"""THE WAKE ROOM'S SOUNDS: recordings, fetched, archived unchanged, then cut (owner, 2026-12-03: "a light
bulb in the room breaks ... we HEAR the machine starting up"; the ledger: real recordings, never
oscillators). Every row was chosen on Freesound with the CC0 filter on and its licence read on the sound's
own page (licence link http://creativecommons.org/publicdomain/zero/1.0/). The file kept is the public HQ
preview MP3 (the originals need a login). The cuts below are the only edit; js/wakeroom.js plays them.

    python3 -I tools/wake-audio.py            (from the repo root; skips files already archived)

writes assets/source/audio/wake/*.mp3 + SOURCES.json, and assets/sfx/wake/wk_*.ogg
"""
import json, subprocess, time, urllib.request
from pathlib import Path

SRC = Path('assets/source/audio/wake')
OUT = Path('assets/sfx/wake')
CC0 = 'Creative Commons 0 (CC0 1.0), per page licence link http://creativecommons.org/publicdomain/zero/1.0/'
# file, id, uploader no., author, title (as on its page), duration, what it is used for
ROWS = [
    ('bulb_break_rauten02_167695.mp3', 167695, 2799430, 'R_Auten02', 'Light Bulb - Round Halogen - Breaking.wav', '0:04.128', 'the bulb over the Cradle breaks'),
    ('electric_arc_harrisonlace_871766.mp3', 871766, 9839964, 'harrisonlace', 'ELECArc_Sparking Electricity Bed', '0:10.714', 'the surge running down the wire into the chair'),
    ('mech_powerup_breviceps_557593.mp3', 557593, 9159316, 'Breviceps', 'Mech Power-up', '0:03.485', 'the Cradle starting up, its gauge filling'),
    ('cat_trill_catphony_850104.mp3', 850104, 18444603, 'CatPhony', 'Cat trills shortly (calm/quiet)', '0:00.997', 'her: a small wondering trill as she looks round'),
    ('cat_trill_mbpl_668825.mp3', 668825, 14585550, 'MBPL', 'Cat trill 4', '0:00.860', 'her: a trill as her eyes come on'),
    ('kitten_mew_xxtamisxx_735643.mp3', 735643, 15456922, 'XxTamisxx', 'Kitten mewing / young baby cat meowing', '0:08.209', 'her: the startled mew at the spark of the plug'),
    # (2026-12-04, the owner: "there are no wires to unplug from ... make a sound of unplugging and removing cables")
    ('jack_pull_qubodup_163304.mp3', 163304, 71257, 'qubodup', 'Pulling the JACK Cable Plug', '0:24.268', 'her: the cable pulled out of the back of her head'),
    ('cable_unplug_lyd4tuna_453262.mp3', 453262, 9126187, 'lyd4tuna', 'cable noise unplug plug back in.wav', '0:10.608', 'the cables coming free of her and dropping against the Cradle'),
]
# take, source file, start s, length s, ffmpeg filter (gain, fades; her voice a touch higher and with the
# hall's short echo, as docs/WAKE_ROOM.md asks: a small machine in a big empty room)
HALL = 'aecho=0.8:0.5:60|120:0.25|0.12'
CUTS = [
    ('wk_bulb', 'bulb_break_rauten02_167695.mp3', None, 1.6, 'afade=t=out:st=1.2:d=0.4'),
    ('wk_arc', 'electric_arc_harrisonlace_871766.mp3', None, 1.5, 'afade=t=in:d=0.03,afade=t=out:st=1.1:d=0.4'),
    ('wk_power', 'mech_powerup_breviceps_557593.mp3', None, 3.2, 'afade=t=out:st=2.8:d=0.4'),
    ('wk_trill', 'cat_trill_catphony_850104.mp3', None, 1.0, 'aresample=48000,asetrate=48000*1.12,aresample=44100,' + HALL + ',afade=t=out:st=0.85:d=0.15'),
    ('wk_eyes', 'cat_trill_mbpl_668825.mp3', None, 0.9, 'aresample=48000,asetrate=48000*1.08,aresample=44100,' + HALL + ',afade=t=out:st=0.75:d=0.15'),
    ('wk_mew', 'kitten_mew_xxtamisxx_735643.mp3', None, 0.75, 'aresample=48000,asetrate=48000*1.1,aresample=44100,' + HALL + ',afade=t=out:st=0.6:d=0.15'),
    ('wk_unplug', 'jack_pull_qubodup_163304.mp3', 9.6, 0.7, 'afade=t=in:d=0.01,afade=t=out:st=0.5:d=0.2'),
    ('wk_cables', 'cable_unplug_lyd4tuna_453262.mp3', 1.25, 0.8, 'afade=t=in:d=0.01,afade=t=out:st=0.55:d=0.25'),
]


def onset(path):
    """the first moment the recording is clearly sounding (-30 dB under its peak), read off the samples"""
    import numpy as np
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', '48000', '-f', 's16le', '-'], capture_output=True).stdout
    a = np.frombuffer(raw, dtype=np.int16).astype(float)
    env = np.abs(a)
    thr = env.max() * 0.0316
    i = int(np.argmax(env > thr))
    return max(0.0, i / 48000 - 0.02)


def main():
    SRC.mkdir(parents=True, exist_ok=True); OUT.mkdir(parents=True, exist_ok=True)
    files = []
    for (fn, sid, uid, author, title, dur, use) in ROWS:
        page = 'https://freesound.org/s/%d/' % sid
        dl = 'https://cdn.freesound.org/previews/%d/%d_%d-hq.mp3' % (sid // 1000, sid, uid)
        p = SRC / fn
        if not p.exists():
            for attempt in range(4):
                try:
                    p.write_bytes(urllib.request.urlopen(dl, timeout=40).read()); break
                except Exception as e:
                    print('  retry', fn, e); time.sleep(8 * (attempt + 1))
            time.sleep(1)
        files.append(dict(file=fn, used_for=use, title=title, author=author, page=page, download=dl, licence=CC0, duration_on_page=dur))
        print('ok', fn, p.stat().st_size)
    (SRC / 'SOURCES.json').write_text(json.dumps(dict(note='THE WAKE ROOM (2026-12-03): Freesound HQ preview MP3s, archived unchanged; cut by tools/wake-audio.py.', files=files), indent=1) + '\n')
    cuts = {}
    for (take, fn, st, ln, flt) in CUTS:
        s = onset(SRC / fn) if st is None else st
        out = OUT / (take + '.ogg')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '%.3f' % s, '-t', '%.3f' % ln, '-i', str(SRC / fn), '-ac', '1', '-ar', '44100',
                        '-af', flt + ',loudnorm=I=-18:TP=-2:LRA=11', '-c:a', 'libvorbis', '-q:a', '4', str(out)], check=True)
        cuts[take] = dict(source=fn, start=round(s, 3), length=ln, filter=flt)
        print('cut', out, out.stat().st_size)
    (SRC / 'cuts.json').write_text(json.dumps(cuts, indent=1) + '\n')


if __name__ == '__main__':
    main()
