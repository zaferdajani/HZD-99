// Run against the served assembled game, at phone landscape dimensions.
// The save/arena and phase are staged; movement, damage, drawing, score and
// boss selection run through the game. Optionally record the two visible runs.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const port = process.env.TEST_PORT || 8220;
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium',
    args: ['--autoplay-policy=no-user-gesture-required'] });
  const evidence = process.env.GLC_EVIDENCE;
  if (evidence) fs.mkdirSync(evidence, {recursive:true});
  const ctx = await browser.newContext({viewport:{width:780,height:390}, serviceWorkers:'block'});
  try {
    const page = await ctx.newPage(), errs=[];
    page.on('pageerror', e => errs.push(String(e)));
    await page.goto('http://127.0.0.1:'+port+'/index.html', {waitUntil:'domcontentloaded'});
    await page.waitForFunction(() => typeof startGame === 'function');
    await page.evaluate(() => {
      const sv = newSave(1); sv.time = 99;
      Object.assign(sv.flags, {tut:1,woke:1,heal:1,nfMeet:1,crystal:1,crystal2:1,connector:1,bossGlitch:1});
      startGame(sv); audioOn(); loadRoom('D3'); glcThunderWarm();
    });
    await page.waitForFunction(() => GLC_THUNDER_FX.every(bossVfxReady) &&
      ['glc_thunder_tell','glc_thunder_snap','glc_thunder_crack0','glc_thunder_crack1'].every(k => MBUF[k]), {timeout:25000});
    await page.evaluate(() => {
      // The actual hooks still run. Log only the evidence needed for the assertions.
      window.gtc = {frames:[],audio:[],hit:[],draw:[],stops:0};
      const play = playBuf, hurt = player.hurt, fx = drawBossVfxCell, stop = stopMusic;
      playBuf = function(k,...args) { const ok = play(k,...args); if (k.startsWith('glc_thunder')) gtc.audio.push([k,ok]); return ok; };
      player.hurt = function(d,x,src,...rest) { const n=this.cores; const r=hurt.call(this,d,x,src,...rest); if(src==='zero.thunderbolt')gtc.hit.push([n,this.cores,x]); return r; };
      drawBossVfxCell = function(c,k,i,x,y,...args) {
        const ok = fx(c,k,i,x,y,...args);
        if (ok && k.startsWith('glc_thunder') && gtc.draw.length<500) gtc.draw.push([k,Math.floor(i),x,y]);
        return ok;
      };
      stopMusic = function(...args) { gtc.stops++; return stop(...args); };
      setMusic('boss_zero');
    });
    await page.waitForFunction(() => MUS.name === 'boss_zero' && RECNODE?.el && !RECNODE.el.paused);
    const deck = await page.evaluate(() => {
      const b=G.boss;
      // (D3 since 2026-12-03 is 44 wide with five perches: she stands on the floor at its middle, the player in the
      // column between the low-left perch and the middle-left one, open to the sky; glcPlan 'cast': she has settled)
      Object.assign(b,{x:860,y:480-b.h,vx:0,vy:0,hp:b.hpMax,phase:1,st:'idle',t:0,azCD:99,novaCD:99,dcUsed:true,glcPlan:'cast',loco:null,surf:null});
      Object.assign(player,{x:545,y:480-player.h,vx:0,vy:0});
      G.state='PLAY'; G.wake=G.dialog=G.cut=G.trans=G.meet=G.gateWalk=G.bossEntry=null;
      const original = bossDraw, reads = [];
      bossDraw = (boss, deck) => {
        const w=deck.find(d=>d[0]==='thunder')?.[1];
        reads.push(w); return w ? 'thunder' : 'lance';
      };
      b.update(1/60);
      const p1=b.st;
      Object.assign(b,{st:'idle',t:0,hp:b.hpMax*.45,phase:2,glcThunderCD:0,glcPlan:'cast'});
      b.orbs=[{x:b.cx(),y:b.cy(),a:0,cd:95,t:90}];
      b.update(1/60); const withOrbs=b.st;
      b.orbs=null; b.st='idle'; b.t=0; b.glcPlan='cast';
      b.update(1/60); const p2=b.st;
      bossDraw=original;
      b.st='idle'; b.t=99; b.glcThunderAim=null;
      return {reads,p1,withOrbs,p2,ledge:glcThunderTarget(192).y,floor:glcThunderTarget(560).y};
    });
    assert.equal(deck.p1,'lancewarn'); assert.equal(deck.withOrbs,'lancewarn');
    assert.equal(deck.p2,'thunderwarn'); assert.deepEqual(deck.reads.slice(0,2),[0,0]); assert.ok(deck.reads[2]>0);
    assert.ok(deck.ledge<deck.floor);
    console.log('phase-one Void Lance, phase-two solo deck, ledge/floor anchoring',deck);
    if (evidence) {
      await page.evaluate(() => {
        const pcm=[], pics=[], cv0=document.getElementById('cv'), t0=performance.now(), a0=AC.currentTime;
        const mix=AC.createGain(), proc=AC.createScriptProcessor(1024,1,1);
        const connect=AudioNode.prototype.connect;
        mix.connect(proc);
        proc.connect(AC.destination); // the processor's output is silent
        proc.onaudioprocess=e=>{
          const a=e.inputBuffer.getChannelData(0);
          const q=new Int16Array(a.length);
          for(let i=0;i<a.length;i++)q[i]=Math.max(-32767,Math.min(32767,a[i]*32767));
          pcm.push({at:e.playbackTime-a0, data:Array.from(q)});
        };
        // Tap the live WebAudio mix and recorded score. Keep both original routes.
        AudioNode.prototype.connect=function(to,...p){if(to===AC.destination) connect.call(this,mix); return connect.call(this,to,...p);};
        try { const score=AC.createMediaElementSource(RECNODE.el); score.connect(AC.destination); } catch (_) {}
        const pulse=setInterval(()=>pics.push({at:(performance.now()-t0)/1000,
          data:cv0.toDataURL('image/jpeg',0.88).split(',')[1]}),42);
        window.gtcFinish=()=>{clearInterval(pulse);AudioNode.prototype.connect=connect;
          proc.disconnect(); const rate=AC.sampleRate;
          const length=Math.max(0,...pcm.map(q=>Math.round(q.at*rate)+q.data.length));
          const samples=new Int16Array(length);
          for(const q of pcm){const off=Math.round(q.at*rate);if(off>=0) samples.set(q.data,off);}
          const raw=new Uint8Array(samples.buffer), packet=16384;let data='';
          for(let i=0;i<raw.length;i+=packet) data+=String.fromCharCode(...raw.subarray(i,i+packet));
          return {pics,rate,pcm:btoa(data)};
        };
      });
    }
    for (const dodge of [true,false]) {
      const r0 = await page.evaluate(dodge => {
        const b=G.boss;
        G.save.opts={...G.save.opts,reduceMotion:!dodge}; G.hitStop=0; cam.shake=0; G.projs=[]; clearBossVfx();
        gtc.audio.length=gtc.hit.length=gtc.draw.length=0; gtc.stops=0;
        Object.assign(player,{x:545,y:480-player.h,vx:0,vy:0,cores:5,iT:0,dead:false,guardT:0,knockT:0,slowT:0,on:true});
        Object.assign(b,{x:860,y:480-b.h,vx:0,vy:0,hp:b.hpMax*.45,phase:2,st:'idle',t:99,azCD:99,novaCD:99,stagger:0,dazeReq:false,stagT:0,recLow:false,dcUsed:true,loco:null,surf:null});
        const p=glcThunderTarget(player.x+player.w/2);
        if(!glcThunderCast(b,p.x,p)) throw new Error('cast failed');
        return {x:p.x,y:p.y,cores:player.cores,cue:b.t,dip:musDipK()};
      },dodge);
      if (dodge) await page.keyboard.down('ArrowLeft');
      await page.waitForFunction(() => G.boss?.st==='thunderwarn' && G.boss.t <= 0.44);
      const committed = await page.evaluate(() => ({x:G.boss.glcThunderAim.x,y:G.boss.glcThunderAim.y,at:player.x}));
      if (dodge) await page.keyboard.up('ArrowLeft');
      assert.deepEqual([committed.x,committed.y],[r0.x,r0.y]);
      await page.waitForFunction(() => G.boss?.st==='recover');
      if (evidence) await page.screenshot({path:path.join(evidence,dodge?'dodge-impact.jpg':'hit-impact.jpg')});
      await page.waitForFunction(() => G.boss?.st==='recover'&&G.boss.recLow);
      const r = await page.evaluate(() => ({cores:player.cores,near:G.boss.recLow,hold:G.boss.t,
        audio:gtc.audio,hit:gtc.hit,draw:gtc.draw,stops:gtc.stops,music:MUS.name,
        musicPaused:RECNODE?.el?.paused,dip:musDipK(),shake:cam.shake}));
      console.log(dodge?'keyboard sidestep':'stay inside (reduced motion)',{
        x:r0.x,y:r0.y,playerX:committed.at,cores:r.cores,hold:r.hold,audio:r.audio,hit:r.hit,stops:r.stops,music:r.music,shake:r.shake});
      assert.equal(r.cores,dodge?5:4); assert.equal(r.hit.length,dodge?0:1); assert.ok(r.hold>=0.75);
      assert.ok(r.audio.find(([k,ok]) => k==='glc_thunder_tell'&&ok));
      assert.ok(r.audio.find(([k,ok]) => k==='glc_thunder_snap'&&ok));
      assert.ok(r.audio.find(([k,ok]) => k===(dodge?'glc_thunder_crack1':'glc_thunder_crack0')&&ok));
      assert.ok(r.draw.some(([k,i,x,y]) => k==='glc_thunder_bolt'&&i>0&&x===r0.x&&y===r0.y));
      assert.ok(r.draw.some(([k]) => k==='glc_thunder_ice'));
      assert.ok(r.draw.some(([k]) => k==='glc_thunder_charge'));
      assert.equal(r.stops,0); assert.equal(r.music,'boss_zero'); assert.equal(r.musicPaused,false); assert.equal(r.dip,1);
      if (evidence) await page.waitForTimeout(700);
    }
    if(evidence){
      const data=await page.evaluate(()=>gtcFinish());
      assert.ok(data.pics.length>20,'expected a real frame capture, not an empty recording');
      fs.writeFileSync(path.join(evidence,'timing.json'),JSON.stringify({rate:data.rate,frames:data.pics.map(p=>p.at)}));
      fs.writeFileSync(path.join(evidence,'mix.s16'),Buffer.from(data.pcm,'base64'));
      data.pics.forEach((p,i)=>fs.writeFileSync(path.join(evidence,'frame-'+String(i).padStart(4,'0')+'.jpg'),Buffer.from(p.data,'base64')));
    }
    assert.deepEqual(errs,[]);
    console.log('PASS Glaciere phase-two thunderbolt');
  } finally {await ctx.close();await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
