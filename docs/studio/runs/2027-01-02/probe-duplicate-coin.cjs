'use strict';
// Isolate the pre-owned coin case. No earlier cave pickup can populate this slot.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const page = await browser.newPage({ serviceWorkers: 'block' });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(() => { window.requestAnimationFrame = () => 0; });
    await page.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof doInteract === 'function');
    const data = await page.evaluate(() => {
      const load = room => {
        loadRoom(room); overlayClear(); G.dialog = G.cut = G.trans = G.meet = null; G.state = 'PLAY';
      };
      const coin = () => G.statics.find(s => s.type === 'secret' && s.extra === 'coin');
      const sv = newSave(1); sv.theme = 'robo'; sv.flags.woke = sv.flags.tut = 1;
      sv.relics.push('coin'); // the state after A7's quest payout, not an ordinary A7 run
      startGame(sv); load('A11');
      if (!coin() || !persist()) throw Error('could not establish the isolated starting state');
      const shape = s => ({ owned: s.relics.filter(x => x === 'coin').length,
        scrap: s.scrap, receipt: !!s.flags.sr_coin });
      const before = shape(loadStored('robo'));
      doInteract(coin());
      const atPickup = { ...shape(G.save), physical: !!coin(), state: G.state };
      const diskImmediate = shape(loadStored('robo'));
      load('A13');
      const onward = { physical: !!coin(), terms: G.statics.filter(s => s.type === 'term').length };
      persistFlush(); // equivalent to an ordinary pagehide after the crossing
      const diskAfterCrossing = shape(loadStored('robo'));
      return { build: BUILD_ID, before, atPickup, diskImmediate, onward, diskAfterCrossing };
    });
    console.log(JSON.stringify(data, null, 2));
    assert.deepEqual(errors, []);
    assert.deepEqual(data.before, { owned: 1, scrap: 0, receipt: false });
    assert.deepEqual(data.atPickup, { owned: 1, scrap: 0, receipt: true, physical: false, state: 'PLAY' });
    assert.deepEqual(data.diskImmediate, data.before);
    assert.deepEqual(data.onward, { physical: false, terms: 1 });
    assert.deepEqual(data.diskAfterCrossing, { ...data.before, receipt: true });
    console.log('Confirmed on an isolated slot: no-pay pickup writes only in memory initially; normal crossing flush later persists the shared receipt.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
