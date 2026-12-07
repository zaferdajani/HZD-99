// BILGE ANSWERS FROM THE DOCK (owner, 2026-12-07, at the ferryman: "there's no way to actually start a dialogue
// with it ... pressing down on X is not working anywhere"). He stands on his raft past the dock's end; talk reached
// him only from within 46 px, and the loose rock's line stood over him in its place.
//   A  from the dock's last boards, paid or not, he is offered (Talk) and E opens his words
//   B  the loose rock's line is never shown while someone can be talked to
//   C  DOWN + X on the dock's rotten planks breaks them and she drops to the spillway
//   D  a landing past the caves has both breaking lessons behind her (no "loose rock" lesson again)
//   node tests/ferry-talk.cjs      (needs the repo served on TEST_PORT, default 8220)
const { chromium } = require('playwright');
let bad = 0;
const check = (n, ok, d) => { console.log('  ' + (ok ? 'ok  ' : 'FAIL') + ' ' + n + (d != null ? '  ' + JSON.stringify(d) : '')); if (!ok) bad++; };
(async () => {
  console.log('── ferry-talk — Bilge is talked to from the dock; DOWN + X breaks the planks');
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const p = await b.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
  await p.waitForFunction(() => typeof lpState === 'function', null, { polling: 250, timeout: 30000 });
  const r = await p.evaluate(() => {
    const step = (n) => { for (let i = 0; i < n; i++) { update(1 / 60); clearP(); } };
    const at = (paid, beat) => {
      const sv = lpState(lpStepIdx(beat)); if (!paid) delete sv.flags.ferryPaid;
      sv.bench = { room: 'SW1', x: 7 * TILE, y: 14 * TILE - 38 }; startGame(sv); G.state = 'PLAY'; G.wake = null; step(20);
    };
    const out = { talk: {}, hint: null };
    for (const paid of [false, true]) {
      at(paid, paid ? 'undertow' : 'rivet');
      // the dock's last boards: the furthest her centre can stand before the raft
      const fe = G.statics.find(s => s.type === 'ferry');
      player.x = 11 * TILE + 4 - player.w / 2; player.vx = 0; step(15);
      const near = G.near === fe;
      keys.KeyE = 1; keysP.KeyE = 1; step(2); keys.KeyE = 0;
      out.talk[paid ? 'paid' : 'unpaid'] = { near, state: G.state, said: !!(G.dialog && G.dialog.lines && G.dialog.lines.length) };
      G.dialog = null; G.state = 'PLAY';
    }
    // B: the hint's guard, read from the drawing — with Bilge near and the lessons unlearned, no prompt is drawn
    at(false, 'rivet'); delete G.save.flags.taughtFloor; delete G.save.flags.taughtWall;
    player.x = 11 * TILE + 4 - player.w / 2; step(15);
    let said = 0; const rock = [t('break_down'), t('break_hit')].map(x => x.split(' ')[0]); const wp = worldPrompt; worldPrompt = function (m) { if (rock.some(w => String(m).startsWith(w))) said++; return wp.apply(this, arguments); };
    try { draw(performance.now()); } catch (e) {} BREAK_LINGER.t = 99; try { draw(performance.now()); } catch (e) {} worldPrompt = wp;
    out.hint = { near: !!G.near, prompts: said };
    // (and the guard is the reason: with nobody near, the same drawing does show the line)
    player.x = 5 * TILE; step(15); let said2 = 0; worldPrompt = function (m) { if (rock.some(w => String(m).startsWith(w))) said2++; return wp.apply(this, arguments); };
    try { draw(performance.now()); } catch (e) {} BREAK_LINGER.t = 99; try { draw(performance.now()); } catch (e) {} worldPrompt = wp; out.hint.away = said2;
    // C: DOWN + X on the planks
    at(true, 'undertow'); player.x = 7 * TILE; step(10);
    keys.ArrowDown = 1;
    for (let k = 0; k < 3 && G.roomId === 'SW1'; k++) { keys.KeyX = 1; keysP.KeyX = 1; step(25); keys.KeyX = 0; step(10); }
    keys.ArrowDown = 0;
    out.broke = { room: G.roomId };
    // D
    const sv = lpState(lpStepIdx('beacon')); out.lessons = !!(sv.flags.taughtFloor && sv.flags.taughtWall);
    return out;
  });
  check('A  unpaid: from the dock\'s end he is offered and E opens his words', r.talk.unpaid.near && r.talk.unpaid.state === 'DIALOG' && r.talk.unpaid.said, r.talk.unpaid);
  check('A  paid: the same', r.talk.paid.near && r.talk.paid.state === 'DIALOG' && r.talk.paid.said, r.talk.paid);
  check('B  the loose rock\'s line is not shown while he can be talked to', r.hint.near && r.hint.prompts === 0 && r.hint.away >= 1, r.hint);
  check('C  DOWN + X on the rotten planks breaks them: she drops to the spillway', r.broke.room === 'SW5', r.broke);
  check('D  a landing past the caves has both breaking lessons behind her', r.lessons);
  check('no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
  console.log(bad ? '\n' + bad + ' failed' : '\nall good');
  process.exit(bad ? 1 : 0);
})();
