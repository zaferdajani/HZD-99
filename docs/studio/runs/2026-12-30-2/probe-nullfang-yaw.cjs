'use strict';
// Room/pose fixture, not ordinary gameplay or an anchor authoring script.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const page=await browser.newPage({viewport:{width:1280,height:720}});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto((process.env.YAW_BASE || 'http://127.0.0.1:8220')+'/index.html');
    await page.waitForFunction(()=>typeof startGame==='function');
    const rows=await page.evaluate(async()=>{
      const sv=newSave(1);sv.time=99;sv.flags.tut=1;sv.flags.woke=1;
      startGame(sv);loadRoom('A4');G.state='PLAY';G.bossEntry=null;
      const a=G.boss;a.update=()=>{};a.meet=false;a.st='idle';a.t=99;a.x=17*TILE;
      for(const k of ['beastStudioIdle','beastStudioTurn','beastStudioTurnFront','beastStudioTurnBack'])mediaFetch(k,true);
      const at=a.cx(), poses=[[1,1,at+150],[-1,-1,at-150],[1,-0.05,at+150],[1,-0.05,at-150]];
      const sample=([face,fv,px])=>{
        a.face=face;a.faceVis=fv;a.dir=fv;a._turnPick=null;player.x=px;a.x=17*TILE;G.bossEntry=null;G.state='PLAY';
        draw(performance.now());
        return {face,fv,eyeN:a._eyeN,key:a._stripPose?.key,cell:a._stripPose?.cell};
      };
      const start=performance.now();
      do {
        const rows=poses.map(sample);
        if(rows.slice(0,2).every(x=>x.key==='beastStudioIdle') &&
          rows[2].key==='beastStudioTurnFront' && rows[3].key==='beastStudioTurnBack') return rows;
        await new Promise(r=>setTimeout(r,300));
      }while(performance.now()-start<15000);
      throw Error('Could not load all three approved strips');
    });
    console.log(JSON.stringify(rows));
    assert.deepEqual(errors,[]);
    assert.ok(rows.slice(0,2).every(x=>x.eyeN>0),'both aligned idle profiles have an optic');
    assert.equal(rows[2].cell,7);assert.equal(rows[3].cell,7);
    // Diagnostics only for the turn rows; visibility must be evaluated before
    // deciding which cells should emit. Do not assert zero as a requirement.
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
