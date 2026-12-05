// WHAT A BODY CASTS LIES ON THE GROUND (owner, 2026-12-05, of NULLFANG's leap: "jumping Nilfang is showing shadows,
// which is fake. There shouldn't be a shadow in the sky"). js/entities.js groundShadow / groundShadowY; js/beast.js,
// js/atlas.js, js/prism.js, js/gravehorn.js, js/smoker.js lay theirs there too.
//
// On the real build, in the lion's lair, the frame drawn with him:
//   A. standing: his shadow is at his paws (within 8 px of the ground under him);
//   B. in the air 60..200 px over the floor (a leap): every shadow drawn for him lies on the floor under him (within
//      12 px), none at his paws, and his own flat shade (drawn in his frame) is not drawn at all;
//   C. ...and it is smaller and paler the higher he is (a leap's shadow, not a disc that follows him);
//   D. the shared helper: over open air with nothing under it in reach, no shadow at all.
const { chromium } = require('playwright');
const fails = [];
const check = (name, ok, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); if (!ok) fails.push(name); };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const p = await b.newPage({ viewport: { width: 844, height: 390 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
  await p.waitForFunction(() => typeof startGame === 'function' && typeof lairStep === 'function', { timeout: 30000 });
  const r = await p.evaluate(async () => {
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
    Object.assign(sv.flags, { woke: 1, tut: 1, gateOpened: 1, heal: 1, crystal: 1, opNote: 1, nfMeet: 1, sageTame_GA1D: 1, bossChime: 1, nfBreak: 1, mapSeen: 1 });
    startGame(sv); G.rescue = null;
    for (const k of LAIR_KEYS.concat(BEAST_STRIPS)) mediaFetch(k, true);
    for (let i = 0; i < 600 && !LAIR_KEYS.concat(BEAST_STRIPS).every(k => MEDIA_RAW[k] && MEDIA_RAW[k].naturalWidth); i++) await new Promise(r => setTimeout(r, 50));
    loadRoom('A4'); G.state = 'PLAY';
    const x0 = 4 * TILE, f = groundColumnAt(x0); player.x = x0; player.y = Math.min.apply(null, f) - player.h; player.on = true;
    let T = performance.now();
    for (let i = 0; i < 1500 && !(G.boss && G.boss.st === 'idle' && !(G.boss.lair && G.boss.lair.on)); i++) {
      T += 1000 / 60; mainLoop(T); if (G.dialog || G.state === 'DIALOG') { G.dialog = null; G.state = 'PLAY'; } player.iT = 99;
    }
    const bo = G.boss; bo.update = function () {};
    // every shadow drawn in one frame: the shared ones (world y) and his own flat shade (drawn in his frame)
    const shoot = () => {
      const got = { shared: [], own: 0 };
      const C0 = contactShadow;
      window.contactShadow = function (c, cx, y, w, a) { got.shared.push({ cx, y, w, a }); return C0.apply(this, arguments); };
      const E0 = CanvasRenderingContext2D.prototype.ellipse;
      CanvasRenderingContext2D.prototype.ellipse = function () { if (String(this.fillStyle).toLowerCase() === '#04070b') got.own++; return E0.apply(this, arguments); };
      G.toasts = []; draw(T);
      window.contactShadow = C0; CanvasRenderingContext2D.prototype.ellipse = E0;
      return got;
    };
    const out = {};
    const cx = 22 * TILE, gy = Math.min.apply(null, groundColumnAt(cx));
    bo.x = cx - bo.w / 2;
    // A. standing on the floor
    bo.st = 'idle'; bo.y = gy - bo.h; bo.vy = 0;
    const A = shoot(), mine = s => s.filter(q => Math.abs(q.cx - cx) < bo.w * 0.6);
    out.stand = { ground: gy, shadows: mine(A.shared).map(q => Math.round(q.y)), own: A.own };
    // B/C. in the air, 60..200 px over it
    out.air = [];
    for (const up of [60, 120, 200]) {
      bo.st = 'pounce'; bo.y = gy - up - bo.h; bo.vy = -200;
      const S = shoot(), m = mine(S.shared);
      out.air.push({ up, feet: Math.round(bo.y + bo.h), shadows: m.map(q => ({ y: Math.round(q.y), w: +q.w.toFixed(1), a: +q.a.toFixed(3) })), own: S.own });
    }
    bo.st = 'idle'; bo.y = gy - bo.h;
    // D. the helper over open air: a point far over the room with nothing under it in reach
    out.open = typeof groundShadowY === 'function' ? groundShadowY(cx, -900) : 'no helper';
    return out;
  });
  const g = r.stand.ground;
  check('A standing, his shadow is at his paws, on the ground', r.stand.shadows.length >= 1 && r.stand.shadows.every(y => Math.abs(y - g) <= 8), JSON.stringify(r.stand));
  check('B in the air, every shadow drawn for him lies on the floor under him (none at his paws), and his own flat shade is not drawn',
    r.air.every(a => a.shadows.length >= 1 && a.shadows.every(s => Math.abs(s.y - g) <= 12) && a.own === 0), JSON.stringify(r.air));
  const ws = r.air.map(a => Math.max(...a.shadows.map(s => s.w))), as = r.air.map(a => Math.max(...a.shadows.map(s => s.a)));
  check('C ...smaller and paler the higher he is', ws[0] > ws[1] && ws[1] > ws[2] && as[0] > as[1] && as[1] > as[2], 'widths ' + ws.join(',') + ' alphas ' + as.join(','));
  check('D with nothing under it in reach there is no shadow', r.open === null, String(r.open));
  check('no page errors', errs.length === 0, errs.slice(0, 3).join(' | '));
  await b.close();
  if (fails.length) { console.log('\nFAILED: ' + fails.join(', ')); process.exit(1); }
  console.log('\nOK — what he casts lies on the ground, never in the sky');
})().catch(e => { console.error(e); process.exit(1); });
