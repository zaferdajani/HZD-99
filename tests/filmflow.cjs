// THE OPENING FILM IS ONE MOVE, NOT EIGHT (owner, 2026-10-12: "between each
// scene there is a pause instead of being continuous").
//
// Measured before the fix, frame by frame: every shot faded to black over
// 0.34 s, sat in a black hold until "can play through", and — whenever its
// sentence was longer than its picture — froze on its last frame for up to
// 3.6 s waiting for the caption. Eight shots, seven stops.
//
// What this measures, on the real reel:
//   - every shot of the film plays (nine since 2026-12-02: the scorpion sage was cut in after the guardians,
//     owner: "Yes, cut it into the opening film"), and the line the two sage shots share is typed once;
//   - between two shots there is never a frame of black (no 'in' fade, no dark
//     'hold'): a shot still buffering holds the frame the last one ended on;
//   - between two shots the picture never stops for longer than a quarter
//     second (from one clip's end to the next clip moving);
//   - no shot but the last holds its frame for an unread caption — the line
//     rides on over the next shot instead.
//
//   node tests/filmflow.cjs        (needs the repo served on :8220)
const { chromium } = require('playwright');
const fails = [];
const check = (name, ok, detail) => {
  console.log('  ' + (ok ? 'ok  ' : 'FAIL') + ' ' + name + (detail ? '  ' + detail : ''));
  if (!ok) fails.push(name);
};
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium',
    args: ['--autoplay-policy=no-user-gesture-required'] });
  const page = await b.newPage({ viewport: { width: 960, height: 540 } });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.goto('http://127.0.0.1:8220/index.html');
  await page.waitForFunction(() => typeof startCine === 'function', null, { timeout: 30000 });
  await page.mouse.click(8, 8);
  const r = await page.evaluate(async () => {
    G.afterCine = 'DIFF'; startCine();
    const shots = [], black = [], frozen = [], gaps = [], xf = {}; let cr6 = null, sameLine = null;
    let lastKind = null, endAt = null, t0 = performance.now();
    while (performance.now() - t0 < 160000) {
      await new Promise(k => requestAnimationFrame(k));
      const now = performance.now() / 1000;
      const ct = G.cut;
      if (!ct) { if (G.state !== 'CUT') break; continue; }
      const v = ct.v;
      if (ct.kind !== lastKind) { shots.push(ct.kind); lastKind = ct.kind; }
      // the sages' line rides both of their shots: the same caption, not one typed again
      if (ct.kind === 'intro6' && ct.cr) cr6 = ct.cr;
      if (ct.kind === 'intro6b' && ct.ph === 'play' && ct.cr && sameLine == null) sameLine = ct.cr === cr6 && ct.cap === 'cine_c7';
      // both moving at once: the dissolve
      if (shots.length > 1 && ct.ph === 'play' && ct.prevV && !ct.prevV.paused && ct.v && !ct.v.paused && ct.t < (ct.diss || 0)) xf[ct.kind] = Math.max(xf[ct.kind] || 0, ct.t);
      // a frame of black between two shots (the first shot fades in from the
      // title, which is not a gap between shots)
      if (shots.length > 1 && (ct.ph === 'in' || (ct.ph === 'hold' && !ct.keep))) black.push(ct.kind + ':' + ct.ph);
      // the picture stopped: this clip at its end, or a clip not yet moving
      const moving = ct.ph === 'play' && v && !v.paused && !v.ended && v.currentTime < (v.duration || 1e9) - 0.06;
      if (!moving && shots.length >= 1) { if (endAt == null) endAt = now; }
      else if (endAt != null) { gaps.push([ct.kind, +(now - endAt).toFixed(2)]); endAt = null; }
      const last = !(G.reel && G.reel.length);
      if (!last && (ct.capHold || 0) > 0) frozen.push(ct.kind + ':' + ct.capHold.toFixed(2));
    }
    return { shots, black, frozen, gaps, xf, sameLine, order: typeof INTRO_FILM !== 'undefined' ? INTRO_FILM.map(s => s[0]).join(' ') : '', film: typeof INTRO_FILM !== 'undefined' ? INTRO_FILM.length : -1 };
  });
  console.log('  shots: ' + r.shots.join(' '));
  check('all nine shots play, the scorpion after the guardians', r.film === 9 && r.shots.length >= r.film && /intro6 intro6b intro7/.test(r.shots.join(' ')), r.shots.length + ' / ' + r.film);
  check('the line the two sage shots share is typed once, not twice', r.sameLine === true, String(r.sameLine));
  check('no frame of black between two shots', r.black.length === 0, r.black.slice(0, 6).join(', '));
  // the first entry is the title handing to shot one; the rest are cuts
  const cuts = r.gaps.filter(g => g[0] !== r.shots[0]);
  const worst = cuts.reduce((m, g) => Math.max(m, g[1]), 0);
  check('the picture never stops between shots for more than 0.25 s', worst <= 0.25,
    'worst ' + worst.toFixed(2) + ' s  ' + JSON.stringify(cuts));
  const hard = r.shots.slice(1).filter(k => !((r.xf[k] || 0) >= 0.8));
  check('every change of shot is a dissolve of 0.8 s or more, both shots moving (never a cut)', r.shots.length >= r.film && hard.length === 0,
    JSON.stringify(Object.fromEntries(r.shots.slice(1).map(k => [k, +(r.xf[k] || 0).toFixed(2)]))));
  check('no shot but the last freezes on its caption', r.frozen.length === 0, r.frozen.slice(0, 4).join(', '));
  check('no page errors', errs.length === 0, errs.slice(0, 2).join(' | '));
  await b.close();
  if (fails.length) { console.log('\nFAIL — ' + fails.join('; ')); process.exit(1); }
  console.log('\nOK — the opening plays as one film, shot into shot');
})();
