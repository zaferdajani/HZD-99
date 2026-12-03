// THE CONTROLS NEVER STAND ON THE PICTURE (playtest, 2026-12-03, 844x390: the
// guard and the dash buttons, and the stick that rose under a thumb, were drawn
// across the play area and hid a saw pit in B2). On a phone the picture is
// pillarboxed and the controls live in the margins either side of it; this
// holds that on every common landscape phone and a tablet, in the real build:
//   A  every default button (the action cluster's two columns and the left
//      column) lies wholly in a gutter and on the screen
//   B  no two buttons of the cluster overlap
//   C  a thumb landing on the picture steers, and the stick it raises is drawn
//      in the left gutter: at full push in every direction the touch layer has
//      not one lit pixel over the picture
//   D  a tap between two buttons goes to the nearer one
//
//   node tests/touch-gutter.cjs    (needs the repo served on :8220, or TEST_PORT)
const { chromium, devices } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0;
const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  console.log('── touch-gutter — every touch control in the margins, never over the picture');
  const SIZES = [[844, 390], [915, 412], [740, 360], [667, 375], [932, 430], [1024, 768]];
  for (const [W, H] of SIZES) {
    const ctx = await b.newContext(Object.assign({}, devices['Pixel 7'], { serviceWorkers: 'block', viewport: { width: W, height: H } }));
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(String(e)));
    await p.addInitScript(() => { try { localStorage.setItem('cb_intro_seen', '1'); } catch (e) {} });
    await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => typeof startGame === 'function' && typeof tLayout === 'function', { timeout: 20000 });
    await p.waitForTimeout(800);
    const R = await p.evaluate(() => {
      const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
      Object.assign(sv.flags, { tut: 1, woke: 1, crystal: 1, bossGlitch: 1, mapSeen: 1 });
      sv.abil = Object.assign(sv.abil || {}, { dash: 1, emp: 1, guard: 1, heal: 1 });
      startGame(sv); G.dialog = null; G.cut = null; G.state = 'PLAY'; inputSuspended = false;
      tcResize();
      const L = tLayout(), r = L.r;
      const all = L.btns.map(q => ({ code: q.code, x: q.x, y: q.y, r: q.r, side: 'R' }))
        .concat(L.corners.map(q => ({ code: q.code, x: q.x, y: q.y, r: q.r, side: 'L' })));
      const out = { W: L.W, H: L.H, pic: { l: r.left, r: r.right, t: r.top, b: r.bottom }, outside: [], overlap: [] };
      for (const q of all) {
        const inGut = q.side === 'R' ? q.x - q.r >= r.right - 0.5 && q.x + q.r <= L.W + 0.5 : q.x + q.r <= r.left + 0.5 && q.x - q.r >= -0.5;
        const onScreen = q.y - q.r >= -0.5 && q.y + q.r <= L.H + 0.5;
        if (!inGut || !onScreen) out.outside.push(q.code + '@' + Math.round(q.x) + ',' + Math.round(q.y) + ' r' + Math.round(q.r));
      }
      for (let i = 0; i < L.btns.length; i++) for (let j = i + 1; j < L.btns.length; j++) {
        const a = L.btns[i], c2 = L.btns[j];
        if (Math.hypot(a.x - c2.x, a.y - c2.y) < a.r + c2.r) out.overlap.push(a.code + '/' + c2.code);
      }
      // D: halfway between the dash and the jump, nudged toward the dash: the dash it is
      const dj = L.btns.find(q => q.code === 'VDASH'), jp = L.btns.find(q => q.code === 'VJUMP');
      out.near = { dash: dj.x, jump: jp.x };
      // C: a thumb lands on the picture, left half, and pushes to the full in eight directions
      const lit = [];
      const dpr = devicePixelRatio || 1;
      const x0 = Math.max(r.left + 30, L.W * 0.25), y0 = Math.min(r.bottom - 30, L.H * 0.7);
      const touch = (id, x, y) => ({ identifier: id, clientX: x + (TOUCH.ox || 0), clientY: y + (TOUCH.oy || 0) });
      tStart({ preventDefault() {}, changedTouches: [touch(5, x0, y0)] });
      out.joy = !!TOUCH.joy;
      for (let k = 0; k < 8; k++) {
        const a = k * Math.PI / 4;
        tMove({ preventDefault() {}, changedTouches: [touch(5, x0 + Math.cos(a) * 140, y0 + Math.sin(a) * 140)] });
        drawTouchUI();
        // the picture's rectangle, 2 px in from its edge (antialiasing on the boundary is not "over" it)
        const px = tcx.getImageData(Math.ceil((r.left + 2) * dpr), Math.ceil((r.top + 2) * dpr), Math.floor((r.width - 4) * dpr), Math.floor((r.height - 4) * dpr)).data;
        let n = 0; for (let i = 3; i < px.length; i += 4) if (px[i] > 8) n++;
        lit.push(n);
        // move back to centre before the next direction (the base follows long drags)
        tMove({ preventDefault() {}, changedTouches: [touch(5, TOUCH.joy.ox + TOUCH.ox, TOUCH.joy.oy + TOUCH.oy)] });
      }
      out.steer = { L: !!keys.VL, R: !!keys.VR };
      tMove({ preventDefault() {}, changedTouches: [touch(5, TOUCH.joy.ox + 60, TOUCH.joy.oy)] });
      out.steerRight = !!keys.VR;
      tEnd({ preventDefault() {}, changedTouches: [touch(5, 0, 0)] });
      out.lit = lit;
      // D, through the real handler: a finger just inside the dash's rim, on the side facing the
      // jump — close enough that it is also inside the jump's slack (r + 9)
      const dd = Math.hypot(jp.x - dj.x, jp.y - dj.y), f = (dj.r - 1.5) / dd;
      const mx = dj.x + (jp.x - dj.x) * f, my = dj.y + (jp.y - dj.y) * f;
      out.inJumpSlack = Math.hypot(mx - jp.x, my - jp.y) < jp.r + 9;
      tStart({ preventDefault() {}, changedTouches: [touch(6, mx, my)] });
      out.between = TOUCH.held[6] || null;
      tEnd({ preventDefault() {}, changedTouches: [touch(6, mx, my)] });
      out.picW = Math.round(r.width);
      return out;
    });
    const tag = W + 'x' + H;
    check(tag + '  A  every default button lies in a gutter, on the screen', R.outside.length === 0, R.outside.length ? R.outside : { picture: R.pic });
    check(tag + '  B  no two buttons of the cluster overlap', R.overlap.length === 0, R.overlap);
    check(tag + '  C  a thumb on the picture raises the stick and steers', R.joy && R.steerRight, { joy: R.joy, right: R.steerRight });
    check(tag + '  C  ...and at full push every way, nothing of it is drawn over the picture', R.lit.every(n => n === 0), { lit: R.lit, pictureWidth: R.picW });
    check(tag + '  D  a tap on the dash\'s rim, inside the jump\'s slack too, is the dash', R.between === 'VDASH', { got: R.between, alsoInJumpSlack: R.inJumpSlack });
    check(tag + '  no page errors', errs.length === 0, errs.slice(0, 2));
    await ctx.close();
  }
  await b.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — the controls are in the margins on every phone, and the picture is all picture');
})().catch(e => { console.error(e); process.exit(1); });
