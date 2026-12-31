'use strict';
// Stage the real B1 teaser renderer at 1280x720. Doorway eligibility is
// exercised separately in tests/panels.cjs and tests/den-gate.cjs.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, serviceWorkers: 'block' });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); });
    await page.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
    await page.locator('#cbload').waitFor({ state: 'detached', timeout: 30000 });
    await page.waitForFunction(() => typeof panelsStart === 'function');
    const result = await page.evaluate(async () => {
      window.requestAnimationFrame = () => 0;
      const save = newSave(1);
      Object.assign(save.flags, { woke: 1, tut: 1, crystal: 1, nfMeet: 1, bossChime: 1, sageTame_GA1D: 1, bossGlitch: 1 });
      startGame(save); loadRoom('B1');
      G.dialog = G.cut = G.meet = G.trans = null; G.state = 'PLAY'; overlayClear();
      if (!panelsStart('ch2')) throw Error('could not start staged teaser');
      for (let n = 0; n < 120 && !panelsLoaded(panelsSeq('ch2')); n++) await new Promise(r => setTimeout(r, 100));
      const p = G.panels;
      p.ph = 'play'; p.t = .7;
      draw(performance.now());
      return { build: BUILD_ID, room: G.roomId, state: G.state, visible: p.i,
        loaded: panelsLoaded(p.seq), cards: p.list.map(x => ({ ref: x.ref, cap: x.cap, src: x.src })) };
    });
    console.log(JSON.stringify(result, null, 2));
    assert.equal(result.room, 'B1');
    assert.equal(result.visible, 0);
    assert.equal(result.state, 'PANELS');
    assert.ok(result.loaded);
    assert.deepEqual(errors, []);
    if (process.env.TEASER_SHOT) await page.screenshot({ path: process.env.TEASER_SHOT });
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
