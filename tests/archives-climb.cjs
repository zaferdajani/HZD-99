// THE WAY UP OUT OF THE ARCHIVES' FIRST HALL IS A WAY UP — playtest, 2026-12-03: "Frozen Archives D1:
// the route arrow says 'go up 6m' with no reachable way up (she stood under it 30 s)."
// D1's one ledge (15-18, row 11) stood 11 rows under the hole to C2 (18-20): 352 px, past her jump
// (208) and her double jump (321). A second ledge under the hole's east lip (20-23, row 6) makes it two
// ordinary jumps (js/world.js D1). (She came into D1 by breaking C2's floor over the hole — the only
// way in — so the way back up is open above it.)
//   A  with no double jump, a bot that only jumps gets from D1's floor to C2: floor -> ledge -> ledge
//      -> through the hole
//   B  the ledges she climbs are the way up, so the kingdom's ground keeps them (kgDeckPrune) and
//      stands each on a stem down to the ground (the deck probe: no ledge hangs in the air)
//   C  no page errors
//   node tests/archives-climb.cjs     (the repo served on :8220, or TEST_PORT)
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── archives-climb — D1\'s way up to C2 is two ordinary jumps');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const R = await page.evaluate(async () => {
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
    Object.assign(sv.flags, { tut: 1, woke: 1, nfMeet: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1, heal: 1, crystal: 1, bossGlitch: 1, bossBrood: 1, bossAtlas: 1 });
    sv.abil = {};                                    // no double jump, no dash, no claw
    // (she came down into D1 by breaking C2's floor over it — the only way in — so that floor is open)
    for (let x = 18; x <= 20; x++) for (let y = 15; y <= 16; y++) sv.broken['C2:' + x + ',' + y] = 1;
    startGame(sv); loadRoom('D1'); G.enemies = [];
    const clear = () => { G.dialog = G.cut = G.panels = G.meet = G.wake = null; G.state = 'PLAY'; G.toasts = []; };
    const decks = []; for (let y = 0; y < G.grid.length; y++) for (let x = 0; x < G.grid[0].length; x++) if (G.grid[y][x] === '=' && (x === 0 || G.grid[y][x - 1] !== '=')) { let e = x; while (G.grid[y][e + 1] === '=') e++; decks.push([x, e, y]); }
    player.x = 12 * 32; const g = groundColumnAt(player.x + 12); player.y = Math.min.apply(null, g) - player.h; player.vx = player.vy = 0;
    // the climb, as a person does it: under the next ledge's near end, jump, steer onto it
    const legs = decks.filter(d => d[2] < 14).sort((a, b) => b[2] - a[2]).map(d => ({ x: (d[0] + 0.5 + Math.min(d[1], d[0] + 1)) / 2 * 32 + 16, row: d[2] }));
    legs.push({ x: 19.2 * 32, row: -2 });            // and up through the hole (under its east half, where the ledge reaches)
    const path = [];
    for (const L of legs) {
      let got = false;
      for (let tries = 0; tries < 4 && !got && G.roomId === 'D1'; tries++) {
        // walk toward it — and stop at the lip of what she stands on (a person jumps from the edge)
        const solidCh = (c) => c === '#' || c === '=' || c === 'B';
        for (let i = 0; i < 240; i++) { clear(); for (const k in keys) keys[k] = 0; const dx = L.x - (player.x + player.w / 2); if (Math.abs(dx) < (L.row < 0 ? 10 : 40) && player.on) break;
          const dir = dx > 0 ? 1 : -1, ax = player.x + player.w / 2 + dir * 16, ty = Math.floor((player.y + player.h + 6) / 32);
          if (player.on && !solidCh(tileAt(Math.floor(ax / 32), ty)) && !(groundColumnAt(ax) || []).some(gy => Math.abs(gy - (player.y + player.h)) < 20)) break;
          keys[dir > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1; update(1 / 60); }
        // jump and steer
        for (let i = 0; i < 90 && G.roomId === 'D1'; i++) { clear(); for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0;
          if (i === 0) keysP.Space = 1; if (i < 30) keys.Space = 1;
          const dx = L.x - (player.x + player.w / 2); if (Math.abs(dx) > 8 && i > 6) keys[dx > 0 ? 'ArrowRight' : 'ArrowLeft'] = 1;
          update(1 / 60);
          if (i > 10 && player.on) break; }
        got = G.roomId !== 'D1' || (player.on && Math.abs(player.y + player.h - L.row * 32) < 10);
      }
      path.push({ want: L.row, got, room: G.roomId, feet: Math.round(player.y + player.h) });
      if (!got) break;
    }
    // B: the ledges stood on something (the deck probe of the baked ground)
    const reached = G.roomId;
    loadRoom('D1'); G.enemies = []; clear();
    for (let i = 0; i < 200; i++) { draw(performance.now()); if (!tileDirty && rockBakeReady(G.roomDef.zone)) break; await new Promise(r => setTimeout(r, 25)); }
    const probe = (G.deckProbe && G.deckProbe.D1) || [];
    return { decks, path, reached, legs: probe.map(p => ({ tx0: p.tx0, ty: p.ty, legs: p.legs.length, stumps: p.stumps })) };
  });
  check('A  with only a jump, she climbs from D1\'s floor through the hole to C2', R.reached === 'C2', R.path);
  const ways = R.decks.filter(d => d[2] < 14);
  check('B  each ledge of the climb is kept and stands on a stem to the ground', ways.length >= 2 && ways.every(d => R.legs.some(p => p.ty === d[2] && p.legs >= 1 && p.stumps === 0)), { decks: ways, drawn: R.legs });
  check('C  no page errors', errs.length === 0, errs.slice(0, 2));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — the Archives\' first hall has its way up');
})().catch(e => { console.error(e); process.exit(1); });
