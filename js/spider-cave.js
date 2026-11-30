// ===========================================================================
// THE SPIDER CAVE'S LOOK (owner, 2026-11-29): "Think Lord of the Rings, Shelob's spider cave with
// spiders. It should be gloomy, full of threads, background with faded spider moving, sliding down
// or up or whatever ... Make sure the webs are well made."
//
// The rooms say how deep in the silk they are: `silk` 0..1 on a room (js/hum-world.js — the cave
// mouth F4 0.55, the cave FS1-FS3 1, the widow's hall F5 0.8). This file only paints; nothing
// here touches a fight, a wall or a body.
//
//   THE GRADE: the hive's warm wax light gives way to a colder, darker one (ZONE_LIGHT, the
//     zone's palette, its rock and its terrain edges are swapped for the room as it loads, mixed
//     by `silk`), and the rock loses the hive's amber.
//   THE DEPTHS (the backdrop, drawn in the far planes, parallaxed): pillars and teeth of rock going
//     back into the dark, and hung between them the cave's OLD SILK — sheets of web slung like
//     hammocks, funnel webs running into black holes, torn wheels, curtains of drapes, and the
//     wrapped bodies of what was caught, hanging. All of it baked once.
//   THE FADED SPIDERS: far back, dim and grey and small, spiders live in it — sliding down their
//     threads and climbing them again, pausing, crossing the far webs. Never interactive, never
//     bright, nothing round them, behind the cold haze.
//   THE ROOF'S SILK, in the play plane behind the bodies: tufts and drapes and the odd wrapped
//     cocoon hanging from the rock over her, swaying.
//   THE FOREGROUND CURTAINS: a few hanks of thread hang into the top of the picture in front of
//     everything, nearer than she is (parallax 1.3), swaying — high, sparse and faint, so they
//     never hide the fight.
//
// Hooked by wrapping (the Hum's way): loadRoom (the grade, before the tiles are baked), rockTex,
// drawMachineBG (zone F's backdrop), drawGlimpse (the roof's silk), drawParryTells (the
// curtains), drawScreenLift (THE DARK: the brightness lift is cut to HSC_LIFT of itself here —
// Shelob's lair is dark, not grey). THE ART: generated plates (Higgsfield GPT Image 2.6, masters in
// assets/source/logbook/cave/, derived by tools/spidercave-art.cjs, MEDIA keys `hsc_*`) paint the
// depths, the middle plane, the old silk, the roof's drapes, the curtains and the far spiders;
// the code-drawn stand-in draws only until they land. Globals are `hsc`/`HSC_`.
// ===========================================================================
// THE COLOUR IS THE ART'S (owner, 2026-11-30, on a phone: "color saturation and contrast is
// horrible !!!!"). The cave set was painted a cold, saturated teal over deep blacks; the game had
// it reaching the screen as a flat purple-grey with lifted blacks, through FIVE stages that each
// took a little: a grey-violet zone light (wash [70,82,106] at 0.42, multiplied over everything),
// the procedural backdrop's far-plane grade (80% of the chroma pulled out, a haze laid over it —
// written for code-drawn skylines, run over a painting), a grey palette for the rock and its
// crest, a black-and-violet veil drawn over the depths, and the brightness lift screened over
// the finished frame. Each stage is now the cave's own: the light is the art's teal and gentle,
// the painting is not graded again (hscPlanePass), the rock is dark teal stone with a pale
// silk-grey crest, the veil is thin and teal-black, and the lift is cut to a tenth here.
// tests/grade.cjs measures the frame against floors set from this.
const HSC_LIFT = 0.1;
const HSC_PAL = { sky: ['#020708', '#05151a'], far: '#081c20', mid: '#0b2428', solid: '#0d2527', dark: '#030b0c',
  edge: '#8fc9c1', spike: '#cfe9e4', glow: '#3fb3ab', acc2: '#a6d8d0' };
