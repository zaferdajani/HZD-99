(async()=>{
const browser=await require('playwright').chromium.launch({executablePath:process.env.CHROMIUM_PATH});
try {
const page=await browser.newPage({viewport:{width:1280,height:720}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.addInitScript(()=>localStorage.setItem('cb_intro_seen','1'));
await page.goto('http://127.0.0.1:' +(process.env.TEST_PORT || 8220)+'/index.html');
await page.waitForFunction(()=>typeof startGame==='function'&&typeof beastTurnState==='function');
const data=await page.evaluate(async()=>{
 const save=newSave(1);save.time=99;save.flags.tut=1;save.flags.woke=1;startGame(save);loadRoom('A4');G.state='PLAY';G.bossEntry=null;
 player.x=40;player.y=0;player.invT=1e9;player.dead=false;
 const b=G.boss; b.update=()=>{};b.st='idle';b.t=99;b.meet=false;b.anim=0;b.x=Math.min((G.roomDef.w-6)*TILE,Math.max(8*TILE,b.x));b.vx=0;
 const keys=['beastStudioTurn','beastStudioTurnFront','beastStudioTurnBack','beastStudioIdle']; keys.forEach(k=>mediaFetch(k,true));
 for(let i=0;i<170&&!keys.every(k=>MEDIA_RAW[k]?.naturalWidth);i++)await new Promise(r=>setTimeout(r,50));
 const rows=[];
 for(const [method,dir,faceVis] of [['fixture',-1,-1],['fixture',1,1],['settled',-1,-1],['settled',1,1],['authored front turn',-1,0]]){
   b.face=method==='settled'?dir:-1;b.faceVis=faceVis;b.dir=dir;b._turnPick=null;b.anim=0;b._blinkK=0;
   draw(performance.now());draw(performance.now());const t=beastTurnState(b);const pose=b._stripPose;
   const key=pose?.key;const a=key&&EYE_MAP[key]?.e[pose.cell]||null;
   rows.push({method,dir,face:b.face,faceVis:b.faceVis,turn:t?.S.key??null,pose:pose??null,anchors:a,eyes:b._eyeN??0,eye:b._eyeN?[Math.round(b._eyeW[0]-b.cx()),Math.round(b._eyeW[1]-b.cy())]:null});
 }
 return {build:typeof BUILD_ID==='undefined'?null:BUILD_ID,kind:b.kind,keys:Object.fromEntries(keys.map(k=>[k,{ready:!!MEDIA_RAW[k]?.naturalWidth,eyes:!!EYE_MAP[k]}])),rows};
});
console.log(JSON.stringify({data,errors},null,2));
} finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
