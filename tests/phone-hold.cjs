// THE ROTATE SCREEN OWNS THE GLASS, AND THE GAME WAITS BEHIND IT (playtest,
// 2026-12-03, a phone held upright). Two findings, one cause: the rotate screen
// was only a picture.
//   1. One tap on "Rotate your phone" reached the title menu underneath and
//      switched Music: Off. Nothing must open or change by surprise.
//   2. Turned upright mid-fight, the machines kept moving at her. The game must
//      hold while the phone is upright and carry on when it is turned back.
// This drives the real build on a phone (Pixel 7, touch) in both pages:
//   A  upright on the title, a finger on every menu row changes nothing
//   B  turned, a tap reaches the menu again (the guard is only while upright)
//   C  mid-play, turned upright: the world's clock and every machine stand still
//   D  turned back: the world runs again
//   E  a film playing when the phone turns is paused, and played again after
//
//   node tests/phone-hold.cjs      (needs the repo served on :8220, or TEST_PORT)
const { chromium, devices } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0;
const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  console.log('── phone-hold — upright, the rotate screen takes every touch and the game waits');
  const UP = { width: 412, height: 839 }, SIDE = { width: 915, height: 412 };
  for (const pg of ['index.html', 'odyssey.html']) {
    const tag = pg === 'index.html' ? 'CLAWBYTE' : 'NOSTOS';
    const ctx = await b.newContext(Object.assign({}, devices['Pixel 7'], { serviceWorkers: 'block', viewport: UP }));
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.addInitScript(() => { try { localStorage.setItem('cb_intro_seen', '1'); } catch (e) {} });
    await p.goto('http://127.0.0.1:' + PORT + '/' + pg, { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => typeof startGame === 'function', { timeout: 20000 });
    await p.waitForTimeout(1500);
    const snap = () => p.evaluate(() => ({ state: G.state, menuIdx: G.menuIdx, music: MUSIC_ON, muted: MUTED, bright: BRIGHT_SET, lang: LANG }));
    // ---- A: a finger on every row of the title menu, upright
    const before = await snap();
    const rows = await p.evaluate(() => {
      const r = cv.getBoundingClientRect(), n = menuOptions().length, out = [];
      for (let i = 0; i < n; i++) out.push({ x: r.left + r.width / 2, y: r.top + (250 + i * 40) * r.height / 540 });
      return { rows: out, portrait: TOUCH.portrait };
    });
    for (const q of rows.rows) { await p.touchscreen.tap(q.x, q.y); await p.waitForTimeout(160); }
    // ...and a spread of taps across the whole glass
    for (let gy = 0.1; gy < 1; gy += 0.2) for (let gx = 0.15; gx < 1; gx += 0.35) { await p.touchscreen.tap(UP.width * gx, UP.height * gy); await p.waitForTimeout(60); }
    await p.waitForTimeout(400);
    const after = await snap();
    check(tag + '  A  upright: the rotate screen is up', rows.portrait === true);
    check(tag + '  A  ...and a finger on every title row (and across the glass) changes nothing', JSON.stringify(before) === JSON.stringify(after), { before, after });
    // ---- B: turned, the menu answers a tap again
    await p.setViewportSize(SIDE); await p.waitForTimeout(900);
    const music0 = await p.evaluate(() => MUSIC_ON);
    const mrow = await p.evaluate(() => { const r = cv.getBoundingClientRect(), i = menuOptions().indexOf('music'); return { x: r.left + r.width / 2, y: r.top + (250 + i * 40) * r.height / 540 }; });
    await p.touchscreen.tap(mrow.x, mrow.y); await p.waitForTimeout(500);
    const music1 = await p.evaluate(() => MUSIC_ON);
    check(tag + '  B  turned: a tap on the Music row reaches it (the guard is only while upright)', music1 !== music0, { music0, music1 });
    // ---- C/D: mid-play, turned upright and back
    await p.evaluate(() => {
      const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
      Object.assign(sv.flags, { tut: 1, woke: 1, crystal: 1, bossGlitch: 1, mapSeen: 1 });
      startGame(sv); G.dialog = null; G.cut = null; G.wake = null; G.state = 'PLAY';
      inputSuspended = false;
      // a room with machines walking in it
      for (const id of ['A1', 'A3', 'B1', 'B2', 'A6', 'A7']) {
        if (!ROOMS[id]) continue;
        loadRoom(id); G.dialog = null; G.state = 'PLAY';
        if ((G.enemies || []).some(e => !e.dead && !e.disabled)) break;
      }
    });
    await p.waitForTimeout(1200);
    await p.evaluate(() => { G.dialog = null; G.cut = null; G.state = 'PLAY'; inputSuspended = false; });
    const world = () => p.evaluate(() => ({ state: G.state, clock: G.simClock || 0, foes: (G.enemies || []).map(e => Math.round(e.x * 10) / 10 + ',' + Math.round(e.y * 10) / 10).join('|'), px: player ? Math.round(player.x * 10) / 10 : null }));
    const w0 = await world();
    await p.setViewportSize(UP); await p.waitForTimeout(300);
    const w1 = await world(); await p.waitForTimeout(1200); const w2 = await world();
    check(tag + '  C  upright mid-play: the world clock stands still', w2.clock === w1.clock, { w1: w1.clock, w2: w2.clock });
    check(tag + '  C  ...and every machine and she stand where they were', w2.foes === w1.foes && w2.px === w1.px, { n: (w1.foes.match(/\|/g) || []).length + (w1.foes ? 1 : 0), same: w2.foes === w1.foes, px: [w1.px, w2.px] });
    await p.setViewportSize(SIDE); await p.waitForTimeout(1200);
    const w3 = await world();
    check(tag + '  D  turned back: the world runs again', w3.clock > w2.clock + 0.1, { upright: w2.clock, back: w3.clock, before: w0.clock });
    check(tag + '  D  ...with machines in it, and they move again (the control: this room is alive)', w1.foes.length > 0 && w3.foes !== w2.foes, { room: await p.evaluate(() => G.roomId), moved: w3.foes !== w2.foes });
    // ---- E: a film playing when the phone turns is held and resumed
    const film = await p.evaluate(() => {
      const v = { paused: false, pauses: 0, plays: 0, pause() { this.paused = true; this.pauses++; }, play() { this.paused = false; this.plays++; return Promise.resolve(); } };
      const real = window.tUpright, cut0 = G.cut;
      G.cut = { v };
      window.tUpright = () => true; const held = tUprightStep(); const pausedUp = v.paused;
      tUprightStep();                                   // a second upright frame pauses nothing twice
      window.tUpright = () => false; const ran = tUprightStep();
      window.tUpright = real; G.cut = cut0;
      return { held, pausedUp, pauses: v.pauses, ran, plays: v.plays, playing: !v.paused };
    });
    check(tag + '  E  a film playing as the phone turns upright is paused once, and played again when it turns back', film.held === true && film.pausedUp && film.pauses === 1 && film.ran === false && film.plays === 1 && film.playing, film);
    check(tag + '  no page errors', errs.length === 0, errs.slice(0, 2));
    await ctx.close();
  }
  await b.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — upright, nothing is touched and nothing moves; turned back, it all carries on');
})().catch(e => { console.error(e); process.exit(1); });
