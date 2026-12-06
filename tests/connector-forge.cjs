// THE JOINED BLADE EXISTS BEFORE THE FURNACE (owner, 2026-12-04: FURNACE CHOIR's beam is jumped "unless I do have
// the throwing sword skill ... which NPC will forge it"; 2026-12-06: "Do what's best"). Patch-7, whose forge (C5B)
// stands before the Foundry's gate, casts the connector the first time she comes carrying both blades.
//   A. with both blades: his line is the forging, and when it ends the joined blade is hers, with its card;
//   B. ...his forge is reached before the Furnace: C5 opens off C2, on the near side of C2's gate to C3;
//   C. with one blade: no forging, his own words, the joined blade not hers;
//   D. the old pickup behind the Furnace does not appear once he has cast it (no second connector).
const { chromium } = require('playwright');
const fails = [];
const check = (name, ok, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); if (!ok) fails.push(name); };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
  await p.waitForFunction(() => typeof startGame === 'function' && typeof doInteract === 'function', { timeout: 30000 });
  const r = await p.evaluate(() => {
    const talk = (both) => {
      const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
      Object.assign(sv.flags, { woke: 1, tut: 1, gateOpened: 1, heal: 1, crystal: 1, opNote: 1, mapSeen: 1, bossGlitch: 1, bossPrism: both ? 1 : 0 });
      if (both) sv.flags.crystal2 = 1;
      startGame(sv); G.rescue = null; loadRoom('C5B'); G.state = 'PLAY'; G.dialog = null;
      const s = G.statics.find(q => q.type === 'npc' && q.extra === 'patch');
      if (!s) return { err: 'no Patch-7 in C5B' };
      G.save.flags['on_' + npcKey(s)] = 1;        // woken, as he is by the time she reaches the Foundry
      if (both) G.save.weaponMode = 'dual';
      doInteract(s);
      const d = G.dialog;
      const said = d ? (d.lines || []).slice() : [];
      let cards = [];
      // read his lines to the end, the way a press per line does
      for (let i = 0; i < 20 && G.dialog; i++) {
        const dd = G.dialog;
        if (dd.item) { cards.push(dd.lines && dd.lines[0]); G.dialog = null; G.state = 'PLAY'; break; }
        const end = dd.onEnd; G.dialog = null; G.state = 'PLAY'; if (end) end();
        if (typeof OVERLAY_Q !== 'undefined') while (OVERLAY_Q.length) { const f = OVERLAY_Q.shift(); try { (f.fn || f)(); } catch (e) {} }
      }
      if (G.dialog && G.dialog.item) cards.push(G.dialog.lines && G.dialog.lines[0]);
      // D: would the old pickup in C4 be laid out?
      loadRoom('C4');
      const pickup = G.statics.some(q => q.type === 'secret' && q.extra === 'connector');
      return { said, joined: weaponOwned('joined'), mode: G.save.weaponMode, cards, pickup, forgeLine: t('d_patch_forge') };
    };
    const C2 = ROOMS.C2.exits, C5 = ROOMS.C5.exits;
    return { both: talk(true), one: talk(false), c5off: C5.R, c2gate: C2.R && C2.R.to, c2toC5: Object.values(C2).some(v => v === 'C5' || (v && v.to === 'C5')) };
  });
  const B = r.both, O = r.one;
  check('A. with both blades, his line is the forging', B && JSON.stringify(B.said) === JSON.stringify(B.forgeLine), JSON.stringify(B && B.said));
  check('   ...and the joined blade is hers, with its card', B && B.joined && B.mode === 'joined' && B.cards.length === 1, JSON.stringify({ joined: B && B.joined, mode: B && B.mode, cards: B && B.cards }));
  check('B. his forge is reached before the Furnace (C5 opens off C2, the gate to C3 is C2\'s other side)', r.c5off === 'C2' && r.c2gate === 'C3', JSON.stringify({ c5: r.c5off, c2R: r.c2gate }));
  check('C. with one blade: no forging, the joined blade not hers', O && !O.joined && JSON.stringify(O.said) !== JSON.stringify(O.forgeLine), JSON.stringify(O && O.said).slice(0, 120));
  check('D. no second connector behind the Furnace once he has cast it', B && !B.pickup);
  check('no page errors', errs.length === 0, errs.slice(0, 2).join(' | '));
  await b.close();
  console.log(fails.length ? '\nFAILED: ' + fails.join(', ') : '\nall passed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
