// GLACIERE ON THE ICE (owner, 2026-12-03: "The unicorn glacier was flying like a floating leaflet instead of
// actually unicorn flying ... a unicorn that jumps between ice platforms in a snowy environment ... it should
// lead the character to find and reach and jump after the unicorn to hit it ... It floated without any motions").
//
// Fails on the old floating fight. Drives the real build at phone landscape, in D3, through the game's own
// update(): no state of hers is faked except where a section says it stages one.
//   A  the arena: wider than one screen, five perches of ice, the fight framed zoomed OUT
//   B  every perch is reached by a real player with ONE plain jump at a time (no jets, no claw)
//   C  the gadgets matter: the jets take her from the floor to a middle perch at once; the claw bites
//      Glaciere on a perch and reels her up into the strike
//   D  a long fight against a moving player, both phases: her hooves are on the ice in every frame she is
//      not mid-jump; every jump has a crouch before it and a landing after it, and in the air nothing but
//      her weight moves her (no hover, no glide, no steering); every perch she lands on is one B climbed;
//      she casts from perches; no power three times running; every tell shows more than one frame
//   E  the snowstorm slows her inside it, only inside it, and a lane out of it stays open
//   F  the thunderbolt lands once, in the column marked on its first frame
//   G  her body hurts only in the charge (the hit is the drawn shape)
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const port = process.env.TEST_PORT || 8220;
let bad = 0;
const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d !== undefined ? '  ' + JSON.stringify(d) : '')); if (!ok) bad++; };
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, serviceWorkers: 'block' });
  const page = await ctx.newPage(); const errs = [];
  page.on('pageerror', e => errs.push(String(e)));
  try {
    await page.goto('http://127.0.0.1:' + port + '/index.html', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
    const stage = async (abil) => page.evaluate((abil) => {
      const sv = newSave(1); sv.time = 99;
      Object.assign(sv.flags, { tut: 1, woke: 1, heal: 1, nfMeet: 1, crystal: 1, crystal2: 1, connector: 1, bossGlitch: 1, bossBrood: 1, glcChaseSaid: 1, grapSeen: 1 });
      sv.abil = abil;
      startGame(sv); loadRoom('D3'); glcWarm(); glcThunderWarm();
      G.state = 'PLAY'; G.wake = G.dialog = G.cut = G.trans = G.meet = G.gateWalk = G.bossEntry = null;
      // (a reward card from the staged save would hold the game in DIALOG: the room is what is measured)
      window.__clr = () => { for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0; if (G.dialog) { G.dialog = null; G.state = 'PLAY'; } };
    }, abil);
    await stage({ dash: 1, djump: 1, wall: 1 });
    await page.waitForFunction(() => Object.keys(GLC_ART.moves).every(m => MEDIA_RAW['glcStrip_' + m]) && GLC_STORM_FX.every(bossVfxReady) && GLC_THUNDER_FX.every(bossVfxReady), { timeout: 40000 });

    // ---- A: the arena ----
    await page.evaluate(() => {
      const b = G.boss; b.st = 'idle'; b.t = 99; b.glcPlan = 'cast';
      Object.assign(player, { x: 300, y: 480 - player.h, vx: 0, vy: 0 });
      for (let i = 0; i < 200; i++) { __clr(); G.dialog = null; G.state = 'PLAY'; G.boss.t = 99; player.cores = 5; update(1 / 60); }
    });
    const A = await page.evaluate(() => {
      const S = glcSurfaces();
      return { w: G.roomDef.w, perches: S.filter(s => !s.floor).map(s => ({ id: s.id, w: (s.x1 - s.x0) / TILE, up: (S[0].y - s.y) / TILE })),
        zoom: cam.zoom, explore: PRESENTATION.explorationZoom, fit: Math.min(960 / (G.roomDef.w * TILE), 540 / (G.roomDef.h * TILE)) * BOSS_FRAME_IN };
    });
    check('A1 D3 is a bigger space than one screen (44 tiles, was 32)', A.w >= 44, A.w);
    check('A2 five perches of ice, each wide enough for her hooves (>= 6 tiles), at three heights', A.perches.length >= 5 && A.perches.every(p => p.w >= 6)
      && new Set(A.perches.map(p => p.up)).size >= 3, A.perches);
    check('A3 the fight is framed zoomed out: the arena fitted, 15% in (not the close exploration camera)', Math.abs(A.zoom - A.fit) < 0.03 && A.zoom < A.explore * 0.6, A);

    // ---- B: every perch is climbed by a real player, one plain jump at a time ----
    await stage({});
    const B = await page.evaluate(() => {
      G.boss = null;                                   // the climb alone: nothing hits her
      const S = glcSurfaces(), fl = S[0];
      const on = () => player.on ? glcSurfUnder(player.x + player.w / 2, player.y + player.h) : null;
      const place = (s, x) => { Object.assign(player, { x: x - player.w / 2, y: glcSurfY(s, x) - player.h, vx: 0, vy: 0, on: true, airJumps: 0 }); for (let i = 0; i < 6; i++) { __clr(); update(1 / 60); } };
      // one jump from surface s to t: stand at the end of s nearest t (or under t's near end), press JUMP
      // once, hold it, steer to t's middle; landed if she stands on t
      const tryJump = (s, t) => {
        const tm = (t.x0 + t.x1) / 2, from = clamp(tm < (s.x0 + s.x1) / 2 ? Math.max(s.x0 + 14, t.x1 + 30) : Math.min(s.x1 - 14, t.x0 - 30), s.x0 + 14, s.x1 - 14);
        for (const sx of [from, clamp(tm, s.x0 + 14, s.x1 - 14), clamp(tm > from ? t.x0 - 70 : t.x1 + 70, s.x0 + 14, s.x1 - 14)]) {
          place(s, sx);
          if (on() !== s) continue;
          let landed = false;
          for (let f = 0; f < 150; f++) {
            __clr();
            if (f === 0) keysP.Space = 1;
            keys.Space = f < 40 ? 1 : 0;
            const px = player.x + player.w / 2;
            if (f > 2) { if (px < tm - 8) keys.ArrowRight = 1; else if (px > tm + 8) keys.ArrowLeft = 1; }
            update(1 / 60);
            if (f > 8 && player.on) { landed = on() === t; break; }
          }
          if (landed) return true;
        }
        return false;
      };
      const reach = { floor: 1 }, edges = [];
      let grew = true;
      while (grew) {
        grew = false;
        for (const s of S) if (reach[s.id]) for (const t of S) if (!reach[t.id] && t.y < glcSurfY(s, (t.x0 + t.x1) / 2) && tryJump(s, t)) { reach[t.id] = 1; edges.push(s.id + '>' + t.id); grew = true; }
      }
      return { all: S.map(s => s.id), reach: Object.keys(reach), edges };
    });
    check('B1 every perch is reached from the floor by a real player with single jumps only', B.all.every(id => B.reach.includes(id)), B);

    // ---- C: the gadgets ----
    await stage({ dash: 1, djump: 1, wall: 1 });
    const C = await page.evaluate(() => {
      const S = glcSurfaces(), fl = S[0], mid = S.find(s => s.id === 'p10_8');
      // the jets: floor straight to a middle perch
      const bb = G.boss; G.boss = null;
      Object.assign(player, { x: mid.x1 + 30, y: 480 - player.h, vx: 0, vy: 0, on: true });
      for (let i = 0; i < 6; i++) { __clr(); update(1 / 60); }
      let jets = false;
      for (let f = 0; f < 150; f++) {
        __clr();
        if (f === 0 || f === 22) keysP.Space = 1;
        keys.Space = f < 40 ? 1 : 0;
        const pcx = player.x + player.w / 2, mc = (mid.x0 + mid.x1) / 2;
        if (f > 6) { if (pcx > mc + 10) keys.ArrowLeft = 1; else if (pcx < mc - 10) keys.ArrowRight = 1; }
        update(1 / 60);
        if (f > 30 && player.on) { jets = Math.abs(player.y + player.h - mid.y) < 3; break; }
      }
      // the claw: Glaciere settled on that middle perch, the player on the floor beside it
      G.boss = bb; const b = bb;
      b.loco = null; b.surf = mid; b.x = (mid.x0 + mid.x1) / 2 - b.w / 2; b.y = mid.y - b.h; b.st = 'idle'; b.t = 5; b.glcPlan = 'cast';
      Object.assign(player, { x: mid.x1 + 70, y: 480 - player.h, vx: 0, vy: 0, on: true, face: -1, grapCD: 0, grapAir: 0 });
      for (let i = 0; i < 4; i++) { __clr(); update(1 / 60); }
      const hp0 = b.hp; let bit = false, top = player.y;
      for (let f = 0; f < 60; f++) {
        __clr(); if (f === 0) keysP.KeyU = 1; keys.ArrowUp = f < 3 ? 1 : 0; keys.ArrowLeft = f < 3 ? 1 : 0;
        update(1 / 60);
        if (player.grap && player.grap.foe === b) bit = true;
        top = Math.min(top, player.y);
      }
      return { jets, bit, hurt: hp0 - b.hp, rose: (480 - player.h) - top };
    });
    check('C1 the jets (double jump) lift her from the floor onto a middle perch in one go', C.jets, C);
    check('C2 the claw bites Glaciere on her perch and reels the player up into the strike', C.bit && C.hurt > 0 && C.rose > 150, C);

    // ---- D: a long fight against a moving player ----
    await stage({ dash: 1, djump: 1, wall: 1 });
    const D = await page.evaluate(() => {
      const b = G.boss, S = glcSurfaces();
      Object.assign(player, { x: 260, y: 480 - player.h, vx: 0, vy: 0 });
      b.st = 'idle'; b.t = 0.5; b.azCD = 6;
      const out = { offIce: 0, offIceAt: null, jumps: 0, noCrouch: 0, noLand: 0, shortCrouch: 0, notBallistic: 0, perchesLanded: {}, perchCasts: 0,
        casts: [], heldTells: [], frames: 0, cellsBad: 0, phase2At: null, airFrames: 0 };
      let ph = null, phT = 0, lastPh = null, prevVy = null, tellSt = null, tellCells = new Set();
      const TA = GLC_TELL_ART;
      for (let f = 0; f < 60 * 90; f++) {
        __clr();
        player.cores = 5; player.dead = false; player.iT = 0;
        // the player: walks to and fro across the floor, jumps now and then
        const goal = 200 + 1000 * (0.5 + 0.5 * Math.sin(f / 260));
        if (player.x < goal - 12) keys.ArrowRight = 1; else if (player.x > goal + 12) keys.ArrowLeft = 1;
        if (f % 97 === 0) keysP.Space = 1;
        if (f === 60 * 45) { b.hp = b.hpMax * 0.48; out.phase2At = f; }
        b.hp = Math.max(b.hp, b.hpMax * 0.2);
        const st0 = b.st, frozen = (G.hitStop || 0) > 0;   // (a hit-stop freezes the whole world for its beat: not her)
        update(1 / 60);
        out.frames++;
        const L = b.loco, cur = L ? L.ph : null, feet = b.y + b.h;
        const air = cur === 'air' || cur === 'fall';
        const falling = b.st === 'daze' || (b.stagT > 0);
        if (!air && !falling) {
          const s = b.surf || glcSurfUnder(b.cx(), feet - 2);
          if (!b.surf || Math.abs(glcSurfY(b.surf, b.cx()) - feet) > 2) { out.offIce++; if (out.offIceAt == null) out.offIceAt = [f, b.st, cur, Math.round(b.cx()), Math.round(feet)]; }
        }
        if (cur === 'air') {
          out.airFrames++;
          if (prevVy != null && lastPh === 'air' && !frozen) { const g = (b.vy - prevVy) * 60; if (Math.abs(g - GLC_G) > GLC_G * 0.01) { out.notBallistic++; if (!out.nbAt) out.nbAt = [f, b.st, prevVy, b.vy, b.stagT, G.hitStop]; } }
          prevVy = b.vy;
        } else prevVy = null;
        if (cur !== lastPh) {
          if (cur === 'air') { out.jumps++; if (lastPh !== 'crouch') out.noCrouch++; else if (phT < 0.2) out.shortCrouch++; }
          if (lastPh === 'air' && cur !== 'land') out.noLand++;
          if (cur === 'land' && b.surf && !b.surf.floor) out.perchesLanded[b.surf.id] = 1;
          lastPh = cur; phT = 0;
        }
        phT += 1 / 60;
        // the casts, and where they were cast from
        if (TA[b.st] && b.st !== st0) {
          out.casts.push(b.st);
          if (b.surf && !b.surf.floor) out.perchCasts++;
          tellSt = b.st; tellCells = new Set();
        }
        if (tellSt && b.st === tellSt) { const q = glcCellOf(b); if (!q || !GLC_ART.moves[q[0]]) out.cellsBad++; else tellCells.add(q.join('.')); }
        if (tellSt && b.st !== tellSt) { if (tellCells.size < 2) out.heldTells.push(tellSt); tellSt = null; }
        const q = glcCellOf(b); if (!q || !GLC_ART.moves[q[0]] || !(q[1] >= 0 && q[1] < 8)) out.cellsBad++;
      }
      // the same power three times running
      let run3 = 0; for (let i = 2; i < out.casts.length; i++) if (out.casts[i] === out.casts[i - 1] && out.casts[i] === out.casts[i - 2]) run3++;
      out.run3 = run3; out.castN = out.casts.length; out.kinds = [...new Set(out.casts)]; out.casts = out.casts.slice(0, 40);
      out.perchesLanded = Object.keys(out.perchesLanded);
      return out;
    });
    check('D1 her hooves are on the ice in every frame she is not mid-jump (never floating)', D.offIce === 0, { offIce: D.offIce, first: D.offIceAt });
    check('D2 she changes height by jumping, and she jumps often', D.jumps >= 10, D.jumps);
    check('D3 every jump starts from a crouch on planted legs (>= 0.2 s) and ends in a landing', D.noCrouch === 0 && D.shortCrouch === 0 && D.noLand === 0, D);
    check('D4 in the air only her weight moves her: no hover, no glide, no steering (dvy/dt = g every frame)', D.notBallistic === 0 && D.airFrames > 60, { notBallistic: D.notBallistic, airFrames: D.airFrames, at: D.nbAt });
    check('D5 she uses at least three different perches, and every one is a perch the player climbed in B', D.perchesLanded.length >= 3 && D.perchesLanded.every(id => B.reach.includes(id)), D.perchesLanded);
    check('D6 she casts from the perches (the player has to come up after her)', D.perchCasts >= 3, { perchCasts: D.perchCasts, casts: D.castN });
    check('D7 no power three times running, and the deck is wide (>= 6 kinds incl. the storm)', D.run3 === 0 && D.kinds.length >= 6 && D.kinds.includes('stormwarn'), D.kinds);
    check('D8 every tell plays more than one frame of its sheet; every frame drawn is a real cell', D.heldTells.length === 0 && D.cellsBad === 0, { held: D.heldTells, cellsBad: D.cellsBad });

    // ---- E: the snowstorm ----
    const E = await page.evaluate(() => {
      const b = G.boss, W = G.roomDef.w * TILE;
      G.projs = []; b.marks.length = 0; b.prison = null; b.orbs = null; b.glcThunderAim = null; b.iceTrail = null; b.nova = null;
      b.loco = null; b.surf = glcSurfaces()[0]; b.x = 1100; b.y = glcFloorY(1150) - b.h; b.st = 'idle'; b.t = 99; b.phase = 2; b.hp = b.hpMax * 0.45; b.stagT = 0;
      Object.assign(player, { x: 600, y: 480 - player.h, vx: 0, vy: 0, slowT: 0, on: true });
      glcStormCast(b, player.x + player.w / 2);
      const S = b.glcStorm, band = S.x1 - S.x0;
      // its warning shows where it will blow before it slows anyone
      let slowedInTell = false;
      while (b.glcStorm && b.glcStorm.t < 0) { __clr(); update(1 / 60); player.cores = 5; if (b.glcStorm && b.glcStorm.t < 0 && player.slowT > 0.05) slowedInTell = true; }
      b.st = 'idle'; b.t = 99; b.loco = null;     // she rests: only the storm is measured
      // nothing that would close the lane is drawn while it blows
      const orig = bossDraw; let weights = {};
      bossDraw = (bb, deck) => { for (const d of deck) weights[d[0]] = Math.max(weights[d[0]] || 0, d[1]); return 'lance'; };
      b.glcThunderCD = 0; glcDeckCast(b, player.x + player.w / 2, player.y, 300, false); bossDraw = orig; b.st = 'idle'; b.t = 99; G.projs = [];
      // run speed inside, then outside
      const speed = (x0, dir) => {
        Object.assign(player, { x: x0, y: glcFloorY(x0) - player.h, vx: 0, vy: 0, on: true });
        let max = 0;
        for (let f = 0; f < 40; f++) { __clr(); keys[dir > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; update(1 / 60); player.cores = 5; max = Math.max(max, Math.abs(player.vx)); }
        return max;
      };
      const mid = (S.x0 + S.x1) / 2;
      const vin = speed(mid - 80, 1);
      const vout = speed(S.x0 - 260, -1);
      // the lane: from the middle of the band, walking to the nearer edge gets her out
      Object.assign(player, { x: mid - player.w / 2, y: glcFloorY(mid) - player.h, vx: 0, vy: 0, on: true });
      let outT = null, dir = mid - S.x0 < S.x1 - mid ? -1 : 1;
      for (let f = 0; f < 240; f++) { __clr(); keys[dir > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; update(1 / 60); player.cores = 5; if (b.glcStorm && !glcStormIn(b.glcStorm, player.x + player.w / 2)) { outT = f / 60; break; } }
      return { band, W, vin, vout, outT, slowedInTell, weights };
    });
    check('E1 the snowstorm halves her run inside it', E.vin > 0 && E.vin <= E.vout * 0.6, E);
    check('E2 it is one band, never wider than a third of the arena: a lane always stands open beside it', E.band <= E.W / 3, { band: E.band, W: E.W });
    check('E3 from its middle she walks out of it in under 2.5 s (slowed, no dash)', E.outT != null && E.outT < 2.5, E.outT);
    check('E4 it slows no one during its warning', !E.slowedInTell);
    check('E5 while it blows neither the cage, the bolt nor another storm can be drawn', !E.weights.prison && !E.weights.thunder && !E.weights.storm, E.weights);

    // ---- F: the thunderbolt ----
    const F = [];
    for (const stay of [true, false]) {
      F.push(await page.evaluate((stay) => {
        const b = G.boss;
        b.glcStorm = null; G.projs = []; b.marks.length = 0; b.prison = null; b.orbs = null; b.iceTrail = null; b.glcShardQ = null;
        const mid = glcSurfaces().find(s => s.id === 'p28_8');
        b.loco = null; b.surf = mid; b.x = (mid.x0 + mid.x1) / 2 - b.w / 2; b.y = mid.y - b.h; b.phase = 2; b.hp = b.hpMax * 0.45; b.st = 'idle'; b.t = 99; b.stagT = 0;
        Object.assign(player, { x: 560, y: 480 - player.h, vx: 0, vy: 0, cores: 5, iT: 0, on: true, slowT: 0 });
        const aim = glcThunderTarget(player.x + player.w / 2);
        glcThunderCast(b, aim.x, aim);
        const ax = b.glcThunderAim.x; let moved = false, hits = 0;
        const hurt = player.hurt; player.hurt = function (d, x, src, ...r) { if (src === 'zero.thunderbolt') hits++; return hurt.call(this, d, x, src, ...r); };
        let f = 0;
        while (b.st === 'thunderwarn' && f < 120) {
          __clr(); if (!stay && f > 3) keys.ArrowLeft = 1;
          update(1 / 60); f++;
          if (b.glcThunderAim && b.glcThunderAim.x !== ax) moved = true;
        }
        for (let i = 0; i < 30; i++) { __clr(); update(1 / 60); }
        player.hurt = hurt;
        return { stay, hits, cores: player.cores, moved, tell: f / 60, onPerch: b.surf === mid || !!b.loco };
      }, stay));
    }
    check('F1 the bolt lands once, in its marked column: standing in it costs exactly one core', F[0].hits === 1 && F[0].cores === 4 && !F[0].moved, F[0]);
    check('F2 stepping out of the marked column costs nothing (the mark did not follow her)', F[1].hits === 0 && F[1].cores === 5 && !F[1].moved, F[1]);
    check('F3 it is told for 850 ms from a planted cast on her perch', Math.abs(F[0].tell - 0.85) < 0.05, F[0].tell);

    // ---- G: her body hurts only in the charge ----
    const G2 = await page.evaluate(() => {
      const b = G.boss, fl = glcSurfaces()[0];
      G.projs = []; b.glcStorm = null; b.iceTrail = null; b.marks.length = 0; b.orbs = null; b.nova = null; b.prison = null;
      b.loco = null; b.surf = fl; b.x = 700; b.y = glcFloorY(756) - b.h; b.st = 'idle'; b.t = 99; b.stagT = 0;
      const lost = (st) => {
        Object.assign(player, { x: b.cx() - player.w / 2, y: b.y + b.h - player.h, vx: 0, vy: 0, cores: 5, iT: 0, on: true });
        b.st = st; b.t = st === 'dash' ? 0.5 : 99; b.vx = st === 'dash' ? 300 : 0;
        __clr(); update(1 / 60);
        return 5 - player.cores;
      };
      return { idle: lost('idle'), recover: lost('recover'), dash: lost('dash') };
    });
    check('G1 standing against her body costs nothing; her charge does', G2.idle === 0 && G2.recover === 0 && G2.dash >= 1, G2);

    check('no page errors', errs.length === 0, errs.slice(0, 3));
  } finally { await ctx.close(); await browser.close(); }
  console.log(bad ? 'FAIL glaciere-perch: ' + bad : 'PASS glaciere-perch');
  process.exitCode = bad ? 1 : 0;
})().catch(e => { console.error(e); process.exitCode = 1; });
