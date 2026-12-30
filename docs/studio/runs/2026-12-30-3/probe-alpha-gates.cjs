'use strict';
// Diagnostic only. Use the existing gate predicates and gateEnter in the
// compiled build. These staged placements are not an ordinary route.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const page = await browser.newPage({ serviceWorkers: 'block' });
    await page.addInitScript(() => { window.requestAnimationFrame = () => 0; });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof gateEnter === 'function' && typeof newSave === 'function');
    const rows = await page.evaluate(() => {
      const out = [];
      for (const [phase, flags] of [
        ['no blade', {}],
        ['blade only; not offered, not purified', { crystal: 1 }],
        ['blade; already offered, not purified', { crystal: 1, alphaLead: 1 }],
        ['blade, offered and purified', { crystal: 1, alphaLead: 1, bossGlitch: 1 }],
      ]) for (const [from, dest] of [['A2', 'A10R'], ['A10R', 'A10'], ['A10', 'A10R'], ['A10R', 'A2']]) {
        const save = newSave(1);
        Object.assign(save.flags, { woke: 1, tut: 1, nfMeet: 1, nfBreak: 1, opPod: 1 }, flags);
        startGame(save); loadRoom(from); G.state = 'PLAY';
        G.gateWalk = G.meet = G.bossEntry = G.trans = null;
        const d = gateDoorsAll(from).find(x => x.to === dest);
        if (!d) throw Error(from + ' missing door to ' + dest);
        player.x = gateWorldX(d) - player.w / 2;
        player.y = (G.roomDef.h - 3) * TILE - player.h;
        player.on = true;
        const here = gateHere()?.to;
        const genericLock = !!gateLocked(d);
        const entered = !!gateEnter();
        out.push({ phase, from, dest, here, genericLock, entered, gateWalk: G.gateWalk && G.gateWalk.to });
      }
      return out;
    });
    rows.forEach(x => console.log(JSON.stringify(x)));
    assert.equal(rows.length, 16);
    assert.ok(rows.every(x => x.here === x.dest && (!x.entered || x.gateWalk === x.dest)));
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
