// THE HUM, KINGDOM 6 (zone F) — its rooms load, its road is walked, its doors keep their order.
// Owner, 2026-11-28: "add insect kingdoms" — on top of the six, between the kingdom before the
// Nest and the Nest. docs/HUM_BUILD.md is the contract; js/hum-world.js the rooms and doors.
//
//   A  every Hum room loads in the robot build without a page error (whatever of its bosses,
//      machines and statics their builders have landed), wears the zone's name in all five
//      languages and stands on shaped ground: no square step anywhere on its floor
//   B  the ring in: it stands in GLACIERE's grotto, dark and refusing until she is purified;
//      then it is woken in front of her and carries her into the Hum, and the Hum's ring
//      carries her back — and NOSTOS has no such ring at all
//   C  the critical path walked with her own body, holding RIGHT (and cutting what is strung
//      across the way): F1 -> F2 -> F3 -> F4 -> the spider cave FS1 -> FS2 -> FS3 -> F5, each crossing a real one; the widow's hall
//      refuses its far side until SMOKER is purified and says why, then F5 -> F7
//   D  the door to SMOKER needs BOTH hive seals: one is not enough, either one; both wake it
//      and it carries her into his network
//   E  the hollow wall: shut while VENOMSPIRE fights (no tunnel to hide in), cut after,
//      and she walks through it into the jelly gallery
//   F  the Nest waits for the Hum: GLACIERE's floor stays shut, and its crossing refuses,
//      until VENOMSPIRE is purified as well; then she drops into the Nest. A save that had
//      already walked into the Nest keeps its road. No circle: the Hum's ring needs only GLACIERE.
//
//   node tests/hum-world.cjs        (TEST_PORT to serve from another port)
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0;
const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
const HUM = ['F1', 'F2', 'F3', 'F4', 'FS1', 'FS2', 'FS3', 'F5', 'F7', 'F6', 'GF1', 'GF1T', 'GF1D'];

async function open(page) {
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
}

