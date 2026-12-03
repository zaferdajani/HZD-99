// THE CAVE CAT IS FAIR TO FIGHT — playtest, 2026-12-03 (three gamer agents on the live build): "The
// cave cheetah (CV1/CV2) lunges from off-screen and chains hits: 3 cores to dead in ~2 s; with 5
// cores it took ~25 swings to kill; the punish window was unclear."
// Measured with bots that play the cat the way a person does (they decide on what they saw 250 ms
// ago, as tests/gauntlet does), before -> after the change in js/cheetahhunt.js and the crawler's
// lunge (js/entities.js):
//   A  everything it starts — the sprint, the coil — starts INSIDE the picture: walked away from with
//      her back to it, it sprinted 1.45 s outside the frame and coiled at its edge; now 0 frames
//      (js/sight.js foeInFrame)
//   B  its wind-up stays readable: the coil it shows is never under half a second (0.52 s measured,
//      before and after — nothing here shortens a warning)
//   C  no chain: standing still with her back to it for 14 s, never two cat-bites closer than
//      2.4 s (CAT_HUNT.rebite), nothing but the bite hurts her (its body touching her used to count
//      in every state: spent, backing off, skidding past), and she is not dead at the end
//   D  the opening is clear: after every lunge it lies spent (its winded window, then the pant) for
//      CAT_HUNT.spent — 0.75 s before — and after a bite that landed it lies right in front of her
//      (within 90 px), not a lunge's length past her
//   E  a sane fight: the skilled bot (steps out of the coil, punishes the spent window) kills it in
//      at most 10 real swings, losing at most one core, in both caves. Before: it never won in 30 s —
//      0.75 s of pant, a lunge's length past her, then straight back off to 265 px, so a player who
//      waits for the opening could not reach it in time (the "unclear punish window"); now 4 swings.
//   F  the masher (walks in swinging) still wins without dying — the cat is a lesson, not a wall
//   G  no page errors
//   node tests/cat-fair.cjs        (the repo served on :8220, or TEST_PORT)
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── cat-fair — the cave cat starts in the picture, never chains, and opens up after its lunge');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const run = (room, mode, secs) => page.evaluate(({ room, mode, secs }) => {
    window.requestAnimationFrame = () => 0;
    let h = 7; Math.random = () => ((h = Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9 >>> 0) % 100000) / 100000;
    const sv = newSave(1); sv.time = 99; Object.assign(sv.flags, { tut: 1, woke: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1, heal: 1, nfMeet: 1, rubbleA5: 1, rubbleCV1B: 1 });
    startGame(sv); loadRoom(room); G.state = 'PLAY';
    const cat = G.enemies.find(e => e.kind === 'crawler'); G.enemies = [cat];
    const away = mode === 'away' || mode === 'still';
    player.x = cat.x + (away ? -330 : -600); const g = groundColumnAt(player.x + 12); if (g) player.y = Math.min.apply(null, g) - player.h;
    player.face = away ? -1 : 1;
    const inFrame = () => { const z = cam.zoom || 1, x0 = cam.x + 480 * (1 - 1 / z); return cat.x >= x0 && cat.x + cat.w <= x0 + 960 / z; };
    const bites = []; const h0 = player.hurt.bind(player); let t = 0;
    player.hurt = function (d, fx, src, foe) { const c0 = player.cores; const r = h0(d, fx, src, foe); if (player.cores < c0) bites.push({ t, src: src || '?', lunge: (cat.lungeT || 0) > 0 || src === 'cat.bite' }); return r; };
    const hist = []; let swings = 0, lastSw = null, offSprint = 0, coils = 0, offCoil = 0, wasCoil = false, coilF = 0, minCoil = 9;
    const spent = []; let spentF = 0, wasW = false, nearAfterBite = [];
    const cores0 = player.cores;
    for (let f = 0; f < 60 * secs; f++) {
      t = f / 60;
      G.dialog = G.cut = G.panels = G.meet = G.wake = null; G.state = 'PLAY'; G.toasts = [];
      for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0;
      hist.push({ coil: cat.coilT > 0, lunge: cat.lungeT > 0, winded: cat.windedT > 0 || (cat.panT || 0) > 0, cx: cat.x + cat.w / 2 });   // (down: drawn winded, as a person sees it)
      const seen = hist[Math.max(0, hist.length - 16)];
      const pcx = player.x + player.w / 2, dx = seen.cx - pcx, ad = Math.abs(dx);
      if (mode === 'away') { if (f % 3 === 0) keys.ArrowLeft = 1; }          // ambling off with her back to it
      else if (mode === 'still') { player.face = -1; }
      else if (mode === 'skilled') {
        if (seen.coil) { keys[dx > 0 ? 'ArrowLeft' : 'ArrowRight'] = 1; keysP.Space = 1; }
        else if (seen.lunge) keys[dx > 0 ? 'ArrowLeft' : 'ArrowRight'] = 1;
        else if (seen.winded) { if (ad > 56) keys[dx > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; else { player.face = Math.sign(dx) || 1; if (!(player.swing && player.swing.t > 0) && player.atkCD <= 0) keysP.KeyX = 1; } }
        else { if (ad > 230) keys[dx > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; else player.face = Math.sign(dx) || 1; }
      } else if (mode === 'mash') { if (ad > 60) keys[dx > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; if (ad < 100 && f % 6 === 0) keysP.KeyX = 1; }
      const sp = !!(cat.running && Math.abs(cat.vx) > 150);
      if (sp && !inFrame()) offSprint++;
      if (cat.coilT > 0 && !wasCoil) { coils++; if (!inFrame()) offCoil++; coilF = 0; }
      if (cat.coilT > 0) coilF++; else if (wasCoil) minCoil = Math.min(minCoil, coilF / 60);
      wasCoil = cat.coilT > 0;
      const nb = bites.length;
      update(1 / 60);
      if (bites.length > nb) nearAfterBite.push(Math.round(Math.abs(cat.x + cat.w / 2 - (player.x + player.w / 2))));
      if (player.swing && player.swing !== lastSw) swings++; lastSw = player.swing;
      // (spent = its winded window and the pant after it: down, still, open)
      const down = cat.windedT > 0 || (cat.panT || 0) > 0;
      if (down) spentF++; else if (wasW) { spent.push(+(spentF / 60).toFixed(2)); spentF = 0; }
      wasW = down;
      if (player.dead || cat.dead || cat.disabled) break;
    }
    let minGap = 99; for (let i = 1; i < bites.length; i++) minGap = Math.min(minGap, bites[i].t - bites[i - 1].t);
    return { room, mode, won: !!(cat.dead || cat.disabled), heroDead: !!player.dead, lost: cores0 - Math.max(0, player.cores), secs: +t.toFixed(1), swings,
      coils, offCoil, offSprint, minCoil: +minCoil.toFixed(2), bites: bites.map(b => b.src + '@' + b.t.toFixed(1)), offBite: bites.filter(b => !b.lunge).length,
      minGap: +minGap.toFixed(2), spent, nearAfterBite, T: { spent: 1.0, rebite: 2.4, swipe: 0.5 } };
  }, { room, mode, secs });
  const R = {};
  for (const room of ['CV1', 'CV2']) for (const [mode, secs] of [['away', 10], ['still', 14], ['skilled', 30], ['mash', 30]]) R[room + mode] = await run(room, mode, secs);
  const T = R.CV1away.T;
  for (const room of ['CV1', 'CV2']) {
    const a = R[room + 'away'], s = R[room + 'still'], k = R[room + 'skilled'], m = R[room + 'mash'];
    check('A  ' + room + ': walked away from, it sprints and coils only inside the picture', a.coils >= 1 && a.offCoil === 0 && a.offSprint === 0 && s.offCoil === 0, { coils: a.coils, offFrameCoils: a.offCoil, offFrameSprintFrames: a.offSprint });
    check('B  ' + room + ': its coil is at least half a second', [a, s, k].every(r => r.coils === 0 || r.minCoil >= T.swipe - 0.04), [a.minCoil, s.minCoil, k.minCoil]);
    check('C  ' + room + ': her back to it for 14 s — no chain, no hit outside its bite, still standing', !s.heroDead && s.offBite === 0 && (s.bites.length < 2 || s.minGap >= T.rebite - 0.05) && s.bites.length >= 1, { bites: s.bites, minGap: s.minGap, lost: s.lost });
    check('D  ' + room + ': after every lunge it lies spent for ' + T.spent + ' s, and a bite leaves it at her feet', [a, s, k].every(r => r.spent.every(v => v >= T.spent - 0.04)) && s.nearAfterBite.every(d => d <= 90) && s.spent.length >= 1, { spent: s.spent.concat(k.spent), atHerFeet: s.nearAfterBite });
    check('E  ' + room + ': the skilled bot kills it in <= 10 swings, losing <= 1 core', k.won && k.swings <= 10 && k.lost <= 1, { won: k.won, swings: k.swings, lost: k.lost, secs: k.secs });
    check('F  ' + room + ': the masher still wins, alive', m.won && !m.heroDead, { won: m.won, swings: m.swings, lost: m.lost });
  }
  check('G  no page errors', errs.length === 0, errs.slice(0, 2));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — the cave cat is fair to fight');
})().catch(e => { console.error(e); process.exit(1); });
