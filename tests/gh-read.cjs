// GRAVEHORN READS — the playtest of 2026-12-03 (three player agents on the live build; the owner:
// "fix all"), the rhino's share:
//   - the same flame burst opened the charge and the horn missile, so she could not tell which was
//     coming (the two wind-ups dropped the head alike and wore one chakra round the whole of him);
//   - the horn missile was "a small brown shard, hard to see" at the arena's frame;
//   - he parked inside the ring gate's frame for about three seconds;
//   - she was drawn inside his body after a blow;
//   - in his arena she is small (the frame is the whole 1792 px arena, 15% in): both of them must be
//     on the screen all the fight.
// Ledger rows: a boss is beaten by fighting it, built on reads; all art and effects generated, never
// drawn by code (the tells use his own rig, the shared wind-up chakra and the generated rock dust; the
// missile's jet is the Eye's generated ember strip); what looks sharp cuts; a body stands ON the ground.
//   A  the charge and the horn missile are told apart: the body's shape differs (silhouette IoU of the
//      two wind-ups <= 0.85), their light burns in different places (IoU of the two light masks
//      <= 0.45; the missile's at his head, 60+ px forward of where the charge's burns), and only the
//      charge throws the generated rock dust
//   B  the horn in flight is seen: at the fight's own zoom it changes at least 2x the pixels it did
//      drawn the old way (plain horn, code glow), and it wears the generated ember jet
//   C  ...and it cuts where it is drawn: its hit samples reach the drawn tip and tail
//   D  he never stands in the ring's frame: fought by the skilled player, the masher and the
//      heal-trader, he is never at rest with his middle inside GH.doorClear of the ring for more than
//      1.0 s at a time (the playtest saw ~3 s; the same fight with the step-out off is printed)
//   E  she is never left inside him: put inside his barrel while he skids through her blinking, and
//      while he kneels, she is out of it within a quarter second
//   F  in his fight both of them are on the screen in every sampled frame (reports her drawn height)
//   G  no page errors
const path = require('path');
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
const BOT = n => require(path.join(__dirname, 'gauntlet', 'bots', n + '.cjs')).bot;
(async () => {
  console.log('── gh-read — GRAVEHORN\'s fight reads: each blow its own tell, the horn seen, no door, never inside him, both on screen');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const errs = [];
  const open = async () => {
    const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
    page.on('pageerror', e => errs.push(String(e)));
    await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
    await page.evaluate(() => {
      window.requestAnimationFrame = () => 0;
      window.__begin = (seed) => {
        let h = (seed || 1) * 2654435761 >>> 0; Math.random = () => ((h = Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9 >>> 0) % 100000) / 100000;
        const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
        Object.assign(sv.flags, { tut: 1, woke: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1, heal: 1, nfMeet: 1, rubbleA5: 1, rubbleCV1B: 1, beacon: 1, ghMet: 1, gateOpened: 1 });
        startGame(sv); loadRoom('CV3'); G.state = 'PLAY'; G.dialog = G.cut = G.meet = G.wake = null;
      };
      window.__clear = () => { if (G.dialog || G.cut || G.panels || G.meet || G.state !== 'PLAY') { G.dialog = G.cut = G.panels = G.meet = G.wake = null; G.state = 'PLAY'; } };
    });
    return page;
  };
  // ---- A, B, C, E: posed and stepped on one page ----
  const page = await open();
  const P = await page.evaluate(async () => {
    __begin(1);
    const b = G.boss; ghInit(b); b.dark = 0; b.hideBar = false; b.face = -1; b.st = 'idle'; b.t = 99;
    player.x = b.cx() - 520; player.y = b.y + b.h - player.h - 2;
    for (let i = 0; i < 120; i++) { __clear(); b.st = 'idle'; b.t = 99; b.face = -1; update(1 / 60); }
    for (let i = 0; i < 25; i++) { await new Promise(r => setTimeout(r, 100)); __clear(); b.st = 'idle'; b.t = 99; update(1 / 60); }   // the strips decode
    const out = {};
    const W = 900, H = 700, GY = 560, cv2 = document.createElement('canvas'); cv2.width = W; cv2.height = H; const c2 = cv2.getContext('2d');
    // a wind-up, stepped the way the fight steps it, then drawn whole and as the body alone
    const pose = (st, el) => {
      const dur = st === 'chargewarn' ? GH.chargeTell : GH.hornPrep;
      BOSS_VFX_LIVE.length = 0;
      b.st = st; b.t = dur; b._tellSt = null; b.scraped = 0; b.flared = false; b.fired = 0; b.face = -1;
      for (let i = 0; i < Math.round(el * 60); i++) { __clear(); b.face = -1; update(1 / 60); if (b.st !== st) break; }
      const vfx = BOSS_VFX_LIVE.map(f => f.name);
      const x0 = b.x, y0 = b.y; b.x = W / 2 - b.w / 2; b.y = GY - b.h;
      const grab = (probe) => { G.artProbe = probe; c2.clearRect(0, 0, W, H); c2.save(); try { b.draw(c2); } catch (e) {} c2.restore(); G.artProbe = 0; return c2.getImageData(0, 0, W, H).data; };
      const body = grab(1), all = grab(0);
      b.x = x0; b.y = y0;
      const sil = new Uint8Array(W * H), light = new Uint8Array(W * H); let lx = 0, ln = 0;
      for (let i = 3, p = 0; i < all.length; i += 4, p++) {
        if (body[i] > 40) sil[p] = 1;
        else if (all[i] > 40) { light[p] = 1; lx += p % W; ln++; }
      }
      // (where the light burns along him: + is toward his face, px from his middle)
      return { sil, light, fwd: ln ? Math.round((lx / ln - W / 2) * (b.face || -1)) : 0, ln, vfx };
    };
    const iou = (a, c) => { let i2 = 0, u = 0; for (let k = 0; k < a.length; k++) { if (a[k] && c[k]) i2++; if (a[k] || c[k]) u++; } return u ? i2 / u : 1; };
    const ch = pose('chargewarn', 0.7), hp = pose('hornprep', 0.6);
    out.A = { sil: +iou(ch.sil, hp.sil).toFixed(3), light: +iou(ch.light, hp.light).toFixed(3), chargeLightFwd: ch.fwd, hornLightFwd: hp.fwd,
      chargeDust: ch.vfx.includes('jfx_dust_rock'), hornDust: hp.vfx.includes('jfx_dust_rock'), lightPx: [ch.ln, hp.ln] };
    // ---- B/C: the horn in flight, at the fight's own zoom, on the finished frame ----
    b.st = 'idle'; b.t = 99; player.x = b.cx() - 420;
    for (let i = 0; i < 240; i++) { __clear(); b.st = 'idle'; b.t = 99; update(1 / 60); }   // the fight's frame eases in
    const m = { which: 'big', ph: 'fly', x: b.cx() - 200, y: b.y - 60, vx: -260, vy: 300, t: 0.3, locked: true, hit: false, boomT: 0, life: 9, ha: null };
    const now0 = performance.now.bind(performance), rnd0 = Math.random;
    const frame = () => { let s = 9; performance.now = () => 99999; Math.random = () => ((s = (s * 16807) % 2147483647) / 2147483647);
      try { draw(); } finally { performance.now = now0; Math.random = rnd0; } return c.getImageData(0, 0, cv.width, cv.height).data; };
    const diff = (A, B2) => { let n = 0; for (let i = 0; i < A.length; i += 4) if (Math.abs(A[i] - B2[i]) + Math.abs(A[i + 1] - B2[i + 1]) + Math.abs(A[i + 2] - B2[i + 2]) > 60) n++; return n; };
    b.missiles.length = 0; const none = frame();
    let jet = 0; const dbl = window.drawBossVfxLoop; window.drawBossVfxLoop = function (c0, name) { if (name === 'agent_bolt') jet++; return dbl.apply(this, arguments); };
    b.missiles.push(m); const now = frame(); window.drawBossVfxLoop = dbl;
    // the old way: the horn at its seated size, the code-drawn glow
    const k0 = GH.mScale; GH.mScale = 1; window.drawBossVfxLoop = () => false; const old = frame(); window.drawBossVfxLoop = dbl; GH.mScale = k0;
    b.missiles.length = 0;
    out.B = { now: diff(now, none), old: diff(old, none), jet, zoom: +cam.zoom.toFixed(3) };
    // C: the hit samples against the drawn horn (drawn alone, in world px)
    {
      const W3 = 400, cv3 = document.createElement('canvas'); cv3.width = W3; cv3.height = W3; const c3 = cv3.getContext('2d');
      const mm = Object.assign({}, m, { x: 200, y: 200, vx: 300, vy: 0, ha: null });
      const keep = { ms: b.missiles, rk: b.rocks }; b.missiles = [mm]; b.rocks = [];
      const dbl2 = window.drawBossVfxLoop; window.drawBossVfxLoop = () => true;   // (the horn alone, not its jet)
      c3.clearRect(0, 0, W3, W3); try { ghDrawShots(c3, b); } catch (e) {} window.drawBossVfxLoop = dbl2;
      b.missiles = keep.ms; b.rocks = keep.rk;
      const d = c3.getImageData(0, 0, W3, W3).data; let xmin = W3, xmax = -1;
      for (let i = 3, p = 0; i < d.length; i += 4, p++) if (d[i] > 60) { const x = p % W3; if (x < xmin) xmin = x; if (x > xmax) xmax = x; }
      const pts = ghMissilePts(mm).map(q => q.x + q.w / 2); const hx0 = Math.min(...pts), hx1 = Math.max(...pts);   // (the samples' middles; each cuts its own radius round it)
      out.C = { drawn: [xmin, xmax], hits: [Math.round(hx0), Math.round(hx1)] };
    }
    // ---- E: never left inside him ----
    out.E = [];
    for (const how of ['skid', 'kneel']) {
      __begin(1); const b2 = G.boss; ghInit(b2); b2.dark = 0; b2.hideBar = false; b2.face = -1; b2.st = 'idle'; b2.t = 99;
      for (let i = 0; i < 30; i++) { __clear(); b2.st = 'idle'; b2.t = 99; update(1 / 60); }
      const B = ghBoxes(b2); const inBarrel = () => { const Q = ghBoxes(b2); const pc = player.x + player.w / 2;
        return [Q.front, Q.rear].some(q => pc > q.x + 4 && pc < q.x + q.w - 4 && player.y + player.h > q.y + 20); };
      player.x = (B.front.x + B.front.w / 2) - player.w / 2; player.y = b2.y + b2.h - player.h - 2; player.vx = 0;
      if (how === 'skid') { b2.st = 'skid'; b2.t = 0.5; b2.vx = -420; player.iT = 1.2; }
      else { b2.hp = 0; ghDown(b2); }
      let n = 0; for (let i = 0; i < 15; i++) { __clear(); for (const k in keys) keys[k] = 0; update(1 / 60); }
      out.E.push({ how, st: b2.st, inside: inBarrel() });
    }
    return out;
  });
  check('A  the charge and the horn missile are told apart: the body (silhouette IoU <= 0.85), the light (IoU <= 0.45, the missile\'s at his head), and only the charge throws the rock dust',
    P.A.sil <= 0.85 && P.A.light <= 0.45 && P.A.hornLightFwd - P.A.chargeLightFwd >= 60 && P.A.chargeDust && !P.A.hornDust, P.A);
  check('B  the horn in flight is seen: at the fight\'s zoom it changes >= 2x the pixels the old horn did, and wears the generated ember jet', P.B.now >= 2 * P.B.old && P.B.jet > 0, P.B);
  check('C  ...and it cuts where it is drawn: its first and last hit samples sit on the drawn tip and tail (within 16 px)', Math.abs(P.C.drawn[0] - P.C.hits[0]) <= 16 && Math.abs(P.C.drawn[1] - P.C.hits[1]) <= 16, P.C);
  check('E  she is never left inside him: skidded through blinking, and kneeling, she is out within a quarter second', P.E.every(q => !q.inside), P.E);
  await page.close();
  // ---- D, F: fought by bots ----
  const fights = [];
  for (const [bot, secs, noStep] of [['horn_skilled', 90], ['horn_mash', 40], ['any_healtrade', 60], ['horn_skilled', 90, 1]]) {
    const pg = await open();
    const r = await pg.evaluate(({ bot, secs, noStep }) => {
      __begin(1);
      if (noStep) window.ghDoorX = () => null;   // (the step out of the door, off)
      const fn = new Function('bo', 'P', 'ctx', 'return (' + bot + ')(bo, P, ctx);');
      const ctx = { frame: 0, dt: 1 / 60 }, hist = []; let run = 0, worst = 0, off = [], samples = 0, herH = 0;
      const doorX = () => (gateDoorsAll() || []).filter(d => d && d.at != null).map(d => d.at * G.roomDef.w * TILE);
      const STAND = { idle: 1, rest: 1, hornless: 1, recover: 1, tossrecover: 1, kickrecover: 1, hornseat: 1 };
      for (let f = 0; f < secs * 60 && !player.dead; f++) {
        __clear(); const bo = G.boss; if (!bo || bo.dead) break;
        for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0;
        hist.push({ st: bo.st, t: bo.t, x: bo.x, y: bo.y, w: bo.w, h: bo.h, cx: bo.cx(), vx: bo.vx || 0, vy: bo.vy || 0, face: bo.face || 0, on: bo.on });
        if (hist.length > 30) hist.shift(); ctx.seen = hist[Math.max(0, hist.length - 16)]; ctx.frame = f;
        try { fn(bo, player, ctx); } catch (e) { ctx.err = String(e); }
        update(1 / 60);
        const inDoor = STAND[bo.st] && doorX().some(gx => Math.abs(bo.cx() - gx) < GH.doorClear);
        run = inDoor ? run + 1 / 60 : 0; worst = Math.max(worst, run);
        if (f % 10 === 0 && !/^(dorm|ghwake|ghspeak|ghbellow)$/.test(bo.st) && Math.abs(cam.zoom - Math.min(PRESENTATION.explorationZoom, Math.min(960 / (G.roomDef.w * TILE), 540 / (G.roomDef.h * TILE)) * BOSS_FRAME_IN)) < 0.02) {
          samples++;
          const on = (e) => { const x0 = worldScreenX(e.x), x1 = worldScreenX(e.x + e.w), y0 = worldScreenY(e.y), y1 = worldScreenY(e.y + e.h); return x1 > 0 && x0 < 960 && y1 > 0 && y0 < 540; };
          if (!on(player) || !on(bo)) off.push({ f, st: bo.st, her: on(player), him: on(bo) });
        }
      }
      return { worstDoor: +worst.toFixed(2), off: off.slice(0, 4), offN: off.length, samples, herH: Math.round(66 * Math.min(PRESENTATION.explorationZoom, Math.min(960 / (G.roomDef.w * TILE), 540 / (G.roomDef.h * TILE)) * BOSS_FRAME_IN)), err: ctx.err || null };
    }, { bot: BOT(bot), secs, noStep: !!noStep });
    if (noStep) { console.log('info without the step out of the door, the same skilled fight stands him in the ring for up to ' + r.worstDoor + ' s at a time'); await pg.close(); continue; }
    fights.push(Object.assign({ bot }, r));
    await pg.close();
  }
  check('D  he never stands in the ring\'s frame for more than 1.0 s at a time', fights.every(q => q.worstDoor <= 1.0), fights.map(q => q.bot + ' ' + q.worstDoor + ' s').join(', '));
  check('F  in his fight both of them are on the screen in every sampled frame', fights.every(q => q.samples >= 50 && q.offN === 0), fights.map(q => q.bot + ': ' + q.samples + ' frames, ' + q.offN + ' off' + (q.offN ? ' ' + JSON.stringify(q.off) : '')).join(' | '));
  console.log('info her drawn height in his arena, at 960x540: ' + fights[0].herH + ' px (66 px at zoom 1; the frame is his 1792 px arena 15% in from whole — the owner\'s rule)');
  check('G  no page errors and no bot errors', errs.length === 0 && fights.every(q => !q.err), errs.slice(0, 3).concat(fights.map(q => q.err).filter(Boolean)));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — GRAVEHORN\'s fight reads');
})().catch(e => { console.error(e); process.exit(1); });
