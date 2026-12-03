// DYING, HEALING AND CONTINUING DO NOT WASTE HER TIME — playtest, 2026-12-03:
//   "death sends her to Ratchet's pod, ~90 s walk back to the cave, and health does not refill.
//    Healing costs 33 volts that come only from landing hits, so once low there is often no way to
//    heal." — "after a restart, Continue put the player back at W1 with 0 scrap though they had
//    reached Ratchet's booth and read the letter."
// What was true, measured: a pod became her waking place only once she SAT in it, so a player who
// walked past every pod woke a kingdom back; the cradle (W1) stayed the save's waking place until the
// opening's pod lesson, which comes after the letter; and scrap picked up was written to disk only at
// the next door. (Waking was already a full refill.) js/progress.js pgCheckpointTick, js/game.js:
//   A  walking past a pod, out of a fight, makes it her waking place — on disk at once
//   B  ...and dying after that wakes her THERE, at full cores, with the most she can hold unchanged
//      (the ledger: lives are hard to get — nothing here adds one)
//   C  out of every fight, hurt and with no charge, the charge for ONE heal comes back (and no more);
//      with a machine on her, it does not
//   D  Continue after the booth: a run that reached Ratchet's booth wakes there, not in the cradle,
//      and the scrap she picked up just before the page was closed is still hers
//   E  no page errors
//   node tests/checkpoint.cjs     (the repo served on :8220, or TEST_PORT)
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── checkpoint — the pod she passed is where she wakes; one heal comes back between fights; Continue keeps the booth');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const R = await page.evaluate(() => {
    const out = {};
    const clear = () => { G.dialog = G.cut = G.panels = G.meet = G.wake = null; G.state = 'PLAY'; G.toasts = []; };
    const step = (n, held) => { for (let i = 0; i < n; i++) { clear(); for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0; if (held) keys[held] = 1; update(1 / 60); } };
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
    Object.assign(sv.flags, { tut: 1, woke: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1, heal: 1, nfMeet: 1, rubbleA5: 1, rubbleCV1B: 1, beacon: 1 });
    sv.bench = { room: 'A0B', x: 28 * 32, y: 412 };
    startGame(sv); const max0 = G.save.coresMax;
    // ---- A: past the pod at the end of the long dark (CV2, the pod before the guardian) ----
    loadRoom('CV2'); clear(); G.enemies = [];
    const pod = G.statics.find(s => s.type === 'bench');
    player.x = pod.x - 200; const g = groundColumnAt(player.x + 12); player.y = Math.min.apply(null, g) - player.h;
    step(150, 'ArrowRight');
    const disk = JSON.parse(localStorage.getItem(saveKeyFor(G.save.theme)) || '{}');
    out.A = { bench: G.save.bench && G.save.bench.room, disk: disk.bench && disk.bench.room };
    // ---- B: dying after that ----
    player.cores = 1; player.hurt(1, player.x + 50, 'test');
    for (let i = 0; i < 400 && G.state !== 'PLAY'; i++) update(1 / 60);
    if (G.state === 'DEAD') respawn();
    out.B = { room: G.roomId, cores: player.cores, max: player.maxCores(), maxSame: G.save.coresMax === max0 };
    // ---- C: the charge for one heal between fights ----
    loadRoom('CV1'); clear(); const cat = G.enemies.find(e => e.kind === 'crawler');
    G.enemies = []; player.x = 10 * 32; { const g2 = groundColumnAt(player.x + 12); player.y = Math.min.apply(null, g2) - player.h; } player.vx = player.vy = 0;
    player.cores = 2; player.volts = 0; step(60 * 15);
    out.C = { calm: Math.round(player.volts), cost: player.healCost() };
    G.enemies = [cat]; cat.aware = 2; cat.x = player.x + 900; player.volts = 0;
    for (let i = 0; i < 60 * 8; i++) { clear(); cat.aware = 2; cat.hunt = 1; cat.x = player.x + 900; for (const k in keys) keys[k] = 0; update(1 / 60); }
    out.C.hunted = Math.round(player.volts);
    // ---- D, part one: a new run that reaches the booth and picks up scrap ----
    const s2 = newSave(1); s2.time = 99; s2.storyVersion = 2; Object.assign(s2.flags, { tut: 1, woke: 1, opNote: 1 });
    startGame(s2); out.D0 = G.save.bench.room;
    loadRoom('A0B'); clear(); step(30);
    bankScrap(17);
    return out;
  });
  // the page is closed before any door: a reload, then Continue (the title menu's own call)
  await page.waitForTimeout(1500);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const D = await page.evaluate(() => { const s2 = loadStored(gameLock()); if (!s2) return { none: 1 }; startGame(s2); return { room: G.roomId, scrap: G.save.scrap }; });
  check('A  walking past a pod out of a fight makes it her waking place, on disk at once', R.A.bench === 'CV2' && R.A.disk === 'CV2', R.A);
  check('B  dying after that wakes her there at full cores; the most she can hold is unchanged', R.B.room === 'CV2' && R.B.cores === R.B.max && R.B.maxSame, R.B);
  check('C  out of a fight one heal\'s charge comes back (no more); hunted, it does not', R.C.calm === R.C.cost && R.C.hunted === 0, R.C);
  check('D  Continue after the booth wakes her in the booth with the scrap she picked up', R.D0 === 'W1' && D.room === 'A0B' && D.scrap === 17, { newRunWakes: R.D0, continued: D });
  check('E  no page errors', errs.length === 0, errs.slice(0, 2));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — she wakes where she last passed a pod, and nothing she earned is lost');
})().catch(e => { console.error(e); process.exit(1); });
