// EVERY FIGHT IS A LANDING (owner, 2026-12-07: "create a saving point for all bosses to choose from, and just attack
// them and try it out ... I can't see any of the sages or the other kingdoms"). js/landing.js lpFights.
//   A  every boss, guardian and agent in the world (a 'boss' or 'sage' in ROOMS) has its own row, under its heading,
//      at the top of the list
//   B  each lands her in its room, on the ground, with it there and alive, in the test slot
//   C  each is a fight at once: walking in and swinging, within 25 s she hurts it or it hurts her
//   D  dying there wakes her at the same door, it alive again — a fight can be tried again at once
//   E  no page errors
//   node tests/landing-fights.cjs      (needs the repo served on TEST_PORT, default 8220)
const { chromium } = require('playwright');
let bad = 0;
const check = (n, ok, d) => { console.log('  ' + (ok ? 'ok  ' : 'FAIL') + ' ' + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── landing-fights — every boss, guardian and agent, a landing of its own, alive and fighting');
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto(process.env.GAME_URL || ('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html'));
  await p.waitForFunction(() => typeof lpFights === 'function', null, { polling: 250, timeout: 30000 });
  const list = await p.evaluate(() => {
    const want = [];
    for (const id in ROOMS) if ((ROOMS[id].ents || []).some(e => e[0] === 'boss' || e[0] === 'sage')) want.push(id);
    const rows = lpRows(), first = rows.findIndex(r => r.head && r.k === 'fights');
    const fightRows = rows.filter(r => r.fight).map(r => r.room);
    return { want, fightRows, headFirst: first === 0, names: rows.filter(r => r.fight).map(r => r.name) };
  });
  check('A  every boss, guardian and agent has its own row (' + list.want.length + ')',
    list.want.every(id => list.fightRows.includes(id)) && list.fightRows.length === list.want.length,
    list.want.filter(id => !list.fightRows.includes(id)));
  check('A  ...under "every fight", at the top of the list', list.headFirst);
  const fails = { land: [], fight: [] };
  for (let i = 0; i < list.fightRows.length; i++) {
    const r = await p.evaluate((i) => {
      const f = lpFights()[i];
      lpFightLoad(f);
      const foe = () => (G.boss && !G.boss.dead && G.boss.hp > 0 ? G.boss : null)
        || (G.enemies || []).find(e => !e.dead && (e.kind === f.kind || e instanceof Boss));
      const e0 = foe(), on = !!player.on || Math.abs(player.y + player.h - (player.lastSafe.y + player.h)) < 2;
      const out = { room: f.room, here: G.roomId === f.room, alive: !!(e0 && e0.hp > 0), slot: LP.live && /_land$/.test(saveKeyFor('robo')), cores: player.cores };
      let hurt = false, hit = false;
      for (let k = 0; k < 60 * 25 && !(hurt || hit); k++) {
        const e = foe();
        for (const c of ['ArrowLeft', 'ArrowRight', 'KeyX', 'Enter']) keys[c] = 0;
        if (G.state === 'PLAY' && e) {
          const ex = e.x + (e.w || 0) / 2, pc = player.x + player.w / 2;
          if (Math.abs(ex - pc) > 90) keys[ex > pc ? 'ArrowRight' : 'ArrowLeft'] = 1;
          if (k % 18 === 0) { keys.KeyX = 1; keysP.KeyX = 1; }
        } else if (G.state !== 'PLAY' && k % 30 === 0) { keys.Enter = 1; keysP.Enter = 1; }
        update(1 / 60); clearP();
        if (player.cores < out.cores || player.dead) hurt = true;
        if (e && e === e0 && e.hp < out.hp0) hit = true;
        if (e0 && out.hp0 == null) out.hp0 = e0.hp;
      }
      for (const c of ['ArrowLeft', 'ArrowRight', 'KeyX', 'Enter']) keys[c] = 0;
      out.fought = hurt || hit;
      // D: she dies here and wakes at the same door
      if (i % 5 === 0) { lpFightLoad(f); respawn(); const e = foe(); out.again = G.roomId === f.room && !!(e && e.hp > 0) && Math.abs(player.x - G.save.bench.x) < 2; }
      return out;
    }, i);
    if (!(r.here && r.alive && r.slot)) fails.land.push(r);
    if (!r.fought) fails.fight.push(r.room);
    if (r.again === false) (fails.again = fails.again || []).push(r.room);
  }
  check('B  each lands her in its room with it there and alive, in the test slot', !fails.land.length, fails.land);
  check('C  each is a fight at once: within 25 s of walking in and swinging, a blow lands one way or the other', !fails.fight.length, fails.fight);
  check('D  dying there wakes her at the same door with it alive again (every fifth, sampled)', !fails.again, fails.again);
  check('E  no page errors', !errs.length, [...new Set(errs)].slice(0, 4));
  console.log('\n' + list.names.join(' · '));
  await b.close();
  console.log(bad ? '\n' + bad + ' failed' : '\nall good');
  process.exit(bad ? 1 : 0);
})();
