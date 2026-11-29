"""Offline motion target: canonical side-view hero pixels and manually keyed gear poses."""
from PIL import Image,ImageDraw,ImageFilter,ImageFont
from pathlib import Path
import numpy as np, json, subprocess
from math import sin,cos,radians
M=Path(__file__).resolve().parent
O=M.parent/'original'
D=M/'proof_frames'; D.mkdir(exist_ok=True)
# Each entry uses coordinates on a 160px review cell. (back attach, torso center, near ankle and rotation, far ankle and rotation).
A={
'run':[
[(62,107),(78,119),(89,136,-20),(51,130,38)],[(64,111),(80,123),(74,146,0),(53,133,30)],[(64,110),(80,121),(68,146,-3),(91,133,-20)],[(64,104),(81,118),(88,134,3),(53,132,58)],
[(64,106),(80,119),(80,139,-10),(49,126,40)],[(64,106),(79,118),(89,136,-20),(51,129,40)],[(63,108),(79,119),(97,139,-12),(52,128,48)],[(64,112),(80,122),(84,146,0),(56,132,45)],
[(63,111),(79,123),(91,145,-3),(47,133,20)],[(64,111),(80,122),(74,145,0),(60,133,48)],[(64,109),(80,120),(59,135,33),(87,128,-18)],[(63,107),(78,120),(55,129,35),(84,136,-27)],
[(64,109),(81,123),(80,138,10),(48,143,40)],[(64,108),(80,123),(72,132,2),(57,130,41)],[(63,108),(80,120),(88,135,-22),(53,130,43)],[(64,109),(81,122),(87,142,-27),(53,134,43)]],
'trans_takeoff':[
[(65,112),(80,125),(69,146,0),(91,145,0)],[(77,122),(83,132),(71,145,-3),(89,145,-5)],[(83,101),(102,118),(79,144,52),(94,143,36)],[(82,101),(101,118),(78,145,55),(91,142,42)]],
'trans_air':[
[(67,88),(83,102),(73,119,29),(94,103,-13)],[(68,80),(85,100),(80,122,47),(102,108,-28)],[(77,72),(100,87),(80,133,55),(105,108,10)],[(80,71),(106,88),(79,135,58),(98,110,-10)],
[(75,94),(92,108),(72,122,9),(64,120,20)],[(60,87),(75,104),(91,130,-14),(68,128,-15)],[(61,95),(79,112),(88,134,-20),(68,132,-8)],[(66,98),(83,115),(87,135,-15),(70,132,-5)]],
'trans_land':[
[(65,109),(81,122),(67,147,0),(91,146,0)],[(73,124),(86,135),(69,146,-1),(97,145,-1)],[(72,116),(90,128),(66,146,0),(94,145,0)],[(65,110),(81,122),(67,147,0),(91,146,0)]],
'trans_dash':[
[(67,109),(81,123),(70,147,0),(91,146,0)],[(80,115),(91,132),(71,145,0),(94,149,-2)],[(105,116),(110,129),(65,146,25),(107,145,-14)],[(62,116),(68,130),(81,145,-24),(23,145,22)],[(83,114),(89,130),(73,146,0),(90,148,-8)],[(66,108),(80,123),(72,147,0),(91,146,0)]],
}
def cutgreen(p):
    rgb=np.asarray(Image.open(p).convert('RGB'),dtype=np.int16)
    g=rgb[:,:,1]-np.maximum(rgb[:,:,0],rgb[:,:,2])
    alpha=np.clip((170-g)*255./105,0,255).astype(np.uint8)
    # RGB is only sampled on retained cutout, with residual green suppressed.
    rgb[:,:,1]=np.where(g>20,np.minimum(rgb[:,:,1],np.maximum(rgb[:,:,0],rgb[:,:,2])+12),rgb[:,:,1])
    return Image.fromarray(np.dstack([rgb.astype(np.uint8),alpha]))
