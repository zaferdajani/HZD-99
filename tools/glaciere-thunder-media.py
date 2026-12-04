"""Derive runtime strips and recorded cues from the unchanged Thunderbolt masters."""
from pathlib import Path
import subprocess
import numpy as np
from PIL import Image

SOURCE = Path('assets/source/vfx/glaciere-thunderbolt')
FX = Path('assets/fx/boss')
SFX = Path('assets/sfx/glaciere')
FOLEY = Path('assets/source/audio/juice')
SR = 44100

def strips():
    FX.mkdir(parents=True, exist_ok=True)
    for name, size, feet in [('charge', (224,224), None), ('bolt', (224,224), 202), ('ice', (256,108), 84)]:
        key = 'glc_thunder_' + name
        src = Image.open(SOURCE / (key + '.png')).convert('RGB')
        canvas = Image.new('RGB', (size[0]*8, size[1]))
        for i in range(8):
            x,y = i%4,i//4
            frame = src.crop((round(x*src.width/4),round(y*src.height/2),
                              round((x+1)*src.width/4),round((y+1)*src.height/2)))
            if name == 'ice':
                # Preserve the exact ground anchor while discarding unused black height.
                by = round(.9 * frame.height)
                frame = frame.crop((0,by-round(frame.width*.328125),frame.width,
                                    by+round(frame.width*.09375)))
            frame = frame.resize(size, Image.Resampling.LANCZOS)
            p = np.maximum(np.asarray(frame, dtype=np.float32)-3,0) * (255/252)
            # This taper is only a runtime cutting transform: it prevents
            # additive seams, not a redraw. Keep the incoming bolt edge bright.
            if name == 'ice':
                edge = np.clip(np.minimum(np.arange(size[0]), np.arange(size[0])[::-1])/12,0,1)
                p *= edge[None,:,None]
            canvas.paste(Image.fromarray(p.clip(0,255).astype(np.uint8)), (size[0]*i,0))
        canvas.save(FX/(key+'.webp'), lossless=True, method=6)

def snd(file, at, dur, rate=1, high=250, low=8800):
    p = subprocess.run(['ffmpeg','-v','error','-ss',str(at),'-t',str(dur),'-i',str(FOLEY / file),
        '-af',f'aresample={SR},asetrate={round(SR*rate)},aresample={SR},highpass=f={high},lowpass=f={low}',
        '-ac','1','-ar',str(SR),'-f','f32le','-'],check=True,stdout=subprocess.PIPE)
    v = np.frombuffer(p.stdout,dtype='<f4').copy()
    v *= np.clip(np.arange(len(v))/132,0,1)*np.clip(np.arange(len(v))[::-1]/min(2200,max(1,len(v)//3)),0,1)
    return v/(np.max(np.abs(v))+1e-7)

def mix(name, layers, seconds, peak=.9):
    out = np.zeros(round(seconds*SR))
    for time, amp, s in layers:
        i = round(time*SR); n=min(out.size-i,s.size)
        out[i:i+n] += s[:n]*amp
    out *= np.clip(np.arange(len(out))[::-1]/(SR*.055),0,1)
    out = np.tanh(out*2.0); out *= peak/(np.max(np.abs(out))+1e-7)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-',
                    '-c:a','libvorbis','-q:a','5',str(SFX/(name+'.ogg'))],
                   input=out.astype('<f4').tobytes(),check=True)

def audio():
    SFX.mkdir(parents=True, exist_ok=True)
    weld = 'welding_bursts_ivolipa_385993.mp3'
    ice = 'icicles_breaking_augustsandberg_677717.mp3'
    crk = 'ice_crackles_wigglesworth_838106.mp3'
    rock = 'scrap_metal_crash_samsterbirdies_587443.mp3'
    mix('thunder_tell',[(t,g,snd(weld,at,.155,r,1200,8500))
        for t,g,at,r in [(0,.34,7.32,1.06),(.16,.42,10.59,1.13),(.31,.48,7.45,1.21),
                        (.41,.50,10.71,1.30),(.49,.56,7.48,1.41),(.57,.62,10.60,1.48)]],.69,.80)
    mix('thunder_snap',[(0,.9,snd(weld,10.62,.14,1.55,1350)),
                        (0,.45,snd(crk,1.38,.16,1.28,620))],.18,.78)
    for i in range(2):
        mix('thunder_crack'+str(i),[(0,1,snd(ice,[10.08,7.46][i],.48,1.11,330)),
               (0,.90,snd(weld,[7.26,10.56][i],.19,1.16,550)),
               (.014,.86,snd(rock,[0,4.74][i],.64,.78,75,1400)),
               (.080,.43,snd(crk,[1.38,1.74][i],.56,.75,110,4200))],.87)
if __name__ == '__main__':
    strips()
    audio()
