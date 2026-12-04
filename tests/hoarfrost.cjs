// HOARFROST — the ice griffin of the Peaks (D7, js/hoarfrost.js). Fails if the fight is not there or not fair:
//   A  REACHABLE: the Stacks (D4) climb to a shaft in their roof that comes out of the Peaks' floor (D7, on the
//      map over D4), she climbs out of it onto the floor, and HOARFROST is waiting there until it is purified
//   B  IT FIGHTS WITH EACH MOVE: every sentence of its deck plays from its wind-up to its end — the ice dive,
//      the feathers, the rake, the beak, the screech (into a dive), the hail gust, the double dive, the hide and
//      its burst — and each move's blow lands on her where it is drawn, with its own name
//   C  A SKILLED READER WINS (two in three at least) and a careless one LOSES: the masher, the back-bouncer and
//      the heal-trader never win (tests/gauntlet: a human's 250 ms reaction)
//   D  NO SAFE SPOT: standing still anywhere on its floor, she is struck inside 25 s
//   E  NO MOVE TWICE RUNNING: in every fight the deck never throws the same move (the two dives one family) back to back
//   F  THE HIT IS THE DRAWN SHAPE: each hit mask (the body's cells, the four effects' frames) agrees with the drawn
//      pixels of its frame, and a strike reaches her only where its frame is drawn (the rake's talons, not its tail)
//   G  ITS FEET ARE ON THE GROUND: standing, walking, landing from the dive, kneeling — the root on the ground under it
//   H  THE FOUR EFFECTS ARE USED, and the feather turns END OVER END: its frames turn 45 degrees each, one way,
//      at one length, laid with no turn of their own, the frame advancing with the distance flown
//   I  PURIFIED, NOT KILLED: the last blow brings it to its knees, she purifies it with the blade (the sages'
//      ritual), it pays the Quill and a cell — and no life (lives are a sage's) — and flies off; it does not return
//   J  PHASE TWO at half: the break (its screech, no blow), then the screech, the gust and the double dive join
//   K  THE FRAME: its arena framed 15% in from whole, sliding sideways only (cam.y held through the fight)
//   L  HEARD: every cue is a recording on disk; no page errors
//
//   node tests/hoarfrost.cjs      (needs the repo served on :8220, or TEST_PORT)
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const { fight } = require('./gauntlet/lib.cjs');
const ROOT = path.join(__dirname, '..'), PORT = process.env.TEST_PORT || 8220;
const BOT = n => require(path.join(__dirname, 'gauntlet', 'bots', n + '.cjs')).bot;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
const FLAGS = { tut: 1, woke: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1, heal: 1, nfMeet: 1, rubbleA5: 1, rubbleCV1B: 1, crystal: 1, pl_cshard: 1, beacon: 1,
  bossHorn: 1, ghMet: 1, ghWon: 1, gateOpened: 1, bossGlitch: 1, connector: 1, bossBrood: 1, bossAtlas: 1, bossPrism: 1, alpha: 1 };
