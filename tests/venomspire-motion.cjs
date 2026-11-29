// VENOMSPIRE MOVES AS A SCORPION MOVES (owner, 2026-11-29: "the movement is bad. The motions are bad. You need
// to find video of a scorpion and how it walks, how it stings, how it moves its hands, how it digs into the
// ground and go down. Digging in the ground should shake the screen a little bit while producing dirt flying
// away around. So does the emerging."). What real scorpions are recorded doing, and what this holds:
//   M1 THE WALK is an alternating tetrapod (arachnids, scorpions among them: L1 R2 L3 R4 against R1 L2 R3 L4)
//      whose step RIPPLES from the hind leg forward within each set; at least four feet are always planted
//   M2 THE STING whips (Coelho et al. 2017, filmed at 500 fps: the telson travels a C or O arc forward over the
//      body, fastest at the end): its path bows up off the straight line to the point, and the last third of
//      the strike covers more ground than the first
//      — and it REACHES (owner: "the full length of the tail should reach in front of it when it's extended
//      and hit me"): struck out, the tail runs past the head, near its full length, the body barely lunging
//   M3 THE DIG: the first pairs of legs rake (Hadrurus, Pandinus filmed digging), the nose goes down, it sinks
//      front first and never rises again mid-dig, sand is thrown mostly BEHIND it, and the ground trembles —
//      a little — every frame of it
//   M4 THE EMERGENCE throws sand all round with a hard shake, and sand slides off it as it climbs out
//      (and under the sand its eye is not seen: no smoke thread rises from the ground)
//   M5 THE CLAWS at rest move each on its own beat, never the two as one machine
//   M6 no page errors
//   node tests/venomspire-motion.cjs     (needs the repo served on :8220)
const { chromium } = require('playwright');
const { SETUP, HUM_ROOM, HUM_FLAGS, HUM_ABIL } = require('./gauntlet/hum-arenas.cjs');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── venomspire-motion — the scorpion walks, stings, grips, digs and surfaces as a scorpion does');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  await page.evaluate(SETUP);
  await page.evaluate(({ ROOM, FLAGS, ABIL }) => {
    window.requestAnimationFrame = () => 0;
    let h = 7; Math.random = () => ((h = Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9 >>> 0) % 100000) / 100000;
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; Object.assign(sv.flags, { tut: 1, woke: 1, heal: 1, nfMeet: 1 }, FLAGS); sv.abil = Object.assign({}, ABIL); sv.weaponMode = 'joined';
    startGame(sv); loadRoom(ROOM.venomspire); G.state = 'PLAY'; G.dialog = G.cut = G.meet = G.wake = null;
    vsArt();
  }, { ROOM: HUM_ROOM, FLAGS: HUM_FLAGS, ABIL: HUM_ABIL });
  for (let i = 0; i < 150 && !(await page.evaluate(() => !!vsArt())); i++) await new Promise(r => setTimeout(r, 100));
  const R = await page.evaluate(() => {
    for (let i = 0; i < 5 && !(G.boss && G.boss.hum); i++) update(1 / 60);
    const b = G.boss, H = b.hum, out = {};
    const clear = () => { for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0; };
    const safe = () => { player.iT = 99; player.cores = player.maxCores(); player.dead = false; };
    const step = (n, f) => { for (let i = 0; i < n; i++) { clear(); safe(); if (G.dialog || G.cut || G.state !== 'PLAY') { G.dialog = G.cut = null; G.state = 'PLAY'; } if (f && f(i) === false) return; update(1 / 60); } };
    const cv = document.createElement('canvas'); cv.width = 1000; cv.height = 700; const c = cv.getContext('2d');
    const drawn = () => { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 1000, 700); c.translate(500 - H.R.x, 600 - H.R.gy); b.draw(c); };
    // M1: walk her away and back so it walks; record lift-offs and planted counts
    const legs = H.R.legs, lifts = [], prevK = legs.map(L => L.k);
    let minPlanted = 9, frames = 0;
    hbSet(b, 'walk', 99);
    step(360, (i) => {
      player.x = H.R.x + (i < 180 ? -560 : 560) * (i % 360 < 180 ? 1 : 1);
      b.t = 99; if (!/^(walk|idle|turn)$/.test(b.st)) hbSet(b, 'walk', 99);
      // (a foot LEAVES the ground when its step begins to move it — k past 0 — not when it is queued in the wave)
      legs.forEach((L, j) => { if (prevK[j] <= 0 || prevK[j] >= 1) { if (L.k > 0 && L.k < 1) lifts.push({ t: i, i: L.i, side: L.hz > 0 ? 'R' : 'L', g: L.group }); } prevK[j] = L.k; });
      if (b.st === 'walk') { frames++; minPlanted = Math.min(minPlanted, legs.filter(L => L.k >= 1 || L.k <= 0).length); }
    });
    // within one set's step: the order the legs left the ground
    const waves = []; for (let a = 0; a < lifts.length;) { let z = a; while (z + 1 < lifts.length && lifts[z + 1].g === lifts[a].g && lifts[z + 1].t - lifts[a].t <= 12) z++; waves.push(lifts.slice(a, z + 1)); a = z + 1; }
    const full = waves.filter(w => w.length >= 3);
    const ordered = full.filter(w => w.every((x, k) => k === 0 || x.i <= w[k - 1].i));
    const sets = full.every(w => { const d = {}; w.forEach(x => d[x.side + x.i] = 1); return w.every(x => (x.side === 'R' ? x.i % 2 : (x.i + 1) % 2) === w[0].g); });
    out.M1 = { frames, minPlanted, waves: full.length, ordered: ordered.length, sets, sample: full.slice(0, 2).map(w => w.map(x => x.side + (x.i + 1)).join(' ')) };
    // M2: the strike's path
    player.x = H.R.x + b.face * 300 - player.w / 2; step(20);
    hbSet(b, 'tailwarn', VS.tailWarn);
    const path = [], x0 = H.R.x;
    let reach = null;
    step(200, () => {
      if (b.st === 'tailstab') {
        const T = vsTailPts(b), q = T[T.length - 1], q0 = T[T.length - 2], tip = vsW(b, q[0] + (q[0] - q0[0]) * 0.2, q[1] + (q[1] - q0[1]) * 0.2);
        path.push(tip);
        // (at the strike: how far in front of its head the point is, and how straight the tail is struck out)
        const base = vsW(b, T[0][0], T[0][1]), chain = VS_SEG * VS.S * (H.tailK || 1) * (T.length - 2 + 1.2);
        reach = { ahead: +(((tip[0] - H.R.x) * b.face) - vsPP(600, 505)[0]).toFixed(1), straight: +(Math.hypot(tip[0] - base[0], tip[1] - base[1]) / chain).toFixed(2), lunge: +Math.abs(H.R.x - x0).toFixed(1) };
      }
      // (where it LANDED: the strike point, set as it struck)
      if (/^(stuck|tailrecover)$/.test(b.st)) { if (reach && H.tip) { reach.miss = +Math.abs(H.tip[0] - H.lockX).toFixed(1); reach.ahead = +(((H.tip[0] - H.R.x) * b.face) - vsPP(600, 505)[0]).toFixed(1); } return false; }
    });
    out.reach = reach;
    {
      const A = path[0], B = path[path.length - 1]; let bow = 0;
      for (const p of path) { const t = ((p[0] - A[0]) * (B[0] - A[0]) + (p[1] - A[1]) * (B[1] - A[1])) / Math.max(1, (B[0] - A[0]) ** 2 + (B[1] - A[1]) ** 2); const lx = A[0] + (B[0] - A[0]) * t, ly = A[1] + (B[1] - A[1]) * t; bow = Math.max(bow, ly - p[1]); }
      const seg = (a, z) => { let d = 0; for (let i = a + 1; i <= z; i++) d += Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); return d; };
      const n = path.length - 1, third = Math.max(1, Math.floor(n / 3));
      out.M2 = { frames: path.length, bow: +bow.toFixed(1), first: +seg(0, third).toFixed(1), last: +seg(n - third, n).toFixed(1) };
    }
    // M3: the dig
    hbSet(b, 'walk', 1); step(60);
    const dirt0 = () => parts.filter(p => VS_DIRT.includes(p.color));
    const seen = new Set(); let behind = 0, ahead = 0, minShake = 99, sinkUp = 0, prevSink = -1, minRear = 0, rake = [0, 0];
    hbSet(b, 'burrowwarn', VS.burrowWarn);
    step(200, () => {
      if (b.st !== 'burrowwarn') return false;
      drawn();
      if (b.t > VS.burrowWarn - 2 / 60) return;   // (its first frame: the dig has not been stepped yet)
      minShake = Math.min(minShake, cam.shake); minRear = Math.min(minRear, H.P.rear);
      if (prevSink >= 0 && H.P.sink < prevSink - 0.002) sinkUp++; prevSink = H.P.sink;
      const ft = H.artFeet && H.artFeet[0]; if (ft) { rake[0] = Math.min(rake[0] || 1e9, ft.sole[0]); rake[1] = Math.max(rake[1], ft.sole[0]); }
      for (const p of dirt0()) if (!seen.has(p)) { seen.add(p); if (p.vx * b.face < 0) behind++; else ahead++; }
    });
    out.M3 = { minShake: +minShake.toFixed(2), behind, ahead, sinkUp, minRear: +minRear.toFixed(2), rake: +(rake[1] - rake[0]).toFixed(1), next: b.st };
    // M4: the emergence
    let maxShake = 0, burstN = 0, slide = 0;
    let smokeUnder = 0, underFrames = 0;
    step(400, () => {
      if (b.st === 'under') { underFrames++; if (typeof INF_OWN !== 'undefined') for (let i = 0; i < INF_LIVE; i++) if (INF_OWN[i] === b) smokeUnder++; }
      if (b.st === 'emergewarn' && b.t < 1 / 60 + 1e-6) { const n0 = dirt0().length; update(1 / 60); burstN = dirt0().length - n0; maxShake = Math.max(maxShake, cam.shake); }
      if (b.st === 'emerge') { const n0 = seen.size; for (const p of dirt0()) if (!seen.has(p)) { seen.add(p); slide++; } maxShake = Math.max(maxShake, cam.shake); }
      if (b.st === 'surfaced') return false;
    });
    out.M4 = { burstN, maxShake: +maxShake.toFixed(2), slide, st: b.st, smokeUnder, underFrames };
    // M5: the claws at rest
    hbSet(b, 'walk', 1); step(60); player.x = H.R.x + b.face * 250 - player.w / 2;
    const gn = [], gf = [];
    step(240, (i) => { b.t = 99; if (b.st !== 'idle' && b.st !== 'walk') hbSet(b, 'idle', 99); drawn(); const J = H.artJaws; if (J && J.near && J.far) { gn.push(Math.hypot(J.near[0][0] - J.near[1][0], J.near[0][1] - J.near[1][1])); gf.push(Math.hypot(J.far[0][0] - J.far[1][0], J.far[0][1] - J.far[1][1])); } });
    const mean = a => a.reduce((x, y) => x + y, 0) / a.length, mn = mean(gn), mf = mean(gf);
    let num = 0, dn = 0, df = 0; for (let i = 0; i < gn.length; i++) { num += (gn[i] - mn) * (gf[i] - mf); dn += (gn[i] - mn) ** 2; df += (gf[i] - mf) ** 2; }
    out.M5 = { n: gn.length, corr: +(num / Math.sqrt(dn * df || 1)).toFixed(2), swingNear: +(Math.max(...gn) - Math.min(...gn)).toFixed(1), swingFar: +(Math.max(...gf) - Math.min(...gf)).toFixed(1) };
    return out;
  });
  check('M1 the walk is an alternating tetrapod: every set that steps is one diagonal set (L1 R2 L3 R4 / R1 L2 R3 L4)', R.M1.waves >= 4 && R.M1.sets, R.M1);
  check('   ...its step ripples from the hind leg forward within the set', R.M1.ordered >= Math.ceil(R.M1.waves * 0.8), { ordered: R.M1.ordered, of: R.M1.waves, sample: R.M1.sample });
  check('   ...and at least four feet are planted at every frame of it', R.M1.minPlanted >= 4, R.M1.minPlanted);
  check('M2 the sting whips: its path bows up off the straight line to the point (>= 20 px)', R.M2.frames >= 8 && R.M2.bow >= 20, R.M2);
  check('   ...and it is fastest at the end: the last third covers more than the first', R.M2.last > R.M2.first * 1.3, R.M2);
  check('   ...and it REACHES her: struck out its tail runs past its head (the point >= 20 px in front of it), near its full length (>= 0.75 straight), the body lunging no more than its cap', R.reach && R.reach.ahead >= 20 && R.reach.straight >= 0.75 && R.reach.lunge <= 195, R.reach);
  check('   ...and lands ON the point it locked (within 8 px): the long tail is never short of where it warned', R.reach && R.reach.miss <= 8, R.reach);
  check('M3 the dig: the ground trembles a little the whole time (shake 1.5..8)', R.M3.minShake >= 1.5, R.M3);
  check('   ...sand flies, mostly BEHIND it (thrown back by the raking legs)', R.M3.behind >= 40 && R.M3.behind > R.M3.ahead * 1.5, R.M3);
  check('   ...the nose goes down, it sinks and never rises mid-dig, and the front legs rake (>= 12 px)', R.M3.minRear <= -0.3 && R.M3.sinkUp === 0 && R.M3.rake >= 12 && R.M3.next === 'under', R.M3);
  check('   ...and under the sand its eye lays no smoke: no purple thread standing up out of the ground', R.M4.underFrames > 30 && R.M4.smokeUnder === 0, { under: R.M4.underFrames, smoke: R.M4.smokeUnder });
  check('M4 it bursts up throwing sand all round (>= 30 clods in the frame it breaks) with a hard shake (>= 4)', R.M4.burstN >= 30 && R.M4.maxShake >= 4, R.M4);
  check('   ...and sand slides off it as it climbs out', R.M4.slide >= 8, R.M4);
  check('M5 at rest the two claws move each on its own beat (their jaws not in lockstep: correlation < 0.8)', R.M5.n > 100 && R.M5.corr < 0.8 && R.M5.swingFar > 3, R.M5);
  check('M6 no page errors', errs.length === 0, errs.slice(0, 3));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — the scorpion walks, stings, grips, digs and surfaces as a scorpion does');
})().catch(e => { console.error(e); process.exit(1); });
