// WHAT HITS HER IS ON THE SCREEN, AND NOTHING HITS HER OVER AND OVER — playtest, 2026-12-03:
// "WAXWARD (the Hum, F3) took her from 10 cores in ~10 s; in the Foundry C1 she lost 8 of 10 cores in
// 40 s without seeing what hit her. Find what is hitting and make it readable and fair."
// What was hitting, measured (the save the testers used: ten cores, chapter two done):
//   C1  the shaft's gun at (20,27) locked on her from 300 px under the frame and its bolts — which
//       carried no name, so the damage log said "unknown" — took a core every ~2.8 s while she stood
//       on the rung at (10,18) with nothing on screen: 2 cores in 12 s. A machine now begins a lock
//       only with its whole body inside the frame (js/sight.js foeInFrame), and its bolt is named.
//   F3  with her in its face WAXWARD's deck held only the butt, the recency rule zeroed it, and the
//       empty deck fell back to... the butt: nine in a row, a core every 2.1 s against the wall —
//       dead in 29 s. Now, having butted, it backs off to a run's length (js/hum-bosses.js 'back').
//   A  C1, standing on the rung at (10,18) for 12 s: the gun never locks from outside the frame, and
//      she loses nothing to it
//   B  C1, next to the gun: every bolt that lands is named (no "unknown" in the damage log)
//   C  F3, holding RIGHT into the far wall for 30 s: never the same attack three times running, and
//      she is alive at the end
//   D  no page errors
//   node tests/fair-hits.cjs     (the repo served on :8220, or TEST_PORT)
const { chromium } = require('playwright');
const HUMA = require('./gauntlet/hum-arenas.cjs');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── fair-hits — nothing locks on her from outside the picture, and no guardian repeats one blow');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  await page.evaluate(HUMA.SETUP);
  const play = (o) => page.evaluate(({ room, side, stand, secs, mode, humFlags, humAbil }) => {
    window.requestAnimationFrame = () => 0;
    let h = 11; Math.random = () => ((h = Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9 >>> 0) % 100000) / 100000;
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
    Object.assign(sv.flags, { tut: 1, woke: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1, heal: 1, nfMeet: 1, rubbleA5: 1, rubbleCV1B: 1, beacon: 1, ghMet: 1, gateOpened: 1,
      ratchetCamp: 1, crystal: 1, bossGlitch: 1, ch2Climb: 1, sageTame_GA1D: 1, bossChime: 1, bossHorn: 1, bossEagle: 1, bossFurnace: 1, bossGlaciere: 1, bossPrism: 1, alpha: 1, sageTame_GB1D: 1, vaultOpen: 1, bossBrood: 1 }, humFlags);
    sv.abil = Object.assign({ dash: 1, djump: 1, emp: 1, grapple: 1, soar: 1 }, humAbil); sv.scrap = 400; sv.coresMax = 10; sv.lives = 9;
    startGame(sv); if (side) loadRoom(room, side); else loadRoom(room); G.state = 'PLAY'; G.dmgLog = {};
    if (stand) { player.x = stand[0] * TILE; player.y = stand[1] * TILE - player.h - 2; player.vy = 0; }
    const z = () => cam.zoom || 1;
    const inFrame = (e) => { const x0 = cam.x + 480 * (1 - 1 / z()), y0 = cam.y + 270 * (1 - 1 / z()); return e.x + e.w > x0 && e.x < x0 + 960 / z() && e.y + e.h > y0 && e.y < y0 + 540 / z(); };
    // (an unnamed hit is reported with what hit her: the last projectile stepped, if any)
    const PU = Proj.prototype.update; let lastProj = null; Proj.prototype.update = function (...a) { lastProj = this; return PU.apply(this, a); };
    const unnamed = []; const h0 = player.hurt.bind(player);
    player.hurt = function (d, fx, src, foe) { const c1 = player.cores; const r = h0(d, fx, src, foe); if (player.cores < c1 && !src) unnamed.push(foe ? foe.kind : lastProj ? 'proj ' + lastProj.color + ' r' + lastProj.r : '?'); return r; };
    const c0 = player.cores; let offLocks = 0, locks = 0; const was = new Map(), seq = [];
    let lastSt = '';
    for (let f = 0; f < 60 * secs; f++) {
      if (G.dialog || G.cut || G.panels || G.meet || G.state !== 'PLAY') { G.dialog = G.cut = G.panels = G.meet = G.wake = null; G.state = 'PLAY'; }
      G.toasts = [];
      for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0;
      if (mode === 'hold') keys.ArrowRight = 1;
      update(1 / 60);
      for (const e of G.enemies) if (e.kind === 'turret') { const l = (e.lockT || 0) > 0; if (l && !was.get(e)) { locks++; if (!inFrame(e)) offLocks++; } was.set(e, l); }
      const b = G.boss; if (b && b.st !== lastSt) { lastSt = b.st; if (/^(buttwarn|ramwarn|liftwarn|stingwarn|buzzwarn|backoff)$/.test(b.st)) seq.push(b.st); }
      if (player.dead) break;
    }
    let run = 1, maxRun = 1; for (let i = 1; i < seq.length; i++) { run = seq[i] === seq[i - 1] ? run + 1 : 1; maxRun = Math.max(maxRun, run); }
    Proj.prototype.update = PU;
    return { unnamed, lost: c0 - Math.max(0, player.cores), dead: !!player.dead, locks, offLocks, dmg: G.dmgLog, seq: seq.slice(0, 16), maxRun };
  }, Object.assign({ humFlags: HUMA.HUM_FLAGS, humAbil: HUMA.HUM_ABIL }, o));
  const a = await play({ room: 'C1', stand: [10, 18], secs: 12 });
  check('A  C1, on the rung at (10,18): the gun never locks from outside the frame, and costs her nothing', a.offLocks === 0 && !(a.dmg['turret.shot'] > 0) && !(a.dmg.unknown > 0), a);
  const b = await play({ room: 'C1', stand: [20, 27], secs: 12 });
  check('B  C1, beside the gun: every bolt that lands is named', !(b.dmg.unknown > 0) && (b.dmg['turret.shot'] || 0) >= 1, b.dmg);
  const c = await play({ room: 'F3', side: 'L', secs: 30, mode: 'hold' });
  check('C  F3, held into the far wall for 30 s: never one attack three times running, and alive', c.maxRun <= 2 && !c.dead, c);
  check('D  no page errors', errs.length === 0, errs.slice(0, 2));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — what hits her is in the picture, and nothing hits her over and over');
})().catch(e => { console.error(e); process.exit(1); });
