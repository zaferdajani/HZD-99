// A HAND-OFF NEVER LEAVES HER IN REACH, AND NO FIGHT OPENS FREE — the playtest of 2026-12-03 (three
// player agents on the live build; the owner: "fix all"). What they found, each held here:
//   - NULLFANG's wake let her walk into his body; the fight began with her inside him and his body
//     struck before she could act. The Wolf King's the same: she walked up through his wake.
//   - GRAVEHORN's phase-two refill ("Enough. The Eye built me for war") ended with her at his side, in
//     toss range, and the toss took her at once.
//   - The Wolf King stood still for her first three blows (a free opener), and with her standing 380 px
//     off he paced at the howl's stand-off while his pack killed her ("comes for her once it sees her").
//   - NULLFANG's HP read 612 where his file promised 449 on Normal (the raise paid twice).
//   - Struck in NULLFANG's leaves her i-frame blink dimmed her to 0.4 and she was lost in them.
// Ledger rows: a boss is beaten by fighting it (never easy, never long, no free opening); an enemy comes
// for her once it sees her; a body stands ON the ground, never in another.
//   A  every woken guardian: she walks at it through its wake and is never inside its body when the
//      fight begins, and takes nothing during the wake or the first half-second after; and the wake is
//      framed — at its roar the guardian is on the screen (NULLFANG roared ~450 px off her close frame)
//   B  GRAVEHORN's phase two hands the fight back with her clear of every blow he has (>= 300 px from
//      his middle) — from his snout, his rump, his back, and pinned against a wall — and nothing
//      lands on her in the grace before his first blow
//   C  the Wolf King: walking in through his wake and swinging at every chance, at most one blow lands
//      before he throws his first move
//   D  the Wolf King: she stands still 380-430 px off after his call; within 8 s he has thrown a move
//      that reaches her (he came for her)
//   E  NULLFANG's HP is what his file says (NF_DUEL.hp x FOE_HP x ZONE_ATK.A x the difficulty's ehp,
//      612 on Normal — the number the ladder measured; his file said 449 while he had 612), on every
//      difficulty, within a point of rounding
//   F  her blink keeps her at least 0.6 of herself, read off the finished frame in NULLFANG's arena:
//      what she adds to the picture in a dimmed frame is >= 60% of what she adds at full strength
//   G  no page errors
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── boss-handoff — a hand-off never leaves her in reach, and no fight opens free');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const R = await page.evaluate(() => {
    window.requestAnimationFrame = () => 0;
    let h = 2654435761 >>> 0; Math.random = () => ((h = Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9 >>> 0) % 100000) / 100000;
    const flags = { tut: 1, woke: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1, heal: 1, nfMeet: 1, rubbleA5: 1, rubbleCV1B: 1, crystal: 1, pl_cshard: 1, beacon: 1, bossHorn: 1, ghMet: 1, ghWon: 1, gateOpened: 1 };
    const begin = (room, extra) => { const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; sv.weaponMode = 'single'; Object.assign(sv.flags, flags, extra || {});
      startGame(sv); loadRoom(room); G.state = 'PLAY'; G.dialog = G.cut = G.meet = G.wake = null; };
    const clear = () => { if (G.dialog || G.cut || G.panels || G.meet || G.state !== 'PLAY') { G.dialog = G.cut = G.panels = G.meet = G.wake = null; G.state = 'PLAY'; } };
    const keysOff = () => { for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0; };
    const out = {};
    // ---- A: walk into each guardian through its wake ----
    out.A = {};
    const woken = Object.keys(ROOMS).filter(id => (ROOMS[id].ents || []).some(e => e[0] === 'boss' && !['horn', 'mirejaw'].includes(e[3])));
    for (const id of woken) {
      try { begin(id, { bossGlitch: 0 }); } catch (e) { out.A[id] = { err: String(e).slice(0, 60) }; continue; }
      const b = G.boss; if (!b || b.st !== 'dorm') { out.A[id] = { skip: b ? b.st : 'none' }; continue; }
      const c0 = player.cores; let woke = -1, hand = null, lost = 0, seenAtRoar = null;
      for (let i = 0; i < 60 * 14 && !player.dead; i++) {
        clear(); keysOff();
        const dx = b.cx() - (player.x + player.w / 2);
        keys[dx > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1;            // she walks straight at it, the whole time
        update(1 / 60);
        if (woke < 0 && b.st === 'intro') woke = i;

        if (woke >= 0 && hand == null && b.st !== 'intro' && b.st !== 'dorm') {
          // (inside: the box its body strikes her with — Boss.update's contact)
          hand = { st: b.st, gap: Math.round(Math.abs(dx)), inside: aabb(b, player) ? 1 : 0, at: i };
        }
        if (woke >= 0 && (hand == null || i - hand.at <= 30) && player.cores < c0) lost = c0 - player.cores;
        if (hand && i - hand.at > 30) break;
      }
      // ...and once more, she STOPS where it wakes (it hears her from ~380 px): its roar is SEEN — at the
      // roar the guardian's middle is on the screen (the camera frames the wake)
      begin(id, { bossGlitch: 0 }); const b2 = G.boss;
      for (let i = 0; i < 60 * 14 && b2; i++) {
        clear(); keysOff();
        if (b2.st === 'dorm') keys[b2.cx() > player.x + player.w / 2 ? 'ArrowRight' : 'ArrowLeft'] = 1;
        update(1 / 60);
        if (b2.st === 'intro' && b2.roared) { const x = worldScreenX(b2.x + b2.w / 2), y = worldScreenY(b2.y + b2.h / 2); seenAtRoar = x > 0 && x < 960 && y > 0 && y < 540; break; }
      }
      out.A[id] = { kind: b.kind, woke: woke >= 0, hand, lost, seenAtRoar };
    }
    // ---- B: GRAVEHORN's phase two ----
    out.B = [];
    for (const where of ['snout', 'rump', 'back', 'wall']) {
      begin('CV3', { bossHorn: 0, ghWon: 0, crystal: 0, pl_cshard: 0 });
      const b = G.boss; ghInit(b); b.dark = 0; b.st = 'idle'; b.t = 5; b.hideBar = false; b.face = -1;
      if (where === 'wall') { b.x = 2 * TILE + 120; b.face = 1; }
      for (let i = 0; i < 20; i++) { b.st = 'idle'; b.t = 5; update(1 / 60); }
      const f = b.face;
      const px = where === 'wall' ? 40 : where === 'back' ? b.cx() : where === 'snout' ? b.cx() + f * 150 : b.cx() - f * 110;
      player.x = px - player.w / 2; player.y = b.y + b.h - player.h - (where === 'back' ? 140 : 2); player.vx = player.vy = 0;
      b.hp = 0; ghDown(b);
      const c0 = player.cores; let hand = null, lost = 0;
      for (let i = 0; i < 60 * 8; i++) {
        clear(); keysOff(); update(1 / 60);
        if (!hand && b.phase === 2 && !GH_CINE[b.st]) hand = { st: b.st, gap: Math.round(Math.abs(player.x + player.w / 2 - b.cx())), at: i, grace: b.t };
        if (hand && i - hand.at <= Math.round(GH.grace * 60)) lost = c0 - player.cores;
        if (hand && i - hand.at > Math.round(GH.grace * 60)) break;
      }
      out.B.push({ where, hand, lost });
    }
    // ---- C: the Wolf King's opener ----
    {
      begin('A10'); const b = G.boss; let blows = 0, first = null, hp = b.hp, i = 0;
      for (; i < 60 * 12 && !player.dead; i++) {
        clear(); keysOff();
        const dx = b.cx() - (player.x + player.w / 2);
        keys[dx > 0 ? 'ArrowRight' : 'ArrowLeft'] = Math.abs(dx) > 70 ? 1 : 0;
        if (Math.abs(dx) < 140) { keys[dx > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; keysP.KeyX = 1; keys.KeyX = 1; }
        update(1 / 60);
        if (b.hp < hp - 0.5) { if (!first) blows++; } hp = b.hp;
        if (!first && !/^(dorm|intro|idle|rest)$/.test(b.st)) { first = { st: b.st, at: +(i / 60).toFixed(2) }; break; }
      }
      out.C = { blows, first };
    }
    // ---- D: standing off after his call ----
    {
      begin('A10'); const b = G.boss; let called = -1, came = null, x0 = null, hurt = 0; const c0 = player.cores;
      for (let i = 0; i < 60 * 24 && !player.dead; i++) {
        clear(); keysOff();
        const dx = b.cx() - (player.x + player.w / 2);
        if (b.st === 'dorm') keys[dx > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1;
        else if (x0 == null) { if (Math.abs(dx) < 400) keys[dx > 0 ? 'ArrowLeft' : 'ArrowRight'] = 1; else x0 = player.x; }
        // (his pack is not the question here: she is not killed by it while she waits)
        for (const e of G.enemies) if (e !== b && isWolf(e)) { e.dead = true; }
        update(1 / 60);
        if (called < 0 && b.st === 'howl') called = i;
        if (called >= 0 && x0 != null && !came && /^(coil|rendwarn|clawwarn|bitewarn|roarwarn)$/.test(b.st)) came = { st: b.st, secs: +((i - called) / 60).toFixed(2), gap: Math.round(Math.abs(dx)) };
        if (came) break;
      }
      out.D = { called: called >= 0, came, stoodAt: x0 != null };
    }
    // ---- E: NULLFANG's HP ----
    out.E = [];
    for (const diff of [0, 1, 2]) {
      const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; sv.diff = diff; Object.assign(sv.flags, flags, { bossGlitch: 0 });
      startGame(sv); loadRoom('A4'); G.state = 'PLAY'; G.dialog = G.cut = G.meet = null;
      const b = G.boss; b.st = 'idle'; b.t = 1;
      for (let i = 0; i < 4; i++) { clear(); keysOff(); update(1 / 60); }
      out.E.push({ diff, hpMax: b.hpMax, promised: Math.round(NF_DUEL.hp * FOE_HP * ZONE_ATK.A * DIFFS[diff].ehp) });
    }
    // ---- F: her blink, read off the finished frame: how much of her is in a dimmed frame ----
    {
      begin('A4', { bossGlitch: 0 }); G.boss.st = 'idle'; G.boss.t = 99;
      player.x = G.boss.cx() - 260; player.y = G.boss.y + G.boss.h - player.h - 2;
      for (let i = 0; i < 30; i++) { clear(); keysOff(); player.iT = 0; update(1 / 60); }
      const now0 = performance.now.bind(performance), rnd0 = Math.random;
      const frame = () => { let s = 7; performance.now = () => 123456; Math.random = () => ((s = (s * 16807) % 2147483647) / 2147483647);
        try { draw(); } finally { performance.now = now0; Math.random = rnd0; } return c.getImageData(0, 0, cv.width, cv.height).data; };
      player.hurtT = 0; player.iT = 0; const full = frame();
      player.iT = 2 / 18 + 0.001; const dim = frame();
      const pd = player.draw; player.draw = () => {}; player.iT = 0; const none = frame(); player.draw = pd;
      let a = 0, b2 = 0;
      for (let i = 0; i < full.length; i += 4) { a += Math.abs(full[i] - none[i]) + Math.abs(full[i + 1] - none[i + 1]) + Math.abs(full[i + 2] - none[i + 2]);
        b2 += Math.abs(dim[i] - none[i]) + Math.abs(dim[i + 1] - none[i + 1]) + Math.abs(dim[i + 2] - none[i + 2]); }
      player.iT = 0;
      out.F = { full: a, dim: b2, k: a ? +(b2 / a).toFixed(2) : 0 };
    }
    return out;
  });
  const A = Object.entries(R.A).filter(([, v]) => v.hand);
  console.log('info A: ' + Object.entries(R.A).map(([id, v]) => id + (v.hand ? ' ' + v.kind + ' gap ' + v.hand.gap + (v.hand.inside ? ' INSIDE' : '') + (v.lost ? ' lost ' + v.lost : '') : ' ' + JSON.stringify(v))).join(' | '));
  check('A  every woken guardian: walked at through its wake, she is not inside it when the fight begins, and takes nothing', A.length >= 6 && A.every(([, v]) => !v.hand.inside && !v.lost)
    && ['A4', 'A10'].every(id => R.A[id] && R.A[id].hand), A.filter(([, v]) => v.hand.inside || v.lost).map(([id, v]) => [id, v.hand, v.lost]));
  check('A2 ...and its wake is framed: at its roar the guardian is on the screen', ['A4', 'A10'].every(id => R.A[id] && R.A[id].seenAtRoar) && A.every(([, v]) => v.seenAtRoar !== false),
    A.map(([id, v]) => id + ' ' + v.seenAtRoar).join(', '));
  check('B  GRAVEHORN\'s phase two hands the fight back with her clear of every blow (>= 300 px), and the grace holds', R.B.length === 4 && R.B.every(q => q.hand && q.hand.gap >= 300 && q.lost === 0), R.B.map(q => q.where + ' ' + (q.hand ? q.hand.gap + 'px' : 'never') + (q.lost ? ' LOST ' + q.lost : '')).join(', '));
  check('C  the Wolf King: at most one blow lands before his first move', R.C.first && R.C.blows <= 1, R.C);
  check('D  the Wolf King: she stands off after his call, and within 8 s he throws a move that reaches her', R.D.called && R.D.stoodAt && R.D.came && R.D.came.secs <= 8, R.D);
  check('E  NULLFANG\'s HP is what his file says (612 on Normal), on every difficulty', R.E.every(q => Math.abs(q.hpMax - q.promised) <= 1) && R.E[1].hpMax === 612, R.E.map(q => 'diff ' + q.diff + ': ' + q.hpMax + ' (promised ' + q.promised + ')').join(', '));
  check('F  her blink keeps at least 0.6 of her on the finished frame', R.F.k >= 0.6, R.F);
  check('G  no page errors', errs.length === 0, errs.slice(0, 3));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — every hand-off leaves her clear, and no fight opens free');
})().catch(e => { console.error(e); process.exit(1); });
