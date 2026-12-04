// A TOUCH IS PROOF THE PAGE IS IN FRONT (owner, 2026-12-03: "Screen non responsive" — iPhone
// Safari, the title up, every tap ignored). The page loaded without focus, so the lifecycle
// held all input suspended until a window 'focus' event that iPhone Safari never sends for a
// tap on the page. js/engine.js installTouchWakes. Both builds, on a phone in landscape:
//   A  opened WITHOUT focus (document.hasFocus() false): a tap on New Game reaches the game
//   B  focus lost after load (the address bar, the tab bar — a blur, no focus back): a tap still answers
//   C  hidden (backgrounded) still suspends: the wake never runs for a page that is not shown
const { chromium, devices } = require('playwright');
const BASE = process.env.TEST_BASE || 'http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/';
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + JSON.stringify(d) : '')); if (!ok) bad++; };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  console.log('── touch-wake — a phone tap always reaches the game');
  for (const pg of ['index.html', 'odyssey.html']) {
    const tag = pg === 'index.html' ? 'CLAWBYTE' : 'NOSTOS';
    for (const how of ['A', 'B']) {
      const ctx = await b.newContext(Object.assign({}, devices['iPhone 13 landscape'], { serviceWorkers: 'block' }));
      const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
      await p.addInitScript(how => {
        try { localStorage.setItem('cb_intro_seen', '1'); } catch (e) {}
        if (how === 'A') Document.prototype.hasFocus = () => false;
      }, how);
      await p.goto(BASE + pg, { waitUntil: 'domcontentloaded' });
      await p.waitForFunction(() => typeof startGame === 'function' && typeof G !== 'undefined', { timeout: 30000 });
      await p.waitForTimeout(1500);
      if (how === 'B') { await p.evaluate(() => dispatchEvent(new Event('blur'))); await p.waitForTimeout(200); }
      const before = await p.evaluate(() => ({ state: G.state, susp: inputSuspended }));
      // tap the menu row by row until the game leaves the title (the rows sit in the frame's middle)
      const r = await p.evaluate(() => { const q = cv.getBoundingClientRect(); return [q.left, q.top, q.width, q.height]; });
      let after = before;
      for (const fy of [0.6, 0.66, 0.55]) {
        await p.touchscreen.tap(r[0] + r[2] * 0.5, r[1] + r[3] * fy); await p.waitForTimeout(400);
        await p.touchscreen.tap(r[0] + r[2] * 0.5, r[1] + r[3] * fy); await p.waitForTimeout(900);
        after = await p.evaluate(() => ({ state: G.state, susp: inputSuspended }));
        if (after.state !== before.state) break;
      }
      check(tag + '  ' + how + (how === 'A' ? '  opened without focus' : '  focus lost after load') + ': a tap reaches the game',
        before.state === 'MENU' && after.state !== 'MENU' && !after.susp, { before, after });
      check(tag + '  ' + how + '  no page errors', errs.length === 0, errs.slice(0, 2));
      await ctx.close();
    }
  }
  // C: a hidden page stays suspended — the wake is a touch on a SHOWN page, nothing more
  {
    const ctx = await b.newContext(Object.assign({}, devices['iPhone 13 landscape'], { serviceWorkers: 'block' }));
    const p = await ctx.newPage();
    await p.goto(BASE + 'index.html', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => typeof startGame === 'function' && typeof G !== 'undefined', { timeout: 30000 });
    const s = await p.evaluate(() => {
      Object.defineProperty(document, 'hidden', { get: () => true, configurable: true });
      Object.defineProperty(document, 'visibilityState', { get: () => 'hidden', configurable: true });
      document.dispatchEvent(new Event('visibilitychange'));
      dispatchEvent(new Event('touchstart'));
      return inputSuspended;
    });
    check('CLAWBYTE  C  a hidden page stays suspended', s === true, { suspended: s });
    await ctx.close();
  }
  await b.close();
  console.log(bad ? bad + ' failed' : 'all ok');
  process.exit(bad ? 1 : 0);
})();
