// THE FIRST MEETING, IN THE OWNER'S ORDER — appear, roar, the comic, retreat.
//
// THE LEDGER (CLAUDE.md, "Motion looks like the real animal"; "Do not waste the
// player's time"). The owner, 2026-11-30:
//   "check out why Nilfang still appears the second time. It appears whenever I
//    reach the hill in the screen, which is exactly underneath Nilfang. It
//    should, whenever he appears, it should be the moment I enter the room, he
//    appears. He roars, he jumps back. Not when I reach the point where he
//    lands. Also, jumping back for Nilfang, he is jumping backward instead of an
//    actual retreat jump. And if you're going to show a comic, show it once it
//    appears and roars. Shows the comic and then he retreats. That's the proper
//    order."
// It used to wait for her to walk to tile 60 (the crest), drop him there, walk
// up, swipe her, watch, coil FACING HER and leap east with his picture still
// facing west (faceVis was never turned: "jumping backward"), and the comic
// played after he had gone. This holds the new order, played through a real
// crossing from A1 with nothing pressed once she is in A2:
//
//   A  he is there within half a second of her having control in A2, without
//      her moving: dropped onto the ground deeper into the room than she is,
//      seated ON it, not on top of her, and inside the camera's frame
//   B  he ROARS and the roar holds her (stick pushed away: she does not move)
//   C  the 'meet' comic plays right after the roar, before he leaves, and
//      exactly once in the whole run (never again from the queue, the next
//      doorway, or a second visit)
//   D  the RETREAT: he turns away from her over many frames (the filmed turn,
//      never a one-frame flip), crouches facing away, and leaps the way he
//      faces: on every frame he moves, his body faces where he is going
//   E  she loses nothing; the music plays on under the roar; nfMeet is set as it
//      begins and the Braid marks it; it never happens twice
//   F  the same from the east (in from A3): he comes down west of her and
//      leaves west
//   G  A4 still wakes as the rematch
//
//   TEST_PORT=8263 node tests/meet.cjs
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => localStorage.setItem('cb_intro_seen', '1'));
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const fails = [];
  const check = (name, ok, detail) => {
    console.log('  ' + (ok ? 'ok   ' : 'FAIL ') + name + (detail == null ? '' : '  ' + (typeof detail === 'string' ? detail : JSON.stringify(detail))));
    if (!ok) fails.push(name);
  };
  console.log('── meet — he appears as she enters, roars, the comic, and he turns and leaps away');

  const run = (opts) => page.evaluate(async ({ from, legacy, cores }) => {
    window.requestAnimationFrame = () => 0;
    const sv = newSave(1); sv.time = 99;
    Object.assign(sv.flags, { tut: 1, woke: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1, ratchetReleased: 1, heal: 1, opNote: 1, opPod: 1 });
    if (legacy) delete sv.storyVersion; else sv.storyVersion = 2;
    startGame(sv);
    loadRoom(from); G.state = 'PLAY'; G.wake = G.dialog = G.cut = G.trans = G.tut = null; G.enemies = [];
    // his takes are asked for as the meeting begins; a harness that steps faster than they
    // arrive would measure the turn's wait instead of the turn, so they are in before she goes
    for (const k of BEAST_STRIPS) mediaFetch(k, true);
    for (let n = 0; n < 60 && !(MEDIA_RAW.beastStudioTurn && MEDIA_RAW.beastStudioTurn.naturalWidth); n++) await new Promise(r => setTimeout(r, 100));
    const east = from === 'A3';
    player.x = east ? 70 : G.roomDef.w * TILE - 90; { const g = groundColumnAt(player.x + 12); player.y = Math.min.apply(null, g) - player.h; }
    player.cores = cores || player.cores;
    const out = { phases: [], sounds: [], music: [], comics: [], comicAt: null, frames: [], errs: [] };
    const sfx0 = window.sfx; window.sfx = (k) => { out.sounds.push(k); return sfx0(k); };
    const bs0 = window.beastSound; window.beastSound = k => { out.sounds.push('nf_' + k); return bs0(k); };
    const sm0 = window.setMusic; window.setMusic = (k) => { out.music.push('set:' + k); return sm0(k); };
    const st0 = window.stopMusic; window.stopMusic = () => { out.music.push('stop'); return st0(); };
    const ps0 = window.panelsStart; window.panelsStart = function (id) { out.comics.push(id + '@' + (G.meet ? G.meet.ph : '-') + (G.boss && G.boss.meet ? ':boss' : '')); return ps0.apply(this, arguments); };
    const cores0 = player.cores;
    let f = 0, ctlF = -1, appearF = -1, last = '', startX = null, sx = null, minAwe = 0;
    const vis = (b) => { const z = cam.zoom || 1, vl = cam.x + 480 * (1 - 1 / z), vt = cam.y + 270 * (1 - 1 / z);
      return { l: vl, r: vl + 960 / z, t: vt, b: vt + 540 / z, inX: b.x + b.w > vl && b.x < vl + 960 / z, whole: b.x >= vl && b.x + b.w <= vl + 960 / z }; };
    for (f = 0; f < 60 * 40; f++) {
      for (const k in keys) keys[k] = 0;
      if (G.roomId === from) keys[east ? 'ArrowLeft' : 'ArrowRight'] = 1;            // walk into A2, then let go
      if (G.roomId === 'A2' && G.boss && G.boss.roared && (player.aweT || 0) > 0) keys[east ? 'ArrowRight' : 'ArrowLeft'] = 1;   // she tries to run from the roar
      if (G.state === 'PANELS') {
        // the pages: read through them as a player does (they hold the world), noting the beat
        if (out.comicAt == null) out.comicAt = { ph: G.meet ? G.meet.ph : null, roared: !!(G.boss && G.boss.roared), boss: !!G.boss, seq: G.panels.seq.id };
        update(1 / 60); panelsEnd(); continue;
      }
      update(1 / 60); for (const k in keysP) delete keysP[k];
      if (G.state === 'DIALOG' && G.dialog) { G.dialog = null; G.state = 'PLAY'; }
      if (G.roomId !== 'A2') continue;
      if (ctlF < 0 && G.state === 'PLAY' && !G.trans) { ctlF = f; startX = player.x; }
      const b = G.boss && G.boss.meet ? G.boss : null;
      if (b && appearF < 0) { const v = vis(b); if (v.inX && b.y + b.h > v.t) { appearF = f; out.appear = { dt: (f - ctlF) / 60, moved: Math.abs(player.x - startX), side: Math.sign(b.cx() - (player.x + player.w / 2)) }; } }
      const ph = G.meet ? G.meet.ph : '-';
      if (ph !== last) { out.phases.push(ph + '@' + ((f - ctlF) / 60).toFixed(2)); last = ph; }
      if (b) out.frames.push({ ph, st: b.st, fv: b.faceVis, face: b.face, vx: b.vx, x: b.cx(), feet: b.y + b.h,
        ground: (() => { const g = groundColumnAt(b.cx()); return g ? Math.min.apply(null, g) : null; })(), vis: vis(b), her: player.x + player.w / 2, awe: player.aweT || 0, roared: !!b.roared });
      if (ph === 'roar' && b && b.roared && (player.aweT || 0) > 0) { if (sx == null) sx = player.x; out.aweMoved = Math.max(out.aweMoved || 0, Math.abs(player.x - sx)); minAwe++; }
      if (out.phases.length > 1 && !G.meet && !G.boss) { out.endF = f; break; }
    }
    out.ctlF = ctlF; out.aweFrames = minAwe;
    out.cores = player.cores; out.cores0 = cores0; out.dead = player.dead; out.flag = !!G.save.flags.nfMeet;
    out.marks = braid().marks || {};
    out.seenMeet = !!(G.save.panels && G.save.panels.seen && G.save.panels.seen.meet);
    // controls come back: walk for a second
    const x0 = player.x; for (let i = 0; i < 60; i++) { for (const k in keys) keys[k] = 0; keys[east ? 'ArrowLeft' : 'ArrowRight'] = 1; update(1 / 60); }
    for (const k in keys) keys[k] = 0; out.walked = Math.abs(player.x - x0);
    // the queue, the next doorway and a second visit: nothing plays again and he does not come back
    for (let i = 0; i < 180; i++) { update(1 / 60); if (G.state === 'PANELS') { out.comics.push('again:' + G.panels.seq.id); panelsEnd(); } }
    loadRoom(from); G.state = 'PLAY'; G.dialog = G.cut = G.trans = null; G.enemies = [];
    for (let i = 0; i < 30; i++) { update(1 / 60); if (G.state === 'PANELS') { out.comics.push('door:' + G.panels.seq.id); panelsEnd(); } }
    loadRoom('A2'); G.state = 'PLAY'; G.dialog = G.cut = G.trans = null;
    let again = false;
    for (let i = 0; i < 240; i++) { update(1 / 60); if (G.meet || (G.boss && G.boss.kind === 'glitch')) again = true; if (G.state === 'PANELS') { out.comics.push('revisit:' + G.panels.seq.id); panelsEnd(); } }
    out.again = again;
    window.beastSound = bs0; window.sfx = sfx0; window.setMusic = sm0; window.stopMusic = st0; window.panelsStart = ps0;
    return out;
  }, opts);

  const analyse = (tag, r, wantSide) => {
    const F = r.frames;
    const order = ['fall', 'settle', 'roar', 'comic', 'turn', 'coil', 'leave'];
    const seq = r.phases.map(p => p.split('@')[0]).filter(p => p !== '-');
    check(tag + 'A  he is there within half a second of her having control, without her moving',
      r.appear && r.appear.dt <= 0.5 && r.appear.moved < 1, r.appear);
    check(tag + '   ...on the side deeper into the room than she is', r.appear && r.appear.side === wantSide, r.appear && r.appear.side);
    const landed = F.find(q => q.ph === 'settle');
    check(tag + '   ...seated ON the ground (feet on the surface under him)', landed && landed.ground != null && Math.abs(landed.feet - landed.ground) <= 2, landed && { feet: Math.round(landed.feet), ground: Math.round(landed.ground) });
    const gap = landed ? Math.abs(landed.x - landed.her) : 0;
    check(tag + '   ...close, not on top of her (his centre 150-320 px from hers)', gap >= 150 && gap <= 320, Math.round(gap) + ' px');
    const inFrame = F.filter(q => /settle|roar|turn|coil/.test(q.ph)).every(q => q.vis.whole);
    check(tag + '   ...and the camera holds the whole of him while he is on the ground', inFrame, landed && { view: [Math.round(landed.vis.l), Math.round(landed.vis.r)], at: Math.round(landed.x) });
    check(tag + 'B  he roars, and the roar holds her: the stick pushed away, not a pixel of travel', r.aweFrames >= 40 && (r.aweMoved || 0) < 0.5, { frames: r.aweFrames, moved: r.aweMoved });
    check(tag + '   order: appear, roar, the comic, then the retreat', JSON.stringify(seq) === JSON.stringify(order), seq);
    check(tag + 'C  the comic opens right after the roar, while he is still standing there',
      r.comicAt && r.comicAt.seq === 'meet' && r.comicAt.ph === 'comic' && r.comicAt.roared && r.comicAt.boss, r.comicAt);
    check(tag + '   ...exactly once in the run (not from the queue, the doorway, or a second visit)',
      r.comics.filter(c => c.startsWith('meet')).length === 1 && !r.comics.some(c => /^(again|door|revisit):meet/.test(c)) && r.seenMeet, r.comics);
    // D — the retreat
    const ti = F.findIndex(q => q.ph === 'turn' && Math.abs(q.fv - q.face) > 0.02);
    const after = ti >= 0 ? F.slice(ti) : [];
    const turning = after.filter(q => q.ph === 'turn' && Math.abs(q.fv) < 0.98);
    const dir = after.length ? after[after.length - 1].face : 0;
    const moving = after.filter(q => Math.abs(q.vx) > 1);
    const backward = moving.filter(q => Math.sign(q.vx) !== Math.sign(q.fv) || Math.abs(q.fv) < 0.999);
    let mono = true; for (let i = 1; i < after.length; i++) if (after[i].ph === 'turn' && (after[i].fv - after[i - 1].fv) * dir < -1e-6) mono = false;
    check(tag + 'D  he turns AWAY from her, through the turn over many frames (no one-frame flip)',
      dir === wantSide && turning.length >= 18 && mono, { frames: turning.length, ms: Math.round(turning.length / 60 * 1000), dir });
    check(tag + '   ...crouches facing away', after.filter(q => q.ph === 'coil').every(q => q.fv === dir && q.st === 'crouch') && after.some(q => q.ph === 'coil'));
    check(tag + '   ...and on every frame he moves, his body faces where he goes (no backward leap)',
      moving.length > 10 && backward.length === 0 && moving.every(q => Math.sign(q.vx) === dir), { movingFrames: moving.length, backward: backward.length });
    check(tag + '   ...out of the room on the far side, away from her', moving.length && Math.sign(moving[moving.length - 1].x - moving[0].x) === dir);
    // E
    check(tag + 'E  she loses nothing', r.cores === r.cores0 && !r.dead, r.cores0 + ' -> ' + r.cores);
    // (the room's own score is set as she crosses in; the meeting stops it, and sets it again as he goes)
    check(tag + '   ...the music plays on under his roar: nothing stops it (owner 2026-11-30)', r.music.indexOf('stop') < 0, r.music);
    check(tag + '   ...his landing, roar and leap are heard', ['nf_arrive', 'nf_roar', 'nf_leap'].every(k => r.sounds.includes(k)), r.sounds.filter(k => /^nf_/.test(k)));
    check(tag + '   ...no swipe in it', !r.sounds.includes('nf_swipe') && !seq.some(p => /wind|swipe|watch|land/.test(p)), seq);
    check(tag + '   ...over inside eight seconds of game time (the pages apart)', r.endF && (r.endF - r.ctlF) / 60 < 8, r.endF ? ((r.endF - r.ctlF) / 60).toFixed(1) + ' s' : 'never ended');
    check(tag + '   ...her controls are hers again after it', r.walked > 60, Math.round(r.walked) + ' px');
    check(tag + '   ...the flag holds and the Braid marks it', r.flag && r.marks.meet === 'A2');
    check(tag + '   ...and it never happens twice', !r.again);
  };

  analyse('', await run({ from: 'A1' }), 1);
  analyse('legacy save: ', await run({ from: 'A1', legacy: true, cores: 1 }), 1);
  analyse('F  in from the east: ', await run({ from: 'A3' }), -1);

  // G — the rematch
  const a4 = await page.evaluate(() => {
    G.save.flags.nfMeet = 1; loadRoom('A4'); G.dialog = null; G.state = 'PLAY'; G.toasts = [];
    if (typeof PN !== 'undefined') { PN.due = null; PN.queue.length = 0; }
    const b = G.boss; const out = { sounds: [], toast: null };
    const sfx0 = window.sfx; window.sfx = (k) => { out.sounds.push(k); return sfx0(k); };
    const creature0 = window.beastSound; window.beastSound = k => { out.sounds.push('nf_' + k); return creature0(k); };
    player.x = b.cx() - 200; player.y = b.y;
    // (2026-12-04, the owner: "At A4, Nullfang wakes on the higher rock, lands, and starts the real fight" —
    // he sleeps on the lair's rock and wakes once the chamber's dark hold is over and she has the room
    // (js/lair.js), not the instant she is near: this waited 30 frames for a wake within reach)
    // (...and on a cold load it waits for its own wake strips, at most K1LAIR.artWait more: js/lair.js)
    for (let i = 0; i < 60 * 8 && b.st !== 'intro'; i++) { update(1 / 60); if (G.state === 'PANELS') panelsEnd(); }
    for (let i = 0; i < 30; i++) { update(1 / 60); if (G.state === 'PANELS') panelsEnd(); }
    window.beastSound = creature0; window.sfx = sfx0;
    out.intro = b.st === 'intro';
    out.toast = (G.toasts || []).map(t => t.text || t.msg || JSON.stringify(t)).join('|');
    out.marks = braid().marks || {};
    out.line = t('nf_rematch');
    return out;
  });
  check('G  A4 wakes as the rematch: one distinct awakening', a4.intro && a4.sounds.filter(k => k === 'nf_awake').length === 1 && !a4.sounds.includes('nf_arrive'), a4.sounds.join(','));
  // (the rematch line was taken off the screen with chapter one's words, 2026-11-19: "minimize all the text")
  check('   ...told without a line on the screen (the awakening says it)', a4.toast === '' && a4.line === '', a4.toast || '(none)');
  check('   ...and the Braid marks the rematch', a4.marks.rematch === 'A4');
  check('no page errors', errs.length === 0, errs.join(' | '));
  await browser.close();
  if (fails.length) { console.log('\nFAILED:\n' + fails.map(f => '  ' + f).join('\n')); process.exit(1); }
  console.log('\nOK — he appears as she enters, roars, the pages play, and he turns and leaps away from her');
})();
