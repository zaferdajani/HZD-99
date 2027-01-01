'use strict';
// Diagnostic for a shared reward across actual rooms in one staged save.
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
    const result = await page.evaluate(() => {
      const rows = [];
      function visit(room, take) {
        loadRoom(room); overlayClear();
        G.dialog = G.cut = G.meet = G.trans = null; G.state = 'PLAY';
        const coin = G.statics.find(s => s.type === 'secret' && s.extra === 'coin');
        const data = { room, coin: !!coin, terminals: G.statics.filter(s => s.type === 'term').length,
          before: G.save.relics.filter(r => r === 'coin').length, scrapBefore: G.save.scrap };
        if (coin && take) doInteract(coin);
        return { ...data, after: G.save.relics.filter(r => r === 'coin').length, scrapAfter: G.save.scrap,
          receipt: !!G.save.flags.sr_coin, rewardCard: G.state === 'ITEM' || G.state === 'DIALOG' };
      }
      for (const [first, second, awarded] of [['A11','A13',false],['A13','A11',false],['A11','A13',true]]) {
        const sv = newSave(1);
        sv.theme = 'robo'; sv.flags.woke = sv.flags.tut = 1;
        if (awarded) sv.relics.push('coin'); // model the A7 reward already in inventory
        startGame(sv);
        const a = visit(first, true);
        const reloaded = loadStored('robo');
        if (!reloaded) throw Error('coin pickup did not persist');
        startGame(reloaded);
        rows.push({ awarded, first: a, second: visit(second, false) });
      }
      return { build: BUILD_ID, rows };
    });
    console.log(JSON.stringify(result, null, 2));
    assert.deepEqual(errors, []);
    assert.equal(result.rows.length, 3);
    for (const row of result.rows) {
      assert.equal(row.first.coin, true);
      assert.equal(row.first.after, 1);
      assert.equal(row.first.receipt, true);
      assert.equal(row.second.coin, false);
      assert.equal(row.second.after, 1);
      assert.equal(row.second.receipt, true);
    }
    const prior = result.rows.find(r => r.awarded).first;
    assert.equal(prior.before, 1);
    assert.equal(prior.scrapAfter, prior.scrapBefore);
    assert.equal(prior.rewardCard, false);
    console.log('Reproduced shared coin suppression and a silent no-pay pickup after prior relic award (staged placement and reload).');
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