const HSC_LIGHT = { wash: [52, 150, 152], k: 0.26, from: 0.15 };
const HSC_THEME = { rough: 10, lip: 4, skirt: 22, crack: 0.34, edge: 'none', hang: 'frost' };
const HSC = { base: null, k: -1, art: null, rock: null, rockBase: null, mix: {} };
function hscSilk(def) { const d = def || G.roomDef; return d && d.zone === 'F' && !(typeof isHero === 'function' && isHero()) ? (d.silk || 0) : 0; }
function hscHex(h) { const p = parseInt(h.slice(1), 16); return [(p >> 16) & 255, (p >> 8) & 255, p & 255]; }
function hscMixHex(a, b, k) { const A = hscHex(a), B = hscHex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); }
function hscPalFor(k) {
  const key = k.toFixed(2);
  if (HSC.mix[key]) return HSC.mix[key];
  const P = {}, B = HSC.base.pal;
  for (const f in B) P[f] = Array.isArray(B[f]) ? B[f].map((v, i) => hscMixHex(v, HSC_PAL[f][i], k)) : hscMixHex(B[f], HSC_PAL[f], k);
  const L = HSC.base.light;
  const light = { wash: L.wash.map((v, i) => Math.round(v + (HSC_LIGHT.wash[i] - v) * k)), k: L.k + (HSC_LIGHT.k - L.k) * k, from: L.from + (HSC_LIGHT.from - L.from) * k };
  return (HSC.mix[key] = { pal: P, light });
}
// THE GRADE, set as the room loads (before its tiles are baked)
function hscApply(def) {
  if (!HSC.base) HSC.base = { pal: PAL_ROBO.F, light: ZONE_LIGHT.F, theme: TERRAIN_THEME.F, fringe: FRINGE_KIND.F };
  const k = hscGradeK(def);
  if (k === HSC.k) return;
  hscSetK(k);
}
// THE GRADE IS THE CAVE'S OR THE HIVE'S, NEVER HALF OF EACH: a palette mixed halfway from the hive's
// amber to the cave's teal is grey (F4 measured 0.05 saturation where the hive's halls hold 0.2). A
// room deep in the silk (0.75 and over: FS1-FS3, the widow's hall) wears the cave's; the mouth F4
// keeps the hive's stone, and only its backdrop and its light turn cold as she walks in (hscBGk).
function hscGradeK(def) { return def && def.zone === 'F' && (def.silk || 0) >= 0.75 ? 1 : 0; }
function hscSetK(k) {
  HSC.k = k;
  const M = k > 0 ? hscPalFor(k) : { pal: HSC.base.pal, light: HSC.base.light };
  PAL_ROBO.F = M.pal;
  if (typeof PAL !== 'undefined' && PAL && PAL !== PAL_ROBO && PAL.F) PAL.F = M.pal;
  ZONE_LIGHT.F = M.light;
  TERRAIN_THEME.F = k >= 0.75 ? HSC_THEME : HSC.base.theme;
  FRINGE_KIND.F = k >= 0.75 ? 'silk' : HSC.base.fringe;
}
// THE CAVE'S STONE IS BAKED IN THE CAVE'S OWN CLOTHES. The tile bake runs as steps (game.js
// tileBakeSteps), and a NEIGHBOUR is baked ahead while she is still in the room before it — so FS1's
// stone was being laid in F4's half-hive palette, under F4's light. Every step of a bake now runs with
// its own room's grade, and in the cave without the two lifts the bake gives every other room's
// terrain (the gamma that raises its darks, the screen of the zone's light over it): there the
// stone is the dark the painted depths are seen past, not a grey band in front of them.
const HSC_STONE = { wash: [10, 40, 40] };
function hscBakeSteps(inner) {
  return function* (P) {
    const def = G.roomDef, k = !(typeof isHero === 'function' && isHero()) ? hscGradeK(def) : 0;
    if (!def || def.zone !== 'F' || !HSC.base) { yield* inner(P); return; }
    const Pk = k > 0 ? hscPalFor(k).pal : HSC.base.pal;
    const it = inner(P && P === PAL.F ? Pk : P);
    for (;;) {
      const k0 = HSC.k, g0 = TERRAIN_GAMMA, L0 = ZONE_LIGHT.F;
      hscSetK(k);
      if (k >= 0.75) { TERRAIN_GAMMA = 1; ZONE_LIGHT.F = Object.assign({}, ZONE_LIGHT.F, HSC_STONE); }
      let r;
      try { r = it.next(); } finally { ZONE_LIGHT.F = L0; hscSetK(k0); ZONE_LIGHT.F = L0; TERRAIN_GAMMA = g0; }
      if (r.done) return r.value;
      yield r.value;
    }
  };
}
// the cave's rock: the zone's slab, its amber taken out and graded cold and dark
function hscRockOf(base) {
  if (HSC.rock && HSC.rockBase === base) return HSC.rock;
  const cv = document.createElement('canvas'); cv.width = base.width; cv.height = base.height;
  const x = cv.getContext('2d');
  x.drawImage(base, 0, 0);
  // (the hive's amber taken out, then the stone stained the cave's own dark teal — not grey, and
  // darker than the painted depths behind it so she and the spiders stand on it, in front of them)
  x.globalCompositeOperation = 'saturation'; x.fillStyle = '#808080'; x.fillRect(0, 0, cv.width, cv.height);
  x.globalCompositeOperation = 'multiply'; x.fillStyle = '#367a77'; x.fillRect(0, 0, cv.width, cv.height);
  x.globalCompositeOperation = 'source-over'; x.fillStyle = 'rgba(0,5,6,0.32)'; x.fillRect(0, 0, cv.width, cv.height);
  // old silk matted into the rock's hollows: faint pale smears, wrapped on both axes so the slab joins itself
  const W = cv.width, H = cv.height, R = webRand(911);
  x.strokeStyle = 'rgba(190,198,212,0.07)'; x.lineWidth = 0.7;
  for (let i = 0; i < 40; i++) {
    const x0 = R() * W, y0 = R() * H, a = R() * Math.PI, L = 10 + R() * 26;
    for (const ox of [-W, 0, W]) for (const oy of [-H, 0, H]) { x.beginPath(); x.moveTo(x0 + ox, y0 + oy); x.quadraticCurveTo(x0 + ox + Math.cos(a) * L * 0.5, y0 + oy + Math.sin(a) * L * 0.5 + 3, x0 + ox + Math.cos(a) * L, y0 + oy + Math.sin(a) * L); x.stroke(); }
  }
  cv._src = base._src; cv._final = base._final; cv._img = base._img;
  HSC.rock = cv; HSC.rockBase = base;
  return cv;
}

