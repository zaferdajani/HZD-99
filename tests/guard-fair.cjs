// THE MEADOW'S SHIELDED WALKER CANNOT BE FARMED FROM A PALM, AND REMEMBERS ITS WOUNDS — playtest,
// 2026-12-03: "The A1 shield guard can be cheesed from a palm top (it can't reach, she heals there,
// pogoes it); its health was back to full when she returned. Also it blocks the route back after a death."
//   A  with her on the palm's crown over it, it does not stand under her: it walks off to where she
//      has to come down to fight it and stands there facing her (before: it stood under the crown)
//   B  a blow she landed is still there when she comes back through the door (before: whole again)
//   C  ...and after she dies and wakes at a pod, it is whole again (a death is a new start for it)
//   D  no page errors
// (The way back after a death: she now wakes at the last pod she walked past — tests/checkpoint.cjs —
//  so the run back to the cave no longer starts at Ratchet's booth behind this machine.)
//   node tests/guard-fair.cjs     (the repo served on :8220, or TEST_PORT)
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── guard-fair — the shielded walker does not stand under a perch, and keeps its wounds while she lives');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const R = await page.evaluate(() => {
    const clear = () => { G.dialog = G.cut = G.panels = G.meet = G.wake = null; G.state = 'PLAY'; G.toasts = []; };
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
    Object.assign(sv.flags, { tut: 1, woke: 1, nfMeet: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1, heal: 1, servoMet: 1, servoWoke: 1 });
    startGame(sv); loadRoom('A1'); clear();
    const out = {};
    // ---- A: on the crown of the palm at 5-8 (row 12), the walker brought to its foot ----
    let gd = G.enemies.find(e => e.kind === 'guard'); G.enemies = [gd];
    const crownX = 6.5 * 32, crownY = 12 * 32;
    gd.x = crownX - gd.w / 2 + 10; { const g = groundColumnAt(gd.x + gd.w / 2); gd.y = Math.min.apply(null, g) - gd.h; }
    gd.aware = 2; gd.vx = 0;
    let under = 0, n = 0;
    for (let i = 0; i < 60 * 6; i++) {
      clear(); for (const k in keys) keys[k] = 0;
      player.x = crownX - player.w / 2; player.y = crownY - player.h; player.vy = 0; player.on = true; player.iT = 9;
      update(1 / 60);
      if (i > 120) { n++; if (Math.abs(gd.x + gd.w / 2 - crownX) < 80) under++; }
    }
    out.A = { underShare: +(under / Math.max(1, n)).toFixed(2), endDx: Math.round(Math.abs(gd.x + gd.w / 2 - crownX)), faces: faceSide(gd) === Math.sign(crownX - gd.x - gd.w / 2) };
    // ---- B: a wound she leaves behind ----
    loadRoom('A1'); clear(); gd = G.enemies.find(e => e.kind === 'guard'); const full = gd.hp;
    gd.hp = Math.round(full / 2);
    loadRoom('A2'); clear(); loadRoom('A1'); clear();
    gd = G.enemies.find(e => e.kind === 'guard');
    out.B = { full, back: gd.hp };
    // ---- C: a death in between ----
    gd.hp = Math.round(full / 2); loadRoom('A2'); clear();
    G.save.bench = { room: 'A0B', x: 28 * 32, y: 412 };
    player.cores = 1; player.iT = 0; player.hurt(1, player.x + 40, 'test');
    for (let i = 0; i < 400 && G.state === 'DEAD'; i++) update(1 / 60);
    if (G.state === 'DEAD') respawn();
    loadRoom('A1'); clear(); gd = G.enemies.find(e => e.kind === 'guard');
    out.C = { full, afterDeath: gd.hp };
    return out;
  });
  check('A  on the palm\'s crown over it, it does not stand under her: it walks off and stands facing her', R.A.underShare <= 0.1 && R.A.endDx >= 130 && R.A.faces, R.A);
  check('B  a wound she left is there when she comes back', R.B.back === Math.round(R.B.full / 2), R.B);
  check('C  after a death it is whole again', R.C.afterDeath === R.C.full, R.C);
  check('D  no page errors', errs.length === 0, errs.slice(0, 2));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — the walker asks its question from the ground, and remembers');
})().catch(e => { console.error(e); process.exit(1); });
