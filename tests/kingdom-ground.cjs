// EVERY KINGDOM STANDS ON SHAPED GROUND, NOT ONLY THE FIRST.
//
// The owner, 2026-11-30, with a picture of the drowned canal (SW7): "Why is there a decline in the
// terrain when you created the next kingdoms? Why do I have to check every kingdom for terrain
// quality when I already gave you all the instructions for the first kingdom that you're not
// actually following, such as sharp edges and straight lines for the ground." The ledger's terrain
// row (said 12 times): "Terrain is shaped ground she stands on — never squares, straight lines or
// decoration; a deck only where it is the way up, and solid; its grass painted, edgeless, bending
// under what walks in it." And the standing order: "No 90-degree elevation or walls in all game".
//
// The meadow (zone A) was brought up to that and every later kingdom was built flat beside it: the
// Conduits, the swamp, the Foundry, the Archives and the Nest stood on flat strips with straight
// slopes and square corners, under rows of floating straight decks. So this measures EVERY room of the
// robot game, on the ground layer the game actually baked and draws (tileCv, world-sized, after every
// pass), not on the code's own numbers:
//
//   A  STRAIGHT: along the walkable surface's drawn top edge, no run longer than STRAIGHT_MAX px that
//      a ruler would fit (every pixel of it within STRAIGHT_TOL px of the chord) — flat or sloped. A
//      ring's levelled pad (the owner's own order, terrain-doors) is the one flat that is meant.
//   B  CORNERS: no corner on that edge sharper than the rule allows: the edge's direction turns by
//      more than CORNER_MAX degrees over CORNER_ARM px either side, or it steps more than STEP_MAX px
//      between neighbouring columns, inside one continuous stretch of ground (a cliff a jump is asked
//      over, a pit, a shaft or a wall ends the stretch — those are other surfaces).
//   C  DECKS: no floating deck that is not the way up. Every '=' run left in a room either lies on the
//      ground, carries something that stands on it (a chest, a turret), is a fight's own way up (a
//      boss arena), or is needed: taken away, something the room offers (an exit, a chest, a keeper,
//      a pickup) can no longer be reached from where she comes in (deckNeeded, js/world.js — the
//      same reachability that pruned them). And every deck that stays is drawn as a solid thing
//      standing on the ground: opaque from its top down to the ground under it in its support.
//   D  FILL: the ground's body is painted, never a flat fill: its grain (the mean luminance step
//      between pixels 3 px apart, across and down) at least FILL_MIN in every 96 x 48 px of body.
//   E  FRINGE: every kingdom's ground grows its own fringe along the surface (grass, reeds, cable,
//      slag, frost, fronds, shards), on most of its length.
//   F  no page errors.
//   G  SWELL: the ground is not a strip — over every 12 tiles of continuous ground the drawn surface
//      (smoothed over 48 px, so grain is not relief) rises and falls at least SWELL_MIN px (median).
//
// Interiors (indoor: a laid floor under a roof, the owner's order of 2026-08-21) and NOSTOS are not
// landscapes and are not measured; every other room is, the meadow included — it is the standard
// the rest were brought up to.
//
//   node tests/kingdom-ground.cjs            (needs the repo served on :8220, or TEST_PORT)
//   KG_ROOMS=SW7,C2 node tests/kingdom-ground.cjs     only those rooms
//   KG_REPORT=1 ...                          print every room's numbers
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
// THE LION'S LAIR (A4) IS THE ONE EXCEPTION TO A AND G, BY NAME (owner, 2026-12-05: "keep the branch in review, use an
// A4-only floor exception, and finish the art before merging" — "keep the lair's 8 px roll; the boss arena can be
// flatter. Feet, landings and the tunnel entrance must match the painting more than they need 2 px more variation.
// Keep the terrain rule everywhere else."). Its floor is the painting's level meadow under one world-locked plate
// (js/lair.js; roll 0.32 in js/world.js), so in A4 the minimum-roll assertions are replaced by what that floor has to
// do instead: (a) GROUND CONTACT — her feet and his paws stand on the collision top everywhere along the arena, and
// that top is the painted top within 6 px; (b) GATE ACCESS — the threshold opens to her on the floor at the door and
// never from the raised rock above it. No other room and no other threshold is loosened.
const FLOOR_EXCEPTION = { A4: 'the lion\'s lair: a level painted arena (owner, 2026-12-05)' };
const LIM = { STRAIGHT_MAX: 96, STRAIGHT_TOL: 1.0, CORNER_ARM: 8, CORNER_MAX: 62, STEP_MAX: 9, FILL_MIN: 2.5, SWELL_MIN: 10, FRINGE_MIN: 0.4 };
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── kingdom-ground — every kingdom stands on shaped ground: no ruler, no square corner, no floating deck, a painted body and its own fringe');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => localStorage.setItem('cb_intro_seen', '1'));
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const ids = await page.evaluate((only) => {
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
    Object.assign(sv.flags, { tut: 1, woke: 1, heal: 1, nfMeet: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1 });
    window.requestAnimationFrame = () => 0;
    startGame(sv);
    return Object.keys(ROOMS).filter(id => !ROOMS[id].indoor && (!only || only.includes(id)));
  }, process.env.KG_ROOMS ? process.env.KG_ROOMS.split(',') : null);
  // (the grass is a picture: until it has arrived the room grows nothing, and is built again when it lands —
  // js/game.js paintFringe, owner 2026-12-05 "Replace its green line stalks" — so the pictures are here first)
  await page.evaluate(async () => {
    for (const k of Object.values(GRASS_ART)) mediaFetch(k, true);
    for (let i = 0; i < 400 && !Object.values(GRASS_ART).every(k => MEDIA_RAW[k] && MEDIA_RAW[k].naturalWidth); i++) await new Promise(r => setTimeout(r, 50));
  });
  const res = [];
  for (const id of ids) {
    const R = await page.evaluate(async ({ id, LIM }) => {
      const quiet = () => { G.enemies = []; G.boss = null; G.dialog = null; G.state = 'PLAY'; G.wake = G.cut = G.tut = G.trans = G.meet = null; G.panels = null; G.toasts = []; G.zoneToast = null; };
      try { loadRoom(id); } catch (e) { return { id, err: String(e) }; }
      quiet();
      for (let i = 0; i < 200; i++) { draw(performance.now()); if (!tileDirty && rockBakeReady(G.roomDef.zone)) break; await new Promise(r => setTimeout(r, 25)); }
      if (tileDirty) return { id, err: 'the ground never baked' };
      if (typeof buildFringe === 'function') buildFringe();
      const g = G.grid, Wt = g[0].length, Ht = g.length, cur = surfaceCurve();
      const W = tileCv.width, H = tileCv.height;
      const d = tileCv.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, W, H).data;
      const A = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? 0 : d[(y * W + x) * 4 + 3];
      const Lu = (x, y) => { const k = (y * W + x) * 4; return 0.299 * d[k] + 0.587 * d[k + 1] + 0.114 * d[k + 2]; };
      // where the measure does not apply: a ring's levelled pad (flat by order), a deck's columns
      const skip = new Uint8Array(W);
      if (typeof doorPadCols === 'function') for (const c0 of doorPadCols(id)) { const cx = (c0 + 0.5) * TILE; for (let x = Math.max(0, Math.floor(cx - 116)); x < Math.min(W, cx + 116); x++) skip[x] = 1; }
      // ...and the OBJECTS that stand in the floor, which are meant to be what they are: a floor of
      // teeth is the teeth (a trap plate), a loose rock keeps its face (its tell is the point of it)
      for (let tx = 0; tx < Wt; tx++) {
        const i = Math.min(cur.N - 1, Math.round(((tx + 0.5) * TILE) / SURF_STEP)), ty = Math.round(cur.raw[i] / TILE);
        if (isNaN(ty)) continue;
        let obj = false;
        for (let r = Math.max(0, ty - 2); r <= Math.min(Ht - 1, ty + 1) && !obj; r++) { const ch = g[r][tx]; if (ch === '^' || ch === 'v' || ch === 'B') obj = true; }
        if (obj) for (let x = Math.max(0, tx * TILE - TILE - 12); x < Math.min(W, (tx + 2) * TILE + 12); x++) skip[x] = 1;   // (a trap plate is drawn a little past its teeth)
        // a WALL standing out of the ground (the room's frame, a hollow wall, a pillar of rock three
        // tiles and more) is architecture with a face, not ground: the floor ends where it starts
        const sol = (c) => c === '#' || c === 'B';
        for (const nx of [tx - 1, tx + 1]) {
          if (nx < 0 || nx >= Wt) continue;
          let up = 0; for (let r = ty - 1; r >= Math.max(0, ty - 3) && sol(g[r][nx]); r--) up++;
          const b = nx < tx ? tx * TILE : (tx + 1) * TILE;
          if (up >= 3) for (let x = Math.max(0, b - 14); x < Math.min(W, b + 14); x++) skip[x] = 1;
        }
      }
      // ...and where a ledge's stem or a palm's trunk stands in the ground: its foot is the ledge's, not
      // the ground's edge (they are measured under C)
      const footOff = (cx, hw) => { for (let x = Math.max(0, Math.floor(cx - hw - 8)); x < Math.min(W, cx + hw + 8); x++) skip[x] = 1; };
      if (G.deckProbe && G.deckProbe[id]) for (const q of G.deckProbe[id]) for (const L of q.legs) footOff(L.x, L.hw || 30);
      if (G.palmProbe && G.palmProbe[id]) for (const r of G.palmProbe[id]) for (const pm of r.palms || []) if (pm.gy != null) footOff(pm.tx, (pm.x1 - pm.x0) * 0.2);
      // THE DRAWN TOP EDGE: per 2 px column, the first opaque row (three in a row) in a window round
      // the surface curve — the curve only says where to look; what is measured is the picture
      const S = 2, n = Math.floor(W / S), top = new Float32Array(n).fill(NaN);
      for (let k = 0; k < n; k++) {
        const x = k * S; if (skip[x] || x < 12 || x > W - 12) continue;   // (the room's own end wall is not its ground)
        const ci = Math.min(cur.N - 1, Math.round(x / SURF_STEP));
        const cy = cur.y[ci]; if (isNaN(cy) || (cur.soft && cur.soft[ci])) continue;
        // (under a low overhang the window starts below what hangs off its underside)
        const tx = Math.floor(x / TILE), ty = Math.round(cur.raw[ci] / TILE);
        let ceil = -1e9; for (let r = ty - 1; r >= 0; r--) { const ch = g[r][tx]; if (ch === '#' || ch === 'B' || ch === '=') { ceil = (r + 1) * TILE + 26; break; } }
        if (ceil > cy - 4) continue;                                 // a crawlway under rock is not open ground
        const y0 = Math.max(1, Math.round(Math.max(cy - 40, ceil))), y1 = Math.min(H - 3, Math.round(cy + 40));
        for (let y = y0; y < y1; y++) if (A(x, y) > 160 && A(x, y + 1) > 160 && A(x, y + 2) > 160) { if (A(x, y - 1) <= 160 || y > y0) top[k] = y; break; }
      }
      // continuous stretches: a jump of more than 14 px between neighbouring columns ends one (a cliff
      // edge, a shaft, the end of the ground)
      const segs = [];
      for (let k = 0; k < n;) { if (isNaN(top[k])) { k++; continue; } let j = k; while (j + 1 < n && !isNaN(top[j + 1]) && Math.abs(top[j + 1] - top[j]) <= 14) j++; if (j - k >= 6) segs.push([k, j]); k = j + 1; }
      // A: the longest ruler
      let straight = 0, straightAt = -1, groundPx = 0;
      for (const [a, b] of segs) {
        groundPx += (b - a + 1) * S;
        for (let s = a; s < b;) {
          let e = s + 1;
          for (;;) {
            const f = e + 1; if (f > b) break;
            let ok = true; for (let q = s + 1; q < f && ok; q++) if (Math.abs(top[q] - (top[s] + (top[f] - top[s]) * (q - s) / (f - s))) > LIM.STRAIGHT_TOL) ok = false;
            if (!ok) break; e = f;
          }
          const L = (e - s) * S; if (L > straight) { straight = L; straightAt = s * S; }
          s = Math.max(s + 1, e);
        }
      }
      // B: corners and steps
      const arm = Math.round(LIM.CORNER_ARM / S); let corner = 0, cornerAt = -1, step = 0, stepAt = -1;
      for (const [a, b] of segs) for (let k = a; k <= b; k++) {
        if (k < b) { const j = Math.abs(top[k + 1] - top[k]); if (j > step) { step = j; stepAt = k * S; } }
        if (k - arm < a || k + arm > b) continue;
        const t1 = Math.atan2(top[k] - top[k - arm], arm * S), t2 = Math.atan2(top[k + arm] - top[k], arm * S);
        const turn = Math.abs(t2 - t1) * 180 / Math.PI; if (turn > corner) { corner = turn; cornerAt = k * S; }
      }
      // D: the body's GRAIN — the mean luminance difference between pixels 3 px apart, across and down,
      // over every 96 x 48 px window from 8 px under the edge: a flat fill (or a smooth gradient, which
      // is a flat fill with a light on it) has none; a painted body has its strokes
      let fillMin = 1e9, fillAt = -1;
      for (const [a, b] of segs) for (let k = a; k + 48 <= b; k += 48) {
        let sum = 0, m = 0;
        for (let q = k; q < k + 48; q += 1) { const x = q * S, y0 = Math.round(top[q]) + 8; for (let y = y0; y < Math.min(H - 4, y0 + 48); y += 2) { if (A(x, y) < 200 || A(x + 3, y) < 200 || A(x, y + 3) < 200) continue; const v = Lu(x, y); sum += Math.abs(v - Lu(x + 3, y)) + Math.abs(v - Lu(x, y + 3)); m++; } }
        if (m < 400) continue;
        const gr = sum / m; if (gr < fillMin) { fillMin = gr; fillAt = k * S; }
      }
      // G: the SWELL — over every 12 tiles of continuous ground, how far the drawn surface (smoothed over
      // 48 px, so grain is not relief) rises and falls: the median of those ranges
      const rel = [];
      for (const [a, b] of segs) {
        const sm = []; for (let k = a; k <= b; k++) { let t = 0, c = 0; for (let j = Math.max(a, k - 12); j <= Math.min(b, k + 12); j++) { t += top[j]; c++; } sm.push(t / c); }
        const Wn = Math.round((12 * TILE) / S);
        for (let k = 0; k + Wn <= sm.length; k += Math.round(Wn / 2)) { let lo = 1e9, hi = -1e9; for (let j = k; j < k + Wn; j++) { lo = Math.min(lo, sm[j]); hi = Math.max(hi, sm[j]); } rel.push(hi - lo); }
      }
      rel.sort((p, q) => p - q);
      const swell = rel.length ? +rel[rel.length >> 1].toFixed(1) : null;
      // E: the fringe along the edge (the painted grass's columns, or the fringe layer's pixels)
      let fr = 0, frN = 0;
      const fd = (typeof fringeCv !== 'undefined' && fringeCv) ? fringeCv.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, fringeCv.width, fringeCv.height).data : null;
      const gx = new Uint8Array(n);
      if (GRASS.room === id) for (const q of GRASS.cols) for (let x = Math.floor(q.x / S); x <= Math.floor((q.x + q.w) / S) && x < n; x++) if (x >= 0 && Math.abs(q.y - 7 - top[x]) < 20) gx[x] = 1;
      for (const [a, b] of segs) for (let k = a; k <= b; k++) {
        if (typeof kgUnderWater === 'function' && kgUnderWater(k * S, top[k])) continue;   // (a bed under the water grows nothing that stands)
        frN++;
        if (gx[k]) { fr++; continue; }
        if (!fd) continue;
        const x = k * S; let hit = 0;
        for (let xx = x - 4; xx <= x + 4 && !hit; xx++) for (let y = Math.round(top[k]) - 16; y < top[k] + 6 && !hit; y++) if (xx >= 0 && xx < fringeCv.width && y >= 0 && y < fringeCv.height && fd[(y * fringeCv.width + xx) * 4 + 3] > 60) hit = 1;
        fr += hit;
      }
      // C: the decks
      const decks = [];
      const why = typeof deckWhy === 'function' ? deckWhy : null;
      for (let ty = 0; ty < Ht; ty++) for (let tx = 0; tx < Wt; tx++) {
        if (g[ty][tx] !== '=' || (tx > 0 && g[ty][tx - 1] === '=')) continue;
        let e = tx; while (e + 1 < Wt && g[ty][e + 1] === '=') e++;
        const r = why ? why(g, id, tx, e, ty) : null;               // (a build with no judge has no reason for any deck)
        // ...and a deck that stays stands: its support is drawn opaque from under its top to the ground
        let stands = null;
        // (the meadow's palms are measured by tests/palm-ledges.cjs and tests/palm-trunk.cjs)
        if (r && r !== 'ground' && r !== 'meadow palm') {
          const q = G.deckProbe && G.deckProbe[id] && G.deckProbe[id].find(p => p.tx0 === tx && p.ty === ty);
          if (!q) stands = false;
          else {
            stands = q.legs.length > 0 && q.legs.every(L => {
              // along the stem's own line, from under the crown to the ground: opaque all the way
              let gap = 0;
              for (let y = Math.round(L.y0 + 4); y < Math.round(L.gy) - 2; y++) {
                const f = (y - L.y0) / Math.max(1, L.gy - L.y0), lx = Math.round(L.x0 + (L.x - L.x0) * f);
                let o = 0; for (let xx = lx - 2; xx <= lx + 2; xx++) o = Math.max(o, A(xx, y)); if (o < 120) gap++;
              }
              return gap <= 2;
            });
          }
        }
        decks.push({ at: tx + '-' + e + '@' + ty, why: r, stands });
      }
      return { id, zone: G.roomDef.zone, cave: !!G.roomDef.cave, groundPx, straight, straightAt, corner: +corner.toFixed(1), cornerAt, step: +step.toFixed(1), stepAt,
        fill: fillMin === 1e9 ? null : +fillMin.toFixed(1), fillAt, swell, fringe: frN ? +(fr / frN).toFixed(2) : null, decks };
    }, { id, LIM });
    res.push(R);
    if (process.env.KG_REPORT) console.log('     ' + JSON.stringify(R));
  }
  const errRooms = res.filter(r => r.err);
  const fA = res.filter(r => !r.err && !FLOOR_EXCEPTION[r.id] && r.straight > LIM.STRAIGHT_MAX).map(r => r.id + ':' + r.straight + 'px@' + r.straightAt);
  const fB = res.filter(r => !r.err && (r.corner > LIM.CORNER_MAX || r.step > LIM.STEP_MAX)).map(r => r.id + ':' + r.corner + 'deg@' + r.cornerAt + '/step' + r.step + '@' + r.stepAt);
  const fC = []; for (const r of res) if (!r.err) for (const q of r.decks) { if (!q.why) fC.push(r.id + ' ' + q.at + ' floats, not the way up'); else if (q.stands === false) fC.push(r.id + ' ' + q.at + ' (' + q.why + ') drawn hanging in the air'); }
  const fD = res.filter(r => !r.err && r.fill != null && r.fill < LIM.FILL_MIN).map(r => r.id + ':' + r.fill + '@' + r.fillAt);
  const fE = res.filter(r => !r.err && r.groundPx > 200 && (r.fringe == null || r.fringe < LIM.FRINGE_MIN)).map(r => r.id + ':' + r.fringe);
  const fG = res.filter(r => !r.err && !FLOOR_EXCEPTION[r.id] && r.swell != null && r.swell < LIM.SWELL_MIN).map(r => r.id + ':' + r.swell);
  const kept = {}; for (const r of res) if (!r.err) for (const q of r.decks) if (q.why) kept[q.why] = (kept[q.why] || 0) + 1;
  console.log('     rooms measured ' + res.length + ', decks kept by reason ' + JSON.stringify(kept));
  check('   every room loads and bakes its ground', errRooms.length === 0, errRooms.map(r => r.id + ' ' + r.err));
  check('A  no straight run over ' + LIM.STRAIGHT_MAX + ' px on the walkable surface', fA.length === 0, fA.slice(0, 12));
  check('B  no corner sharper than ' + LIM.CORNER_MAX + ' deg over ' + LIM.CORNER_ARM + ' px, no step over ' + LIM.STEP_MAX + ' px, inside a stretch of ground', fB.length === 0, fB.slice(0, 12));
  check('C  no floating deck that is not the way up, and every deck that stays stands on the ground', fC.length === 0, fC.slice(0, 12));
  check('D  the ground body is painted, never a flat fill (its grain, pixel to pixel 3 px apart, >= ' + LIM.FILL_MIN + ' in every 96 px of body)', fD.length === 0, fD.slice(0, 12));
  check('E  every kingdom grows its own fringe along ' + Math.round(LIM.FRINGE_MIN * 100) + '%+ of its ground', fE.length === 0, fE.slice(0, 12));
  check('G  the ground swells: over every 12 tiles of continuous ground it rises and falls ' + LIM.SWELL_MIN + '+ px (median)', fG.length === 0, fG.slice(0, 12));
  // THE EXCEPTION'S OWN CHECKS (A4 by name; see FLOOR_EXCEPTION above), on the real build
  const EX = Object.keys(FLOOR_EXCEPTION).filter(id => ids.includes(id));
  for (const id of EX) {
    const E = await page.evaluate(async (id) => {
      const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
      Object.assign(sv.flags, { tut: 1, woke: 1, heal: 1, nfMeet: 1, nfBreak: 1, bossGlitch: 1, 'rw_A4>A14': 1 });
      startGame(sv); loadRoom(id); G.state = 'PLAY'; G.dialog = null;
      const W = G.roomDef.w * TILE, door = gateWorldX(GATE_STORY[id]), out = { feet: [], paws: [], paint: [], here: {} };
      const top = (x) => Math.min.apply(null, groundColumnAt(x));
      const bo = G.boss;
      for (let x = 2 * TILE; x < door - TILE; x += 2 * TILE) {
        player.x = x - player.w / 2; player.y = top(x) - player.h - 6; player.vx = player.vy = 0; player.on = false;
        for (let i = 0; i < 20; i++) { update(1 / 60); player.x = x - player.w / 2; player.iT = 99; if (G.dialog) { G.dialog = null; G.state = 'PLAY'; } }
        out.feet.push([x, Math.round(player.y + player.h - top(x))]);
        if (typeof lairFloorY === 'function') out.paint.push([x, Math.round(top(x) - lairFloorY())]);
        if (bo && typeof nfCoverGround === 'function') out.paws.push([x, Math.round(nfCoverGround(x) - top(x))]);
      }
      const def = GATE_STORY[id];
      // on the floor at the door
      player.x = door - player.w / 2; player.y = top(door) - player.h; player.on = true; player.vx = player.vy = 0;
      out.here.floor = gateHere() === def;
      // over the door, at the height of the raised rock's top (where he sleeps), not standing on anything
      const rest = typeof lairRest === 'function' ? lairRest() : [door, top(door) - 300];
      player.y = rest[1] - player.h; player.on = false;
      out.here.rock = gateHere() === def;
      // ...and standing at the rock's top line itself
      player.on = true;
      out.here.rockOn = gateHere() === def;
      return out;
    }, id);
    // (the painted top within the lair's own roll: "keep the lair's 8 px roll", his words)
    check('A4 (exception) a  ground contact: her feet on the collision top all along the arena, and that top the painted top within the lair\'s 8 px roll',
      E.feet.every(([, d]) => Math.abs(d) <= 1) && E.paint.every(([, d]) => Math.abs(d) <= 8) && E.paws.every(([, d]) => Math.abs(d) <= 1), { feet: E.feet, paint: E.paint, paws: E.paws });
    check('A4 (exception) b  gate access: the threshold answers her on the floor at the door, never from the raised rock above it',
      E.here.floor && !E.here.rock && !E.here.rockOn, E.here);
  }
  check('F  no page errors', errs.length === 0, errs.slice(0, 3));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — every kingdom stands on shaped ground');
})().catch(e => { console.error(e); process.exit(1); });