def trim(im): return im.crop(im.getbbox())
def fit(im,w,h): return im.resize((w,h),Image.Resampling.LANCZOS)
jet=trim(cutgreen(O/'gear_jets_painted.png'))
boot=cutgreen(O/'gear_boots_airjump.png')
poly=Image.new('L',boot.size); ImageDraw.Draw(poly).polygon([(2*x,2*y) for x,y in [(25,119),(251,115),(254,268),(289,338),(295,359),(308,382),(319,406),(321,481),(24,481)]], fill=255)
boot.putalpha(Image.fromarray(np.minimum(np.asarray(poly),np.asarray(boot.getchannel('A')))))
boot=trim(boot)
shirt=Image.open(O/'hide_shirt_tex.png').convert('RGB')
def over(canvas,art,pos,sz,angle=0,center=(.5,.5),gain=1.):
    art=fit(art,*map(int,sz))
    if gain<1:
        ar=np.array(art)
        ar[:,:,:3]=np.rint(ar[:,:,:3]*gain).astype(np.uint8)
        art=Image.fromarray(ar)
    # pad around anchor to rotate locally without moving the ankle/strap
    lim=max(art.size)*2
    src=Image.new('RGBA',(lim,lim))
    src.alpha_composite(art,(int(lim/2-art.width*center[0]),int(lim/2-art.height*center[1])))
    src=src.rotate(angle,Image.Resampling.BICUBIC)
    canvas.alpha_composite(src,(int(pos[0]*2-lim/2),int(pos[1]*2-lim/2)))
def frame(raw,key,i):
    sh,tor,near,far=A[key][i]
    core=np.asarray(raw)
    under=Image.new('RGBA',raw.size); over(under,jet,(sh[0]-6,sh[1]+4),(53,60),11 if key=='trans_dash' else 4)
    over(under,boot,(far[0],far[1]-1),(29,28),far[2],(.50,.56),.79)
    under.putalpha(Image.fromarray(np.minimum(np.asarray(under.getchannel('A')), np.asarray(raw.getchannel('A').filter(ImageFilter.MaxFilter(31))))))
    under.alpha_composite(raw)
    # Show mounted jets in front of the cape only; they still stay behind the
    # character, shoulder and hands. Mask from canonical cape red pixels.
    rgb=core[:,:,:3].astype(np.int16); r,g,b=rgb.transpose((2,0,1)); 
    cape=((r>g*1.40)&(r>b*1.40)&(r>42)&(core[:,:,3]>40)).astype('uint8')*255
    cape=Image.fromarray(cape).filter(ImageFilter.GaussianBlur(.60))
    backpatch=Image.new('RGBA',raw.size)
    over(backpatch,jet,(sh[0]-6,sh[1]+4),(53,60),11 if key=='trans_dash' else 4)
    backpatch.putalpha(Image.fromarray(np.rint(np.asarray(backpatch.getchannel('A'))*(np.asarray(cape)/255.)).astype('uint8')))
    under.alpha_composite(backpatch)
    # Pull a real fabric swatch, maintain one phase in torso-local coordinates,
    # and clip against a moving painted torso silhouette, never the cape.
    cx,cy=(2*tor[0],2*tor[1]); mask=Image.new('L',raw.size)
    verts=[(-19,-14),(-10,-21),(11,-21),(19,-14),(17,10),(8,15),(-10,16),(-19,8)]
    ImageDraw.Draw(mask).polygon([(cx+x,cy+y) for x,y in verts], fill=217)
    material=( (r>100)&(g>73)&(b>42)&(r<g*1.42)&(g<b*1.53)&(core[:,:,3]>100) ).astype('uint8')
    mask=Image.fromarray(np.asarray(mask)*material).filter(ImageFilter.GaussianBlur(.8))
    patch=Image.new('RGBA',raw.size)
    tex=shirt.resize((160,160),Image.Resampling.LANCZOS).crop((54,62,98,108))
    patch.paste(tex,(cx-22,cy-24))
    patch.putalpha(mask)
    under.alpha_composite(patch)
    # Two independently keyed shoes; near one rides above the hero pixels.
    shoe=Image.new('RGBA',raw.size)
    over(shoe,boot,(near[0],near[1]-1),(32,30),near[2],(.50,.56))
    shoe.putalpha(Image.fromarray(np.minimum(np.asarray(shoe.getchannel('A')), np.asarray(raw.getchannel('A').filter(ImageFilter.MaxFilter(19))))))
    under.alpha_composite(shoe)
    return under
