// A PALM'S CROWN DOES NOT MOVE THE FRAME — playtest, 2026-12-03: "Landing on palm tops in A2/A5 cuts
// the camera to a different vertical slice of the room" (/tmp/gamer1/q35.png, g3.png).
// The frame is aimed at the ground she last stood on, and a jump does not move it (engine.js updateCam,
// owner 2026-11-14). But LANDING on a palm made the crown that ground: the frame swung up to 170 px in
// eight frames (steps of 20-36 px a frame) and the floor she had come from left the picture. A deck
// within a jump of the aimed ground is a PERCH now: the aim stays, she stands high in the frame the way
// she does at the top of a jump, and only a deck far above (a climb) moves it.
// Measured on the meadow's palms in A2 and A1, standing on the floor beside each, jumping up onto it:
//   A  from the moment she lands on a palm's crown the frame moves at most 24 px, never more than 8 px
//      in a frame (before: up to 170 px, eased up in steps of 10-24 px a frame)
//   B  ...and she is in the picture the whole time (head below the frame's top)
//   C  stepping back down to the floor beside it, the frame moves no more than the floor dropped (+24 px)
//   D  no page errors
//   node tests/perch-cam.cjs     (the repo served on :8220, or TEST_PORT)
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── perch-cam — a palm\'s crown does not move the frame');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const R = await page.evaluate(() => {
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; Object.assign(sv.flags, { tut: 1, woke: 1, nfMeet: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1, heal: 1, servoMet: 1 }); startGame(sv);
    const clear = () => { G.dialog = G.cut = G.panels = G.meet = G.wake = null; G.state = 'PLAY'; G.toasts = []; };
    const out = [];
    for (const room of ['A2', 'A1']) {
      loadRoom(room); clear(); G.enemies = [];
      const g = G.grid, runs = [];
      for (let y = 0; y < g.length; y++) { let x0 = -1; for (let x = 0; x <= g[0].length; x++) { const on = x < g[0].length && g[y][x] === '='; if (on && x0 < 0) x0 = x; if (!on && x0 >= 0) { runs.push([x0, x - 1, y]); x0 = -1; } } }
      const gyAt = (x) => { const c = groundColumnAt(x); return c && c.length ? Math.max.apply(null, c) : null; };
      for (const [a, b, y] of runs) {
        const mid = (a + b + 1) / 2 * 32, top = y * 32, floor = gyAt(mid);
        if (floor == null || floor - top > 200 || floor - top < 64) continue;       // within a single jump of the floor under it
        // (a jump into the mouth of the room above is followed by the frame on purpose — she has to see
        // where she is going, updateCam camJumping — so a crown right under it is not this measure)

        // a start on that same floor, a little to one side
        let sx = null; for (const d of [-110, 110, -150, 150]) { const f = gyAt(mid + d); if (f != null && Math.abs(f - floor) < 14 && tileAt(Math.floor((mid + d) / 32), Math.floor((f + 4) / 32)) !== '=') { sx = mid + d; break; } }
        if (sx == null) continue;
        player.x = sx - player.w / 2; player.y = gyAt(sx) - player.h; player.vx = player.vy = 0;
        for (let i = 0; i < 90; i++) { clear(); for (const k in keys) keys[k] = 0; update(1 / 60); }
        if (!player.on) continue;
        let c0 = cam.y, maxStep = 0, out_ = 0, landed = -1, minY = 1e9;
        for (let i = 0; i < 160; i++) {
          clear(); for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0;
          const dx = mid - (player.x + player.w / 2); if (Math.abs(dx) > 6) keys[dx > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1;
          if (i === 4 || i === 22) keysP.Space = 1; if (i < 40) keys.Space = 1;
          const cy = cam.y; update(1 / 60);
          // (measured from the landing on: what the frame does in the jump itself is the jump's rule)
          if (landed >= 0) maxStep = Math.max(maxStep, Math.abs(cam.y - cy));
          const z = cam.zoom || 1, vTop = cam.y + 270 * (1 - 1 / z);
          if (player.y < vTop) out_++; if (landed < 0) minY = Math.min(minY, player.y);
          if (landed < 0 && player.on && player.y + player.h <= top + 6) { landed = i; c0 = cy; }
        }
        if (landed < 0) continue;                     // (she did not get up there: not this palm's measure)
        if (minY < 4 * 32) continue;                  // (her jump rose into the mouth of the room above: the frame followed it there on purpose)
        const onTop = { room, run: [a, b, y], rise: Math.round(floor - top), moved: Math.round(Math.abs(cam.y - c0)), maxStep: +maxStep.toFixed(1), outOfFrame: out_ };
        // and back down to the floor beside it
        const c1 = cam.y, gy0 = player.y; let maxDown = 0, dir = sx < mid ? -1 : 1;
        // (walked off the crown until she stands on the floor again, and a beat after: never further,
        // a walk on into the next hollow or the next room is not this measure)
        let left = false, after = -1;
        for (let i = 0; i < 120 && after < 20; i++) { clear(); for (const k in keys) keys[k] = 0; if (after < 0) keys[dir > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1;
          const cy = cam.y; update(1 / 60); maxDown = Math.max(maxDown, Math.abs(cam.y - cy));
          if (!player.on) left = true; if (left && player.on) after++; }
        // (the floor she came down on may sit lower than the one she jumped from: that drop is hers to see)
        onTop.downStep = +maxDown.toFixed(1); onTop.downMoved = Math.round(Math.abs(cam.y - c1)); onTop.drop = Math.round(Math.max(0, player.y - (floor - player.h)));
        out.push(onTop);
      }
    }
    return out;
  });
  const A = R.filter(r => r.moved > 24 || r.maxStep > 8);
  check('A  from landing on a palm\'s crown, the frame moves <= 24 px, <= 8 px a frame (' + R.length + ' palms)', R.length >= 4 && !A.length, A.length ? A : R.map(r => r.room + r.run.join('-') + ':' + r.moved + '/' + r.maxStep));
  check('B  she is in the picture the whole time', R.every(r => r.outOfFrame === 0), R.filter(r => r.outOfFrame).map(r => r.room + r.run.join('-')));
  check('C  stepping back down, the frame moves no more than the floor dropped', R.every(r => r.downMoved <= r.drop + 24), R.map(r => r.downMoved + '/' + r.drop));
  check('D  no page errors', errs.length === 0, errs.slice(0, 2));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — a palm\'s crown does not move the frame');
})().catch(e => { console.error(e); process.exit(1); });
