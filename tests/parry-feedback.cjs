'use strict';
// Stages the shared clash at GRAVEHORN; the encounter harness separately
// exercises the real attack windows. This checks copy, save flags and effects.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  try {
    const expected = [
      'Parry! Your strike turned the horn toss.',
      'صدّ ناجح! ضربتكِ ردّت هجمة القرن.',
      'Savuşturdun! Vuruşun boynuz darbesini geri çevirdi.',
      '成功弹反！你的攻击化解了角挑。',
      'Парирование! Твой удар отбил бросок рогом.',
    ];
    for (const touch of [false,true]) {
      const p = await b.newPage({ viewport: touch ? {width:844,height:390} : {width:1280,height:720}, hasTouch:touch });
      const errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.addInitScript(() => localStorage.setItem('cb_intro_seen','1'));
      await p.goto((process.env.PARRY_BASE || 'http://127.0.0.1:8220') + '/index.html');
      await p.waitForFunction(() => typeof parryClash === 'function');
      const out = await p.evaluate(() => {
        const prepare = (lang, old, blade) => {
          LANG = lang;
          const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
          Object.assign(sv.flags,{woke:1,tut:1,gateOpened:1,'on_A0B|ratchet':1,ratchetRepaired:1,ratchetSpareGiven:1,heal:1,ghMet:1,ghParryTold:1});
          if (old) sv.flags.parryTold = 1;
          startGame(sv); loadRoom('CV3');
          G.dialog=G.cut=G.trans=G.bossEntry=G.wake=G.tut=G.lesson=G.meet=null; G.state='PLAY';
          G.toasts=[]; G.toastWait=[]; G.noticeQ=[];
          const foe=G.boss;
          if (!foe || foe.kind!=='horn') throw Error('No GRAVEHORN in staged pre-blade CV3');
          if (blade) G.save.flags.crystal=1;
          if (!foe.missiles) ghInit(foe);
          foe.dark=0; foe.hideBar=false; foe.x=740-foe.w/2; foe.y=512-foe.h; foe.face=-1; foe.faceVis=-1;
          player.x=535; player.y=510-player.h; player.face=player.faceVis=1;
          foe.onParried=(actor,how)=>ghClashed(foe,actor,how);
          return foe;
        };
        const test = (lang, modes, old=false) => {
          const foe = prepare(lang,old,modes[0] === 'guard');
          const before = typeof guardUnlocked === 'function' && guardUnlocked();
          const hits = modes.map(how => {
            const messages=()=>[...G.toasts.map(t=>t.text),...G.toastWait,...G.noticeQ];
            const n=messages().length;
            if (how==='guard') {
              // Stage the blade grant after the pre-blade encounter; a real
              // Guard normally becomes available only at that later point.
              G.save.flags.crystal=1;
              player.guardT=0.1; player.guardAge=0; player.guardFresh=true; foe.parryable=true;
              if (!guardUnlocked() || !parryTry(player,foe,foe.cx())) throw Error('Guard branch not exercised');
            } else parryClash(player,foe,how);
            return {toast:messages().slice(n),strike:!!G.save.flags.parryStrikeTold,
              guard:!!G.save.flags.parryTold,encounter:!!G.save.flags.ghParryTold,
              logged:G.parryLog.at(-1).how,counter:player.counterFoe===foe && player.counterT>0,boss:foe.st};
          });
          return {before,hits,guardText:t('parry_told')};
        };
        const langs = ['en','ar','tr','zh','ru'].map(lang=>test(lang,['strike','strike','guard','guard']));
        const reversed = test('en',['guard','strike']);
        const legacy = test('en',['strike','guard'],true);
        test('en',['strike']);
        return {langs,reversed,legacy};
      });
      if (process.env.PARRY_SCREENS) {
        await p.waitForFunction(() => !artVeilOn() && G.state==='PLAY' && G.toasts.length, null, {timeout:30000});
        await p.evaluate(() => {
          updateCam(player.x+player.w/2,player.y+player.h/2,G.roomDef.w*TILE,G.roomDef.h*TILE,0.5);
          draw(performance.now());
        });
        await p.screenshot({path:process.env.PARRY_SCREENS + (touch?'/phone.png':'/desktop.png')});
      }
      console.log(JSON.stringify({touch,...out}));
      for (const [i,x] of out.langs.entries()) {
        assert.equal(x.before,false,'Guard is locked at the normal encounter');
        assert.deepEqual(x.hits.map(h=>h.toast),[[expected[i]],[],[x.guardText],[]]);
        assert.deepEqual(x.hits.map(h=>[h.strike,h.guard]),[[true,false],[true,false],[true,true],[true,true]]);
        assert.deepEqual(x.hits.map(h=>h.logged),['strike','strike','guard','guard']);
        assert.ok(x.hits.every(h=>h.counter && h.encounter && h.boss==='stagger'));
      }
      assert.deepEqual(out.reversed.hits.map(h=>h.toast),[[out.reversed.guardText],[expected[0]]]);
      assert.deepEqual(out.legacy.hits.map(h=>h.toast),[[expected[0]],[]]);
      assert.deepEqual(errs,[]);
      await p.close();
    }
  } finally { await b.close(); }
})().catch(e=>{ console.error(e);process.exitCode=1; });
