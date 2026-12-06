// COMIC PAGE 29 IS PLAYABLE — and this is what proves it.
//
// The parity audit (docs/COMIC_PARITY_AUDIT.md) listed "a brief break in
// control" as drawn and unstaged. The Meadow Sage says CHIME writes the order
// back whenever NULLFANG breaks it; the scene is what lets the player live it
// rather than be told.
//
// It used to be STAGED: he walked out of the enclosure, his veins ran clean
// teal and the bell put the purple back, and this harness measured those
// pixels. The owner retired that sighting on 2026-12-04 ("Keep A2 as the one
// pre-fight appearance"; the handover: "without showing the lion again before
// A4 ... No extra live sighting"), so the break is HEARD from the lair now
// (js/story-opening.js breakStep): his roar breaking off, then the bell
// answering and writing the order back. tests/nf-break.cjs holds its words and
// sounds; this harness holds the four things that make it a scene rather than
// a cutscene, as it stands now: it opens only inside the route's own window,
// it runs (he breaks, the bell answers) and hands the room back, it never takes
// a core, and it never takes the controls — the audit's rule about a silent
// hero's agency. And, since 2026-12-04, no body of his is put in her road.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  try {
    const p = await b.newPage();
    const errors = []; p.on('pageerror', e => errors.push(String(e)));
    await p.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
    await p.waitForFunction(() => typeof startGame === 'function');
    const r = await p.evaluate(async () => {
      window.requestAnimationFrame = () => 0;
      const stage = (flags) => {
        const s = newSave(1); s.time = 99; s.storyVersion = 2;
        Object.assign(s.flags, { woke: 1, tut: 1, crystal: 1 }, flags);
        startGame(s); loadRoom('A3');
        G.wake = G.cut = G.dialog = G.trans = null; G.state = 'PLAY';
        G.enemies = []; G.projs = []; G.boss = null; G.break = null;
        // the east end of the camp, where the lair's door is
        player.x = G.roomDef.w * TILE - 6 * TILE;
        const col = groundColumnAt(player.x + player.w / 2);
        player.y = Math.min(...col) - player.h;
        player.vx = player.vy = 0; player.on = true;
        return s;
      };
      const run = (n) => { for (let i = 0; i < n && !G.break; i++) update(1 / 60); };

      // 1. it does NOT open before the forge, or after the bell, or after the fight
      stage({ crystal: 0 }); run(240);
      const beforeForge = !!G.break;
      stage({ bossChime: 1 }); run(240);
      const afterBell = !!G.break;
      stage({ bossGlitch: 1 }); run(240);
      const afterGuardian = !!G.break;

      // 2. the window itself: the blade forged, the bell still ringing.
      stage({}); run(600);
      if (!G.break) throw Error('the break never opened inside its own window');
      const cores = player.cores, phases = new Set();
      let bodyShown = false;
      const startX = player.x;
      for (let i = 0; i < 3000 && G.break; i++) {
        phases.add(G.break.ph);
        if (G.boss || G.meet) bodyShown = true;
        keys.ArrowLeft = true;                    // she is never held: she can walk away
        update(1 / 60);
        for (const k in keysP) delete keysP[k];
        G.dialog = null;
      }
      delete keys.ArrowLeft;
      const movedDuring = startX - player.x;
      const ended = !G.break;
      const flagged = !!G.save.flags.nfBreak;
      const costCores = cores - player.cores;

      // 3. once only — a second walk east does not replay it.
      G.break = null; player.x = G.roomDef.w * TILE - 6 * TILE;
      run(600);
      const replayed = !!G.break;

      return { beforeForge, afterBell, afterGuardian, phases: [...phases], bodyShown,
               ended, flagged, costCores, movedDuring: Math.round(movedDuring), replayed };
    });

    assert.equal(r.beforeForge, false, 'the break must not open before the blade is forged');
    assert.equal(r.afterBell, false, 'once CHIME is silent there is nothing left to break');
    assert.equal(r.afterGuardian, false, 'a resolved guardian does not break from his own enclosure');
    for (const ph of ['heard', 'bell']) assert(r.phases.includes(ph), 'missing phase ' + ph + ' (saw ' + r.phases.join('>') + ')');
    assert.equal(r.bodyShown, false, 'he is heard from the lair, never put in her road before his rock (owner, 2026-12-04)');
    assert.equal(r.costCores, 0, 'the break costs her nothing — it is not an ambush');
    assert(r.movedDuring > 40, 'the controls are hers throughout: she can walk away (moved ' + r.movedDuring + 'px)');
    assert.equal(r.ended, true, 'the scene clears itself and hands the room back');
    assert.equal(r.flagged, true, 'the sentence is recorded in the save');
    assert.equal(r.replayed, false, 'it happens once');
    assert.equal(errors.length, 0, 'no page errors: ' + errors.slice(0, 2).join(' | '));
    console.log('PASS guardian-break: opens only between the forge and the bell, is heard and answered by the bell, shows no body, costs no core, holds no input, once only', r);
  } finally { await b.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
