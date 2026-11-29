// THE ✕ CLOSES EVERY MENU (owner, 2026-11-29, on a phone, the System page
// open: "Can't close"). On a phone every menu screen shows one round ✕ in the
// left gutter (touch.js, kind 'menu'), and a tap on it presses BACK. The System
// page answered only PAUSE — on a keyboard Esc is both, so it never showed at a
// desk. This taps that ✕ the way a finger does (the real touch handler, at the
// spot the ✕ is drawn) on every menu screen of a run, and each must close or go
// back to the page it was opened from. A waiting Restart confirm is cancelled
// first, not closed through.
//
//   node tests/menu-close.cjs      (needs the repo served on :8220)
const { chromium } = require('playwright');
const fails = [];
const check = (name, ok, info) => { console.log('  ' + (ok ? 'ok   ' : 'FAIL ') + name + (info == null ? '' : '  ' + info)); if (!ok) fails.push(name); };
console.log('── menu-close — the phone\'s ✕ closes every menu screen');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:8220/index.html');
  await p.waitForFunction(() => typeof startGame === 'function' && typeof tStart === 'function');
  const R = await p.evaluate(async () => {
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
    Object.assign(sv.flags, { tut: 1, woke: 1, crystal: 1, bossGlitch: 1, mapSeen: 1 });
    G.state = 'PLAY'; startGame(sv); G.dialog = null; G.state = 'PLAY';
    TOUCH.enabled = true;
    // headless has no focus, and a window without focus suspends input
    inputSuspended = false; resumeInput();
    // one frame of the loop: the step, then the presses are spent
    const frame = () => { inputSuspended = false; update(1 / 60); clearP(); };
    // a finger on the ✕, where touch.js draws it
    const tapX = () => {
      const L = tLayout();
      const t = { identifier: 7, clientX: L.lgx + (TOUCH.ox || 0), clientY: 28 + (TOUCH.oy || 0) };
      tStart({ preventDefault() {}, changedTouches: [t] });
      frame();
      if (typeof tEnd === 'function') tEnd({ preventDefault() {}, changedTouches: [t] });
      for (let i = 0; i < 3; i++) frame();
    };
    const open = st => {
      G.state = 'PLAY'; G.dialog = null; frame();
      if (typeof cmEnter === 'function' && typeof CM_TABS !== 'undefined' && CM_TABS.some(tb => tb.st === st)) cmEnter(st);
      else G.state = st;
      for (let i = 0; i < 2; i++) frame();
      return G.state;
    };
    // a fresh save hands her what she has on its first frames (the ACQUIRED
    // cards); let the run settle in play before any menu is opened
    for (let i = 0; i < 120; i++) { if (G.state === 'DIALOG') { G.dialog = null; G.state = 'PLAY'; } frame(); }
    const out = { screens: [], settled: G.state };
    const list = (typeof CM_TABS !== 'undefined' ? CM_TABS.map(tb => tb.st) : ['PAUSE']).concat(['FILMS', 'PANELLIST']);
    for (const st of Array.from(new Set(list))) {
      const was = open(st);
      const kind = tStateKind();
      tapX();
      out.screens.push({ st, was, kind, after: G.state });
    }
    // a waiting confirm is cancelled first, the next tap closes
    open('PAUSE');
    const PL = pauseLayout(), ri = PL.items.findIndex(it => /restart/i.test(it.id || it.key || it.label || ''));
    G.pauseConfirm = { idx: ri >= 0 ? ri : 0, t: 0 };
    tapX(); out.confirm1 = { st: G.state, confirm: !!G.pauseConfirm };
    tapX(); out.confirm2 = { st: G.state };
    return out;
  });
  check('the run settles in play before the menus open', R.settled === 'PLAY', R.settled);
  for (const s of R.screens) {
    // FILMS and the panel list go back to the System page they open from;
    // every page of her menu closes to the game
    const want = s.st === 'FILMS' || s.st === 'PANELLIST' ? ['PAUSE', 'PLAY'] : ['PLAY'];
    check(s.st + ': the ✕ is shown (a menu screen) and a tap on it closes it', s.was === s.st && s.kind === 'menu' && want.includes(s.after), JSON.stringify(s));
  }
  check('a waiting Restart confirm is cancelled by the ✕, not closed through', R.confirm1.st === 'PAUSE' && !R.confirm1.confirm, JSON.stringify(R.confirm1));
  check('...and the next tap closes the menu', R.confirm2.st === 'PLAY', JSON.stringify(R.confirm2));
  check('no page errors', errs.length === 0, errs.slice(0, 2).join(' | '));
  await b.close();
  if (fails.length) { console.log('\nFAILED: ' + fails.join(', ')); process.exit(1); }
  console.log('\nOK — the ✕ closes every menu screen on a phone');
})().catch(e => { console.error(e); process.exit(1); });