def load_cells(key):
    im=Image.open(M/'source'/f'{key}.webp').convert('RGBA')
    assert im.size==(320*len(A[key]),320)
    return [im.crop((i*320,0,320*(i+1),320)) for i in range(len(A[key]))]
fonts='/usr/share/fonts/truetype/dejavu'
font=ImageFont.truetype(fonts+'/DejaVuSans-Bold.ttf',27)
mini=ImageFont.truetype(fonts+'/DejaVuSans.ttf',17)
clips={k:[(raw,frame(raw,k,i)) for i,raw in enumerate(load_cells(k))] for k in A}
def plate(raw,rig,title,idx,count,bob=0,flip=False):
    im=Image.new('RGB',(864,496),(16,21,29)); d=ImageDraw.Draw(im)
    d.text((36,20),'CLAWBYTE / WORN GEAR',font=font,fill='#f0ece3')
    d.text((38,56),f'{title.upper()}     {idx+1:02d} / {count:02d}',font=mini,fill='#97aebd')
    for x,lab,src in [(28,'CANON HERO',raw),(449,'ATTACHMENT PROOF',rig)]:
        d.rounded_rectangle((x,93,x+387,435),radius=18,fill='#202a37',outline='#394657')
        d.line((x+21,400,x+366,400),fill='#3c4a58',width=2)
        d.text((x+16,108),lab,font=mini,fill='#c1cfdb')
        src=src.transpose(Image.Transpose.FLIP_LEFT_RIGHT) if flip else src
        src=src.resize((277,277),Image.Resampling.LANCZOS)
        im.paste(src,(x+55,136-bob),src)
    d.text((38,458),'Offline composite · original animation cells · wardrobe fit is not integrated',font=mini,fill='#9eabb7')
    return im
sequence=[]
def add(k,title,n=1,flip=False,offset=None):
 for _ in range(n):
  for i,(raw,rig) in enumerate(clips[k]):
   for _ in range(3):
    sequence.append(plate(raw,rig,title,i,len(clips[k]),0 if offset is None else offset[i],flip))
add('run','Run / facing right',2)
add('run','Run / facing left',1,True)
add('trans_takeoff','Jump / take-off',1,offset=[0,2,7,13])
add('trans_air','Jump / airborne',1,offset=[21,33,44,50,49,38,26,13])
add('trans_land','Jump / landing',1,offset=[3,0,0,0])
add('trans_dash','Dash / acceleration and recovery',2)
for i,img in enumerate(sequence): img.save(D/f'{i:04d}.png')
subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-start_number','0','-i',str(D/'%04d.png'),'-an','-c:v','libx264','-pix_fmt','yuv420p','-crf','21','-movflags','+faststart',str(M/'CLAWBYTE_Worn_Gear_Motion_Proof.mp4')],check=True)
manifest={'format':'CLAWBYTE offline motion proof','source_cell':[320,320],'coordinates':'160px review cell, top-left origin. Back attach and torso XY; near/far ankle (x,y,rotation degrees). x2 for actual 320px cells. Far leg is composited underneath, near boot above. Left run horizontally mirrors canonical right cells.','states':A}
(M/'motion_anchors.json').write_text(json.dumps(manifest,indent=2))
samples=[('run',6),('trans_takeoff',2),('trans_air',3),('trans_land',1),('trans_dash',3)]
im=Image.new('RGB',(1000,258),(19,25,34))
for j,(key,i) in enumerate(samples):
    _,hero=clips[key][i]
    hero=hero.resize((193,193),Image.Resampling.LANCZOS)
    im.paste(hero,(j*200+3,12),hero)
    ImageDraw.Draw(im).text((j*200+12,218),key.replace('trans_','').upper(),font=mini,fill='#d1dce3')
im.save(M/'clawbyte_motion_frames.png')
