'use strict';
// Diagnostic only: a scripted Boss.update at overlap, not a full fight or a
// requirement that all present contact behavior remain unchanged.
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
  try {
    const page = await browser.newPage({viewport:{width:1280,height:720},serviceWorkers:'block'});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto((process.env.CHIME_BASE || 'http://127.0.0.1:8220')+'/index.html');
    await page.waitForFunction(() => typeof Boss === 'function');
    const rows = await page.evaluate(() => {
      window.requestAnimationFrame = () => 0;
      const overlap = (st,offset) => {
        const save = newSave(1);
        save.time = 99; save.coresMax = 10; save.storyVersion = 2;
        Object.assign(save.flags,{woke:1,tut:1,crystal:1,ratchetRepaired:1,bossHorn:1,ratchetCamp:1});
        startGame(save); loadRoom('A9');
        G.dialog = G.cut = G.wake = G.trans = null; G.state = 'PLAY'; G.projs = [];
        const b = G.boss;
        if (!b || b.kind !== 'chime') throw Error('Expected real CHIME in A9');
        b.st = st; b.t = 0.35; b.handT = b.underT = b.vx = 0;
        b.vy = st === 'toll' ? CHIME_TOLL.v : 0;
        b.x = TILE * 23; b.y = 15 * TILE - b.h - (st === 'toll' ? 2 : 0);
        player.x = b.cx() - player.w / 2 + offset;
        player.y = 15 * TILE - player.h; player.iT = 0; player.cores = 10;
        const hits = [];
        const hurt = player.hurt;
        player.hurt = function (amount, from, src) {
          const c = this.cores;
          const r = hurt.call(this,amount,from,src);
          hits.push({src,amount,lost:c-this.cores});
          return r;
        };
        b.update(1/60);
        return {st,offset,after:b.st,hits,shots:G.projs.length};
      };
      return ['idle','ringwarn','notewarn','tollwarn','rest','toll','tollrest'].map(s=>overlap(s,0))
        .concat([overlap('toll',CHIME_TOLL.ring-1),overlap('toll',CHIME_TOLL.ring+1)]);
    });
    console.log(JSON.stringify(rows,null,2));
    assert.deepEqual(errors,[]);
    assert.ok(rows.every(r=>r.shots===0),'isolated body/toll without shots');
    assert.ok(rows.find(r=>r.st==='toll'&&r.offset===0).hits.some(h=>h.src==='chime.toll' && h.lost===2));
    assert.ok(!rows.at(-1).hits.some(h=>h.src==='chime.toll'));
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
