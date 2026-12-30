'use strict';
// Staged RELOAD state, not a held purification or cinematic playthrough.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, serviceWorkers: 'block' });
    await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof loadRoom === 'function' && typeof beastLook === 'function');
    await page.locator('#cbload').waitFor({ state: 'detached', timeout: 30000 });
    const from = await page.evaluate(async () => {
      window.requestAnimationFrame = () => 0;
      const sv = newSave(1);
      Object.assign(sv.flags, { woke: 1, tut: 1, crystal: 1, bossGlitch: 1, bossChime: 1, nfMeet: 1, nfBreak: 1, sageTame_GA1D: 1 });
      startGame(sv); loadRoom('A4'); G.state = 'PLAY';
      G.dialog = G.meet = G.cut = G.bossEntry = G.trans = null;
      const b = G.boss;
      if (!b || b.kind !== 'glitch' || !b.purified) throw Error('missing restored reload lion');
      for (const k of ['beastStudioIdle', 'beastStudioStalk', ...LAIR_KEYS]) mediaFetch(k, 1);
      const ready = k => !!MEDIA_RAW[k]?.naturalWidth;
      for (let tries = 0; tries < 120 && !['beastStudioIdle', 'beastStudioStalk'].every(ready); tries++)
        await new Promise(r => setTimeout(r, 100));
      if (!['beastStudioIdle', 'beastStudioStalk'].every(ready)) throw Error('missing approved take');
      b.face = b.faceVis = 1; cam.x = b.x - 230;
      player.x = b.cx() + 380; player.y = Math.min(...groundColumnAt(player.x)) - player.h;
      G.dialog = null; G.state = 'PLAY'; overlayClear();
      draw(performance.now());
      return { x: b.x, key: b._stripPose?.key, cell: b._stripPose?.cell,
        look: beastLook(b), goldFlag: !!b.restoredGold, purified: b.purified, eyes: b._eyeN || 0 };
    });
    const walk = await page.evaluate(() => {
      const b = G.boss, poses = [], xs = [];
      for (let i = 0; i < 150; i++) {
        b.update(1 / 60);
        if (i % 5 === 0 || i === 149) {
          G.dialog = null; G.state = 'PLAY'; overlayClear();
          draw(performance.now());
          if (b.petWalk) {
            poses.push(b._stripPose?.key + ':' + b._stripPose?.cell);
            xs.push(b.x);
          }
        }
      }
      return { x: b.x, poses: [...new Set(poses)], samples: xs.length, eyes: b._eyeN || 0,
        look: beastLook(b), purified: b.purified };
    });
    console.log(JSON.stringify({ fixture: 'staged restored reload', from, walk }));
    assert.ok(from.purified && walk.purified && walk.samples >= 10 && walk.x - from.x > 100);
    assert.ok(walk.poses.filter(x => /^beastStudioStalk:\d+$/.test(x)).length >= 4, 'no advancing approved walk take');
    assert.equal(walk.eyes, 0);
    assert.deepEqual(errors, []);
    if (process.env.LION_RELOAD_SHOT) await page.screenshot({ path: process.env.LION_RELOAD_SHOT });
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
