// THE PHONE'S MENU BUTTONS DO WHAT THEY SAY (playtest, 2026-12-03, on a phone):
//   - the ▐▌ pause button opened the Neural Tree (the page last looked at), not
//     a pause menu;
//   - the title screen showed a ✕ that did nothing;
//   - the MAP button opened the map and did not close it — only the ✕ inside did.
// Through the real touch handler, at the spot each thing is drawn, on a phone:
//   A  ▐▌ in play opens the System page (Resume first), whatever page was last
//      open; Options / Start on a keyboard still opens the last page (the
//      owner's rule for the character menu, 2026-11-28)
//   B  the title shows no ✕, and a tap where one stood changes nothing; a menu
//      screen with somewhere to go back to still shows it
//   C  MAP opens the map, the same button is drawn while it is open, and a tap
//      on it closes the map
//
//   node tests/touch-menus.cjs     (needs the repo served on :8220, or TEST_PORT)
const { chromium, devices } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0;
const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  console.log('── touch-menus — pause pauses, a ✕ closes something, the map button toggles the map');
  const ctx = await b.newContext(Object.assign({}, devices['Pixel 7'], { serviceWorkers: 'block', viewport: { width: 844, height: 390 } }));
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => { try { localStorage.setItem('cb_intro_seen', '1'); } catch (e) {} window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => typeof startGame === 'function' && typeof tStart === 'function', { timeout: 20000 });
  const R = await p.evaluate(() => {
    const frame = () => { inputSuspended = false; update(1 / 60); clearP(); };
    const tapAt = (x, y) => {
      const t = { identifier: 9, clientX: x + (TOUCH.ox || 0), clientY: y + (TOUCH.oy || 0) };
      tStart({ preventDefault() {}, changedTouches: [t] }); frame();
      tEnd({ preventDefault() {}, changedTouches: [t] });
      for (let i = 0; i < 3; i++) frame();
    };
    const corner = code => tLayout().corners.find(q => q.code === code);
    // is anything drawn in a circle at (x, y)? — the spread of colour inside it on the touch layer
    const marks = (x, y, rad) => {
      drawTouchUI();
      const dpr = devicePixelRatio || 1, s = Math.ceil(rad * 2 * dpr);
      const d = tcx.getImageData(Math.floor((x - rad) * dpr), Math.floor((y - rad) * dpr), s, s).data;
      let lo = 1e9, hi = -1;
      for (let i = 0; i < d.length; i += 4) { const v = d[i] + d[i + 1] + d[i + 2]; lo = Math.min(lo, v); hi = Math.max(hi, v); }
      return hi - lo;
    };
    const out = {};
    tcResize();
    // ---- B: the title
    G.state = 'MENU'; G.menuIdx = 0;
    const L0 = tLayout();
    out.titleX = { shown: tBackShown(), spread: marks(L0.lgx, 28, 20) };
    const m0 = JSON.stringify({ st: G.state, i: G.menuIdx, mus: MUSIC_ON, mute: MUTED, lang: LANG });
    tapAt(L0.lgx, 28);
    out.titleTap = { before: m0, after: JSON.stringify({ st: G.state, i: G.menuIdx, mus: MUSIC_ON, mute: MUTED, lang: LANG }) };
    // ---- start a run
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
    Object.assign(sv.flags, { tut: 1, woke: 1, crystal: 1, bossGlitch: 1, mapSeen: 1, sageTame_GA1D: 1 });
    startGame(sv); G.dialog = null; G.state = 'PLAY';
    for (let i = 0; i < 120; i++) { if (G.state === 'DIALOG') { G.dialog = null; G.state = 'PLAY'; } frame(); }
    out.settled = G.state;
    // ---- A: ▐▌ with the Neural Tree the page last open
    CM.last = 'SKILLS';
    const pb = corner('VPAUSE');
    tapAt(pb.x, pb.y);
    out.pauseTap = { state: G.state, row0: G.state === 'PAUSE' && typeof pauseLayout === 'function' ? (pauseLayout().items[0] || {}).id || null : null };
    // a menu screen with somewhere to go: the ✕ is there
    out.menuX = { shown: tBackShown(), spread: marks(tLayout().lgx, 28, 20) };
    G.pauseConfirm = null; G.state = 'PLAY'; frame();
    // ...and the keyboard keeps the owner's rule: Options opens the page last open
    CM.last = 'SKILLS';
    keys.Escape = 1; keysP.Escape = 1; update(1 / 60); keys.Escape = 0; clearP();
    out.keyEsc = G.state;
    G.state = 'PLAY'; G.skillBack = null; frame();
    // ---- C: the map button opens and closes the map
    const mb = corner('VMAP');
    out.mapShown = mb.show();
    tapAt(mb.x, mb.y);
    out.mapOpen = G.state;
    out.mapBtn = marks(mb.x, mb.y, mb.r);
    tapAt(mb.x, mb.y);
    out.mapClosed = G.state;
    return out;
  });
  check('B  the title shows no ✕ (nothing behind it to go back to)', R.titleX.shown === false && R.titleX.spread < 30, R.titleX);
  check('B  ...and a tap where it stood changes nothing', R.titleTap.before === R.titleTap.after, R.titleTap);
  check('   the run settles in play', R.settled === 'PLAY', R.settled);
  check('A  ▐▌ opens the System page, Resume first — not the Neural Tree that was last open', R.pauseTap.state === 'PAUSE' && R.pauseTap.row0 === 'resume', R.pauseTap);
  check('B  a menu screen with somewhere to go back to shows its ✕', R.menuX.shown === true && R.menuX.spread > 60, R.menuX);
  check('A  Options / Start on a keyboard still opens the page last open (owner, 2026-11-28)', R.keyEsc === 'SKILLS', R.keyEsc);
  check('C  MAP opens the map', R.mapShown && R.mapOpen === 'MAP', { shown: R.mapShown, state: R.mapOpen });
  check('C  ...the MAP button is drawn while the map is open', R.mapBtn > 60, { spread: R.mapBtn });
  check('C  ...and a tap on it closes the map', R.mapClosed === 'PLAY', R.mapClosed);
  check('no page errors', errs.length === 0, errs.slice(0, 2));
  await b.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — on a phone, pause pauses, every ✕ closes something and MAP toggles the map');
})().catch(e => { console.error(e); process.exit(1); });
