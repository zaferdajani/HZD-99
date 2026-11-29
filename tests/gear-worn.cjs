// THE GEAR SHE WEARS, ON HER, IN EVERY MOVE — a PREVIEW behind a switch (owner's movement kit,
// 2026-11-29; js/gearworn.js, tools/gearfit.cjs). Held here, before he ever sees it switched on:
//   A  the table: every cell of idle/walk/run is fitted; every other cell of the moves it covers is
//      fitted or written in the table's log (a cell it cannot fit draws the plain hero, never a gap)
//   B  a boot's sole is on the ground where her foot is planted (±3 px: the boot drawn alone by the game
//      against the lowest of her round that foot's middle, on the ground moves only; measured on
//      the drawn pixels, at the cell's own size)
//   C  the far boot is BEHIND her: drawn before the near one, and nothing of her that is in front of
//      it changes where it is drawn
//   D  the pack is never drawn when she faces us (front views and her standing strips)
//   E  the shirt is laid only on her torso plate: no pixel of it outside the measured mask
//   F  switched OFF she is drawn exactly as the code without the gear draws her (pixel for pixel), in
//      every move sampled, both ways
//   G  switched ON nothing she does changes: her box, where she is, her hitbox, frame by frame
//   H  in the game, ON, with everything she owns: the items show, the far boot first, the exhaust only
//      during a dash (pack) and an air jump (heels); no page error
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
const A = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'assets/characters/hero/gear/anchors.json'), 'utf8'));
(async () => {
  console.log('── gear-worn — the kit on her, in motion, behind its switch');
  // ---- A: the table ----------------------------------------------------------------------------
  const famA = ['hzdIdle', 'gaitWalk', 'gaitRun'];
  const famB = ['transTakeoff', 'transAir', 'transLand', 'transDash', 'transSkid', 'transWall', 'heroStates'];
  const unfitA = famA.map(k => A.strips[k].frames.map((f, i) => f.ok ? null : k + ':' + i)).flat().filter(Boolean);
  check('A  every idle, walk and run cell is fitted', !unfitA.length, unfitA);
  const unlogged = [];
  for (const k of Object.keys(A.strips)) A.strips[k].frames.forEach((f, i) => { if (!f.ok && !A.log.some(l => l.startsWith(k + ' ') && new RegExp('\\b' + i + ':').test(l))) unlogged.push(k + ':' + i); });
  check('   every cell it cannot fit is written in its log (it draws the plain hero)', !unlogged.length, unlogged);
  const fitB = famB.map(k => A.strips[k].frames.filter(f => f.ok).length + '/' + A.strips[k].cells).join(' ');
  check('   the air, dash, skid and wall moves are fitted', famB.every(k => A.strips[k].frames.filter(f => f.ok).length >= A.strips[k].cells - 1), fitB);
  const badFit = []; for (const k in A.strips) A.strips[k].frames.forEach((f, i) => { if (f.ok && !(f.boots && f.boots.length && f.torso && f.torso.rle)) badFit.push(k + ':' + i); });
  check('   a fitted cell has a boot and a torso', !badFit.length, badFit);
  // ---- D (from the table) ----------------------------------------------------------------------
  const packFront = []; for (const k in A.strips) A.strips[k].frames.forEach((f, i) => { if (f.ok && f.pack && (f.view === 'front' || ['hzdIdle', 'hzdHeal', 'heroFidget', 'heroImpatient'].includes(k))) packFront.push(k + ':' + i); });
  check('D  no pack on a cell where she faces us, or on her standing strips', !packFront.length, packFront);

  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const R = await page.evaluate(async ({ famA, famB }) => {
    const out = {};
    const wait = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms && !fn()) await new Promise(r => setTimeout(r, 50)); return fn(); };
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
    Object.assign(sv.flags, { tut: 1, woke: 1, shellOwned: 1, shellOn: 1 });
    sv.abil = Object.assign(sv.abil || {}, { dash: 1, djump: 1, wall: 1 });
    sv.roomId = 'A1'; G.save = sv; startGame(sv); loadRoom('A1');
    G.state = 'PLAY'; G.dialog = G.cut = G.meet = G.wake = G.tut = null; G.enemies = []; G.boss = null;
    out.offByDefault = !gearWornOn();
    G.gearWorn = true; gearWornLoad();
    await wait(() => GEAR_WORN.fit, 15000);
    out.fit = !!GEAR_WORN.fit;
    const keys = [...famA, ...famB.filter(k => k !== 'heroStates'), 'swingClaw1', 'hzdHurt'];
    for (const k of keys) mediaFetch(k, 1);
    for (const k in window.GEAR_FIT.images) mediaFetch(k, 1);
    await wait(() => keys.every(k => MEDIA_RAW[k] && MEDIA_RAW[k].naturalWidth && MEDIA_LOW[k] !== 2) && Object.keys(window.GEAR_FIT.images).every(k => MEDIA_RAW[k] && MEDIA_RAW[k].naturalWidth), 20000);
    player.dashT = 0; player.boostT = 0;
    // one cell, at its own size (1 px = 1 cell px), on a clean canvas, as Player.draw has it drawn
    const fit = GEAR_WORN.fit;
    const shot = (key, f, only, flip) => {
      const St = fit.strips[key], cv = document.createElement('canvas'); cv.width = St.cw; cv.height = St.ch;
      const x = cv.getContext('2d', { willReadFrequently: true });
      G.gearWornOnly = only || null;
      HERO_ECHO.rec = true; drawStripCell(x, key, f, St.cells, St.cw / 2, St.ch, St.ch, !!flip); HERO_ECHO.rec = false;
      G.gearWornOnly = null;
      return { d: x.getImageData(0, 0, St.cw, St.ch).data, drawn: GEAR_WORN.drawn };
    };
    const unpack = (b64, W, H) => { const m = new Uint8Array(W * H), s = atob(b64); for (let k = 0; k < s.length;) { const y = s.charCodeAt(k), n = s.charCodeAt(k + 1); k += 2; for (let r = 0; r < n; r++, k += 2) for (let yy = y * 2; yy < y * 2 + 2 && yy < H; yy++) for (let xx = s.charCodeAt(k) * 2; xx < (s.charCodeAt(k) + s.charCodeAt(k + 1)) * 2 && xx < W; xx++) m[yy * W + xx] = 1; } return m; };
    const plainOf = (key, f) => { G.gearWorn = false; const s = shot(key, f); G.gearWorn = true; return s.d; };
    // ---- B: soles on the ground ----
    const ground = [], groundBad = [];
    // (on the GROUND: not the air arc, not the wall)
    for (const key of [...famA, ...famB.filter(k => !['heroStates', 'transAir', 'transWall'].includes(k))]) {
      const St = fit.strips[key];
      St.frames.forEach((F, f) => {
        if (!F.ok) return;
        for (const B of F.boots) {
          if (!B.planted) continue;
          const plain = plainOf(key, f), W = St.cw, H = St.ch;
          // the boot ALONE, on an empty canvas, as the game places it on this cell (its dark sole over her
          // dark sole would not show as a change), all of it (no occluder): its lowest drawn row
          const bc = document.createElement('canvas'); bc.width = W; bc.height = H; const bx = bc.getContext('2d', { willReadFrequently: true });
          GEAR_WORN.noClip = true; G.gearWornOnly = B.near ? 'bootNear' : 'bootFar';
          gearWornCell(bx, key, f, 0, 0, W, H);
          GEAR_WORN.noClip = false; G.gearWornOnly = null;
          const bd = bx.getImageData(0, 0, W, H).data;
          let boot = -1; const x0 = Math.max(0, B.box[0]), x1 = Math.min(W - 1, B.box[2]);
          for (let x = x0; x <= x1; x++) for (let y = H - 1; y > boot; y--) if (bd[(y * W + x) * 4 + 3] > 100) { boot = y; break; }
          // her ground under THIS foot: the lowest of her (the cape aside) in the columns round the foot's
          // middle (B.x) — not the other foot's, not a shin's
          let hers = -1;
          for (let x = Math.max(0, Math.round(B.x) - 10); x <= Math.min(W - 1, Math.round(B.x) + 10); x++)
            for (let y = H - 1; y > hers; y--) { const j = (y * W + x) * 4; if (plain[j + 3] > 100 && !(plain[j] > plain[j + 1] * 1.35 && plain[j] > plain[j + 2] * 1.35)) { hers = y; break; } }
          const dy = boot - hers; ground.push(dy);
          if (!(Math.abs(dy) <= 3)) groundBad.push(key + ':' + f + (B.near ? 'n' : 'f') + ' ' + dy);
        }
      });
    }
    out.ground = { n: ground.length, bad: groundBad };
    // ---- C: the far boot behind her ----
    let farChecked = 0; const farBad = [];
    for (const key of [...famA, ...famB.filter(k => k !== 'heroStates')]) {
      const St = fit.strips[key];
      St.frames.forEach((F, f) => {
        const B = F.ok && F.boots.find(b => !b.near); if (!B || !B.occ) return;
        const plain = plainOf(key, f), far = shot(key, f, 'bootFar').d, occ = unpack(B.occ, St.cw, St.ch);
        let n = 0, changed = 0;
        for (let j = 0; j < St.cw * St.ch; j++) if (occ[j]) { n++; const q = j * 4; if (Math.abs(far[q] - plain[q]) + Math.abs(far[q + 1] - plain[q + 1]) + Math.abs(far[q + 2] - plain[q + 2]) > 24) changed++; }
        if (n > 20) { farChecked++; if (changed > 0) farBad.push(key + ':' + f + ' ' + changed + '/' + n); }
      });
    }
    out.far = { checked: farChecked, bad: farBad };
    // ---- E: the shirt only on her torso plate ----
    let shirtChecked = 0; const shirtBad = [];
    for (const key of [...famA, ...famB.filter(k => k !== 'heroStates'), 'swingClaw1', 'hzdHurt']) {
      const St = fit.strips[key];
      St.frames.forEach((F, f) => {
        if (!F.ok) return;
        const plain = plainOf(key, f), sh = shot(key, f, 'shirt'), m = unpack(F.torso.rle, St.cw, St.ch);
        if (!(sh.drawn && sh.drawn.items.includes('shirt'))) { shirtBad.push(key + ':' + f + ' not drawn'); return; }
        shirtChecked++;
        let out1 = 0;
        for (let j = 0; j < St.cw * St.ch; j++) { const q = j * 4; if (Math.abs(sh.d[q] - plain[q]) + Math.abs(sh.d[q + 1] - plain[q + 1]) + Math.abs(sh.d[q + 2] - plain[q + 2]) + Math.abs(sh.d[q + 3] - plain[q + 3]) > 8 && !m[j]) out1++; }
        if (out1) shirtBad.push(key + ':' + f + ' ' + out1);
      });
    }
    out.shirt = { checked: shirtChecked, bad: shirtBad };
    // ---- F: OFF is the old hero, pixel for pixel (and G: ON changes nothing she does) ----
    // driven through the game's own update/draw with the clock held, the same inputs twice from the
    // same start: once OFF, once with the gear code removed from the page, once ON
    const realRAF = window.requestAnimationFrame;
    await new Promise(r => realRAF(r)); window.requestAnimationFrame = () => 0; await new Promise(r => setTimeout(r, 40));
    const realNow = performance.now.bind(performance), realRandom = Math.random;
    const cvMain = document.querySelector('canvas');
    // her, drawn by her own draw on a clean canvas, from a state put back exactly before each drawing
    // (her draw keeps clocks of its own: drawing twice from different states is not the same drawing)
    const herHash = () => {
      const o = document.createElement('canvas'); o.width = 400; o.height = 400; const x = o.getContext('2d', { willReadFrequently: true });
      const r0 = Math.random; let sd = 99; Math.random = () => { sd = (sd * 16807) % 2147483647; return (sd - 1) / 2147483646; };
      x.translate(200 - (player.x + player.w / 2), 320 - (player.y + player.h)); player.draw(x); Math.random = r0;
      const d = x.getImageData(0, 0, 400, 400).data; let h = 0; for (let q = 0; q < d.length; q++) h = (h * 31 + d[q]) >>> 0; return h;
    };
    const snap = () => { const s = {}; for (const k of Object.keys(player)) { const v = player[k]; s[k] = Array.isArray(v) ? v.slice() : (v && typeof v === 'object' && !(v instanceof HTMLElement)) ? Object.assign(Object.create(Object.getPrototypeOf(v)), v) : v; } return s; };
    const restore = (s) => { for (const k of Object.keys(s)) { const v = s[k]; player[k] = Array.isArray(v) ? v.slice() : (v && typeof v === 'object' && !(v instanceof HTMLElement)) ? Object.assign(Object.create(Object.getPrototypeOf(v)), v) : v; } };
    const keep = { cell: window.gearWornCell, done: window.gearWornShirtDone };
    const runSeq = (mode, compare) => {
      let clk = 100000, seed = 7;
      performance.now = () => clk; Math.random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
      const saveCopy = JSON.parse(JSON.stringify(sv));
      G.save = saveCopy; startGame(saveCopy); loadRoom('A1');
      G.state = 'PLAY'; G.dialog = G.cut = G.meet = G.wake = G.tut = null; G.enemies = []; G.boss = null; G.toasts = [];
      G.gearWorn = mode === 'on';
      const trace = [], cmp = { n: 0, ctrl: 0, off: 0, on: 0 };
      const press = (k, v) => { keys[k] = v; if (v) keysP[k] = 1; };
      const script = [[0, 'ArrowRight', 1], [40, 'Space', 1], [44, 'Space', 0], [52, 'Space', 1], [55, 'Space', 0], [70, 'ShiftLeft', 1], [72, 'ShiftLeft', 0], [90, 'ArrowRight', 0], [92, 'ArrowLeft', 1], [120, 'ArrowLeft', 0], [130, 'KeyX', 1], [132, 'KeyX', 0]];
      for (let i = 0; i < 150; i++) {
        for (const s of script) if (s[0] === i) press(s[1], s[2]);
        clk += 1000 / 60; mainLoop(clk);
        for (const k in keysP) delete keysP[k];
        trace.push([player.x, player.y, player.w, player.h, (player.swing ? JSON.stringify(player.hitbox()) : '-')].join(','));
        if (compare && i % 3 === 0) {
          const s = snap(), g0 = G.gearWorn;
          window.gearWornCell = undefined; window.gearWornShirtDone = undefined;
          const a = herHash(); restore(s); const a2 = herHash(); restore(s);          // the code without the gear, twice
          window.gearWornCell = keep.cell; window.gearWornShirtDone = keep.done;
          G.gearWorn = false; const b = herHash(); restore(s);                          // the gear code, OFF
          G.gearWorn = true; const c = herHash(); restore(s);                           // ...and ON
          G.gearWorn = g0;
          cmp.n++; if (a !== a2) { cmp.ctrl++; (cmp.at = cmp.at || []).push(i + ':' + G.lastStrip + ':' + (player.dashT > 0 ? 'D' : '') + (player.boostT > 0 ? 'B' : '')); } if (b !== a) cmp.off++; if (c !== a) cmp.on++;
        }
      }
      for (const k of ['ArrowRight', 'ArrowLeft', 'Space', 'ShiftLeft', 'KeyX']) keys[k] = 0;
      performance.now = realNow; Math.random = realRandom;
      return { trace, cmp };
    };
    runSeq('off', false);                    // (the first run after a fresh start is not like the rest)
    const off = runSeq('off', true), on = runSeq('on', false);
    out.offPix = off.cmp;
    out.trace = { same: on.trace.every((t, i) => t === off.trace[i]), first: on.trace.findIndex((t, i) => t !== off.trace[i]), n: on.trace.length };
    // ---- H: in the game, on: what is drawn, in what order, the exhaust only with its input ----
    G.gearWorn = true; G.gearWornOnly = null;
    const seen = { far: 0, near: 0, pack: 0, shirt: 0, packFlame: 0, heelFlame: 0, flameNoDash: 0, heelNoBoost: 0, orderBad: 0 };
    const cvx = document.createElement('canvas').getContext('2d');
    const look = () => {
      cvx.setTransform(1, 0, 0, 1, 0, 0); cvx.translate(200 - (player.x + player.w / 2), 300 - (player.y + player.h));
      player.draw(cvx);
      const d = GEAR_WORN.drawn; if (!d) return;
      const it = d.items;
      if (it.includes('bootFar')) seen.far++; if (it.includes('bootNear')) seen.near++; if (it.includes('pack')) seen.pack++; if (it.includes('shirt')) seen.shirt++;
      if (it.includes('packFlame')) { seen.packFlame++; if (!(player.dashT > 0)) seen.flameNoDash++; }
      if (it.includes('heelFlame')) { seen.heelFlame++; if (!(player.boostT > 0)) seen.heelNoBoost++; }
      if (it.includes('bootFar') && it.includes('bootNear') && it.indexOf('bootFar') > it.indexOf('bootNear')) seen.orderBad++;
    };
    {
      let clk = 200000; performance.now = () => clk;
      const saveCopy = JSON.parse(JSON.stringify(sv)); G.save = saveCopy; startGame(saveCopy); loadRoom('A1');
      G.state = 'PLAY'; G.dialog = G.cut = G.meet = G.wake = G.tut = null; G.enemies = []; G.boss = null; G.gearWorn = true;
      const script = [[0, 'ArrowRight', 1], [30, 'Space', 1], [34, 'Space', 0], [44, 'Space', 1], [47, 'Space', 0], [80, 'ShiftLeft', 1], [82, 'ShiftLeft', 0], [110, 'ArrowRight', 0]];
      for (let i = 0; i < 140; i++) {
        for (const s of script) if (s[0] === i) { keys[s[1]] = s[2]; if (s[2]) keysP[s[1]] = 1; }
        clk += 1000 / 60; mainLoop(clk); for (const k in keysP) delete keysP[k];
        look();
      }
      performance.now = realNow;
    }
    out.seen = seen; out.missing = [...GEAR_WORN.missing];
    G.gearWorn = null;
    return out;
  }, { famA, famB });
  check('   switched off by default (no URL flag, no save option)', R.offByDefault);
  check('   the table loads when it is switched on', R.fit);
  check('B  a planted boot\'s sole is on the ground within 3 px of her own', R.ground.n > 20 && !R.ground.bad.length, { checked: R.ground.n, bad: R.ground.bad });
  check('C  the far boot never draws over what of her is in front of it', R.far.checked > 10 && !R.far.bad.length, { checked: R.far.checked, bad: R.far.bad.slice(0, 8) });
  check('E  the shirt: no pixel outside her torso plate', R.shirt.checked > 30 && !R.shirt.bad.length, { checked: R.shirt.checked, bad: R.shirt.bad.slice(0, 8) });
  check('F  OFF draws her exactly as the code without the gear draws her (every 3rd frame of 150: run, jump, air jump, dash, turn, attack)', R.offPix.n > 40 && R.offPix.ctrl === 0 && R.offPix.off === 0, R.offPix);
  check('   (the same drawing twice is identical, and ON does differ: F compares something)', R.offPix.ctrl === 0 && R.offPix.on > 0, R.offPix);
  check('G  ON changes nothing she does: her box and hitbox frame by frame', R.trace.same, R.trace);
  check('H  in play: both boots, the pack and the shirt are drawn', R.seen.far > 0 && R.seen.near > 0 && R.seen.pack > 0 && R.seen.shirt > 0, R.seen);
  check('   the far boot is drawn before the near one, every frame', R.seen.orderBad === 0, R.seen.orderBad);
  check('   the pack fires only while she dashes, the heels only while she air-jumps — and both did', R.seen.packFlame > 0 && R.seen.heelFlame > 0 && !R.seen.flameNoDash && !R.seen.heelNoBoost, R.seen);
  console.log('     (cells drawn plain for want of a fit, this run: ' + (R.missing.join(' ') || 'none') + ')');
  check('   no page error', !errs.length, errs.slice(0, 3));
  await browser.close();
  console.log(bad ? '\nFAILED: ' + bad + ' check(s)' : '\nOK — she wears what she has on, in motion; off, she is as she was');
  process.exit(bad ? 1 : 0);
})();