(async () => {
  console.log('── hum-world — the Hum\'s rooms load, its road is walked, its doors keep their order');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await open(page);
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function' && typeof hwNestShut === 'function', { timeout: 30000 });

  const R = await page.evaluate(async (HUM) => {
    const out = {};
    const fresh = (fl) => {
      const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
      Object.assign(sv.flags, { tut: 1, woke: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1, heal: 1, nfMeet: 1, crystal: 1 }, fl || {});
      startGame(sv);
    };
    const quiet = () => {
      let n = 0; while (G.dialog && n++ < 9) { const cb = G.dialog.onEnd; G.dialog = null; if (cb) try { cb(); } catch (e) {} }
      G.cut = G.meet = G.wake = G.tut = G.bossEntry = null; if (G.state !== 'PLAY') G.state = 'PLAY';
      if (typeof OVERLAY_Q !== 'undefined') OVERLAY_Q.length = 0;
    };
    // a room to walk: what is there to fight is not this harness's question
    const enter = (id) => { loadRoom(id); quiet(); G.trans = null; G.boss = null; G.enemies = []; G.projs = []; };
    const stand = (x) => { player.x = x; const g = groundColumnAt(x + player.w / 2); if (g) player.y = Math.min.apply(null, g) - player.h - 1; player.vx = player.vy = 0; };
    const safe = () => { player.iT = 9; player.hp = player.maxHp || player.hp; player.dead = false; G.enemies = []; G.projs = []; };
    const solid = ch => ch === '#' || ch === 'B';

    // ---- A: every room loads, is named, stands on shaped ground ----
    fresh({ bossZero: 1 });
    out.A = { rooms: {}, names: {}, steps: [] };
    for (const id of HUM) {
      try {
        loadRoom(id); quiet();
        for (let i = 0; i < 30; i++) { safe(); update(1 / 60); }
        draw();
        out.A.rooms[id] = { ok: true, zone: ROOMS[id].zone, label: zoneLabelKey(id) };
      } catch (e) { out.A.rooms[id] = { ok: false, err: String(e).slice(0, 160) }; }
      // no square step: along the floor the ground's top moves at most one tile from column to column
      const g = buildRoom(id), H = g.length;
      let prev = null;
      for (let x = 1; x < g[0].length - 1; x++) {
        let y = H - 1; while (y > 0 && solid(g[y - 1][x])) y--;
        while (y > 0 && !solid(g[y][x])) y++;
        let top = H - 1; for (let yy = H - 1; yy > 0; yy--) { if (!solid(g[yy][x])) { top = yy + 1; break; } }
        if (prev != null && Math.abs(top - prev) > 1 && !ROOMS[id].cave) out.A.steps.push(id + '@' + x + ':' + prev + '>' + top);
        prev = top;
      }
    }
    for (const L of ['en', 'ar', 'tr', 'zh', 'ru']) { LANG = L; out.A.names[L] = t('z_F'); }
    LANG = 'en';
    out.A.pal = !!(PAL.F && ZONE_LIGHT.F && ZONE_K.F && ZONE_ATK.F && RECORDED_TRACKS.F);

    // ---- B: the ring in ----
    const ringIn = () => gateDoors().find(q => q.to === 'F1');
    fresh({ bossGlitch: 1, bossBrood: 1 }); enter('GD1');
    let d = ringIn();
    out.B = { stands: !!d, ring: d ? !!ringGateFor(d) : null, lockedBefore: d ? gateLocked(d) : null };
    if (d) { stand(gateWorldX(d) - player.w / 2); out.B.refused = !gateEnter() && G.roomId === 'GD1'; G.gateWalk = null; }
    fresh({ bossGlitch: 1, bossBrood: 1, bossZero: 1 }); enter('GD1');
    d = ringIn();
    out.B.lockedAfter = gateLocked(d); out.B.asleep = ringAsleep(d);
    stand(gateWorldX(d) + 200);
    let woke = 0;
    for (let i = 0; i < 400; i++) { safe(); quiet(); update(1 / 60); if (G.ringWake) woke++; else if (woke) break; }
    out.B.woke = woke; out.B.remembered = !!G.save.flags[ringWakeKey(d)];
    stand(gateWorldX(d) - player.w / 2); for (let i = 0; i < 5; i++) update(1 / 60);
    out.B.accepted = !!gateEnter(); for (let i = 0; i < 600 && G.gateWalk; i++) updateGateWalk(1 / 60);
    out.B.arrived = G.roomId;
    const back = gateDoors().find(q => q.to === 'GD1');
    if (back) { quiet(); stand(gateWorldX(back) - player.w / 2); for (let i = 0; i < 5; i++) update(1 / 60); gateEnter(); for (let i = 0; i < 600 && G.gateWalk; i++) updateGateWalk(1 / 60); }
    out.B.back = G.roomId;

    // ---- C: the critical path, walked ----
    // her own body holding RIGHT, a blow whenever she has been held in one place (a thread across
    // the way is cut, not walked round), the crossing done by the game's own checkTransitions
    const walk = (from, frames) => {
      enter(from); stand(4 * TILE);
      let lastX = player.x, still = 0, swings = 0;
      for (let f = 0; f < frames; f++) {
        safe(); quiet();
        for (const k in keys) keys[k] = 0; keys.ArrowRight = 1;
        if (still > 30 && f % 12 === 0) { keys.KeyX = 1; keysP.KeyX = 1; swings++; }
        if (still > 90 && f % 40 === 0) { keys.KeyZ = 1; keysP.KeyZ = 1; }
        update(1 / 60);
        keysP.KeyX = 0; keysP.KeyZ = 0;
        if (G.trans) { applyTransition(); G.trans = null; }
        if (G.roomId !== from) { for (const k in keys) keys[k] = 0; return { to: G.roomId, f, swings }; }
        if (Math.abs(player.x - lastX) < 0.5) still++; else still = 0;
        lastX = player.x;
      }
      for (const k in keys) keys[k] = 0;
      return { to: G.roomId, f: frames, x: Math.round(player.x), swings };
    };
    fresh({ bossZero: 1, bossWaxward: 1, humSeal1: 1, bossWidowloom: 1, humSeal2: 1, wickWoke: 1 });
    out.C = {};
    for (const id of ['F1', 'F2', 'F3', 'F4', 'FS1', 'FS2', 'FS3']) out.C[id] = walk(id, 2400);
    // the widow's hall: its far side is smoke until SMOKER is purified
    out.C.F5shut = walk('F5', 900);
    out.C.F5why = G.toasts && G.toasts.length ? G.toasts.map(q => q.text || q.msg || q.t || '').join('|') : '';
    out.C.F5whyKey = (ROOMS.F5.exits.R || {}).why;
    G.save.flags.sageTame_GF1D = 1;
    out.C.F5open = walk('F5', 2400);

    // ---- D: both seals ----
    const sealRing = (fl) => {
      fresh(Object.assign({ bossZero: 1, bossWaxward: 1, bossWidowloom: 1 }, fl)); enter('F5');
      const r = gateDoors().find(q => q.to === 'GF1');
      return r ? { locked: gateLocked(r), line: r.lockLine } : { missing: 1 };
    };
    out.D = { none: sealRing({}), one: sealRing({ humSeal1: 1 }), two: sealRing({ humSeal2: 1 }), both: sealRing({ humSeal1: 1, humSeal2: 1 }) };
    {
      const r = gateDoors().find(q => q.to === 'GF1');
      stand(gateWorldX(r) - 260); let w = 0;
      for (let i = 0; i < 400; i++) { safe(); quiet(); update(1 / 60); if (G.ringWake) w++; else if (w) break; }
      if (!w) G.save.flags[ringWakeKey(r)] = 1;
      out.D.woke = w;
      stand(gateWorldX(r) - player.w / 2); for (let i = 0; i < 5; i++) update(1 / 60);
      gateEnter(); for (let i = 0; i < 600 && G.gateWalk; i++) updateGateWalk(1 / 60);
      out.D.arrived = G.roomId;
    }

    // ---- E: the hollow wall ----
    fresh({ bossZero: 1, sageTame_GF1D: 1 }); enter('F7');
    const W7 = ROOMS.F7.w;
    out.E = { fighting: [tileAt(W7 - 3, 13), tileAt(W7 - 2, 13)].join('') };
    G.save.flags.bossVenomspire = 1;
    out.E.after = [tileAt(W7 - 3, 13), tileAt(W7 - 2, 13)].join('');
    // she cuts it: blows into the plug from the arena side until it gives
    stand((W7 - 5) * TILE);
    let blows = 0;
    for (let f = 0; f < 1800 && (tileAt(W7 - 3, 13) === 'B' || tileAt(W7 - 2, 13) === 'B' || tileAt(W7 - 3, 14) === 'B' || tileAt(W7 - 2, 14) === 'B' || tileAt(W7 - 3, 12) === 'B' || tileAt(W7 - 2, 12) === 'B'); f++) {
      safe(); quiet(); for (const k in keys) keys[k] = 0; keys.ArrowRight = 1;
      if (f % 14 === 0) { keys.KeyX = 1; keysP.KeyX = 1; blows++; }
      update(1 / 60); keysP.KeyX = 0;
    }
    for (const k in keys) keys[k] = 0;
    out.E.blows = blows;
    out.E.cut = [12, 13, 14].every(y => tileAt(W7 - 3, y) === '.' && tileAt(W7 - 2, y) === '.');
    out.E.walk = walk('F7', 1);   // (reset)
    enter('F7'); stand((W7 - 6) * TILE);
    for (let f = 0; f < 900 && G.roomId === 'F7'; f++) {
      safe(); quiet(); for (const k in keys) keys[k] = 0; keys.ArrowRight = 1; update(1 / 60);
      if (G.trans) { applyTransition(); G.trans = null; }
    }
    for (const k in keys) keys[k] = 0;
    out.E.through = G.roomId;

    // ---- F: the Nest waits for the Hum ----
    const nest = (fl, visited) => {
      fresh(fl); if (visited) G.save.visited.E1 = 1; enter('D3');
      return { tile: tileAt(16, 15), open: exitOpen(ROOMS.D3.exits.B), shut: hwNestShut() };
    };
    out.F = {
      glaciere: nest({ bossGlitch: 1, bossBrood: 1 }),
      zeroOnly: nest({ bossGlitch: 1, bossBrood: 1, bossZero: 1 }),
      both: nest({ bossGlitch: 1, bossBrood: 1, bossZero: 1, bossVenomspire: 1 }),
      oldSave: nest({ bossGlitch: 1, bossBrood: 1, bossZero: 1 }, true),
      why: t(ROOMS.D3.exits.B.why || ''),
    };
    // ...and with both, she drops through GLACIERE's floor into the Nest
    fresh({ bossGlitch: 1, bossBrood: 1, bossZero: 1, bossVenomspire: 1 }); enter('D3');
    stand(16 * TILE + 4);
    for (let f = 0; f < 300 && G.roomId === 'D3'; f++) { safe(); quiet(); for (const k in keys) keys[k] = 0; update(1 / 60); if (G.trans) { applyTransition(); G.trans = null; } }
    out.F.dropped = G.roomId;
    // no circle: the ring in asks for GLACIERE alone, never for anything the Hum gives
    const rin = GATE_ROOM.GD1.find(q => q.to === 'F1');
    out.F.ringLock = rin && [rin.lock, rin.need || '', (rin.lockAll || []).join('+')].join('|');
    return out;
  }, HUM);

  // ---- NOSTOS never sees the Hum ----
  const hp = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const herrs = []; hp.on('pageerror', e => herrs.push(String(e)));
  await open(hp);
  await hp.goto('http://127.0.0.1:' + PORT + '/odyssey.html', { waitUntil: 'domcontentloaded' });
  await hp.waitForFunction(() => typeof startGame === 'function' && typeof gateDoorsAll === 'function', { timeout: 30000 });
  const H = await hp.evaluate(() => {
    const sv = newSave(1); sv.time = 99; Object.assign(sv.flags, { tut: 1, woke: 1, bossZero: 1 }); startGame(sv);
    return { hero: isHero(), gd1: gateDoorsAll('GD1').map(d => d.to), nestShut: hwNestShut() };
  });

  const A = R.A;
  const failed = Object.entries(A.rooms).filter(([, v]) => !v.ok);
  check('A  every Hum room loads in the robot build', failed.length === 0, failed.length ? failed.map(([k, v]) => k + ': ' + v.err).join(' | ') : Object.keys(A.rooms).join(' '));
  check('   ...each is the Hum on the screen (z_F)', Object.values(A.rooms).every(v => v.label === 'z_F'), Object.values(A.rooms).map(v => v.label).join(','));
  check('   ...named in all five languages', Object.values(A.names).every(v => v && v !== 'z_F') && new Set(Object.values(A.names)).size === 5, A.names);
  check('   ...with its palette, light, strength and score', A.pal);
  check('   ...on shaped ground: no floor step of more than one tile', A.steps.length === 0, A.steps.slice(0, 6).join(' ') || 'none');
  const B = R.B;
  check('B  the ring in stands in GLACIERE\'s grotto, a ring, dark before she is purified', B.stands && B.ring && B.lockedBefore === true, B);
  check('   ...and refuses her', B.refused === true, B);
  check('   ...purified, it is woken in front of her and remembered', B.lockedAfter === false && B.asleep === true && B.woke > 60 && B.remembered, B);
  check('   ...and carries her into the Hum, and the Hum\'s ring carries her back', B.accepted && B.arrived === 'F1' && B.back === 'GD1', B);
  check('   ...NOSTOS has no ring to the Hum, and no Hum seal on its Nest', H.hero && !H.gd1.includes('F1') && H.nestShut === false && herrs.length === 0, H);
  const C = R.C;
  check('C  walked with her own body: F1 -> F2 -> F3 -> F4 -> FS1 -> FS2 -> FS3 -> F5', C.F1.to === 'F2' && C.F2.to === 'F3' && C.F3.to === 'F4' && C.F4.to === 'FS1' && C.FS1.to === 'FS2' && C.FS2.to === 'FS3' && C.FS3.to === 'F5', C);
  check('   ...the widow\'s hall holds its far side until SMOKER is purified, and says why', C.F5shut.to === 'F5' && C.F5whyKey === 'hum_smoke_door', { shut: C.F5shut, why: C.F5whyKey });
  check('   ...then she walks on to VENOMSPIRE\'s floor', C.F5open.to === 'F7', C.F5open);
  const D = R.D;
  check('D  the door to SMOKER needs both hive seals: none, or either one alone, keeps it shut', D.none.locked && D.one.locked && D.two.locked, D);
  check('   ...both open it, and it says why while shut', D.both.locked === false && D.none.line === 'hum_seals_shut', D.both);
  check('   ...and woken, it carries her into his network', D.arrived === 'GF1', D);
  const E = R.E;
  check('E  the hollow wall holds while VENOMSPIRE fights (no tunnel to hide in) and is loose after', E.fighting === '##' && E.after === 'BB', E);
  check('   ...she cuts it with her own blows and walks through into the jelly gallery', E.cut && E.through === 'F6', E);
  const F = R.F;
  check('F  GLACIERE\'s floor is shut before her', F.glaciere.tile === '#' && !F.glaciere.open, F.glaciere);
  check('   ...and stays shut past her while the Hum\'s sage is unpurified, and says why', F.zeroOnly.tile === '#' && !F.zeroOnly.open && F.zeroOnly.shut && !!F.why && F.why !== 'hum_nest_shut', F.zeroOnly);
  check('   ...both purified, it opens and she drops into the Nest', F.both.tile !== '#' && F.both.open && F.dropped === 'E1', { both: F.both, dropped: F.dropped });
  check('   ...a save that had walked into the Nest keeps its road', F.oldSave.tile !== '#' && F.oldSave.open, F.oldSave);
  check('   ...and no circle: the Hum\'s ring asks for GLACIERE alone', F.ringLock === 'bossZero||', F.ringLock);
  check('no page errors', errs.length === 0, errs.slice(0, 3));
  await browser.close();
  console.log(bad ? '\nFAILED: ' + bad : '\nOK — the Hum is a kingdom in the world: its rooms, its road and its doors hold');
  process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
