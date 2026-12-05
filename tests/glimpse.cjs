// NULLFANG IS NOT SEEN BEFORE THE MEETING (owner, 2026-12-04: "Keep A2 as the one pre-fight appearance
// with the original comic and forward retreat"; the handover: "A0: No Nullfang near the first NPC.
// Disable the A0 nfGlimpse reveal, its lion-only cues and now-unneeded prefetch; preserve unrelated NPC,
// route and audio").
//
// This harness used to hold the glimpse (owner's order, 2026-11-14: a shape in the road past the gates
// that roared and bounded away). That order is superseded by the one above, so it now holds the
// absence, on the real build:
//   - a fresh arrival in A0 (and the road before it, W2) shows no lion: no glimpse, no boss, no lion
//     drawn, no footfalls, no roar, no shake from him;
//   - the glimpse asks for none of his art (the prefetch is gone);
//   - she plays through A0 as before: her controls answer, nothing joins the room, nothing hurts her;
//   - a save that already carries nfGlimpse is unharmed by it (it does nothing any more).
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
  await p.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const fails = [];
  const check = (name, ok, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); if (!ok) fails.push(name); };

  const r = await p.evaluate(() => {
    const fresh = (room, flags) => { const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; Object.assign(sv.flags, { woke: 1 }, flags || {});
      startGame(sv); loadRoom(room); G.wake = G.cut = G.dialog = null; G.state = 'PLAY'; player.x = 40; };
    const sounds = []; const bs0 = beastSound; beastSound = (cue) => { sounds.push(cue); };
    // what the glimpse itself asks for: its own keys, from inside its own tick
    const asked = []; const mf0 = mediaFetch, gt0 = glimpseTick;
    glimpseTick = function (dt) { mediaFetch = (k, u) => { asked.push(k); return mf0(k, u); }; try { return gt0.call(this, dt); } finally { mediaFetch = mf0; } };
    const out = {};
    for (const room of ['W2', 'A0']) {
      fresh(room);
      const cores0 = player.cores, foes0 = G.enemies.length;
      let on = false, boss = false, hurt = false, moved = 0, states = new Set(), drawn = false;
      const sc = document.createElement('canvas').getContext('2d');
      for (let i = 0; i < 420; i++) {
        if (i === 60) keys.ArrowRight = 1;
        if (i === 100) keys.ArrowRight = 0;
        const px = player.x;
        update(1 / 60);
        if (i >= 60 && i < 100) moved += player.x - px;
        if (GLIMPSE.on) on = true;
        if (G.boss) boss = true;
        if (player.cores < cores0) hurt = true;
        states.add(G.state);
        G.lastStrip = ''; drawGlimpse(sc); if (/^beast/.test(String(G.lastStrip))) drawn = true;
      }
      out[room] = { on, boss, hurt, moved: Math.round(moved), states: [...states], foes: G.enemies.length === foes0, drawn, flag: !!G.save.flags.nfGlimpse };
    }
    // an old save that carries the flag
    fresh('A0', { nfGlimpse: 1 }); let onOld = false; for (let i = 0; i < 200; i++) { update(1 / 60); if (GLIMPSE.on) onOld = true; }
    out.old = { on: onOld, flag: !!G.save.flags.nfGlimpse, room: G.roomId };
    out.sounds = sounds.slice(); out.asked = asked.slice();
    beastSound = bs0; glimpseTick = gt0;
    return out;
  });
  for (const room of ['W2', 'A0'])
    check(room + ': no lion — no glimpse, no boss, nothing of him drawn, no flag set', !r[room].on && !r[room].boss && !r[room].drawn && !r[room].flag, JSON.stringify(r[room]));
  check('...no footfalls and no roar of his anywhere in the opening road', r.sounds.length === 0, r.sounds.join(','));
  check('...and his art is not asked for early (the prefetch is gone)', r.asked.length === 0, r.asked.join(','));
  check('she plays through A0 as before: her controls answer, untouched, and nothing joins the room',
    r.A0.states.join() === 'PLAY' && !r.A0.hurt && r.A0.foes && r.A0.moved > 40, JSON.stringify({ s: r.A0.states, moved: r.A0.moved }));
  check('an old save that carries nfGlimpse plays on unharmed (it does nothing any more)', !r.old.on && r.old.flag && r.old.room === 'A0', JSON.stringify(r.old));
  check('no page errors', errs.length === 0, errs.slice(0, 2).join(' | '));
  await b.close();
  if (fails.length) { console.log('\nFAILED: ' + fails.join(', ')); process.exit(1); }
  console.log('\nOK — the road to the meeting holds no lion; A2 is the first time she sees him');
})().catch(e => { console.error(e); process.exit(1); });
