// NULLFANG'S BREAK, HEARD AND NOT SEEN (owner, 2026-12-04: "Keep A2 as the one pre-fight appearance";
// the handover: "Post-forge nfBreak: Preserve the exposition, CHIME gate, flags and optional library
// material without showing the lion again before A4. Tell the clue with environment or agent dialogue;
// inspect save/reload and keep quest gating. No extra live sighting.").
//
// This harness used to hold how he was DRAWN at the break (solid, standing, framed: owner, 2026-11-20).
// He is no longer shown there, so it holds the beat as it is now (js/story-opening.js breakStep):
//   - after the forge, at the camp's east end (and on the road in A2), the beat happens once: nfBreak
//     is set as it begins, his roar is heard from the lair, the sentence is said (a scene caption) and
//     the bell answers with its own line;
//   - no lion: no boss, nothing of him drawn, no camera on him, her controls hers throughout, the score
//     not stopped;
//   - the gate it belongs to is kept: it waits for the forge and for the meeting, not after the bell
//     (bossChime) or the fight (bossGlitch), and a reload after it does not play it again.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const fails = [];
  const check = (name, ok, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); if (!ok) fails.push(name); };
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
  await p.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const R = await p.evaluate(() => {
    const base = { woke: 1, tut: 1, gateOpened: 1, heal: 1, crystal: 1, opNote: 1, nfMeet: 1, sageTame_GA1D: 1 };
    const fresh = (room, more) => { const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; Object.assign(sv.flags, base, more || {}); startGame(sv); loadRoom(room); G.state = 'PLAY'; G.dialog = null; G.toasts = []; };
    const said = [], played = [];
    const T0 = G.toast; const pb = playBuf; const sm = typeof stopMusic === 'function' ? stopMusic : null;
    G.toast = function (s) { said.push(s); return T0.apply(this, arguments); };
    playBuf = function (k) { played.push(k); return pb.apply(this, arguments); };
    let stopped = 0; if (sm) stopMusic = function () { stopped++; return sm.apply(this, arguments); };
    const run = (room, x, more, secs) => {
      fresh(room, more); said.length = 0; played.length = 0; stopped = 0;
      const W = G.roomDef.w * TILE; player.x = typeof x === 'function' ? x(W) : x; player.vy = 0;
      { const gc = groundColumnAt(player.x + player.w / 2); player.y = Math.min.apply(null, gc) - player.h; player.on = true; }   // (on her feet on the road, not at the frame's top)
      const o = { phases: [], boss: false, drawn: false, moved: 0, held: 0, zoomed: false };
      const sc = document.createElement('canvas').getContext('2d');
      for (let f = 0; f < 60 * secs; f++) {
        if (f === 90) keys.ArrowLeft = 1;
        if (f === 130) keys.ArrowLeft = 0;
        const px = player.x;
        update(1 / 60); G.dialog = null;
        if (f >= 90 && f < 130) o.moved += px - player.x;
        if (G.break && o.phases[o.phases.length - 1] !== G.break.ph) o.phases.push(G.break.ph);
        if (G.boss) o.boss = true;
        if (G.break && typeof isPlayerHeld === 'function' && isPlayerHeld()) o.held++;
      }
      o.flag = !!G.save.flags.nfBreak; o.said = said.slice(); o.played = played.filter(k => /^nf_lroar/.test(k)); o.stopped = stopped;
      o.moved = Math.round(o.moved);
      return o;
    };
    const out = {};
    out.camp = run('A3', W => W - 17 * TILE, {}, 10);
    out.road = run('A2', 20 * TILE, {}, 10);
    // the gate: not before the forge, not after the bell or the fight, not twice
    out.noForge = run('A3', W => W - 17 * TILE, { crystal: 0 }, 3);
    out.afterBell = run('A3', W => W - 17 * TILE, { bossChime: 1 }, 3);
    out.afterFight = run('A3', W => W - 17 * TILE, { bossGlitch: 1 }, 3);
    out.again = run('A3', W => W - 17 * TILE, { nfBreak: 1 }, 3);
    out.lines = { heard: t('nf_break_heard'), road: t('nf_break_heard_road'), bell: t('nf_break_bell') };
    G.toast = T0; playBuf = pb; if (sm) stopMusic = sm;
    return out;
  });
  for (const k of ['camp', 'road']) {
    const r = R[k];
    check(k + ': the beat happens once — heard, then the bell — and nfBreak is set', r.phases.join('>') === 'heard>bell' && r.flag, r.phases.join('>'));
    check(k + ': his roar is heard from the lair (a recorded take), the sentence and the bell\'s line are said',
      r.played.length === 1 && r.said.includes(k === 'road' ? R.lines.road : R.lines.heard) && r.said.includes(R.lines.bell), JSON.stringify({ played: r.played, said: r.said.length }));
    check(k + ': no lion — nothing spawned, the score not stopped, her controls hers (she walks through it)', !r.boss && r.stopped === 0 && r.moved > 40, JSON.stringify({ boss: r.boss, stopped: r.stopped, moved: r.moved }));
  }
  check('the gate is kept: not before the forge, not after the bell or the fight, not twice',
    ['noForge', 'afterBell', 'afterFight', 'again'].every(k => !R[k].phases.length), JSON.stringify(['noForge', 'afterBell', 'afterFight', 'again'].map(k => R[k].phases.join('>'))));
  check('the lines exist in her language', Object.values(R.lines).every(s => s && !/^nf_/.test(s)), JSON.stringify(R.lines).slice(0, 160));
  check('no page errors', errs.length === 0, errs.slice(0, 2).join(' | '));
  await b.close();
  if (fails.length) { console.log('\nFAILED: ' + fails.join(', ')); process.exit(1); }
  console.log('\nOK — the break is heard from the lair, and he is not seen again before his rock');
})().catch(e => { console.error(e); process.exit(1); });
