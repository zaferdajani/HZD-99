'use strict';
// Staged visual, not a cleared path, fight or full-motion acceptance test.
const {chromium}=require('playwright');
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const p=await b.newPage({viewport:{width:1280,height:720}});
    await p.addInitScript(()=>localStorage.setItem('cb_intro_seen','1'));
    await p.goto((process.env.ALPHA_BASE || 'http://127.0.0.1:8220')+'/index.html');
    await p.waitForFunction(()=>typeof startGame==='function');
    await p.evaluate(()=>{
      const s=newSave(1);s.time=99;s.flags.tut=1;s.flags.woke=1;
      startGame(s);loadRoom('A10');
      const a=G.boss;if(!a||a.kind!=='alpha')throw Error('Expected Alpha');
      Object.assign(G,{state:'PLAY',wake:null,dialog:null,cut:null,trans:null,meet:null,gateWalk:null,bossEntry:null});
      a.update=()=>{};a.meet=null;a.st='rest';a.t=99;a.dark=0;a.fade=0;a.called=1;
      const floor=15*TILE; // A10 ground, not the CV3 floor used by the parry fixture
      a.x=750-a.w/2;a.y=floor-a.h;a.face=a.faceVis=a.dir=-1;
      player.x=570;player.y=floor-player.h;player.face=player.faceVis=1;
      player.iT=30;
    });
    await p.waitForFunction(()=>G.state==='PLAY' && !artVeilOn() && G.boss && G.boss._eyeN>0);
    await p.evaluate(()=>{updateCam(player.x+player.w/2,player.y+player.h/2,G.roomDef.w*TILE,G.roomDef.h*TILE,0.5);draw(performance.now());});
    await p.screenshot({path:process.argv[2]});
    console.log(await p.evaluate(()=>JSON.stringify({room:G.roomId,kind:G.boss.kind,eyeCount:G.boss._eyeN})));
  } finally {await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
