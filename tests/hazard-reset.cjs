// A RESET DOES NOT THROW HER BACK IN — playtest, 2026-12-03: "in B2 (Conduits) and E2 (Nest) holding
// right drops her into a saw pit, fade to black, reset to the same spot, again and again, a core each
// time ... a reset must put her somewhere she isn't immediately thrown back into."
// Measured holding RIGHT from each room's west door for 20 s with the room's machines taken out,
// before -> after (js/game.js hazardRescue, js/entities.js lastSafe / hzLatch):
//   B2  4 resets and dead (5 -> 0 cores), set down on the entry ledge 20 tiles back each time
//   E2  21 resets in 25 s, set down 4 tiles from the teeth facing them
//   A  holding the stick that carried her in, she is reset ONCE: the held direction is let go of
//      first (she moves that way again once she has released it)
//   B  she is set down at least two tiles clear of the teeth, facing away from them
//   C  ...and near: on B2's rolling floor the reset is within 8 tiles of the pit, not back on the ledge
//   D  released and pressed again, she walks toward them again (the hold is not a lock)
//   E  no page errors
//   node tests/hazard-reset.cjs     (the repo served on :8220, or TEST_PORT)
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── hazard-reset — a reset sets her down clear of the teeth, and the held stick does not walk her back in');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const R = {};
  for (const room of ['B2', 'E2']) {
    R[room] = await page.evaluate((room) => {
      window.requestAnimationFrame = () => 0;
      const sv = newSave(1); sv.time = 99; Object.assign(sv.flags, { tut: 1, woke: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1, heal: 1, nfMeet: 1, hzTold: 1 });
      G.trans = null; startGame(sv); G.trans = null; loadRoom(room, 'L'); G.state = 'PLAY'; G.enemies = [];   // (no crossing left over from the last room's walk)
      const teeth = (x) => { const tx = Math.floor((x + player.w / 2) / TILE), ty = Math.floor((player.y + player.h + 12) / TILE); let d = 99;
        for (let y = ty - 1; y <= ty + 1; y++) for (let xx = tx - 12; xx <= tx + 12; xx++) { const c2 = tileAt(xx, y); if (c2 === '^' || c2 === 'v') d = Math.min(d, Math.abs(xx - tx)); } return d; };
      const step = (dir) => { G.dialog = G.cut = G.panels = G.meet = G.wake = null; G.state = 'PLAY'; G.toasts = [];
        for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0; if (dir) keys[dir > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; update(1 / 60); };
      const resets = []; let was = false, pitX = null;
      for (let f = 0; f < 60 * 20 && !player.dead; f++) {
        step(1);
        if (G.rescue && !was) { pitX = player.x; resets.push({ t: +(f / 60).toFixed(2) }); }
        if (was && !G.rescue && resets.length && resets[resets.length - 1].clear == null) {
          const r = resets[resets.length - 1]; r.clear = teeth(player.x); r.face = player.face; r.back = +((pitX - player.x) / TILE).toFixed(1);
        }
        was = !!G.rescue;
      }
      const at0 = player.x;
      for (let f = 0; f < 10; f++) step(0);          // let go
      for (let f = 0; f < 30; f++) step(1);          // and press again
      return { resets, dead: player.dead, cores: player.cores, movedAfter: Math.round(player.x - at0) };
    }, room);
  }
  for (const room of ['B2', 'E2']) {
    const r = R[room], first = r.resets[0] || {};
    check('A  ' + room + ': holding the stick for 20 s, she is reset at most once', r.resets.length <= 1 && !r.dead, { resets: r.resets.length, cores: r.cores });
    check('B  ' + room + ': set down two tiles clear of the teeth, facing away', !r.resets.length || (first.clear >= 2 && first.face === -1), first);
    if (room === 'B2') check('C  B2: the reset is near the pit (within 8 tiles), not back at the entry ledge', !r.resets.length || first.back <= 8, first);
    check('D  ' + room + ': released and pressed again, she walks that way again', r.movedAfter > 20, r.movedAfter + ' px');
  }
  check('E  no page errors', errs.length === 0, errs.slice(0, 2));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — a reset sets her down clear, and waits for her to let go');
})().catch(e => { console.error(e); process.exit(1); });
