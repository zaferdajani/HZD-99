// ONE LINE ON SCREEN AT A TIME, AND NO REWARD CARD LOST (2026-12-06, found after NULLFANG's purification:
// "Saved" stacked over "The passage is open.", and the sage's "+1 life" card overwritten by the Oath card).
// The owner's rules: "minimize all the text that we see"; tell the player what they have.
//   A. two lines said together: one plate on screen, the second waits and follows when the first is gone;
//   B. a line already on screen or waiting is not said twice;
//   C. at most three wait;
//   D. two reward cards given in one breath (a sage's life and the fork's gift): both are shown, in turn.
const { chromium } = require('playwright');
const fails = [];
const check = (name, ok, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); if (!ok) fails.push(name); };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
  await p.waitForFunction(() => typeof startGame === 'function' && typeof spoilLater === 'function', { timeout: 30000 });
  const r = await p.evaluate(async () => {
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
    Object.assign(sv.flags, { woke: 1, tut: 1, gateOpened: 1, heal: 1, crystal: 1, opNote: 1, mapSeen: 1 });
    startGame(sv); G.rescue = null; loadRoom('A1'); G.state = 'PLAY'; G.dialog = null; G.tut = null; G.lesson = null;
    G.toasts = []; G.toastWait = []; G.noticeQ = [];
    const step = (n) => { for (let i = 0; i < n; i++) { player.iT = 99; update(1 / 60); if (G.dialog && !G.dialog.item) { G.dialog = null; G.state = 'PLAY'; } } };
    const out = {};
    G.toast('Saved'); G.toast('The passage is open.');
    out.a1 = G.toasts.map(q => q.text);
    let maxPlates = 0, seenSecond = false;
    for (let i = 0; i < 60 * 12; i++) { step(1); maxPlates = Math.max(maxPlates, G.toasts.length); if (G.toasts.some(q => q.text === 'The passage is open.')) seenSecond = true; }
    out.maxPlates = maxPlates; out.seenSecond = seenSecond;
    G.toasts = []; G.toastWait = [];
    G.toast('One'); G.toast('One'); G.toast('Two'); G.toast('Two');
    out.dupes = G.toasts.map(q => q.text).concat(G.toastWait);
    G.toasts = []; G.toastWait = [];
    G.toast('a'); G.toast('b'); G.toast('c'); G.toast('d'); G.toast('e');
    out.wait = G.toastWait.slice();
    G.toasts = []; G.toastWait = [];
    // D: two cards in one breath
    const shown = []; const S0 = showItem;
    window.showItem = function (n, d) { shown.push(n); const card = S0.apply(this, arguments); return card; };
    spoilLater({ name: 'Life', desc: 'one more' }); spoilLater({ name: 'Oath', desc: 'kept' });
    for (let i = 0; i < 60 * 8; i++) {
      step(1);
      if (G.dialog && G.dialog.item) { G.dialog = null; G.state = 'PLAY'; }
      if (typeof OVERLAY_Q !== 'undefined') while (OVERLAY_Q.length) { const f = OVERLAY_Q.shift(); try { (f.fn || f)(); } catch (e) {} if (G.dialog) { G.dialog = null; G.state = 'PLAY'; } }
    }
    window.showItem = S0;
    out.cards = shown;
    return out;
  });
  check('A. two lines together: one plate at a time', r.a1.length === 1 && r.maxPlates === 1, JSON.stringify(r.a1) + ' max ' + r.maxPlates);
  check('   ...and the second follows', r.seenSecond);
  check('B. a line on screen or waiting is not said twice', JSON.stringify(r.dupes) === JSON.stringify(['One', 'Two']), JSON.stringify(r.dupes));
  check('C. at most three wait', r.wait.length === 3 && r.wait[2] === 'e', JSON.stringify(r.wait));
  check('D. two reward cards in one breath are both shown, in turn', JSON.stringify(r.cards) === JSON.stringify(['Life', 'Oath']), JSON.stringify(r.cards));
  check('no page errors', errs.length === 0, errs.slice(0, 2).join(' | '));
  await b.close();
  console.log(fails.length ? '\nFAILED: ' + fails.join(', ') : '\nall passed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
