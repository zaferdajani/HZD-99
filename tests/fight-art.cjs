// A FIGHT WAITS FOR ITS PICTURES (owner, 2026-12-07, landing on GRAVEHORN: "Why does the test mode show me this
// artwork? That is an old one that should not exist anymore"). js/artveil.js. With every image held back 0.6 s (a
// phone's line), each of the 26 fights is landed on through the real frame loop:
//   A  the arena is behind an opaque dark the whole time its pictures are coming — no code-drawn body is ever seen
//   B  the dark lifts on its own, well inside its ceiling
//   C  then for 2 s the boss's own drawing asks for no picture that is not here (it is drawn from its art, never
//      from a stand-in branch, which is only reached while its art is missing)
//   D  the veil lives in the frame loop: a harness stepping update() itself sees the fight run at once
//   E  no page errors
//   node tests/fight-art.cjs      (needs the repo served on TEST_PORT, default 8220)
const { chromium } = require('playwright');
let bad = 0;
const check = (n, ok, d) => { console.log('  ' + (ok ? 'ok  ' : 'FAIL') + ' ' + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── fight-art — every fight shown only from its own pictures, behind a loading dark until they are in');
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); });
  await p.goto(process.env.GAME_URL || ('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html'));
  await p.waitForFunction(() => { try { return typeof artVeilOn === 'function' && !!ROOMS && typeof startGame === 'function'; } catch (e) { return false; } }, null, { polling: 250, timeout: 60000 });
  await p.waitForTimeout(2000);
  await p.route(/\.(webp|png|jpg|jpeg)(\?.*)?$/, async r => { await new Promise(z => setTimeout(z, 600)); r.continue(); });
  await p.evaluate(() => {
    window.__miss = []; window.__inFoe = 0;
    const di = CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage = function (im) {
      if (window.__inFoe && im instanceof HTMLImageElement && !(im.complete && im.naturalWidth)) window.__miss.push('img:' + (im.__k || String(im.src).slice(-40)));
      return di.apply(this, arguments);
    };
    const mf = mediaFetch;
    mediaFetch = function (k) { if (window.__inFoe && !MEDIA_RAW[k] && MEDIA_SRC.images[k]) window.__miss.push(k); return mf.apply(this, arguments); };
    window.__foe = () => (G.boss && G.boss.hp > 0 ? G.boss : null) || (G.enemies || []).find(e => !e.dead && (e instanceof Boss || e.kind === 'sage'));
  });
  const n = await p.evaluate(() => lpFights().length);
  const fail = { veil: [], dark: [], slow: [], miss: [] };
  for (let i = 0; i < n; i++) {
    const r0 = await p.evaluate((i) => {
      const f = lpFights()[i]; lpFightLoad(f);
      const foe = window.__foe();
      if (foe && !foe.__wrapped) { const d0 = foe.draw; foe.draw = function () { window.__inFoe++; try { return d0.apply(this, arguments); } finally { window.__inFoe--; } }; foe.__wrapped = 1; }
      return { name: lpFightName(f), on: artVeilOn() };
    }, i);
    if (!r0.on) fail.veil.push(r0.name);
    let dark = true; const t0 = Date.now();
    while (Date.now() - t0 < 60000) {
      const s = await p.evaluate(() => {
        if (!artVeilOn()) return { on: false };
        const d = c.getImageData(0, 0, c.canvas.width, c.canvas.height).data; let lit = 0;
        for (let j = 0; j < d.length; j += 4 * 97) if (d[j] + d[j + 1] + d[j + 2] > 120) lit++;
        return { on: true, lit };
      });
      if (!s.on) break;
      if (s.lit > 60) dark = false;
      await p.waitForTimeout(100);
    }
    const secs = (Date.now() - t0) / 1000;
    if (!dark) fail.dark.push(r0.name);
    if (secs > 30) fail.slow.push(r0.name + ' ' + secs.toFixed(1) + 's');
    const miss = await p.evaluate(async () => { window.__miss = []; await new Promise(z => setTimeout(z, 2000)); return [...new Set(window.__miss)]; });
    if (miss.length) fail.miss.push(r0.name + ': ' + miss.slice(0, 4).join(','));
  }
  check('A  every fight lands behind its loading dark', !fail.veil.length, fail.veil);
  check('A  ...and the dark is opaque while its pictures come (no body, no stand-in seen)', !fail.dark.length, fail.dark);
  check('B  ...and lifts on its own (under 30 s with every picture 0.6 s late)', !fail.slow.length, fail.slow);
  check('C  then the boss is drawn from its own pictures: for 2 s it asks for none that is not here', !fail.miss.length, fail.miss);
  const d = await p.evaluate(() => {
    const keep = window.requestAnimationFrame; G.state = 'MENU';
    const f = lpFights()[0]; lpFightLoad(f); const t0 = G.save.time;
    for (let i = 0; i < 30; i++) update(1 / 60);
    return { veil: artVeilOn(), ran: G.save.time - t0 > 0.4 };
  });
  check('D  a harness stepping update() itself is not held by it', d.ran, d);
  check('E  no page errors', !errs.length, [...new Set(errs)].slice(0, 4));
  await b.close();
  console.log(bad ? '\n' + bad + ' failed' : '\nall good');
  process.exit(bad ? 1 : 0);
})();
