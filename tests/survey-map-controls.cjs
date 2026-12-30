'use strict';
// Staged CV1B setup and earned-flag fixture; map access uses real browser keys/taps.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const chart = ['CV1', 'CV1B', 'CV2', 'CV3'];

(async () => {
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium'});
  try {
    for (const touch of [false, true]) {
      const page = await browser.newPage({viewport: touch ? {width:844,height:390} : {width:1280,height:720}, hasTouch:touch});
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.addInitScript(() => localStorage.setItem('cb_intro_seen', '1'));
      await page.goto((process.env.SURVEY_BASE || 'http://127.0.0.1:8220') + '/index.html');
      await page.waitForFunction(() => typeof pgSurveyChart === 'function' && typeof mapUnlocked === 'function');
      const result = await page.evaluate(() => {
        const quiet = () => {
          G.wake = G.cut = G.dialog = G.meet = G.trans = G.gateWalk = G.bossEntry = G.item = G.tut = null;
          G.lesson = null; G.state = 'PLAY';
        };
        const ss = (lang, earned) => {
          LANG = lang;
          const save = newSave(1); save.time = 99;
          Object.assign(save.flags, {woke:1,tut:1,heal:1,ratchetRepaired:1,nfBreak:1,rubbleA5:1,rubbleCV1B:1});
          if (earned) save.flags.sageTame_GA1D = 1;
          startGame(save); loadRoom('CV1B'); quiet();
          G.toasts = [];
          const before = mapUnlocked();
          const term = G.statics.find(s => s.type === 'term' && s.extra === 'survey');
          doInteract(term); quiet();
          return {before,after:mapUnlocked(),saved:Object.keys(G.save.charted || {}),first:!!G.save.flags.pgSurvey,
            toast:G.toasts.at(-1)?.text,repeat:pgSurveyChart()};
        };
        const langResults = ['en','ar','tr','zh','ru'].map(lang => [lang,ss(lang,false), ss(lang,true)]);
        return {langResults,now:ss('en',false)};
      });
      const state = () => page.evaluate(() => G.state);
      const waitState = (id) => page.waitForFunction(id => G.state === id, id, {timeout:3000});
      const tap = async key => { await page.keyboard.down(key); await page.waitForTimeout(100); await page.keyboard.up(key); };
      const button = () => page.evaluate(() => {
        const b = tLayout().corners.find(x => x.code === 'VMAP');
        return {show:b.show(), x:b.x + TOUCH.ox,y:b.y + TOUCH.oy};
      });
      if (process.env.SURVEY_SCREEN_DIR) {
        await page.waitForTimeout(150);
        await page.screenshot({path: process.env.SURVEY_SCREEN_DIR + (touch ? '/survey-phone.png' : '/survey-desktop.png')});
      }
      if (touch) {
        const b = await button(); assert.equal(b.show,false);
        await page.touchscreen.tap(b.x,b.y);
      } else {
        await tap('m'); assert.equal(await state(),'PLAY');
        // Escape opens the last character-menu section. Start from System.
        await page.evaluate(() => { CM.last = 'PAUSE'; });
        await tap('Escape'); await waitState('PAUSE');
        assert.equal(await page.evaluate(() => cmTabs().some(t => t.st === 'CMAP')),false);
        await tap('ArrowDown');
        assert.equal(await page.evaluate(() => pauseItems()[G.pauseIdx].id),'map');
        await tap('Enter'); assert.equal(await state(),'PAUSE');
        await tap('Escape'); await waitState('PLAY');
      }
      assert.equal(await state(),'PLAY','the survey cannot open the map');
      // Stage the reward that purification normally writes: we are testing map
      // input/rendering and the persisted chart bits, not the Agent encounter.
      await page.evaluate(() => { G.save.flags.sageTame_GA1D = 1; });
      assert.equal(await page.evaluate(() => cmTabs().some(t => t.st === 'CMAP')),true);
      if (touch) {
        const b = await button(); assert.equal(b.show,true);
        const client = await page.context().newCDPSession(page);
        await client.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:b.x,y:b.y}]});
        await waitState('MAP');
        await client.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
      } else { await tap('m'); await waitState('MAP'); }
      const rooms = await page.evaluate(() => Object.keys(G.save.charted).filter(id => !G.save.visited[id]));
      assert.ok(rooms.includes('CV2') && rooms.includes('CV3'), 'unvisited chart slots survive the staged unlock');
      if (process.env.SURVEY_SCREEN_DIR && !touch) {
        await page.screenshot({path:process.env.SURVEY_SCREEN_DIR + '/survey-unlocked-desktop.png'});
      }
      console.log(JSON.stringify({touch, rooms, result}));
      assert.deepEqual(errors, []);
      const expectedLocked = ['Quarry chart saved. It will appear once you unlock the map.',
        'حُفظ مخطّط المقلع. سيظهر بعد فتح الخريطة.',
        'Ocak krokisi kaydedildi. Haritayı açınca görünecek.',
        '采石场测绘已保存，解锁地图后即可查看。',
        'План каменоломни сохранён. Он появится после открытия карты.'];
      for (const [[lang,locked,earned],i] of result.langResults.map((item,i) => [item,i])) {
        assert.deepEqual(locked,{before:false,after:false,saved:chart,first:true,toast:expectedLocked[i],repeat:false},lang);
        assert.equal(earned.before,true,lang);
        assert.equal(earned.after,true,lang);
        assert.deepEqual(earned.saved,chart,lang);
        assert.ok(earned.toast && earned.toast !== locked.toast,lang);
      }
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
