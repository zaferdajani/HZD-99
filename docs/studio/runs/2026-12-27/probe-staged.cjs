// Synthetic B4 saves/poses and storage snapshots, not ordinary traversal.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const out = path.join(__dirname, 'frames');
const url = process.env.GAME_URL || 'http://127.0.0.1:8220/index.html';
const sha = data => createHash('sha256').update(data).digest('hex');

(async () => {
  const r = await fetch(url);
  assert.equal(r.status, 200);
  const identity = sha(Buffer.from(await r.arrayBuffer()));
  assert.equal(identity, sha(fs.readFileSync(path.join(__dirname, '../../../../index.html'))));
  console.log('served index', identity);
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    for (const [name, width, height, face] of [['desktop', 960, 540, -1], ['phone', 844, 390, 1]]) {
      const page = await browser.newPage({ viewport: { width, height }, hasTouch: name === 'phone', serviceWorkers: 'block' });
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => typeof startGame === 'function');
      const info = await page.evaluate(async face => {
        window.requestAnimationFrame = () => 0;
        const sv = newSave(1); sv.time = 99;
        Object.assign(sv.flags, { woke: 1, tut: 1, crystal: 1, crystal2: 1, connector: 1, bossGlitch: 1 });
        startGame(sv); loadRoom('B4');
        const b = G.boss;
        if (b?.kind !== 'brood') throw Error('B4 did not place TALONHOST');
        G.cut = G.trans = G.wake = G.dialog = G.bossEntry = null;
        G.state = 'PLAY'; G.enemies = [];
        b.st = 'volley'; b.meet = false; b.t = .4;
        b._th = { face, fv: face }; b.dir = b.face = b.faceVis = face;
        player.x = b.x + b.w / 2 + face * 260; player.y = b.y + b.h - player.h;
        updateCam(player.x, player.y, G.roomDef.w * TILE, G.roomDef.h * TILE, 1);
        const sleep = () => new Promise(r => setTimeout(r, 65));
        for (let i = 0; i < 45; i++) { draw(performance.now()); if (b._eyeN && b._th.drawn?.key === 'th_atk1') break; await sleep(); }
        const begin = b._eyeW?.slice(0, 2);
        for (let i = 0; i < 18; i++) {
          b.x += face * 3;
          infEyeUpdate(1 / 60); draw(performance.now());
        }
        const ps = infEyeParticles(b);
        return { face, flip: b._th.drawn?.flip, strip: b._th.drawn?.key, eye: b._eyeN, begin, end: b._eyeW?.slice(0, 2),
          cls: infEyeClass(b), smoke: ps.length, allPurple: ps.length > 0 && ps.every(p => p.purple) };
      }, face);
      console.log(name, width, height, JSON.stringify(info));
      assert.equal(info.flip, face > 0);
      assert.equal(info.eye, 1);
      assert.equal(info.cls, 'purple');
      assert.ok(info.allPurple && info.smoke > 0 && info.begin[0] !== info.end[0]);
      await page.screenshot({ path: path.join(out, `${name}-talon.jpg`), type: 'jpeg', quality: 87 });
      const fade = await page.evaluate(() => {
        const b = G.boss, before = infEyeParticles(b).length, births = b._eyeBorn;
        b.purified = true; b.dead = true; b.deathFinale = true; b.pureT = 5; b.hp = 0; b.st = 'restlow';
        infEyeStopEmission(b); draw(performance.now());
        const immediate = infEyeParticles(b).length;
        for (let i = 0; i < 120; i++) infEyeUpdate(1 / 60);
        draw(performance.now());
        return { before, immediate, end: infEyeParticles(b).length, glow: b._eyeN || 0, newBirths: b._eyeBorn - births,
          restoredStrip: b._th.drawn?.key };
      });
      console.log(name, 'cure', JSON.stringify(fade));
      assert.deepEqual(fade, { before: info.smoke, immediate: info.smoke, end: 0, glow: 0, newBirths: 0, restoredStrip: 'th_idle' });
      await page.screenshot({ path: path.join(out, `${name}-cured.jpg`), type: 'jpeg', quality: 87 });
      assert.deepEqual(errors, []);
      await page.close();
    }
    // Actual localStorage and reload, with one deliberately rejected write in an isolated profile.
    const p = await browser.newPage({ serviceWorkers: 'block' });
    await p.goto(url, { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => typeof startGame === 'function');
    const forge = await p.evaluate(() => {
      window.requestAnimationFrame = () => 0;
      const sv = newSave(1); sv.theme = 'robo'; sv.time = 99;
      Object.assign(sv.flags, { woke: 1, tut: 1, heal: 1, bossHorn: 1, ghWon: 1, pl_cshard: 1 });
      sv.bench = { room: 'A0B', x: 150, y: 420 }; sv.bag.cshard = 1; sv.quests.ratchet_forge = 'active'; sv.iq = 20;
      startGame(sv); persist();
      const project = s => [!!s.bag.cshard, s.quests.ratchet_forge, !!s.flags.crystal, !!s.flags.ratchetCamp, s.iq];
      const q = questById('ratchet_forge'), write = Storage.prototype.setItem;
      Storage.prototype.setItem = function () { throw new DOMException('fixture', 'QuotaExceededError'); };
      let rejected;
      try { rejected = questPay(q); } finally { Storage.prototype.setItem = write; }
      const failed = [project(G.save), project(loadStored('robo'))];
      const retry = questPay(q), duplicate = questPay(q);
      return { rejected, failed, retry, duplicate, committed: project(loadStored('robo')) };
    });
    await p.reload({ waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => typeof loadStored === 'function');
    const reloaded = await p.evaluate(() => {
      const s = loadStored('robo');
      return [!!s.bag.cshard, s.quests.ratchet_forge, !!s.flags.crystal, !!s.flags.ratchetCamp, s.iq];
    });
    console.log('forge reload', JSON.stringify({ ...forge, reloaded }));
    const before = [true, 'active', false, false, 20], after = [false, 'done', true, true, 30];
    assert.deepEqual(forge, { rejected: false, failed: [before, before], retry: true, duplicate: false, committed: after });
    assert.deepEqual(reloaded, after);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
