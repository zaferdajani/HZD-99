// THE GEAR SHE WEARS, IN PLACE OF WHAT IT COVERS, IN EVERY MOVE — a PREVIEW behind a switch (owner's
// movement kit, 2026-11-29; js/gearworn.js, tools/gearfit.cjs). The owner, of the first cut that laid
// the gear OVER her: "Instead of wearing the boots should actually replace the parts it is covering.
// That's the only way you can fit it in the game without glitching like now." Held here, so that laying
// over cannot come back:
//   A  the table: every cell of idle/walk/run is fitted; a cell it cannot fit draws the nearest fitted
//      cell of its strip (never a pop), and every one is written in its log
//   R  REPLACED, NOT OVERLAID, measured on the composed cell at its own pixels against her plain cell:
//      each boot alone — not one pixel of her own foot below the ankle shows (it is boot, or taken away
//      with the foot at its rim); no hole where her foot was (only her outermost rim may go clear);
//      nothing of her outside what the boot takes is changed (the far boot is BEHIND her: where the far
//      leg passes behind the near, the near is untouched)
//      the shirt alone — every pixel of her torso plate is the hide (not her plate through it), and
//      nothing outside the plate changes
//      the pack alone — wherever the pack shows, it is the pack (no cape through it), and outside it
//      nothing changes
//   B  a boot's sole is on the ground where her foot is planted (±3 px of the lowest of her round that
//      foot's middle; on the ground moves only)
//   D  the pack is never drawn when she faces us (front views and her standing strips)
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
  console.log('── gear-worn — the kit in place of what it covers, in motion, behind its switch');
  // ---- A: the table ----------------------------------------------------------------------------
  const famA = ['hzdIdle', 'gaitWalk', 'gaitRun'];
  const famB = ['transTakeoff', 'transAir', 'transLand', 'transDash', 'transSkid', 'transWall', 'heroStates'];
  const unfitA = famA.map(k => A.strips[k].frames.map((f, i) => f.ok ? null : k + ':' + i)).flat().filter(Boolean);
  // (a cell the fit cannot place without leaving her foot bare draws its neighbour — said, and counted)
  check('A  every idle, walk and run cell is fitted, or draws its nearest fitted neighbour', famA.every(k => A.strips[k].frames.every(f => f.ok || (f.use != null && A.strips[k].frames[f.use].ok))), { carried: unfitA });
  const unlogged = [], popped = [];
  let carried = 0;
  for (const k of Object.keys(A.strips)) A.strips[k].frames.forEach((f, i) => {
    if (f.ok) return;
    if (!A.log.some(l => l.startsWith(k + ' ') && new RegExp('\\b' + i + ':').test(l))) unlogged.push(k + ':' + i);
    if (f.use == null || !A.strips[k].frames[f.use] || !A.strips[k].frames[f.use].ok) popped.push(k + ':' + i); else carried++;
  });
  check('   every cell it cannot fit is written in its log', !unlogged.length, unlogged);
  check('   ...and draws the nearest fitted cell of its strip, never a pop to the plain hero', !popped.length, { carried, popped });
  const fitB = famB.map(k => A.strips[k].frames.filter(f => f.ok).length + '/' + A.strips[k].cells).join(' ');
  check('   the air, dash, skid and wall moves are fitted', famB.every(k => A.strips[k].frames.filter(f => f.ok).length >= A.strips[k].cells - 1) || famB.every(k => A.strips[k].frames.every(f => f.ok || f.use != null)), fitB);
  const badFit = []; for (const k in A.strips) A.strips[k].frames.forEach((f, i) => { if (f.ok && !(f.boots && f.boots.length && f.torso && f.torso.rle && f.boots.every(B => B.cut && B.foot && B.miss === 0))) badFit.push(k + ':' + i); });
  check('   a fitted cell has a boot covering all of each foot, a cut and a torso', !badFit.length, badFit);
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
    await wait(() => GEAR_WORN.fit, 20000);
    out.fit = !!GEAR_WORN.fit;
    const fit = GEAR_WORN.fit;
    const STRIPS = Object.keys(fit.strips);
    for (const k of STRIPS) mediaFetch(k, 1);
    for (const k in window.GEAR_FIT.images) mediaFetch(k, 1);
    await wait(() => STRIPS.every(k => MEDIA_RAW[k] && MEDIA_RAW[k].naturalWidth && MEDIA_LOW[k] !== 2) && Object.keys(window.GEAR_FIT.images).every(k => MEDIA_RAW[k] && MEDIA_RAW[k].naturalWidth), 30000);
    player.dashT = 0; player.boostT = 0;
    // a cell at its own size (1 px = 1 cell px) on a clean canvas: plain, or composed by the game with
    // one item alone
    const cellCv = (St) => { const cv = document.createElement('canvas'); cv.width = St.cw; cv.height = St.ch; return cv.getContext('2d', { willReadFrequently: true }); };
    const plainOf = (key, f) => { const St = fit.strips[key], x = cellCv(St), im = MEDIA_RAW[key], cw = im.naturalWidth / St.cells; x.drawImage(im, f * cw, 0, cw, im.naturalHeight, 0, 0, St.cw, St.ch); return x.getImageData(0, 0, St.cw, St.ch).data; };
    const gearOf = (key, f, only) => { const St = fit.strips[key], x = cellCv(St); G.gearWornOnly = only; const ok = gearWornDrawCell(x, key, f, St.cells, MEDIA_RAW[key], 0, 0, St.cw, St.ch); G.gearWornOnly = null; return ok ? x.getImageData(0, 0, St.cw, St.ch).data : null; };
    // an item alone at its placement (the boot, the pack), on a clean canvas
    const itemOf = (St, item, P) => { const x = cellCv(St); gearWornSprite(x, item, P); return x.getImageData(0, 0, St.cw, St.ch).data; };
    const unpack = (b64, W, H) => { const m = new Uint8Array(W * H), s = atob(b64), w = k => s.charCodeAt(2 * k) | (s.charCodeAt(2 * k + 1) << 8); for (let k = 0; k < s.length >> 1;) { const y = w(k), n = w(k + 1); k += 2; for (let r = 0; r < n; r++, k += 2) for (let xx = w(k); xx < w(k) + w(k + 1); xx++) m[y * W + xx] = 1; } return m; };
    const diff = (a, b, q) => Math.abs(a[q] - b[q]) + Math.abs(a[q + 1] - b[q + 1]) + Math.abs(a[q + 2] - b[q + 2]) + Math.abs(a[q + 3] - b[q + 3]);
    // ---- R: replaced, not overlaid ----
    const rep = { boots: 0, herShows: [], holes: [], changedOutside: [], shirt: 0, shirtBad: [], pack: 0, packBad: [], bare: [] };
    for (const key of STRIPS) {
      const St = fit.strips[key], W = St.cw, H = St.ch;
      St.frames.forEach((F, f) => {
        if (!F.ok) return;
        const plain = plainOf(key, f);
        // each class of boot alone (the near ones — both, seen from the front — then the far one)
        for (const near of [true, false]) {
          const Bs = F.boots.filter(B => B.near === near); if (!Bs.length) continue;
          const g = gearOf(key, f, near ? 'bootNear' : 'bootFar'); if (!g) { rep.herShows.push(key + ':' + f + ' not drawn'); continue; }
          const bx = cellCv(St); for (const B of Bs) gearWornSprite(bx, 'boots', B); const boot = bx.getImageData(0, 0, W, H).data;
          const foot = new Uint8Array(W * H), cut = new Uint8Array(W * H), drop = new Uint8Array(W * H);
          for (const B of Bs) { const a = unpack(B.foot, W, H), b = unpack(B.cut, W, H), c = B.drop ? unpack(B.drop, W, H) : null; for (let j = 0; j < W * H; j++) { foot[j] |= a[j]; cut[j] |= b[j]; if (c) drop[j] |= c[j]; } }
          let shows = 0, holes = 0, outside = 0;
          for (let j = 0; j < W * H; j++) {
            const q = j * 4;
            if (foot[j]) {
              // her own pixel still there: unchanged, where the boot alone would have been something else
              if (diff(g, plain, q) < 12 && g[q + 3] > 100 && diff(g, boot, q) > 12 && (boot[q + 3] <= 128 || diff(boot, plain, q) > 40)) shows++;   // (a boot pixel that happens to look like hers is the boot)
              // a hole: clear where her foot was, other than her outermost rim
              if (g[q + 3] < 160 && plain[q + 3] >= 250 && !drop[j]) holes++;   // (a boot's soft edge over her soft cut is never under 75%)
            } else if (!cut[j] && !drop[j] && plain[q + 3] >= 254 && diff(g, plain, q) > 24) {
              // outside what the boot takes, she is untouched — except where a near boot is drawn over her
              if (!(near && boot[q + 3] > 0)) outside++;
            }
          }
          rep.boots += Bs.length;
          if (shows) rep.herShows.push(key + ':' + f + (near ? 'n' : 'f') + ' ' + shows);
          if (holes) rep.holes.push(key + ':' + f + (near ? 'n' : 'f') + ' ' + holes);
          if (outside) rep.changedOutside.push(key + ':' + f + (near ? 'n' : 'f') + ' ' + outside);
        }
        // NO BARE FOOT ANYWHERE: with both boots on, of her own pixels in the lowest band of her figure
        // (where her feet are when she stands on them), hardly any is left as it was — a foot the fit
        // never found would be all there
        if (F.boots.some(B => B.planted) && [...famA, ...famB].includes(key)) {   // (her moves on her feet: an attack's blade or a fall's body lies in that band too)
          const g = gearOf(key, f, 'boots');
          let floor = 0; for (let j = 0; j < W * H; j++) { const q = j * 4; if (plain[q + 3] > 100 && !(plain[q] > plain[q + 1] * 1.35 && plain[q] > plain[q + 2] * 1.35)) floor = Math.max(floor, (j / W) | 0); }
          const top = floor - Math.round(18 * H / 320);             // (a foot standing is about 18 px of a 320 px cell tall)
          let left = 0;
          for (let y = Math.max(0, top); y <= floor; y++) for (let x = 0; x < W; x++) { const q = (y * W + x) * 4, lum = (plain[q] * 2 + plain[q + 1] * 5 + plain[q + 2]) / 8; if (plain[q + 3] > 200 && lum >= 95 && !(plain[q] > plain[q + 1] * 1.35 && plain[q] > plain[q + 2] * 1.35) && plain[q] >= plain[q + 2] - 10 && diff(g, plain, q) < 12) left++; }   // (her plates, not an outline, the contact shadow or a light)
          rep.bare.push([key + ':' + f, left]);
        }
        // the shirt: inside the plate it is the hide alone; outside, nothing changes
        {
          const g = gearOf(key, f, 'shirt'), m = unpack(F.torso.rle, W, H);
          const tex = MEDIA_RAW.gearShirtTex, x = cellCv(St), pat = x.createPattern(tex, 'repeat');
          pat.setTransform(new DOMMatrix().translate(F.torso.c[0], F.torso.c[1]).scale(fit.fit.shirtTile * H / tex.naturalHeight));
          x.fillStyle = pat; x.fillRect(0, 0, W, H); const hide = x.getImageData(0, 0, W, H).data;
          let inBad = 0, outBad = 0;
          for (let j = 0; j < W * H; j++) { const q = j * 4; if (m[j]) { if (diff(g, hide, q) > 30) inBad++; } else if (diff(g, plain, q) > 8) outBad++; }   // (the hide sampled twice, a few levels apart)
          rep.shirt++;
          if (inBad || outBad) rep.shirtBad.push(key + ':' + f + ' in ' + inBad + ' out ' + outBad);
        }
        // the pack: where it shows it is the pack; elsewhere, nothing changes
        if (F.pack) {
          const g = gearOf(key, f, 'jets'), pk = itemOf(St, 'jets', F.pack), occ = unpack(F.pack.occ, W, H);
          let through = 0, outBad = 0;
          for (let j = 0; j < W * H; j++) {
            const q = j * 4;
            if (!occ[j] && pk[q + 3] >= 250) { if (diff(g, pk, q) > 8) through++; }
            else if (!occ[j] && pk[q + 3] > 0) { /* the pack's own soft edge over what was there */ }
            else if (diff(g, plain, q) > 8) outBad++;
          }
          rep.pack++;
          if (through || outBad) rep.packBad.push(key + ':' + f + ' through ' + through + ' out ' + outBad);
        }
      });
    }
    out.rep = rep;
    // ---- B: soles on the ground ----
    const ground = [], groundBad = [];
    // (on the GROUND: not the air arc, not the wall)
    for (const key of [...famA, ...famB.filter(k => !['heroStates', 'transAir', 'transWall'].includes(k))]) {
      const St = fit.strips[key], W = St.cw, H = St.ch;
      St.frames.forEach((F, f) => {
        if (!F.ok) return;
        const plain = plainOf(key, f);
        for (const B of F.boots) {
          if (!B.planted) continue;
          const bd = itemOf(St, 'boots', B);
          let boot = -1; const x0 = Math.max(0, B.box[0]), x1 = Math.min(W - 1, B.box[2]);
          for (let x = x0; x <= x1; x++) for (let y = H - 1; y > boot; y--) if (bd[(y * W + x) * 4 + 3] > 100) { boot = y; break; }
          // her ground under THIS foot: the lowest of her (the cape aside) round the foot's middle
          let hers = -1; const fm = unpack(B.foot, W, H); let sx = 0, n = 0; for (let j = 0; j < W * H; j++) if (fm[j]) { sx += j % W; n++; }
          const mx = n ? Math.round(sx / n) : Math.round(B.x);
          for (let x = Math.max(0, mx - 10); x <= Math.min(W - 1, mx + 10); x++)
            for (let y = H - 1; y > hers; y--) { const j = (y * W + x) * 4; if (plain[j + 3] > 100 && !(plain[j] > plain[j + 1] * 1.35 && plain[j] > plain[j + 2] * 1.35)) { hers = y; break; } }
          const dy = boot - hers; ground.push(dy);
          if (!(Math.abs(dy) <= 3)) groundBad.push(key + ':' + f + (B.near ? 'n' : 'f') + ' ' + dy);
        }
      });
    }
    out.ground = { n: ground.length, bad: groundBad };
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
    const keep = { cell: window.gearWornDrawCell, done: window.gearWornShirtDone };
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
          window.gearWornDrawCell = undefined; window.gearWornShirtDone = undefined;
          const a = herHash(); restore(s); const a2 = herHash(); restore(s);          // the code without the gear, twice
          window.gearWornDrawCell = keep.cell; window.gearWornShirtDone = keep.done;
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
  const r = R.rep;
  check('R  each boot REPLACES her foot: not one pixel of her own foot below the ankle shows', r.boots > 100 && !r.herShows.length, { boots: r.boots, bad: r.herShows.slice(0, 8), n: r.herShows.length });
  check('   ...and leaves no hole where her foot was (only its outermost rim may go clear)', !r.holes.length, { bad: r.holes.slice(0, 8), n: r.holes.length });
  check('   ...and changes nothing of her outside what it takes (the far boot behind her, the near leg whole)', !r.changedOutside.length, { bad: r.changedOutside.slice(0, 8), n: r.changedOutside.length });
  check('   the shirt REPLACES her torso plate: inside it every pixel is the hide, outside nothing changes', r.shirt > 100 && !r.shirtBad.length, { cells: r.shirt, bad: r.shirtBad.slice(0, 8), n: r.shirtBad.length });
  { const worst = r.bare.slice().sort((p, q) => q[1] - p[1]);
    console.log('     (her own pixels left in the lowest band, booted, worst: ' + worst.slice(0, 10).map(w => w.join(' ')).join(', ') + ')');
    check('   ...and no foot of hers is left bare: in the lowest band of a standing cell at most ' + 60 + ' of her pixels stay as they were', r.bare.length > 40 && worst[0][1] <= 60, { cells: r.bare.length, worst: worst.slice(0, 6) }); }
  check('   the pack REPLACES what it covers: where it shows no cape or plate of hers comes through, elsewhere nothing changes', r.pack > 50 && !r.packBad.length, { cells: r.pack, bad: r.packBad.slice(0, 8), n: r.packBad.length });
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