(async () => {
  console.log('── hoarfrost — the ice griffin of the Peaks: reachable, every move, fair, drawn, purified');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const errs = [];
  const page = async () => {
    const p = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
    p.on('pageerror', e => errs.push(String(e)));
    await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); });
    await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
    return p;
  };
  const p = await page();
  // the page's helpers: a fresh save in the Archives, the art in, one fixed step
  await p.evaluate(async (FLAGS) => {
    window.requestAnimationFrame = () => 0;
    window.__fresh = (room, extra) => {
      const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; Object.assign(sv.flags, FLAGS, extra || {});
      sv.abil = Object.assign(sv.abil || {}, { dash: 1, djump: 1, wall: 1 }); sv.weaponMode = 'dual';   // (both blades by the Archives: the Prowler's second sword)
      startGame(sv); loadRoom(room); G.state = 'PLAY'; G.dialog = G.cut = G.panels = G.meet = G.wake = null; G.bossEntry = null;
    };
    window.__clear = () => { if (G.dialog || G.cut || G.panels || G.meet) { G.dialog = G.cut = G.panels = G.meet = null; } if (G.state !== 'PLAY' && G.state !== 'PURIFY') G.state = 'PLAY'; };
    __fresh('D7');
    for (const k of Object.keys(MEDIA_SRC.images)) if (/^hf_|^bvfx_hf_|^bvfx_jfx_ice_break/.test(k)) mediaFetch(k, true);
    for (let i = 0; i < 160 && !(HF_MOVES.every(m => MEDIA_IMG['hf_' + m] && MEDIA_IMG['hf_' + m].naturalWidth) && HF_FX.every(n => bossVfxReady(n))); i++) await new Promise(r => setTimeout(r, 50));
  }, FLAGS);

  // ---- A: reachable --------------------------------------------------------------------------------------------
  const A = await p.evaluate(() => {
    const out = { d4T: ROOMS.D4.exits.T, d7B: ROOMS.D7.exits.B, map: MAPPOS.D7, d4map: MAPPOS.D4 };
    __fresh('D4');
    // on the top deck under the shaft (row 3, cols 2-7): jump, double jump, drift right out of the hole
    player.x = 4 * TILE; player.y = 3 * TILE - player.h; player.vx = player.vy = 0; player.on = true;
    let room = null, f = 0;
    for (; f < 60 * 8; f++) {
      __clear();
      for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0;
      if (f === 2) { keysP.Space = 1; keys.Space = 1; }
      if (f > 2 && f < 30) keys.Space = 1;
      if (f === 26) { keysP.Space = 1; keys.Space = 1; }
      if (f > 26 && f < 50) keys.Space = 1;
      // out of the shaft: on along the floor, over the shaft's mouth if she came up on its far lip
      if (G.roomId === 'D7') { keys.ArrowRight = 1; if (player.on && player.x < 7 * TILE) { keysP.Space = 1; keys.Space = 1; } else if (!player.on && player.vy < 0) keys.Space = 1; }
      update(1 / 60);
      if (G.roomId === 'D7' && player.on && player.x > 8 * TILE) { room = G.roomId; break; }
    }
    out.climbed = room; out.feet = Math.round(player.y + player.h); out.ground = Math.round(humGroundY(player.x + player.w / 2));
    out.boss = G.boss && G.boss.kind;
    // ...and that deck is reached from the Stacks' climb (its row-9 deck): a jump and a double jump, drifting left
    __fresh('D4'); player.x = 10 * TILE; player.y = 9 * TILE - player.h; player.vx = player.vy = 0;
    for (let i = 0; i < 20; i++) { __clear(); update(1 / 60); }
    let onTop = false;
    for (let f2 = 0; f2 < 60 * 3 && !onTop; f2++) {
      __clear(); for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0;
      if (f2 === 1 || f2 === 22) { keysP.Space = 1; } if (f2 < 44) keys.Space = 1;
      if (f2 > 4 && player.x > 4 * TILE) keys.ArrowLeft = 1;
      update(1 / 60);
      if (f2 > 30 && player.on && Math.abs(player.y + player.h - 3 * TILE) < 3) onTop = true;
    }
    out.fromClimb = onTop;
    __fresh('D7', { bossHoarfrost: 1 }); out.after = G.boss ? G.boss.kind : null;
    return out;
  });
  check('A  the Stacks lead up to the Peaks and back (D4 T -> D7, D7 B -> D4), the Peaks on the map over the Stacks', A.d4T === 'D7' && A.d7B === 'D4' && A.map && A.d4map && A.map[0] === A.d4map[0] && A.map[1] === A.d4map[1] - 1, A);
  check('   she climbs to the shaft from the Stacks\' climb, and out of it onto the Peaks\' floor, and HOARFROST is there', A.fromClimb && A.climbed === 'D7' && Math.abs(A.feet - A.ground) <= 6 && A.boss === 'hoarfrost', A);
  check('   ...and not once it is purified', A.after === null, A.after);

  // ---- B, F (strikes), H (effects drawn): each move played through ------------------------------------------------
  const B = await p.evaluate(() => {
    const out = {};
    const drawn = new Set(); const was = drawBossVfxCell, wasV = bossVfx;
    drawBossVfxCell = function (c, n, ...r) { drawn.add(n); return was.call(this, c, n, ...r); };
    bossVfx = function (n, ...r) { drawn.add(n); return wasV.call(this, n, ...r); };
    const cv = document.createElement('canvas').getContext('2d');
    // one move: the boss set into its wind-up with her where the move is aimed; stepped until it is back to neutral
    const play = (start, herDx, opts) => {
      __fresh('D7');
      const b = G.boss; hfInit(b); b.hp = b.hpMax; if (opts && opts.p2) { b.phase = 2; b.hp = Math.round(b.hpMax * 0.4); }
      const M = b.hf; M.x = 900; M.face = -1; M.y = hfGround(M.x); hfBox(b);
      player.x = M.x + herDx - player.w / 2; player.y = hfGround(player.x + player.w / 2) - player.h; player.vx = player.vy = 0;
      player.cores = 9; player.iT = 0;
      const hurt = []; const h0 = player.hurt.bind(player);
      player.hurt = function (d, x, src, foe) { hurt.push(src); this.iT = 0; return h0(d, x, src, foe); };
      if (start === 'dive' || start === 'dive2') { M.chainN = start === 'dive2' ? 1 : 0; hfClimbBegin(b); }
      else if (start === 'hide') { hfSet(b, 'hide', HF.hideIn + HF.hideHold); }
      else hfSet(b, start, HF[{ flingwarn: 'flingWarn', rakewarn: 'rakeWarn', beakwarn: 'beakWarn', screechwarn: 'screechWarn', gustwarn: 'gustWarn' }[start]]);
      const seq = [b.st];
      for (let i = 0; i < 60 * 9; i++) {
        __clear(); for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0;
        player.iT = 0; if (player.cores < 3) player.cores = 9;
        // (the beak is an answer to her in the air in its face: she hangs at the height its head strikes)
        if (opts && opts.air && /beak/.test(b.st)) { player.y = hfGround(player.x + player.w / 2) - opts.air - player.h; player.vy = 0; player.on = false; }
        update(1 / 60); b.draw(cv);
        if (seq[seq.length - 1] !== b.st) seq.push(b.st);
        if ((b.st === 'idle' || b.st === 'walk') && seq.length > 2) break;
      }
      player.hurt = h0;
      return { seq: seq.join('>'), hurt: [...new Set(hurt)] };
    };
    out.dive = play('dive', -40);
    out.feather = play('flingwarn', -320);
    out.rake = play('rakewarn', -150);
    out.beak = play('beakwarn', -125, { air: 70 });
    out.screech = play('screechwarn', -230, { p2: 1 });
    out.gust = play('gustwarn', -330, { p2: 1 });
    out.dive2 = play('dive2', -40, { p2: 1 });
    out.hide = play('hide', -110);
    // a strike reaches her only where its frame is drawn: the rake at her standing behind it (its tail) does nothing
    out.rakeBehind = play('rakewarn', 170);
    drawBossVfxCell = was; bossVfx = wasV;
    out.drawn = [...drawn];
    return out;
  });
  const SENT = {
    dive: [/climb>hangwarn>dive>bare>recover/, 'hoarfrost.dive|hoarfrost.impact'],
    feather: [/flingwarn>fling>fspent/, 'hoarfrost.feather'], rake: [/rakewarn>rake>rspent/, 'hoarfrost.rake'],
    beak: [/beakwarn>beak>bspent/, 'hoarfrost.beak'], screech: [/screechwarn>screech>climb>hangwarn>dive>bare/, 'hoarfrost.screech'],
    gust: [/gustwarn>gust>gspent/, 'hoarfrost.gust'], dive2: [/climb>hangwarn>dive>climb>hangwarn>dive>bare/, 'hoarfrost.dive|hoarfrost.impact'],
    hide: [/hide>burst/, 'hoarfrost.gust'],
  };
  for (const k in SENT) {
    const r = B[k], [re, src] = SENT[k];
    check('B  ' + k + ': its sentence plays from the wind-up to its end, and its blow lands with its own name', re.test(r.seq) && r.hurt.some(s => new RegExp('^(' + src + ')$').test(s)), r);
  }
  check('F  the rake does not reach her behind it (its talons are in front: the hit is where it is drawn)', !B.rakeBehind.hurt.some(s => /rake/.test(s)), B.rakeBehind);
  check('H  the four effects are drawn by the fight (feather, dive impact, hail gust, screech)', ['hf_ice_feather', 'hf_dive_impact', 'hf_hail_gust', 'hf_screech'].every(n => B.drawn.includes(n)), B.drawn);

  // ---- F: the masks are the drawn pixels ---------------------------------------------------------------------------
  const F = await p.evaluate(() => {
    const res = {};
    const agree = (im, sx, sy, sw, sh, mask, hot, scale) => {
      // the frame drawn into a canvas at strip scale, its alpha sampled against the mask at points inside the mask's box
      const cv = document.createElement('canvas'); cv.width = Math.ceil(sw); cv.height = Math.ceil(sh);
      const x = cv.getContext('2d'); x.drawImage(im, sx, sy, sw, sh, 0, 0, sw, sh);
      const d = x.getImageData(0, 0, cv.width, cv.height).data;
      let n = 0, ok = 0;
      for (let r = 0; r < mask.r; r++) for (let c = 0; c < mask.c; c++) {
        const lx = mask.x + (c + 0.5) * mask.s, ly = mask.y + (r + 0.5) * mask.s;
        const px = Math.round(hot[0] + lx * scale), py = Math.round(hot[1] + ly * scale);
        if (px < 0 || py < 0 || px >= cv.width || py >= cv.height) continue;
        // the drawn coverage of the square: how much of it is opaque
        let cov = 0, tot = 0; const half = Math.max(1, Math.floor(mask.s * scale / 2));
        for (let yy = py - half; yy < py + half; yy++) for (let xx = px - half; xx < px + half; xx++) {
          if (xx < 0 || yy < 0 || xx >= cv.width || yy >= cv.height) continue; tot++; if (d[(yy * cv.width + xx) * 4 + 3] > 90) cov++;
        }
        const drawn = tot && cov / tot > 0.5, inMask = hfMaskAt(mask, lx, ly);
        if (tot && (cov / tot > 0.8 || cov / tot < 0.2)) { n++; if (drawn === inMask) ok++; }
      }
      return n ? ok / n : 0;
    };
    const A = HF_ART;
    for (const mv of ['idle', 'atk1', 'atk3', 'atk4', 'hide']) {
      const im = MEDIA_IMG['hf_' + mv], cw = im.naturalWidth / 8, k = cw / A.cw;
      let worst = 1;
      for (let i = 0; i < 8; i++) worst = Math.min(worst, agree(im, i * cw, 0, cw, im.naturalHeight, A.moves[mv].cells[i].mask, [A.ax * k, A.ay * k], k));
      res[mv] = +worst.toFixed(3);
    }
    for (const n of ['ice_feather', 'dive_impact', 'hail_gust', 'screech']) {
      const im = bossVfxReady('hf_' + n), F = A.fx[n], cw = im.naturalWidth / 8, k = cw / F.cw;
      let worst = 1;
      for (let i = 0; i < 8; i++) { if (!F.masks[i].b.some(s => s !== '0')) continue; worst = Math.min(worst, agree(im, i * cw, 0, cw, im.naturalHeight, F.masks[i], [F.hot[0] * cw, F.hot[1] * im.naturalHeight], k)); }
      res['fx_' + n] = +worst.toFixed(3);
    }
    return res;
  });
  check('F  every hit mask is its frame\'s drawn pixels (agreement in every frame >= 90%)', Object.values(F).every(v => v >= 0.9), F);

  // ---- H: the feather turns end over end -------------------------------------------------------------------------
  const H = await p.evaluate(() => {
    const F = HF_ART.fx.ice_feather, steps = [];
    for (let i = 1; i < 8; i++) steps.push(+((((F.tip[i] - F.tip[i - 1]) + 540) % 360) - 180).toFixed(1));
    // in flight: the frame is the distance flown, and the strip is laid with no turn of its own
    __fresh('D7'); const b = G.boss; hfInit(b); const M = b.hf; M.x = 900; M.face = -1; M.y = hfGround(900); hfBox(b);
    player.x = 560; player.y = hfGround(572) - player.h; M.aim = { x: 560, y: player.y + 18 };
    hfFling(b);
    const cells = [], rots = []; const was = drawBossVfxCell;
    drawBossVfxCell = function (c, n, cell, x, y, h, flip, rot) { if (n === 'hf_ice_feather') { rots.push(rot || 0); } return was.apply(this, arguments); };
    const cv = document.createElement('canvas').getContext('2d');
    const f0 = M.feathers[1]; let lastD = -1, mono = true;
    for (let i = 0; i < 50 && M.feathers.includes(f0); i++) { player.iT = 9; hfFxStep(b, 1 / 60); b.draw(cv); cells.push(f0.cell); if (f0.d < lastD) mono = false; lastD = f0.d; }
    drawBossVfxCell = was;
    const adv = []; for (let i = 1; i < cells.length; i++) adv.push((cells[i] - cells[i - 1] + 8) % 8);
    return { steps, len: F.len, cells: cells.slice(0, 20), oneWay: adv.every(a => a === 0 || a === 1), turns: adv.reduce((s, a) => s + a, 0), rots: [...new Set(rots)], mono };
  });
  check('H  the feather\'s frames turn end over end: 45 degrees each, one way', H.steps.every(s => Math.abs(Math.abs(s) - 45) < 10) && (H.steps.every(s => s < 0) || H.steps.every(s => s > 0)), H.steps);
  check('   in flight its frame advances with the distance flown, one way, and it is laid with no turn of its own (never rolled)', H.oneWay && H.turns >= 4 && H.rots.length === 1 && H.rots[0] === 0 && H.mono, { cells: H.cells, rots: H.rots });

  // ---- G, K: feet and frame through a fight played by the reader ---------------------------------------------------
  const GK = await p.evaluate((bot) => {
    __fresh('D7'); player.x = 12 * TILE; player.y = 15 * TILE - player.h;
    const fn = new Function('bo', 'P', 'ctx', 'return (' + bot + ')(bo, P, ctx);'); const ctx = { dt: 1 / 60, frame: 0 }, hist = [];
    let maxFoot = 0, n = 0, worst = null; const ys = [], zs = [];
    const GROUNDED = /^(idle|walk|bare|recover|flingwarn|fling|fspent|rakewarn|rspent|beakwarn|beak|bspent|screechwarn|screech|gustwarn|gust|gspent|hide|burst|daze|down|rage)$/;
    for (let f = 0; f < 60 * 45; f++) {
      __clear(); const bo = G.boss; if (!bo || bo.humBeaten || player.dead) break;
      for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0;
      hist.push({ st: bo.st, t: bo.t, x: bo.x, y: bo.y, w: bo.w, h: bo.h, cx: bo.cx(), face: bo.face }); if (hist.length > 60) hist.shift();
      ctx.seen = hist[Math.max(0, hist.length - 16)]; ctx.frame = f; try { fn(bo, player, ctx); } catch (e) {}
      update(1 / 60); updateCam(player.x + player.w / 2, player.y + player.h / 2, G.roomDef.w * TILE, G.roomDef.h * TILE, 1 / 60);
      const M = bo.hf;
      if (GROUNDED.test(bo.st)) {
        // both feet on the ground's line under them: the lower-lying foot within a few px of the ground
        const xa = M.x - 95, xb = M.x + 95, sl = Math.tan(M.tilt || 0);
        const da = (hfGround(xa)) - (M.y + sl * (xa - M.x)), db = (hfGround(xb)) - (M.y + sl * (xb - M.x));
        const off = Math.min(Math.abs(da), Math.abs(db)), into = Math.min(da, db);
        n++; if (off > maxFoot) { maxFoot = off; worst = [bo.st, Math.round(M.x), Math.round(da), Math.round(db)]; }
        if (into < -3) { maxFoot = Math.max(maxFoot, -into); worst = ['in the ground', bo.st, Math.round(da), Math.round(db)]; }
      }
      if (bo.st !== 'dorm' && bo.st !== 'wake' && f > 60 * 4) { ys.push(Math.round(cam.y)); zs.push(+cam.zoom.toFixed(3)); }
    }
    const rw = G.roomDef.w * TILE, rh = G.roomDef.h * TILE;
    const want = Math.min(typeof PRESENTATION !== 'undefined' ? PRESENTATION.explorationZoom : 1, Math.min(960 / rw, 540 / rh) * BOSS_FRAME_IN);
    return { maxFoot: +maxFoot.toFixed(1), n, worst, yspread: ys.length ? Math.max(...ys) - Math.min(...ys) : null, zoom: zs.length ? [Math.min(...zs), Math.max(...zs)] : null, want: +want.toFixed(3) };
  }, BOT('hoarfrost_skilled'));
  check('G  its feet are on the ground whenever it stands, walks, lands or kneels (no foot in it or over it by more than 4 px)', GK.n > 200 && GK.maxFoot <= 4, GK);
  check('K  its arena is framed 15% in from whole and slides sideways only (the frame\'s height held)', GK.zoom && Math.abs(GK.zoom[0] - GK.want) < 0.02 && Math.abs(GK.zoom[1] - GK.want) < 0.02 && GK.yspread <= 2, GK);

  // ---- I: purified, not killed --------------------------------------------------------------------------------
  const I = await p.evaluate(() => {
    __fresh('D7'); player.x = 700; player.y = hfGround(712) - player.h;
    const b = G.boss; hfInit(b); const lives0 = G.save.flags.sageLives | 0, cmax0 = G.save.coresMax;
    for (let i = 0; i < 200; i++) { __clear(); update(1 / 60); }
    b.hp = 1; b.die();
    const seq = [b.st]; let ph = [], hold = 0;
    for (let f = 0; f < 60 * 30; f++) {
      __clear();
      for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0;
      if (G.purification && G.purification.phase === 'hold') { hold++; keys.KeyE = hold > 4 ? 1 : 0; }
      update(1 / 60);
      if (G.purification && ph[ph.length - 1] !== G.purification.phase) ph.push(G.purification.phase);
      if (seq[seq.length - 1] !== b.st) seq.push(b.st);
      if (b.dead) break;
    }
    return { seq: seq.join('>'), ph: ph.join('>'), purified: !!b.purified, dead: !!b.dead, flag: G.save.flags.bossHoarfrost, quill: (G.save.relics || []).includes('quill'),
      lives: (G.save.flags.sageLives | 0) - lives0, cmax: G.save.coresMax === cmax0, state: G.state };
  });
  check('I  the last blow brings it to its knees and she purifies it with the blade (the sages\' ritual)', /^down/.test(I.seq) && /hold/.test(I.ph) && I.purified, I);
  check('   purified it pays the Quill, flies off and is gone — and pays no life (a life is a sage\'s)', I.flag === 1 && I.quill && I.dead && I.lives === 0 && I.cmax && /pure/.test(I.seq), I);

  // ---- C, D, E, J: fights --------------------------------------------------------------------------------------
  const SEEDS = [1, 2, 3];
  const run = async (bot, seeds, secs) => { const rs = []; for (const seed of seeds) rs.push(await fight({ boss: 'hoarfrost', seed, bot, secs: secs || 150, browser })); return rs; };
  const sk = await run(BOT('hoarfrost_skilled'), SEEDS);
  const mash = await run(BOT('glitch_mash'), SEEDS), pogo = await run(BOT('any_pogo'), SEEDS.slice(0, 2)), heal = await run(BOT('any_healtrade'), SEEDS.slice(0, 2));
  const won = rs => rs.filter(r => r.won).length;
  console.log('info the reader: ' + sk.map(r => (r.won ? 'won' : 'lost') + ' ' + r.secs + ' s, ' + r.coresLost + ' cores, open ' + r.openShare).join('  |  '));
  check('C  a skilled reader wins (at least two in three), and it is not long (under 90 s)', won(sk) >= 2 && sk.filter(r => r.won).every(r => r.secs < 90), sk.map(r => [r.won, r.secs, r.coresLost]));
  check('   a careless player loses: the masher, the back-bouncer and the heal-trader never win', won(mash) === 0 && won(pogo) === 0 && won(heal) === 0, { mash: mash.map(r => r.bossHp), pogo: pogo.map(r => r.bossHp), heal: heal.map(r => r.bossHp) });
  // E and J, from the reader's fights' own logs
  const logs = await p.evaluate(async (bot) => {
    const out = [];
    for (const seed of [1, 2]) {
      let h = seed * 2654435761 >>> 0; Math.random = () => ((h = Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9 >>> 0) % 100000) / 100000;
      __fresh('D7'); player.x = 12 * TILE; player.y = 15 * TILE - player.h;
      const fn = new Function('bo', 'P', 'ctx', 'return (' + bot + ')(bo, P, ctx);'); const ctx = { dt: 1 / 60, frame: 0 }, hist = [];
      const sts = [];
      for (let f = 0; f < 60 * 120; f++) {
        __clear(); const bo = G.boss; if (!bo || bo.humBeaten || player.dead) break;
        for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0;
        hist.push({ st: bo.st, t: bo.t, x: bo.x, y: bo.y, w: bo.w, h: bo.h, cx: bo.cx(), face: bo.face }); if (hist.length > 60) hist.shift();
        ctx.seen = hist[Math.max(0, hist.length - 16)]; ctx.frame = f; try { fn(bo, player, ctx); } catch (e) {}
        update(1 / 60); if (sts[sts.length - 1] !== bo.st) sts.push(bo.st);
      }
      out.push({ picks: G.boss.hf.picks.slice(), sts: sts.join('>') });
    }
    // and the masher's, whose greed brings out the hide
    return out;
  }, BOT('hoarfrost_skilled'));
  const fam = k => k === 'dive2' ? 'dive' : k;
  const rep = logs.map(l => l.picks.filter((k, i) => i > 0 && fam(k) === fam(l.picks[i - 1])).length);
  check('E  no move twice running: the deck never throws one move (the dives one family) back to back', rep.every(n => n === 0) && logs.every(l => l.picks.length >= 8), logs.map(l => l.picks.join(' ')));
  check('J  phase two at half: the break (rage), then the screech, the gust and the double dive are thrown', logs.some(l => /rage/.test(l.sts)) && logs.some(l => /screechwarn/.test(l.sts)) && logs.some(l => /gustwarn/.test(l.sts)) && logs.some(l => l.picks.includes('dive2')),
    logs.map(l => l.picks.join(' ')));
  // D: no safe spot — standing still anywhere on the floor
  const still = await (async () => {
    const out = [];
    for (const col of (process.env.HF_COLS || '8,14,20,26,32,38,41').split(',').map(Number)) {
      const bot = `(bo, P, ctx) => { if (!ctx.placed) { ctx.placed = 1; P.x = ${col} * TILE; P.y = 15 * TILE - P.h; } }`;
      const r = (await run(bot, [1], 25))[0];
      out.push({ col, cores: r.coresLost, hurt: Object.keys(r.hurtBy), err: (r.gameErrors || []).concat(r.pageErrors) });
    }
    return out;
  })();
  check('D  no safe spot: standing still anywhere on its floor she is struck inside 25 s', still.every(s => s.cores > 0), still);

  // ---- L: heard; no errors --------------------------------------------------------------------------------------
  const L = await p.evaluate(() => {
    const keysA = Object.keys(MEDIA_SRC.audio).filter(k => /^hf_/.test(k));
    const rows = Object.keys(HF_VOICE).map(k => HF_VOICE[k].map(t => t[0])).flat();
    return { files: keysA.map(k => MEDIA_SRC.audio[k]), unknown: rows.filter(k => !MEDIA_SRC.audio[k]), tell: TELL_VOICE.hoarfrost === 1 && !!FIGHT_VOICE.tell_hoarfrost };
  });
  const missing = L.files.filter(f => !fs.existsSync(path.join(ROOT, f)));
  check('L  every cue is a recording on disk (FIGHT_VOICE rows name only its own takes), its wind-up its own', L.files.length >= 15 && !missing.length && !L.unknown.length && L.tell, { files: L.files.length, missing, unknown: L.unknown });
  const inPage = await p.evaluate(() => (G.hfErrors || []).slice(0, 3));
  const pe = errs.concat(inPage, still.flatMap(s => s.err), sk.concat(mash, pogo, heal).flatMap(r => r.pageErrors.concat(r.botError ? [r.botError] : [], r.gameErrors || [])));
  check('   no page errors, no bot errors', pe.length === 0, pe.slice(0, 3));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — HOARFROST is reachable, fights with every move, fair, drawn, and purified');
})().catch(e => { console.error(e); process.exit(1); });
