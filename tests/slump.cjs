// AT ONE CORE SHE STILL STANDS — playtest, 2026-12-03: "At low health the hero stays in a crouched pose
// for long stretches, even walking and standing" (/tmp/gamer1/q33.png, q36.png: on all fours beside a
// wolf, on a palm). The slump — her body on its hands at one core — was chosen for ANY speed under
// 20 px/s: the first and last frames of every walk, every stand-off with a machine, every pause. It is
// a rest's pose now (js/entities.js heroSlumps): one core, on her feet, still, nothing held for
// HERO_SLUMP_AFTER s, and nothing after her.
//   A  walking slowly at one core (a nudge of the stick) she is never slumped
//   B  stopping, she stands for a beat first (not slumped at 0.5 s) ...
//   C  ... and slumps once she has rested (by 2 s)
//   D  with a machine aware of her, standing still at one core, she never slumps
//   E  no page errors
//   node tests/slump.cjs     (the repo served on :8220, or TEST_PORT)
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── slump — at one core she slumps only at rest');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const R = await page.evaluate(() => {
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; Object.assign(sv.flags, { tut: 1, woke: 1, nfMeet: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1, heal: 1 });
    startGame(sv); loadRoom('A1'); const foe = G.enemies.find(e => e.kind === 'crawler'); G.enemies = [];
    const clear = () => { G.dialog = G.cut = G.panels = G.meet = G.wake = null; G.state = 'PLAY'; G.toasts = []; };
    player.x = 40 * 32; const g = groundColumnAt(player.x + 12); player.y = Math.min.apply(null, g) - player.h; player.vx = 0;
    player.cores = 1;
    for (let i = 0; i < 90 && !(player.on && i > 30); i++) { clear(); for (const k in keys) keys[k] = 0; update(1 / 60); }   // (settled on the ground first)
    const st = () => player.heroState(Math.abs(player.vx) > HERO_RUN_VX);
    const out = { walkSlump: 0, walkFrames: 0 };
    // A: a nudge of the stick: tap right 1 frame in 6 for 3 s
    for (let i = 0; i < 180; i++) { clear(); for (const k in keys) keys[k] = 0; if (i % 6 === 0) keys.ArrowRight = 1; update(1 / 60); player.cores = 1; out.walkFrames++; if (st() === 'slump') out.walkSlump++; }
    // B, C: let go
    let at05 = null, at2 = null;
    for (let i = 0; i < 120; i++) { clear(); for (const k in keys) keys[k] = 0; update(1 / 60); player.cores = 1; if (i === 30) at05 = st(); if (i === 119) at2 = st(); }
    out.at05 = at05; out.at2 = at2; out.dbg = { on: player.on, vy: Math.round(player.vy), y: Math.round(player.y), idleT: +(player.idleT || 0).toFixed(2), vx: player.vx };
    // D: a machine aware of her, standing
    G.enemies = [foe]; foe.x = player.x + 260; foe.aware = 2; let dSlump = 0;
    for (let i = 0; i < 180; i++) { clear(); for (const k in keys) keys[k] = 0; foe.aware = 2; foe.x = player.x + 260; foe.vx = 0; update(1 / 60); player.cores = 1; if (st() === 'slump') dSlump++; }
    out.dSlump = dSlump;
    return out;
  });
  check('A  walking slowly at one core she is never slumped', R.walkSlump === 0, R.walkSlump + ' of ' + R.walkFrames + ' frames');
  check('B  stopping, she stands first (not slumped at 0.5 s)', R.at05 !== 'slump', R.at05);
  check('C  ... and slumps once she has rested (by 2 s)', R.at2 === 'slump', R.at2 + ' ' + JSON.stringify(R.dbg));
  check('D  with a machine aware of her she never slumps', R.dSlump === 0, R.dSlump + ' frames');
  check('E  no page errors', errs.length === 0, errs.slice(0, 2));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — at one core she still stands');
})().catch(e => { console.error(e); process.exit(1); });