// ---- THE BAKES (once) ------------------------------------------------------------
function hscCanvas(w, h) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return [cv, cv.getContext('2d')]; }
// a column of rock from roof to floor, waisted, with a ragged edge; or a tooth from above / below
function hscRockShape(x, cx, w, top, bot, R, tone) {
  const n = 16, L = [], Rr = [];
  for (let i = 0; i <= n; i++) {
    const v = i / n, y = top + (bot - top) * v;
    const waist = 1 - 0.38 * Math.sin(v * Math.PI) + 0.12 * Math.sin(v * 9 + R() * 2);
    L.push([cx - w * 0.5 * waist - R() * 6, y]); Rr.push([cx + w * 0.5 * waist + R() * 6, y]);
  }
  const g = x.createLinearGradient(cx - w, 0, cx + w, 0);
  g.addColorStop(0, tone[0]); g.addColorStop(0.55, tone[1]); g.addColorStop(1, tone[2]);
  x.fillStyle = g; x.beginPath(); x.moveTo(L[0][0], L[0][1]);
  for (const p of L) x.lineTo(p[0], p[1]);
  for (let i = Rr.length - 1; i >= 0; i--) x.lineTo(Rr[i][0], Rr[i][1]);
  x.closePath(); x.fill();
}
function hscTooth(x, cx, w, y0, len, dir, R, col) {
  x.fillStyle = col; x.beginPath(); x.moveTo(cx - w / 2, y0);
  const k = 5;
  for (let i = 1; i <= k; i++) { const v = i / k; x.lineTo(cx - w / 2 * (1 - v) + (R() - 0.5) * 4, y0 + dir * len * v); }
  for (let i = k - 1; i >= 0; i--) { const v = i / k; x.lineTo(cx + w / 2 * (1 - v) + (R() - 0.5) * 4, y0 + dir * len * v); }
  x.closePath(); x.fill();
}
// A TANGLE OF OLD SILK slung between two holds: not a bowl of parallel strands but a mat of fine
// threads at every angle, thickest along its sag, frayed at its edges, its strands hanging off it
// in tatters, and a faint film where it is thick
function hscSheet(x, ax, ay, bx, by, depth, a, seed) {
  const R = webRand(seed), L = Math.hypot(bx - ax, by - ay);
  const at = (u) => [ax + (bx - ax) * u, ay + (by - ay) * u + depth * 4 * u * (1 - u)];
  // the film
  x.fillStyle = 'rgba(' + WEB_SILK.body + ',' + (a * 0.06).toFixed(3) + ')';
  x.beginPath(); x.moveTo(ax, ay);
  for (let k = 0; k <= 16; k++) { const u = k / 16, p = at(u); x.lineTo(p[0], p[1] - 10 * Math.sin(u * Math.PI) - R() * 6); }
  for (let k = 16; k >= 0; k--) { const u = k / 16, p = at(u); x.lineTo(p[0], p[1] + 8 * Math.sin(u * Math.PI) + R() * 10); }
  x.closePath(); x.fill();
  // the tangle: strands between two points of the sag, at any angle
  const n = Math.round(L / 6);
  for (let i = 0; i < n; i++) {
    const u0 = R(), u1 = clamp(u0 + (R() - 0.5) * 0.5, 0, 1), p0 = at(u0), p1 = at(u1);
    const j0 = (R() - 0.5) * 22 * Math.sin(u0 * Math.PI), j1 = (R() - 0.5) * 22 * Math.sin(u1 * Math.PI);
    webDrawPts(x, webSilkPts(p0[0], p0[1] + j0, p1[0], p1[1] + j1, 2 + R() * 6, 0, 0, i), a * (0.25 + 0.45 * R()), { w: 0.45, sheen: 0, dew: R() < 0.12 ? 1 : 0, seed: i });
  }
  // tatters hanging off it
  for (let i = 0; i < 9; i++) {
    const u = 0.1 + R() * 0.8, p = at(u), len = 14 + R() * 60;
    webDrawPts(x, webSilkPts(p[0], p[1], p[0] + (R() - 0.5) * 16, p[1] + len, 0, 0, 0, i + 60), a * (0.25 + 0.3 * R()), { w: 0.45, sheen: 0, dew: R() < 0.3 ? 1 : 0, seed: i + 60 });
  }
  // and the guys up to the rock
  for (const [px, py] of [[ax, ay], [bx, by]]) for (let k = 0; k < 3; k++) webDrawPts(x, webSilkPts(px, py, px + (R() - 0.5) * 110, py - 50 - R() * 130, 3, 0, 0, k), a * 0.4, { w: 0.45, sheen: 0, dew: 0 });
}
// A FUNNEL WEB: a sheet sloping down into a dark tube in the rock, its threads drawn into the mouth
function hscFunnel(x, cx, cy, r, a, seed) {
  const R = webRand(seed);
  const g = x.createRadialGradient(cx, cy, 1, cx, cy, r * 0.28);
  g.addColorStop(0, 'rgba(0,0,0,0.9)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.beginPath(); x.ellipse(cx, cy, r * 0.3, r * 0.22, 0, 0, 7); x.fill();
  // the mat round the mouth: a tangle thickest near the tube
  for (let i = 0; i < 46; i++) {
    const a0 = R() * Math.PI * 2, r0 = r * (0.12 + R() * 0.25), a1 = a0 + (R() - 0.5) * 1.6, r1 = r * (0.3 + R() * 0.7);
    webDrawPts(x, webSilkPts(cx + Math.cos(a0) * r0, cy + Math.sin(a0) * r0 * 0.5, cx + Math.cos(a1) * r1, cy + Math.sin(a1) * r1 * 0.5 + r1 * 0.15, 3, 0, 0, i), a * (0.2 + 0.4 * R()), { w: 0.45, sheen: 0, dew: R() < 0.1 ? 1 : 0, seed: i });
  }
}
// A DRAPE: silk hanging from the rock in ropes and swags — strands that clump into a few
// twisted hanks, swags slung between them, the ends frayed
function hscDrape(x, x0, y0, w, len, a, seed) {
  const R = webRand(seed), hanks = 2 + Math.floor(R() * 3);
  const feet = [];
  for (let h = 0; h < hanks; h++) {
    const hx = x0 + (h + 0.5) / hanks * w + (R() - 0.5) * w * 0.2, L = len * (0.5 + R() * 0.5), sway = (R() - 0.5) * 18;
    feet.push([hx + sway, y0 + L]);
    // a hank: a few fibres from a spread at the rock, gathering, then fraying at its end
    const n = 4 + Math.floor(R() * 4);
    for (let i = 0; i < n; i++) {
      const top = hx + (R() - 0.5) * w / hanks * 0.9, mid = [hx + sway * 0.5 + (R() - 0.5) * 3, y0 + L * 0.55];
      const end = [hx + sway + (R() - 0.5) * 10, y0 + L * (0.8 + R() * 0.25)];
      const p1 = webSilkPts(top, y0, mid[0], mid[1], 0, 0, 0, i), p2 = webSilkPts(mid[0], mid[1], end[0], end[1], 0, 0, 0, i + 9);
      webDrawPts(x, p1.concat(p2.slice(1)), a * (0.3 + 0.4 * R()), { w: 0.5, sheen: 0, dew: R() < 0.25 ? 1 : 0, seed: i });
    }
  }
  // swags between the hanks
  for (let h = 0; h + 1 < feet.length; h++) {
    for (let k = 0; k < 3; k++) {
      const ya = y0 + (feet[h][1] - y0) * (0.25 + R() * 0.4), yb = y0 + (feet[h + 1][1] - y0) * (0.25 + R() * 0.4);
      const xa = lerp(x0 + (h + 0.5) / hanks * w, feet[h][0], (ya - y0) / (feet[h][1] - y0)), xb = lerp(x0 + (h + 1.5) / hanks * w, feet[h + 1][0], (yb - y0) / (feet[h + 1][1] - y0));
      webDrawPts(x, webSilkPts(xa, ya, xb, yb, 10 + R() * 18, 0, 0, k + 30), a * (0.25 + 0.3 * R()), { w: 0.45, sheen: 0, dew: R() < 0.3 ? 1 : 0, seed: k + 30 });
    }
  }
}
// A COCOON: what was caught, wrapped round and round, hanging on its line (a lumpy body, the
// wrapping at a slant, loose turns trailing)
function hscCocoon(x, cx, top, y, len, wid, a, seed) {
  const R = webRand(seed), tilt = (R() - 0.5) * 0.25;
  webDrawPts(x, webSilkPts(cx, top, cx + (R() - 0.5) * 4, y - len * 0.5, 0, 0, 0, seed), a, { w: 0.55, sheen: 0, dew: 0 });
  x.save(); x.translate(cx, y); x.rotate(tilt);
  const g = x.createLinearGradient(-wid, 0, wid, 0);
  g.addColorStop(0, 'rgba(58,62,70,' + a.toFixed(3) + ')'); g.addColorStop(0.4, 'rgba(120,126,138,' + a.toFixed(3) + ')'); g.addColorStop(1, 'rgba(40,43,50,' + a.toFixed(3) + ')');
  x.fillStyle = g; x.beginPath();
  // a lumpy body: what is inside shows through the wrapping
  for (let k = 0; k <= 24; k++) { const t = k / 24 * Math.PI * 2, rr = 1 + 0.12 * Math.sin(t * 3 + seed) + 0.06 * Math.sin(t * 7); const px = Math.cos(t) * wid * rr * (0.85 + 0.15 * Math.sin(t)), py = Math.sin(t) * len * 0.5 * rr; k ? x.lineTo(px, py) : x.moveTo(px, py); }
  x.closePath(); x.fill();
  x.strokeStyle = 'rgba(' + WEB_SILK.fibre + ',' + (a * 0.35).toFixed(3) + ')'; x.lineWidth = 0.5;
  for (let i = 0; i < 14; i++) { const v = -0.46 + i * 0.066; x.beginPath(); x.ellipse(0, v * len, wid * Math.sqrt(Math.max(0, 1 - (v * 2) ** 2)) * 1.02, 1.6, 0.35 * (i % 2 ? 1 : -1) + (R() - 0.5) * 0.2, 0, Math.PI); x.stroke(); }
  x.restore();
  for (let i = 0; i < 3; i++) webDrawPts(x, webSilkPts(cx + (R() - 0.5) * wid, y + len * (R() - 0.2) * 0.5, cx + (R() - 0.5) * wid * 3, y + len * 0.5 + R() * 20, 3, 0, 0, i), a * 0.35, { w: 0.4, sheen: 0, dew: 0 });
}
// the far planes are soft: what is far away is out of focus (where the canvas can blur)
function hscSoft(x, px) { try { x.filter = 'blur(' + px + 'px)'; } catch (e) {} }
function hscArt() {
  if (HSC.art) return HSC.art;
  const A = {};
  // THE DEPTHS: the far rock, columns and teeth going back into the dark
  {
    const W = 1500, H = 540, [cv, x] = hscCanvas(W, H), R = webRand(301);
    hscSoft(x, 2);
    for (let i = 0; i < 9; i++) {
      const cx = 60 + i * 168 + (R() - 0.5) * 60, w = 50 + R() * 70;
      if (R() < 0.6) hscRockShape(x, cx, w, -10, H + 10, R, ['#10151c', '#19202a', '#0d1116']);
      else { hscTooth(x, cx, w * 0.8, -4, 140 + R() * 160, 1, R, '#141a22'); hscTooth(x, cx + 30, w * 0.7, H + 4, 90 + R() * 120, -1, R, '#12171e'); }
    }
    for (let i = 0; i < 26; i++) hscTooth(x, R() * W, 14 + R() * 26, -4, 30 + R() * 90, 1, R, '#11161c');
    A.rock = cv;
  }
  // THE OLD SILK of the far planes: tangles slung between the columns, funnels into the rock,
  // torn wheels, drapes, and the caught, wrapped and hanging
  {
    const W = 1600, H = 540, [cv, x] = hscCanvas(W, H), R = webRand(331);
    hscSoft(x, 1.1);
    for (let i = 0; i < 6; i++) {
      const ax = 40 + i * 270 + R() * 40, bx = ax + 150 + R() * 110, ay = 100 + R() * 260;
      hscSheet(x, ax, ay, bx, ay + (R() - 0.5) * 70, 30 + R() * 40, 0.8, 400 + i);
    }
    for (let i = 0; i < 3; i++) hscFunnel(x, 260 + i * 520 + R() * 80, 330 + R() * 140, 80 + R() * 40, 0.8, 500 + i);
    for (let i = 0; i < 4; i++) webOrbDraw(x, { hx: 300 + i * 380 + R() * 90, hy: 150 + R() * 200, rx: 36 + R() * 22, ry: 52 + R() * 28, seed: 600 + i }, 0, 0.45, { torn: 0.4, dew: 0, w: 0.7, radials: 17, rings: 11 });
    for (let i = 0; i < 6; i++) hscDrape(x, R() * W, -4, 40 + R() * 70, 120 + R() * 190, 0.75, 700 + i);
    for (let i = 0; i < 5; i++) { const cx = 80 + R() * (W - 160); hscCocoon(x, cx, 0, 90 + R() * 200, 26 + R() * 18, 7 + R() * 5, 0.5, 800 + i); }
    A.webs = cv;
  }
  // THE NEARER DRAPES (mid plane): bigger, a little sharper
  {
    const W = 1300, H = 540, [cv, x] = hscCanvas(W, H), R = webRand(351);
    hscSoft(x, 0.6);
    for (let i = 0; i < 4; i++) hscDrape(x, 60 + i * 320 + R() * 60, -6, 60 + R() * 80, 150 + R() * 160, 0.85, 900 + i);
    for (let i = 0; i < 3; i++) { const cx = 140 + i * 420 + R() * 120; hscCocoon(x, cx, -4, 130 + R() * 120, 38 + R() * 16, 10 + R() * 5, 0.65, 950 + i); }
    hscSheet(x, 420, 70, 760, 96, 50, 0.6, 980);
    A.drapes = cv;
  }
  // THE ROOF'S TUFTS AND DRAPES for the play plane (a few variants, small)
  A.tufts = [];
  for (let v = 0; v < 4; v++) {
    const [cv, x] = hscCanvas(90, 120), R = webRand(1001 + v);
    if (v === 3) hscCocoon(x, 45, 0, 64, 40, 11, 0.75, 1100);
    else { hscDrape(x, 10, 0, 50 + v * 10, 50 + v * 25 + R() * 20, 0.7, 1010 + v); }
    A.tufts.push(cv);
  }
  HSC.art = A;
  return A;
}
// THE GENERATED ART (Higgsfield GPT Image 2.6, assets/source/logbook/cave/, derived by
// tools/spidercave-art.cjs into assets/backgrounds/cave/, MEDIA keys `hsc_*` in js/media.js).
// Asking for one is what fetches it, and only the cave asks. Until a plate lands the code-drawn
// stand-in below draws in its place.
function hscImg(k) {
  if (typeof MEDIA_IMG === 'undefined') return null;
  const im = MEDIA_IMG['hsc_' + k]; return im && im.naturalWidth ? im : null;
}
// a far body is out of focus and in the cold: a greyed, darkened, softened copy, made once
const HSC_TINT = {};
function hscTinted(k, f) {
  const key = k + '|' + f;
  if (HSC_TINT[key]) return HSC_TINT[key];
  const im = hscImg(k); if (!im) return null;
  const [cv, x] = hscCanvas(im.naturalWidth, im.naturalHeight);
  try { x.filter = f; } catch (e) {}
  x.drawImage(im, 0, 0);
  return (HSC_TINT[key] = cv);
}
// A BAND: a plate laid across the frame at a parallax, every other copy mirrored so its ends always
// meet themselves and the repeat is never read
function hscBand(img, par, px, y, h, alpha) {
  const w = img.width * h / img.height, span = 2 * w;
  const off = ((px * par) % span + span) % span;
  c.globalAlpha = alpha;
  for (let i = -1; i < 4; i++) {
    const x0 = i * w - off; if (x0 > 960 || x0 + w < 0) continue;
    const odd = ((i % 2) + 2) % 2;
    if (odd) { c.save(); c.translate(x0 + w, y); c.scale(-1, 1); c.drawImage(img, 0, 0, w, h); c.restore(); }
    else c.drawImage(img, x0, y, w, h);
  }
  c.globalAlpha = 1;
}
// THE OLD SILK of the far plane, placed by hand along a long span (each piece its own size, side,
// height and strength: no two neighbours alike, and the span far longer than a screen)
const HSC_SILK = [
  ['sheet_a', 40, 150, 0.5, 0.42, 0], ['funnel_a', 430, 250, 0.42, 0.34, 0], ['drape_a', 760, -14, 0.36, 0.5, 0],
  ['sheet_b', 1100, 210, 0.44, 0.38, 1], ['orb', 1520, 90, 0.2, 0.3, 0], ['funnel_b', 1760, 230, 0.4, 0.32, 1],
  ['drape_b', 2130, -10, 0.34, 0.46, 1], ['sheet_a', 2500, 120, 0.38, 0.36, 1], ['orb', 2840, 170, 0.16, 0.26, 1],
  ['funnel_a', 3060, 300, 0.36, 0.3, 1], ['sheet_b', 3380, 90, 0.36, 0.4, 0],
];
const HSC_SILK_SPAN = 3700;
function hscSilkFar(px, k) {
  const off = ((px * 0.07) % HSC_SILK_SPAN + HSC_SILK_SPAN) % HSC_SILK_SPAN;
  for (const [key, x, y, s, a, flip] of HSC_SILK) {
    const im = hscImg(key); if (!im) continue;
    const w = im.width * s, h = im.height * s;
    for (const wrap of [0, HSC_SILK_SPAN]) {
      const sx = x - off + wrap - 200; if (sx > 980 || sx + w < -20) continue;
      c.globalAlpha = a * k;
      if (flip) { c.save(); c.translate(sx + w, y); c.scale(-1, 1); c.drawImage(im, 0, 0, w, h); c.restore(); }
      else c.drawImage(im, sx, y, w, h);
    }
  }
  c.globalAlpha = 1;
}

// ---- THE FADED SPIDERS of the far planes ----------------------------------------------
// each one: its plane (parallax), where it is in that plane, and what it does: a slide down its
// thread and the climb back with long pauses, or a walk across a far strand. All of it a pure
// function of the clock: nothing to step, nothing to save.
const HSC_FAR = [
  { par: 0.05, x: 120, s: 0.42, kind: 'hang', top: 40, lo: 210, hi: 70, T: 19, ph: 0.1 },
  { par: 0.05, x: 690, s: 0.38, kind: 'hang', top: 20, lo: 300, hi: 110, T: 23, ph: 0.55 },
  { par: 0.05, x: 1180, s: 0.4, kind: 'walk', y: 190, xa: 1040, xb: 1330, T: 26, ph: 0.3 },
  { par: 0.09, x: 360, s: 0.55, kind: 'hang', top: 0, lo: 250, hi: 60, T: 17, ph: 0.8 },
  { par: 0.09, x: 940, s: 0.5, kind: 'hang', top: 0, lo: 330, hi: 140, T: 21, ph: 0.35 },
  { par: 0.09, x: 1420, s: 0.52, kind: 'walk', y: 140, xa: 1300, xb: 1560, T: 22, ph: 0.7 },
  { par: 0.14, x: 560, s: 0.66, kind: 'hang', top: 0, lo: 200, hi: 40, T: 15, ph: 0.2 },
  { par: 0.14, x: 1250, s: 0.6, kind: 'hang', top: 0, lo: 270, hi: 90, T: 18, ph: 0.62 },
];
const HSC_SPAN = 1600;
function hscEase(u) { return u * u * (3 - 2 * u); }
// where one far spider is at time t: { x, y, moving, v (its speed sign), line top }
function hscFarAt(F, t, px) {
  const u = ((t / F.T + F.ph) % 1 + 1) % 1;
  const off = ((F.x - px * F.par) % HSC_SPAN + HSC_SPAN) % HSC_SPAN - 120;
  if (F.kind === 'hang') {
    // down 0-0.22, pause to 0.45 (legs working), up 0.45-0.7, pause in the dark at the top
    let y, mv = 0;
    if (u < 0.22) { y = F.hi + (F.lo - F.hi) * hscEase(u / 0.22); mv = 1; }
    else if (u < 0.45) y = F.lo + Math.sin((u - 0.22) * 40) * 1.5;
    else if (u < 0.7) { y = F.lo + (F.hi - F.lo) * hscEase((u - 0.45) / 0.25); mv = -1; }
    else y = F.hi;
    return { x: off, y, mv, top: F.top, hang: 1 };
  }
  // walk: across, a stop, back
  let k, mv = 0;
  if (u < 0.35) { k = hscEase(u / 0.35); mv = 1; } else if (u < 0.5) k = 1; else if (u < 0.85) { k = 1 - hscEase((u - 0.5) / 0.35); mv = -1; } else k = 0;
  const offA = ((F.xa - px * F.par) % HSC_SPAN + HSC_SPAN) % HSC_SPAN - 120;
  return { x: offA + (F.xb - F.xa) * k, y: F.y, mv, hang: 0, xa: offA, xb: offA + (F.xb - F.xa) };
}
// a far spider: a small grey silhouette, eight legs (hung: seen from its back, legs out; walking:
// from the side, legs stepping). Dim; nothing round it.
// Baked once, softly out of focus (they are far): four frames of a spider hanging head-down on its
// line, its hind legs on the line and the rest working, and four of one walking upside down under
// a strand, its feet on it. Drawn small, grey and faint.
const HSC_FARF = { hang: null, walk: null };
function hscFarLeg(x, h, k, f, w) { x.lineWidth = w; x.beginPath(); x.moveTo(h[0], h[1]); x.quadraticCurveTo(k[0], k[1], f[0], f[1]); x.stroke(); }
function hscFarFrames() {
  if (HSC_FARF.hang) return HSC_FARF;
  const mk = () => hscCanvas(72, 72), col = '#5a6270';
  HSC_FARF.hang = []; HSC_FARF.walk = [];
  for (let fr = 0; fr < 4; fr++) {
    // HANGING: spinnerets up at the line, abdomen above, the head down
    { const [cv, x] = mk(); hscSoft(x, 0.7); x.translate(36, 36); x.fillStyle = col; x.strokeStyle = col; x.lineCap = 'round';
      const w = Math.sin(fr / 4 * Math.PI * 2);
      for (const sd of [-1, 1]) for (let j = 0; j < 4; j++) {
        const hip = [sd * 2.2, 3 + j * 1.2], up = j >= 2;
        const a = [0.55, 1.05, 2.0, 2.75][j] + (j % 2 ? 1 : -1) * w * 0.1 * sd;
        const L = [17, 14, 12, 16][j], foot = [sd * Math.sin(a) * L, 3 + Math.cos(a) * L - (up ? 2 : 0)];
        const knee = [(hip[0] + foot[0]) / 2 + sd * 4.5, (hip[1] + foot[1]) / 2 - 3.5];
        if (j === 3) { foot[0] = sd * 1.5; foot[1] = -16; knee[0] = sd * 7; knee[1] = -8; }   // the hind pair on the line
        hscFarLeg(x, hip, knee, foot, 1.3);
      }
      x.beginPath(); x.ellipse(0, -5.5, 5.2, 7, 0, 0, 7); x.fill();
      x.beginPath(); x.ellipse(0, 4.5, 3.6, 4.2, 0, 0, 7); x.fill();
      HSC_FARF.hang.push(cv); }
    // WALKING UPSIDE DOWN under a strand (the strand along y = -12 in the frame), body below it
    { const [cv, x] = mk(); hscSoft(x, 0.7); x.translate(36, 36); x.fillStyle = col; x.strokeStyle = col; x.lineCap = 'round';
      for (let j = 0; j < 4; j++) for (const g of [0, 1]) {
        const ph = fr / 4 * Math.PI * 2 + j * 1.6 + g * Math.PI, sw = Math.sin(ph) * 3.5, lift = Math.max(0, Math.cos(ph)) * 2.5;
        const hip = [3 - j * 2.2, -1], foot = [[17, 7, -6, -15][j] + sw, -12 + lift];
        const knee = [(hip[0] + foot[0]) / 2 + (j < 2 ? 2 : -2), 4 + j % 2];
        hscFarLeg(x, hip, knee, foot, g ? 1.0 : 1.3);
      }
      x.beginPath(); x.ellipse(-8, 1.5, 7, 5.2, 0.1, 0, 7); x.fill();
      x.beginPath(); x.ellipse(3, 0.5, 4.2, 3.4, 0, 0, 7); x.fill();
      HSC_FARF.walk.push(cv); }
  }
  return HSC_FARF;
}
// the far spiders, drawn from their plates when they are in (greyed, darkened, softened, and
// faint): head down sliding down its line, head up climbing it, upside down under a strand walking
// it; the code-drawn frames until then
const HSC_FAR_F = 'grayscale(0.75) brightness(0.5) contrast(0.9) blur(0.8px)';
const HSC_ART_F = 'saturate(1.3) contrast(1.2) brightness(1.32)';
function hscFarSpider(x, F, P, t, i) {
  const a = Math.min(0.8, 0.42 + F.par * 3);
  const art = P.hang ? hscTinted(P.mv < 0 ? 'sp_climb' : 'sp_hang', HSC_FAR_F) : hscTinted(i % 2 ? 'sp_crawl' : 'sp_cluster2', HSC_FAR_F);
  const FR = art ? null : hscFarFrames(), k = F.s * 1.6;
  x.save(); x.lineCap = 'round';
  if (P.hang) {
    const bob = P.mv ? Math.sin(t * 9 + i) * 0.6 : 0;
    if (art) {
      const h = 46 * F.s * 1.15, w = art.width * h / art.height;
      x.strokeStyle = 'rgba(150,160,175,' + (0.1 + F.par).toFixed(3) + ')'; x.lineWidth = 0.6;
      x.beginPath(); x.moveTo(P.x + Math.sin(t * 0.5 + i) * 1.5, P.top); x.lineTo(P.x, P.y - h * 0.45); x.stroke();
      x.globalAlpha *= a; x.translate(P.x, P.y + bob); x.rotate(Math.sin(t * 0.7 + i) * 0.05);
      x.drawImage(art, -w / 2, -h / 2, w, h);
    } else {
      x.strokeStyle = 'rgba(150,160,175,' + (0.1 + F.par).toFixed(3) + ')'; x.lineWidth = 0.6;
      x.beginPath(); x.moveTo(P.x + Math.sin(t * 0.5 + i) * 1.5, P.top); x.lineTo(P.x, P.y - 16 * k); x.stroke();
      const fr = P.mv ? Math.floor(t * 9 + i) % 4 : (Math.floor(t * 1.5 + i) % 2);
      x.globalAlpha *= a; x.drawImage(FR.hang[fr], P.x - 36 * k, P.y - 36 * k, 72 * k, 72 * k);
    }
  } else {
    // its strand, and the walk along under it
    x.strokeStyle = 'rgba(150,160,175,' + (0.08 + F.par).toFixed(3) + ')'; x.lineWidth = 0.6;
    const sag = (u) => P.y + 14 * 4 * u * (1 - u);
    x.beginPath(); x.moveTo(P.xa - 30, sag(-0.1) - 4); x.quadraticCurveTo((P.xa + P.xb) / 2, P.y + 28, P.xb + 30, sag(1.1) - 4); x.stroke();
    const u = (P.x - P.xa) / ((P.xb - P.xa) || 1), yy = sag(u), f = P.mv >= 0 ? 1 : -1;
    x.globalAlpha *= a;
    if (art) {
      const h = 26 * F.s * 1.2, w = art.width * h / art.height, step = P.mv ? Math.sin(t * 10 + i) * 0.04 : 0;
      x.translate(P.x, yy + h * 0.45); x.scale(-f, -1); x.rotate(step);            // upside down, under the strand
      x.drawImage(art, -w / 2, -h / 2, w, h);
    } else {
      const fr = P.mv ? Math.floor(t * 8 + i) % 4 : 0;
      x.translate(P.x, yy + 12 * k); x.scale(f, 1);
      x.drawImage(FR.walk[fr], -36 * k, -36 * k, 72 * k, 72 * k);
    }
  }
  x.restore();
}

// ---- THE BACKDROP -------------------------------------------------------------------
// From the generated plates: the cave's depths (a far plane that barely moves), the faded spiders
// that live in it, the old silk hung through it, the middle plane of rock and webs (mirrored band),
// the nearer spiders, the drapes along the roof; then mist and the dark at the top. Without the
// plates, the code-drawn stand-in (hscDrawBGCode).
function hscDrawBG(P, px, py, horizon, k) {
  // (the painted planes, at their own colour: a copy baked once a touch richer, since a phone screen
  // in daylight takes some back — never greyer than the painting)
  const dep = hscImg('depths') && hscTinted('depths', HSC_ART_F), mid = hscImg('mid') && hscTinted('mid', HSC_ART_F);
  if (!dep || !mid) return hscDrawBGCode(P, px, py, horizon, k);
  const t = typeof simNow === 'function' ? simNow() : performance.now() / 1000;
  c.save();
  c.fillStyle = '#000'; c.globalAlpha = k; c.fillRect(0, 0, 960, 540);
  // the depths: the whole frame and a little over, a mirrored band so its slow drift never runs out
  hscBand(dep, 0.025, px, -20 - py * 0.01, 600, k);
  // the far spiders, in the dark behind the silk
  for (let i = 0; i < HSC_FAR.length; i++) {
    const F = HSC_FAR[i]; if (F.par > 0.1) continue;
    c.globalAlpha = k; hscFarSpider(c, F, hscFarAt(F, t, px), t, i);
  }
  c.globalAlpha = 1;
  hscSilkFar(px, k * 0.7);
  // the cold, dark air between: thin, and teal-black (a black-violet veil here was half of the grey)
  c.fillStyle = 'rgba(0,6,8,' + (0.16 * k).toFixed(3) + ')'; c.fillRect(0, 0, 960, 540);
  // the middle plane: rock, teeth and the webs slung between them (its top and bottom fall away)
  hscBand(mid, 0.12, px + 300, 20 - py * 0.04, 470, k);
  for (let i = 0; i < HSC_FAR.length; i++) {
    const F = HSC_FAR[i]; if (F.par <= 0.1) continue;
    c.globalAlpha = k; hscFarSpider(c, F, hscFarAt(F, t, px), t, i);
  }
  c.globalAlpha = 1;
  const dr = hscImg('drape_b');
  if (dr) hscBand(dr, 0.2, px, -30 - py * 0.06, 230, 0.26 * k);
  // mist on the floor, the dust in the air, and the dark pressing down from the roof
  const mist = c.createLinearGradient(0, horizon - 60, 0, 540);
  mist.addColorStop(0, 'rgba(30,86,88,0)'); mist.addColorStop(1, 'rgba(30,86,88,' + (0.16 * k).toFixed(3) + ')');
  c.fillStyle = mist; c.fillRect(0, horizon - 60, 960, 540 - horizon + 60);
  for (let i = 0; i < 16; i++) {
    const mx = ((i * 113 - px * 0.1 + Math.sin(t * 0.3 + i) * 20) % 1000 + 1000) % 1000, my = ((i * 71 + t * 9) % 560) - 10;
    c.globalAlpha = 0.12 * k; c.fillStyle = '#a9d2cc'; c.fillRect(mx, 540 - my, 1.5, 1.5);
  }
  c.globalAlpha = 1;
  const top = c.createLinearGradient(0, 0, 0, 230);
  top.addColorStop(0, 'rgba(0,0,0,' + (0.66 * k).toFixed(3) + ')'); top.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = top; c.fillRect(0, 0, 960, 230);
  c.restore();
}
function hscDrawBGCode(P, px, py, horizon, k) {
  const A = hscArt(), t = typeof simNow === 'function' ? simNow() : performance.now() / 1000;
  const rep = (img, span, speed, y, alpha) => { const off = ((px * speed) % span + span) % span; c.globalAlpha = alpha; for (let i = -1; i < 2; i++) c.drawImage(img, i * span - off, y); c.globalAlpha = 1; };
  c.save();
  c.globalAlpha = k;
  const sky = c.createLinearGradient(0, 0, 0, 540);
  sky.addColorStop(0, '#020304'); sky.addColorStop(0.55, '#06080b'); sky.addColorStop(1, '#0b0e12');
  c.fillStyle = sky; c.fillRect(0, 0, 960, 540);
  c.globalAlpha = 1;
  rep(A.rock, A.rock.width, 0.04, -py * 0.02, 0.95 * k);
  rep(A.webs, A.webs.width, 0.06, -py * 0.03, 0.75 * k);
  for (let i = 0; i < HSC_FAR.length; i++) { const F = HSC_FAR[i]; c.globalAlpha = k; hscFarSpider(c, F, hscFarAt(F, t, px), t, i); }
  c.globalAlpha = 1;
  c.fillStyle = 'rgba(14,18,24,' + (0.32 * k).toFixed(3) + ')'; c.fillRect(0, 0, 960, 540);
  rep(A.drapes, A.drapes.width, 0.2, -10 - py * 0.06, 0.45 * k);
  c.restore();
}
// how much of the cave's backdrop shows where the camera is (the mouth fades it in as the roof comes down)
function hscBGk(def) {
  const k = hscSilk(def); if (!k) return 0;
  if (k >= 0.75) return 1;
  const mid = (cam.x + 480) / TILE, a = def.silkFrom || 24, b = def.silkTo || 40;
  return clamp((mid - a) / (b - a), 0, 1);
}

// ---- THE ROOF'S SILK (play plane, behind the bodies) ------------------------------------
// pieces of the drape plates (a few cut once), else the code-drawn tufts
let HSC_TUFTS = null;
function hscTufts() {
  if (HSC_TUFTS) return HSC_TUFTS;
  const a = hscImg('drape_a'), b = hscImg('drape_b'); if (!a || !b) return null;
  const out = [];
  for (const [im, x0, w] of [[a, 0.05, 0.22], [a, 0.36, 0.2], [a, 0.66, 0.25], [b, 0.12, 0.2], [b, 0.5, 0.24], [b, 0.76, 0.2]]) {
    const sw = im.width * w, sh = im.height * 0.85, [cv, x] = hscCanvas(110, Math.round(110 * sh / sw));
    x.drawImage(im, im.width * x0, 0, sw, sh, 0, 0, cv.width, cv.height);
    out.push(cv);
  }
  return (HSC_TUFTS = out);
}
function hscRoofSilk(cx) {
  const def = G.roomDef, k = hscSilk(def); if (!k || !G.grid) return;
  const art = hscTufts(), A = art ? null : hscArt(), g = G.grid, W = g[0].length, t = typeof simNow === 'function' ? simNow() : 0;
  const x0 = Math.max(1, Math.floor((cam.x + WORLD_VIEW.x) / TILE) - 3), x1 = Math.min(W - 2, Math.ceil((cam.x + WORLD_VIEW.x + WORLD_VIEW.w) / TILE) + 3);
  const from = def.silkFrom || 0;
  for (let tx = x0; tx <= x1; tx++) {
    if (tx < from) continue;
    const n = tnoise(tx, 4711); if (n > (art ? 0.5 : 0.38)) continue;
    let ry = 0; while (ry < g.length - 1 && (g[ry][tx] === '#' || g[ry][tx] === 'B')) ry++;
    if (ry < 1 || ry > g.length - 6) continue;
    const sway = Math.sin(t * 0.8 + tx) * 0.035, sc = 0.7 + tnoise(tx, 4714) * 0.6;
    cx.save(); cx.translate(tx * TILE + TILE / 2, ry * TILE - 6); cx.rotate(sway);
    if (art) {
      // never hanging into the fight: a third of the headroom at most, and never past 80 px
      const img = art[Math.floor(tnoise(tx, 4712) * art.length)];
      let fl = ry; while (fl < g.length - 1 && g[fl][tx] !== '#' && g[fl][tx] !== 'B') fl++;
      const maxH = Math.min(80, (fl - ry) * TILE * 0.33), s2 = Math.min(sc * 0.55, maxH / img.height);
      cx.globalAlpha = 0.45 + tnoise(tx, 4715) * 0.3; cx.scale(s2 * (tnoise(tx, 4716) > 0.5 ? 1 : -1) * 1.3, s2);
      cx.drawImage(img, -img.width / 2, 0);
    } else {
      const v = Math.floor(tnoise(tx, 4712) * 4), img = A.tufts[v];
      if (v === 3 && tnoise(tx, 4713) > 0.35) { cx.restore(); continue; }
      cx.globalAlpha = 0.62; cx.scale(sc, sc); cx.drawImage(img, -45, 0);
    }
    cx.restore();
  }
}

// ---- THE FOREGROUND CURTAINS (nearer than her) -------------------------------------------
// hanks of the drape plate hanging into the top of the picture, dim, swaying from the roof
const HSC_FG = [
  { x: 80, n: 6, w: 46, len: 150, s: 0.2 }, { x: 520, n: 4, w: 30, len: 110, s: 0.14 }, { x: 820, n: 7, w: 60, len: 190, s: 0.24 }, { x: 1180, n: 5, w: 40, len: 130, s: 0.17 },
];
function hscDrawFG(cx) {
  const def = G.roomDef, k = hscBGk(def); if (!(k > 0.05)) return;
  const t = typeof simNow === 'function' ? simNow() : 0, V = WORLD_VIEW, span = 1400;
  const left = cam.x + V.x, top = cam.y + V.y, art = hscTufts();
  cx.save();
  for (let i = 0; i < HSC_FG.length; i++) {
    const F = HSC_FG[i], sx = ((F.x - cam.x * 1.3) % span + span) % span - 200;
    if (sx < -160 || sx > V.w + 160) continue;
    if (art) {
      const img = art[(i * 2 + 1) % art.length], sc = F.len / img.height * 0.8;
      cx.save(); cx.translate(left + sx, top - 8);
      cx.transform(1, 0, Math.sin(t * 0.9 + i * 1.7) * 0.06, 1, 0, 0);
      cx.globalAlpha = 0.32 * k; cx.scale(sc, sc); cx.drawImage(img, -img.width / 2, 0);
      cx.restore();
      continue;
    }
    const R = webRand(1200 + i);
    for (let j = 0; j < F.n; j++) {
      const u = j / Math.max(1, F.n - 1), x0 = left + sx + (u - 0.5) * F.w, L = F.len * (0.5 + 0.5 * Math.sin(u * Math.PI)) * (0.7 + R() * 0.5);
      const sw = Math.sin(t * 0.9 + i * 1.7 + j * 0.4) * 6;
      webStrand(cx, x0, top - 4, x0 + sw + (R() - 0.5) * 8, top + L, 0, 0.1, t, 0.4 * k, { w: 0.9, seed: i * 10 + j, dew: j % 3 === 0 ? 1 : 0, sheen: j % 2 });
    }
  }
  cx.restore();
}


// ---- THE HOOKS -------------------------------------------------------------------------
(function hscHook() {
  if (typeof PAL_ROBO === 'undefined' || typeof ZONE_LIGHT === 'undefined') return;
  HSC.base = { pal: PAL_ROBO.F, light: ZONE_LIGHT.F, theme: TERRAIN_THEME.F, fringe: FRINGE_KIND.F };
  const lr = loadRoom;
  loadRoom = function (id) { try { hscApply(ROOMS[id]); } catch (e) {} return lr.apply(this, arguments); };
  if (typeof tileBakeSteps === 'function' && typeof TERRAIN_GAMMA !== 'undefined') tileBakeSteps = hscBakeSteps(tileBakeSteps);
  const rt = rockTex;
  rockTex = function (zone) {
    const r = rt.apply(this, arguments);
    if (zone === 'F' && r && hscSilk() >= 0.75) return hscRockOf(r);
    return r;
  };
  const bg = drawMachineBG;
  drawMachineBG = function (P, px, py, horizon) {
    const k = G.roomDef ? hscBGk(G.roomDef) : 0;
    if (!(k > 0)) return bg.apply(this, arguments);
    if (k < 1) bg.apply(this, arguments);
    return hscDrawBG(P, px, py, horizon, k);
  };
  // THE PAINTING IS NOT GRADED AGAIN: the far-plane pass (game.js bgPlanePass: desaturate, sit down,
  // haze, mottle) was written for the code-drawn skylines and takes 80% of a painting's colour. In
  // the cave its strength falls off by how much of the painted cave is showing (F4's mouth keeps
  // the hive's pass where the hive still shows).
  if (typeof bgPlanePass === 'function' && typeof BG_DESAT !== 'undefined') {
    const bp = bgPlanePass;
    bgPlanePass = function () {
      const k = G.roomDef && hscImg('depths') ? hscBGk(G.roomDef) : 0;
      if (!(k > 0)) return bp.apply(this, arguments);
      if (k >= 0.999) return;
      const keep = [BG_DESAT, BG_SIT, BG_HAZE];
      BG_DESAT *= 1 - k; BG_SIT *= 1 - k; BG_HAZE *= 1 - k;
      try { return bp.apply(this, arguments); } finally { [BG_DESAT, BG_SIT, BG_HAZE] = keep; }
    };
  }
  // THE MOUTH'S LIGHT TURNS COLD AS SHE WALKS IN: F4's light is mixed by how much of the cave is in view
  if (typeof lightPass === 'function') {
    const lp = lightPass;
    lightPass = function () {
      const def = G.roomDef;
      if (!def || def.zone !== 'F' || hscGradeK(def) || !hscSilk(def) || !HSC.base) return lp.apply(this, arguments);
      const m = Math.round(hscBGk(def) * 10) / 10, L0 = ZONE_LIGHT.F;
      ZONE_LIGHT.F = m > 0 ? hscPalFor(m).light : HSC.base.light;
      try { return lp.apply(this, arguments); } finally { ZONE_LIGHT.F = L0; }
    };
  }
  const dg = drawGlimpse;
  drawGlimpse = function (cx) { try { hscRoofSilk(cx); } catch (e) {} return dg.apply(this, arguments); };
  // THE DARK: in the cave the black floor the brightness setting lifts to is cut to HSC_LIFT of itself
  if (typeof drawScreenLift === 'function' && typeof BRIGHT_STEPS !== 'undefined') {
    const sl = drawScreenLift;
    drawScreenLift = function () {
      if (!(G.roomDef && hscBGk(G.roomDef) > 0)) return sl.apply(this, arguments);
      const i = brightIdx(), keep = BRIGHT_STEPS[i];
      BRIGHT_STEPS[i] = Math.round(keep * (1 - (1 - HSC_LIFT) * hscBGk(G.roomDef)));
      try { return sl.apply(this, arguments); } finally { BRIGHT_STEPS[i] = keep; }
    };
  }
  const dp = drawParryTells;
  drawParryTells = function (cx) { const r = dp.apply(this, arguments); try { hscDrawFG(cx); } catch (e) {} return r; };
  // the cave's own air under the score: an existing dark track until its own (THE SCORE NEVER DIES)
  if (typeof RECORDED_TRACKS !== 'undefined') RECORDED_TRACKS.silk = [['mus_sewer', 0.5], ['mus_swamp', 0.55]];
  if (typeof MUS_FALL !== 'undefined') MUS_FALL.silk = 'B';
})();
