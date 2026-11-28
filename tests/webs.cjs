// THE WEBS (js/webs.js) — owner, 2026-11-28: "Reaching it will require me probably cutting through
// threads. I will be seeing threads across the screen. Needs to be hit to continue and go. On the floor,
// some remaining webs I should avoid standing on because it will give me stuck effect for a couple of
// seconds." Played in a test room strung from its own ents (['web', ...] rows, as the Hum's rooms carry
// them), with her real controls:
//   A  a thread across the way is SOLID: walking into it, she stops at it (she is not let through)
//   B  ONE blow parts it (it snaps back to its anchors, a recorded snap), and then she walks on past it
//   C  a floor web HOLDS her: standing in it she cannot walk out for about two seconds (1.7-2.3 s)
//   D  struggling frees her sooner (attack/jump presses: under 1.3 s), and freed she is not caught
//      again at once (she can step out)
//   E  jumping over a floor web, she is not caught
//   F  the run-time API: webThread / webFloor / webClear make and remove silk; a thread with a guard is
//      not parted where it is held
//   G  the silk is DRAWN: a thread across the screen changes the pixels it crosses (and nothing is drawn
//      once it is gone); no row is left as a static (spawnStatic never sees a 'web')
//   H  every sound the silk makes is a recording (playBuf hm_web_*), never an oscillator
//   I  no page errors
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── webs — a thread is a wall until a blow parts it; a web on the floor holds her');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const R = await page.evaluate(async () => {
    window.requestAnimationFrame = () => 0;
    ROOMS.WEBT = { zone: 'X', cave: 1, w: 40, h: 17, exits: {}, ents: [['web', 14, 8, 'thread', 14, 15], ['web', 24, 15, 'floor', 3]],
      build(g) { frame(g); } };
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; Object.assign(sv.flags, { tut: 1, woke: 1, heal: 1, crystal: 1 }); sv.weaponMode = 'single';
    startGame(sv); audioOn(); MUTED = false;
    for (const k in MEDIA_SRC.audio) if (/^hm_web/.test(k)) mediaAudio(k);
    for (let n = 0; n < 80 && Object.keys(MEDIA_SRC.audio).some(k => /^hm_web/.test(k) && !MBUF[k]); n++) await new Promise(r => setTimeout(r, 100));
    // the listener: recordings played, oscillators made, while the silk sounds
    const out = { rec: {}, osc: 0, statics: 0 };
    const osc0 = BaseAudioContext.prototype.createOscillator; let inWeb = false;
    BaseAudioContext.prototype.createOscillator = function () { if (inWeb) out.osc++; return osc0.apply(this, arguments); };
    const pb0 = window.playBuf; window.playBuf = function (k) { if (inWeb) out.rec[k] = (out.rec[k] || 0) + 1; return pb0.apply(this, arguments); };
    const sf0 = window.sfx; window.sfx = function (n) { const w = /^web_/.test(n); if (w) inWeb = true; try { return sf0.apply(this, arguments); } finally { if (w) inWeb = false; } };
    loadRoom('WEBT'); G.state = 'PLAY'; G.dialog = G.cut = G.meet = G.wake = null;
    out.statics = G.statics.filter(s => s.type === 'web').length;
    out.webs = G.webs.map(w => w.kind);
    const clear = () => { for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0; };
    const step = (n, f) => { for (let i = 0; i < n; i++) { clear(); if (f) f(i); if (G.dialog || G.state !== 'PLAY') { G.dialog = null; G.state = 'PLAY'; } update(1 / 60); } };
    const floorY = humGroundY(5 * TILE);
    const place = (x) => { player.x = x - player.w / 2; player.y = floorY - player.h - 1; player.vx = player.vy = 0; player.iT = 0; };
    const th = G.webs.find(w => w.kind === 'thread');
    // A: walk into the thread from the west
    place(8 * TILE); step(150, () => { keys.ArrowRight = 1; });
    out.A = { her: Math.round(player.x + player.w), thread: Math.round(th.x2), stopped: player.x + player.w <= Math.max(th.x1, th.x2) + 2 };
    // B: one blow, facing it
    let blows = 0;
    step(40, (i) => { if (i === 2) { keysP.KeyX = 1; keys.KeyX = 1; blows++; } });
    out.B = { cut: !!th.cut, blows };
    step(30);
    out.B.gone = !G.webs.includes(th);
    step(90, () => { keys.ArrowRight = 1; });
    out.B.past = player.x > th.x1 + 40;
    // C: walk into the floor web and keep walking: how long is she held?
    const fw = G.webs.find(w => w.kind === 'floor');
    place(fw.x - 60); G.webFreeT = 0; G.webHold = null;
    let held = 0, heldX = null, maxDx = 0, f0 = -1;
    step(260, (i) => { keys.ArrowRight = 1; if (G.webHold) { if (f0 < 0) { f0 = i; heldX = player.x; } maxDx = Math.max(maxDx, Math.abs(player.x - heldX)); } else if (f0 >= 0 && held === 0) held = (i - f0) / 60; });
    out.C = { held: +held.toFixed(2), moved: +maxDx.toFixed(1) };
    // D: struggle
    place(fw.x + fw.w + 60); G.webHold = null; G.webFreeT = 0;
    let held2 = 0, g0 = -1;
    step(200, (i) => { keys.ArrowLeft = 1; if (G.webHold) { if (g0 < 0) g0 = i; if (i % 4 === 0) { keysP.KeyX = 1; keys.KeyX = 1; } } else if (g0 >= 0 && held2 === 0) held2 = (i - g0) / 60; });
    out.D = { held: +held2.toFixed(2), regrab: WEB.regrab };
    // ...and freed, stepping out: not caught again inside the regrab beat
    let again = false; place(fw.x + fw.w / 2); G.webHold = null; G.webFreeT = WEB.regrab;
    step(Math.floor(WEB.regrab * 60) - 4, () => { keys.ArrowRight = 1; if (G.webHold) again = true; });
    out.D.stepOut = !again && player.x > fw.x + fw.w;
    // E: jump over it
    place(fw.x - 70); G.webHold = null; G.webFreeT = 0; let caughtJ = false;
    step(80, (i) => { keys.ArrowRight = 1; if (i < 18) { keys.Space = 1; if (i === 0) keysP.Space = 1; } if (G.webHold) caughtJ = true; });
    out.E = { caught: caughtJ, over: player.x > fw.x + fw.w };
    // F: the API
    const n0 = G.webs.length;
    const t2 = webThread(30 * TILE, 3 * TILE, 30 * TILE, floorY, { guard: (x, y) => y > floorY - 100 });
    const f2 = webFloor(33 * TILE, 64);
    out.F = { made: G.webs.length - n0, kinds: [t2.kind, f2.kind] };
    // a blow low on the guarded thread does not part it; high, it does
    webCutBox({ x: 30 * TILE - 10, y: floorY - 40, w: 20, h: 20 }); out.F.lowHeld = !t2.cut;
    webCutBox({ x: 30 * TILE - 10, y: floorY - 220, w: 20, h: 20 }); out.F.highCut = !!t2.cut;
    webClear(w => w === f2); out.F.cleared = !G.webs.includes(f2);
    // G: drawn
    const t3 = webThread(20 * TILE, 4 * TILE, 26 * TILE, floorY, { silent: true });
    player.x = 23 * TILE; step(20);
    const shot = () => { draw(); return c.getImageData(0, 0, cv.width, cv.height).data; };
    const A = shot(); webClear(w => w === t3); const B = shot();
    let diff = 0; for (let i = 0; i < A.length; i += 4) if (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]) > 40) diff++;
    out.G = { pixels: diff };
    return out;
  });
  console.log('info ' + JSON.stringify(R));
  check('A  a thread across the way stops her (she does not walk through it)', R.A.stopped, R.A);
  check('B  one blow parts it, it snaps back and is gone, and she walks on past', R.B.cut && R.B.blows === 1 && R.B.gone && R.B.past, R.B);
  check('C  a floor web holds her about two seconds, and she does not move while held', R.C.held >= 1.7 && R.C.held <= 2.3 && R.C.moved < 2, R.C);
  check('D  struggling frees her sooner, and freed she steps out without being caught again', R.D.held > 0 && R.D.held < 1.3 && R.D.stepOut, R.D);
  check('E  jumping over a floor web, she is not caught', !R.E.caught && R.E.over, R.E);
  check('F  the run-time API makes and clears silk; a guarded strand holds where it is held', R.F.made === 2 && R.F.lowHeld && R.F.highCut && R.F.cleared, R.F);
  check('G  a thread is drawn across the screen (its pixels go when it goes); no room row became a static', R.G.pixels > 150 && R.statics === 0 && R.webs.join(',') === 'thread,floor', { pixels: R.G.pixels, statics: R.statics, webs: R.webs });
  check('H  the silk is heard as recordings, never an oscillator', R.osc === 0 && Object.keys(R.rec).some(k => /^hm_web_/.test(k)), { rec: R.rec, osc: R.osc });
  check('I  no page errors', errs.length === 0, errs.slice(0, 3));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — the threads are walls until cut, and the floor\'s silk holds her');
})().catch(e => { console.error(e); process.exit(1); });
