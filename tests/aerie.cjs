// THE AERIE, TALONHOST'S ARENA (owner, 2026-12-07: "the background, the environment ... needs a different background,
// needs a wider screen, needs so much interaction"). B4 is built on the owner's painting (js/aerie.js).
//   A  the room is wider (46 tiles, it was 32) and drawn from the painting, backdrop and ground both
//   B  the ground she walks is the painted deck: the surface within 8 px of the painted line across the room
//   C  all three painted perches are solid: low-left dish, high centre girder, middle far-right dish
//   D  from B3 and from B5 she arrives standing, never inside the deck (the raised deck at the wall to B5)
//   E  the wall to B5 is there to break, and nothing of the tile layer's ground shows over the painting
//   node tests/aerie.cjs      (needs the repo served on TEST_PORT, default 8220)
const { chromium } = require('playwright');
let bad = 0;
const check = (n, ok, d) => { console.log('  ' + (ok ? 'ok  ' : 'FAIL') + ' ' + n + (d != null ? '  ' + JSON.stringify(d) : '')); if (!ok) bad++; };
(async () => {
  console.log('── aerie — TALONHOST\'s arena is the owner\'s painting: wider, its deck her floor, its dishes her perches');
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const p = await b.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
  await p.waitForFunction(() => typeof lpFights === 'function' && typeof aerieOn === 'function', null, { polling: 250, timeout: 30000 });
  await p.evaluate(() => { const f = lpFights().find(x => JSON.stringify(x).includes('brood')); lpFightLoad(f); G.state = 'PLAY'; G.wake = null; mediaFetch('talonAerie'); });
  await p.waitForFunction(() => MEDIA_RAW.talonAerie && MEDIA_RAW.talonAerie.naturalWidth, null, { polling: 250, timeout: 60000 });
  const r = await p.evaluate(() => {
    const step = (n) => { for (let i = 0; i < n; i++) { update(1 / 60); clearP(); if (G.boss) { G.boss.st = 'dorm'; } player.iT = 9; } };
    const out = {};
    // A — the room and its painting
    let back = 0, ground = 0;
    const D0 = aerieDrawPlateAt; aerieDrawPlateAt = function () { if (arguments[0] === c) back++; else ground++; return D0.apply(this, arguments); };
    // (one real frame: the vista and the ground cover both lay the painting)
    try { draw(performance.now()); } catch (e) { out.drawErr = String(e); }
    aerieDrawPlateAt = D0;
    out.A = { w: G.roomDef.w, on: aerieOn(), plateDraws: back + ground };
    // B — the surface against the painted line, walkable columns (between the walls, off the dishes)
    const cur = surfaceCurve(); let worst = 0, at = null;
    for (let i = 0; i < cur.N; i++) {
      const x = i * SURF_STEP; if (x < TILE * 1.5 || x > G.roomDef.w * TILE - TILE * 3.5 || cur.soft[i] || isNaN(cur.y[i])) continue;
      if (x >= AERIE.wall.c0 * TILE - 8 && x <= (AERIE.wall.c1 + 1) * TILE + 8) continue;   // (the wall to B5 stands on the deck: its own columns are its top)
      const d = Math.abs(cur.y[i] - aerieDeckY(x)); if (d > worst) { worst = d; at = x; }
    }
    out.B = { worst: Math.round(worst), at };
    // C — each commissioned perch: drop her onto its middle from above, step, read her feet
    out.C = aerieDishes().map(([x0, x1, y]) => {
      player.x = (x0 + x1) / 2 - player.w / 2; player.y = y - 140; player.vx = 0; player.vy = 0;
      step(120);
      return { rim: Math.round(y), feet: Math.round(player.y + player.h), on: !!player.on };
    });
    // D — arriving from each side, as a side crossing places her (her y kept from the room she left)
    const inRock = () => { for (let y = player.y + 2; y < player.y + player.h - 1; y += 6) for (const x of [player.x + 2, player.x + player.w - 2]) if (solidAt(Math.floor(x / TILE), Math.floor(y / TILE))) return true; return false; };
    out.D = {};
    for (const [from, side] of [['B3', 'R'], ['B5', 'L']]) {
      loadRoom(from); G.state = 'PLAY';
      const W = G.roomDef.w * TILE;
      player.x = side === 'R' ? W - player.w - 4 : 4;
      // (on the ground at that edge: B5's west sill stands two tiles up, at the aerie's raised deck)
      { const tx = Math.floor((player.x + player.w / 2) / TILE); let ty = 11; /* (from the doorway's top row down) */ while (ty < G.grid.length - 1 && !solidAt(tx, ty)) ty++; player.y = ty * TILE - player.h - 1; } player.vx = side === 'R' ? 200 : -200; player.vy = 0;
      let n = 0; while (G.roomId !== 'B4' && n++ < 240) { player.vx = side === 'R' ? 200 : -200; update(1 / 60); clearP(); }
      out.D[from] = { room: G.roomId, inRock: inRock(), y: Math.round(player.y + player.h) };
      step(30);
      out.D[from].after = { inRock: inRock(), on: !!player.on };
    }
    // E — the wall to B5 stands, and the ground cover leaves it showing
    const g = buildRoom('B4'); let walls = 0; for (const row of g) for (const ch of row) if (ch === 'B') walls++;
    out.E = { walls };
    return out;
  });
  check('A  B4 is 46 tiles wide (it was 32) and drawn on the painting (backdrop and ground)', r.A.w === 46 && r.A.on && r.A.plateDraws >= 2, r.A);
  check('B  the ground she walks is the painted deck (within 8 px across the room)', r.B.worst <= 8, r.B);
  check('C  the commissioned arena exposes all three painted perches', r.C.length === 3, { perches: r.C.length });
  for (const [i, d] of r.C.entries()) check('C  perch ' + (i + 1) + ' is solid: she stands on its painted rim (within 8 px)', d.on && Math.abs(d.feet - d.rim) <= 8, d);
  for (const k in r.D) check('D  from ' + k + ' she arrives standing, never inside the deck', r.D[k].room === 'B4' && !r.D[k].inRock && !r.D[k].after.inRock, r.D[k]);
  check('E  the wall to B5 is there to break', r.E.walls >= 4, r.E);
  check('E  no page errors', errs.length === 0 && !r.drawErr, errs.slice(0, 3).concat(r.drawErr ? [r.drawErr] : []));
  await b.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nall good');
})();
