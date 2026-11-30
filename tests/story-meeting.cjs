// THE FIRST MEETING TOUCHES HER NOT AT ALL (owner, 2026-11-30: "He roars, he jumps back ... Shows
// the comic and then he retreats. That's the proper order."). There is no swipe to escape any
// more: the story save meets him the moment she is in A2, and while the meeting stands nothing
// takes a core — not a paw at her, not a machine of the room, not a spike — and once he has
// turned to go she is hers again. (tests/meet.cjs holds the order itself.)
const assert = require('node:assert/strict'); const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
(async () => { const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' }); try {
  const p = await b.newPage(); await p.goto('http://127.0.0.1:' + PORT + '/index.html'); await p.waitForFunction(() => typeof startGame === 'function');
  const result = await p.evaluate(() => {
    window.requestAnimationFrame = () => 0; const s = newSave(1); s.time = 99; s.storyVersion = 2; s.flags.woke = s.flags.tut = 1; startGame(s);
    loadRoom('A2'); G.wake = G.cut = G.dialog = G.trans = null; G.state = 'PLAY'; G.projs = [];
    player.x = 3 * TILE; const g = groundColumnAt(player.x + player.w / 2); player.y = Math.min(...g) - player.h; player.vx = player.vy = 0; player.on = true;
    const cores = player.cores, phases = [], tried = []; let freeAt = null, x0 = null;
    for (let i = 0; i < 1200; i++) {
      for (const k in keys) keys[k] = 0;
      if (G.meet) {
        if (phases[phases.length - 1] !== G.meet.ph) phases.push(G.meet.ph);
        // every kind of blow, every frame of it: a paw, a machine, the ground
        player.iT = 0; const c0 = player.cores; player.hurt(1, G.boss ? G.boss.cx() : player.x, 'nf.meet'); player.iT = 0; player.hurt(1, player.x + 40, 'spike');
        if (player.cores !== c0) tried.push(G.meet.ph);
        if (G.meet.interactive && freeAt == null) { freeAt = G.meet.ph; x0 = player.x; }
        if (freeAt != null) keys.ArrowRight = 1;
      }
      if (G.state === 'PANELS') { update(1 / 60); panelsEnd(); continue; }
      update(1 / 60); for (const k in keysP) delete keysP[k];
      if (phases.length && !G.meet) break;
    }
    return { phases, lost: cores - player.cores, hitIn: tried, freeAt, ranWhileHeGoes: x0 == null ? 0 : player.x - x0, over: !G.meet, flag: !!G.save.flags.nfMeet };
  });
  assert.ok(result.phases[0] === 'fall', 'he comes the moment she is in the room: ' + result.phases.join(','));
  assert.ok(result.over && result.flag, 'the meeting ends and the flag holds');
  assert.equal(result.lost, 0, 'nothing took a core while it stood: ' + result.hitIn.join(','));
  assert.equal(result.freeAt, 'turn', 'she is hers again as he turns away');
  assert.ok(result.ranWhileHeGoes > 40, 'she can move while he leaves: ' + result.ranWhileHeGoes);
  console.log('PASS the first meeting takes nothing from her, and gives her back her controls as he goes', result);
} finally { await b.close(); } })().catch(e => { console.error(e); process.exitCode = 1; });
