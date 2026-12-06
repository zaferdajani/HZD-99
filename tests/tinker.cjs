// RATCHET'S PLATE SET IS A MOVEMENT, NOT SEVEN COPIES OF ONE PICTURE.
//
// THE FAILURE THIS CAUGHT, on the first firing of the set (2026-08-21). Seven
// poses were fired, keyed, matted and wired, and every one of them looked
// right on the contact sheet. Measured, `notice` and `work_1` had a silhouette
// IoU of 0.992: they were the SAME DRAWING with the hands moved. So were four
// others. The cause is worth writing down because it will happen again — the
// generator was handed the anchor plate plus "same camera, same framing,
// CHANGE ONLY THE POSE", and it obeyed the wrong half: an editing model told
// to preserve a composition preserves it, and moves as little as it can get
// away with. The fix was to re-fire from the SEATED reference with the pose
// stated first and the framing lock removed.
//
// None of that is visible by reading source, and it is barely visible by
// looking — a loop of near-identical frames reads as "he isn't animating"
// rather than as anything specific. It is trivially visible as arithmetic,
// which is the whole argument for this directory.
//
// Four measurements, all on what the GAME draws, not on the files:
//   1. every pose puts pixels on the canvas          (wired, not just keyed)
//   2. no two poses share a silhouette               (ART_BIBLE §3.3, IoU)
//   3. his feet stay on the floor                    (§3.4 — the set anchor)
//   4. he does not change size between poses         (art-prompts §3, popping)
//
//   node tests/tinker.cjs      (needs the repo served on :8220)
const { chromium } = require('playwright');

const fails = [];
const check = (name, ok, detail) => {
  console.log('  ' + (ok ? 'ok  ' : 'FAIL') + ' ' + name + (detail ? '  ' + detail : ''));
  if (!ok) fails.push(name + (detail ? ' — ' + detail : ''));
};

// The bible's number for two states of one character. A pose that scores above
// this against another pose is not a second pose.
const IOU_MAX = 0.86;

(async () => {
  console.log('── tinker — Ratchet\'s seven poses are seven poses\n');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 20000 });

  const r = await page.evaluate(async () => {
    const sv = newSave(1); sv.time = 99; sv.flags.tut = 1;
    startGame(sv); loadRoom('A0B');
    const s = G.statics.find(q => q.type === 'npc' && q.extra === 'ratchet');
    if (!s) return { err: 'no ratchet in A0B' };
    G.save.flags['on_' + npcKey(s)] = 1;                  // charged: he is awake
    const poses = Object.keys(TINKER_PLATE);
    poses.forEach(p2 => mediaFetch(TINKER_PLATE[p2]));
    // 840 KB a plate: wait for the art rather than measure the atlas fallback,
    // which would pass check 1 and mean nothing
    // ...and the WORK STRIP too. It is not in TINKER_PLATE — it is the loop the
    // work beats draw instead of a plate — so waiting only for the plate set
    // measured the still fallback and reported a loop that never moved.
    mediaFetch('ratchetLoop');
    const JOBK = Object.keys(TINKER_JOBS).map(k => 'ratchetJob_' + k)
      .concat(Object.keys(TINKER_JOBS).map(k => 'ratchetStation_' + k), ['ratchetTurnTalk']);
    JOBK.forEach(k => mediaFetch(k));
    const t0 = Date.now();
    while (Date.now() - t0 < 30000) {
      await new Promise(r2 => requestAnimationFrame(r2));
      if (poses.every(p2 => mediaHas(TINKER_PLATE[p2])) && mediaHas('ratchetLoop') && JOBK.every(k => mediaHas(k))) break;
    }
    const missing = poses.filter(p2 => !mediaHas(TINKER_PLATE[p2]))
      .concat(mediaHas('ratchetLoop') ? [] : ['ratchetLoop']).concat(JOBK.filter(k => !mediaHas(k)));

    // Drawn LARGE and on a bare field: the den's own backdrop, halo and
    // contact shadow are not the subject and would be counted as one.
    const W = 520, H = 560, BASE = 500, Z = 2;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const q = cv.getContext('2d', { willReadFrequently: true });
    const shot = {};
    // the plate set is measured where it is still how he is drawn: outside his den (npcKey reads the room)
    const ridKeep = G.roomId, svKeep = G.save.storyVersion; G.roomId = 'A0'; G.save.storyVersion = 1;   // (the current story keys him to his den everywhere: the set lives on in an old save's camp)
    for (const pose of poses) {
      q.clearRect(0, 0, W, H);
      // (outside the den: in it he is only ever his job's art — see the den checks below)
      const shim = { x: 0, y: 0, w: s.w, h: s.h, extra: 'ratchet', room: 'A0', t: 0, _tk: null };
      q.save(); q.translate(W / 2, BASE); q.scale(Z, Z); q.translate(-shim.w / 2, -shim.h);
      // BUILD THE STATE WITHOUT DRAWING, then draw once. Calling drawTinker to
      // create the rig and again to draw the forced pose leaves BOTH poses on
      // the canvas, and every measurement below is then taken on the union of
      // two bodies — which is exactly how the size check came back green on a
      // set that was visibly wrong.
      tinkerRig(shim);
      shim._tk.pose = pose; shim._tk.t = 9;
      const drew = drawTinker(q, shim, false);
      q.restore();
      const d = q.getImageData(0, 0, W, H).data;
      let minX = W, maxX = -1, minY = H, maxY = -1, n = 0;
      const mask = new Uint8Array(W * H);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const i = y * W + x;
        if (d[i * 4 + 3] > 60) {
          mask[i] = 1; n++;
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
        }
      }
      shot[pose] = { drew: !!drew, px: n, foot: maxY - BASE, top: minY,
                     h: maxY - minY + 1, w: maxX - minX + 1,
                     mask: Array.from(mask) };
    }
    // THE WORK BEATS ARE A LOOP NOW, so measuring work1 against work2 asks
    // whether two names for the same animation differ — they do not, and cannot.
    // What matters instead is whether the LOOP moves, which is the thing the
    // owner reported it did not do ("a slide show gif instead of a live
    // machine"). Sample its own phase and compare the frames to each other.
    const loop = [];
    {
      // SHE STANDS BACK, because the work only runs when she is not over him —
      // walking up is what makes him look up, and the spawn is inside that
      // radius, so sampling there measures the `notice` plate six times. The
      // PLAYER moves, not the shim: moving the shim moves where he is drawn,
      // and the first attempt at this put him 900px off the right of the cell.
      const pkeep = player.x; player.x = s.x + 4000;
      const shim = { x: 0, y: 0, w: s.w, h: s.h, extra: 'ratchet', room: 'A0B', t: 0, _tk: null };
      tinkerRig(shim);
      // (one job, so the run is repeatable: the forge, the widest swing; every job's own motion is measured below)
      if (shim._tk.job2) { shim._tk.job2 = 'axe'; shim._tk.jmax = 99; }
      // THE CLOCK IS DRIVEN, BECAUSE THE JOB MACHINE OWNS THE PHASE.
      //
      // Setting shim._tk.ph and then calling drawTinker does nothing: drawTinker
      // runs tinkerTask(r, dt) FIRST, which recomputes ph from its own clock and
      // overwrites whatever was assigned. Six draws in a tight loop are six draws
      // at dt≈0, so this was sampling ONE cell six times and then reporting that
      // the loop does not move. Measured straight off the sheet, the twelve cells
      // are strongly distinct — adjacent slices sit at 0.57-0.65 IoU and cell 0
      // against cell 6 at 0.135 — so the art was never the problem.
      //
      // performance.now advances 100 ms a sample, one cell at the strip's own
      // 10 fps, and the loop actually plays under the measurement.
      const realNow2 = performance.now;
      let clk2 = realNow2.call(performance);
      performance.now = () => clk2;
      shim._tk.last = clk2 / 1000;
      // ...and the frames kept are the ones the game says it DREW. drawTinker
      // records what it put on screen in G.tinkerFrame (`job:cell`), which is
      // the only honest way to ask "did the loop move" — hand-setting ph and
      // trusting it is what produced the six identical samples, and hand-
      // setting job left the rig's burst state (play/fps) uninitialised, so
      // ph went NaN and every cell resolved to 0. Drive the clock, let the job
      // machine run itself, and take the first six DISTINCT cells it shows.
      const seenCell = {};
      for (let f = 0; f < 400 && loop.length < 6; f++) {
        q.clearRect(0, 0, W, H);
        clk2 += 33;                                  // a frame of wall clock
        shim._tk.pose = 'work1'; shim._tk.t = 9;
        q.save(); q.translate(W / 2, BASE); q.scale(Z, Z); q.translate(-shim.w / 2, -shim.h);
        drawTinker(q, shim, false);
        q.restore();
        const shown = G.tinkerFrame || '';
        if (!/^(job:\w+|\w+):\d+$/.test(shown) || seenCell[shown]) continue;   // (in the den: job:<job>:<cell>)   // a plate beat, or a cell already taken
        seenCell[shown] = 1;
        const d2 = q.getImageData(0, 0, W, H).data;
        const m2 = new Uint8Array(W * H);
        let n2 = 0, low = -1, top = H;
        for (let k = 0; k < W * H; k++) {
          if (d2[k * 4 + 3] > 60) { m2[k] = 1; n2++; const y2 = (k / W) | 0; if (y2 > low) low = y2; if (y2 < top) top = y2; }
        }
        loop.push({ mask: m2, px: n2, foot: low - BASE, h: low - top + 1 });
      }
      performance.now = realNow2;
      player.x = pkeep;
    }
    // EVERY JOB MOVES: the least alike pair of each job's eight cells (a sheet whose frames are one picture
    // stands still: the shield's first take, 94-99% alike, is not in TINKER_JOBS for that reason)
    const jobMotion = {};
    for (const k in TINKER_JOBS) {
      const im = MEDIA_RAW['ratchetJob_' + k]; if (!im || !im.naturalWidth) { jobMotion[k] = null; continue; }
      const n = TINKER_JOBS[k].cells, cw2 = im.naturalWidth / n, ch2 = im.naturalHeight, w2 = Math.round(cw2 / 3), h2 = Math.round(ch2 / 3);
      const cv2 = document.createElement('canvas'); cv2.width = w2; cv2.height = h2; const q2 = cv2.getContext('2d', { willReadFrequently: true });
      const ms = [];
      for (let i = 0; i < n; i++) { q2.clearRect(0, 0, w2, h2); q2.drawImage(im, i * cw2, 0, cw2, ch2, 0, 0, w2, h2);
        const d3 = q2.getImageData(0, 0, w2, h2).data, m3 = new Uint8Array(w2 * h2); for (let z = 0; z < m3.length; z++) m3[z] = d3[z * 4 + 3] > 60 ? 1 : 0; ms.push(m3); }
      let lo = 1;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { let it = 0, un = 0; for (let z = 0; z < ms[i].length; z++) { if (ms[i][z] || ms[j][z]) un++; if (ms[i][z] && ms[j][z]) it++; } lo = Math.min(lo, un ? it / un : 1); }
      jobMotion[k] = +lo.toFixed(3);
    }
    let loopWorst = 0, loopPairs = 0;
    for (let i = 0; i < loop.length; i++) for (let j = i + 1; j < loop.length; j++) {
      let inter = 0, uni = 0;
      const A2 = loop[i].mask, B2 = loop[j].mask;
      for (let k = 0; k < A2.length; k++) { if (A2[k] || B2[k]) uni++; if (A2[k] && B2[k]) inter++; }
      const v = uni ? inter / uni : 1;
      loopPairs++;
      if (v > loopWorst) loopWorst = v;
    }
    const loopBest = Math.min.apply(null, loop.map((_, i) =>
      Math.min.apply(null, loop.map((__, j) => {
        if (i === j) return 1;
        let inter = 0, uni = 0;
        const A2 = loop[i].mask, B2 = loop[j].mask;
        for (let k = 0; k < A2.length; k++) { if (A2[k] || B2[k]) uni++; if (A2[k] && B2[k]) inter++; }
        return uni ? inter / uni : 1;
      }))));
    const loopFoot = loop.map(f2 => f2.foot);
    const loopPx = loop.map(f2 => f2.px), loopH = loop.map(f2 => f2.h);

    // pairwise silhouette overlap
    const iou = [];
    for (let i = 0; i < poses.length; i++) for (let j = i + 1; j < poses.length; j++) {
      const A = shot[poses[i]].mask, B = shot[poses[j]].mask;
      let inter = 0, uni = 0;
      for (let k = 0; k < A.length; k++) { if (A[k] || B[k]) uni++; if (A[k] && B[k]) inter++; }
      // work1 and work2 are two names for one loop now; the pair is not a
      // measurement, it is a tautology. The loop is measured above instead.
      const pair = poses[i] + '/' + poses[j];
      if (pair !== 'work1/work2' && pair !== 'work2/work1')
        iou.push({ a: poses[i], b: poses[j], v: uni ? inter / uni : 1 });
    }
    for (const p2 of poses) delete shot[p2].mask;         // do not ship 290k ints back

    // THE SMOKE COMES OUT OF HIM. It is the half of the brief that is NOT in
    // the plates — fired out of them on purpose, because a generator hands
    // back additive glow as a lit solid object (art-prompts §0) — so nothing
    // above would notice if the vent stopped emitting. Force the vent beat and
    // count what it puts into the particle system.
    parts.length = 0;
    const vs = { x: 0, y: 0, w: s.w, h: s.h, extra: 'ratchet', room: 'A0', t: 0, _tk: null };
    tinkerRig(vs);
    vs._tk.pose = 'vent'; vs._tk.t = 9; vs._tk.blew = false;
    drawTinker(q, vs, false);
    const puff = parts.length;
    // ...and it is ONE puff, not a puff every frame it is on screen
    drawTinker(q, vs, false);
    const puff2 = parts.length;
    parts.length = 0;
    G.roomId = ridKeep; G.save.storyVersion = svKeep;

    // ---- THE JOB DOES NOT REPEAT -------------------------------------------
    // The loop checks above ask whether the strip MOVES. This asks the owner's
    // actual question — whether it repeats — and it is the measurement
    // grammar.cjs runs on tile repeats, pointed at time instead of space.
    //
    // Run him as the game runs him: working, undisturbed, 30 simulated seconds
    // at 60 fps, recording the frame he draws each tick. drawTinker reads its
    // own wall clock, so the clock is driven by hand here — deterministic, and
    // it takes a second rather than half a minute.
    const jkeep = player.x; player.x = s.x + 4000;      // she stands back — see above
    const js = { x: 0, y: 0, w: s.w, h: s.h, extra: 'ratchet', room: 'A0B', t: 0, _tk: null };
    tinkerRig(js);
    const seq = [];
    const strike0 = G.tinkerStrike || 0;
    const realNow = performance.now;
    let clock = 1000;
    js._tk.last = clock;
    performance.now = () => clock * 1000;
    for (let f = 0; f < 1800; f++) {
      clock += 1 / 60;
      q.clearRect(0, 0, W, H);
      G.tinkerFrame = '';
      drawTinker(q, js, false);
      seq.push(G.tinkerFrame || '-');
    }
    // ...SHE WALKS UP AND TALKS (owner, 2026-12-06: "The station appears and disappears ... some poses are not
    // logical"): he is still his job's art, at the same job, never the other robot
    // ...AND HE TURNS TO HER (the owner's GPT sheet, 2026-12-06: turn_talk): she comes up on the side he turns to;
    // he lowers his tool and turns from his bench (turn cells 3 -> 9, in order), talks with his hands (10-14) while
    // the talk is open, and turns back to the same job when she walks off — his station drawn on every turn frame
    const nearSeq = [];
    player.x = js.x + js.w / 2 - 60 - player.w / 2;
    for (let f = 0; f < 300; f++) {
      clock += 1 / 60; q.clearRect(0, 0, W, H); G.tinkerFrame = '';
      drawTinker(q, js, f >= 150);
      nearSeq.push(G.tinkerFrame || '-');
    }
    player.x = s.x + 4000;
    for (let f = 0; f < 120; f++) {
      clock += 1 / 60; q.clearRect(0, 0, W, H); G.tinkerFrame = '';
      drawTinker(q, js, false);
      nearSeq.push(G.tinkerFrame || '-');
    }
    performance.now = realNow;
    const strikes = (G.tinkerStrike || 0) - strike0, jobFrames = seq.filter(x => /^job:/.test(x)).length;
    // A NEW JOB EACH VISIT: six rigs made one after another (six visits) never repeat the job just before
    const visits = [];
    for (let v = 0; v < 6; v++) { const vs = { x: 0, y: 0, w: s.w, h: s.h, extra: 'ratchet', room: 'A0B', t: 0, _tk: null }; tinkerRig(vs); visits.push(vs._tk.job2); }
    player.x = jkeep;
    parts.length = 0;
    const distinct = new Set(seq).size;
    const jobsSeen = [...new Set(seq.concat(nearSeq).map(x => (x.match(/^(?:job|turn):([a-z]+):/) || [])[1] || x))];
    // the turn: its cells in the order they were shown, runs collapsed
    const tcell = x => { const m = x.match(/^turn:[a-z]+:(\d+)/); return m ? +m[1] : -1; };
    const runs = nearSeq.map(tcell).filter((v, i, a) => !i || v !== a[i - 1]);
    const firstTurn = runs.indexOf(3), faced = runs.indexOf(9);
    const turnIn = firstTurn >= 0 && faced > firstTurn && runs.slice(firstTurn, faced + 1).every((v, i, a) => !i || v === a[i - 1] + 1);
    const talkCells = new Set(nearSeq.slice(150, 300).map(tcell).filter(v => v >= 10 && v <= 14)).size;
    const turnStation = nearSeq.filter(x => /^turn:/.test(x)).every(x => /:station$/.test(x));
    const backToWork = /^job:/.test(nearSeq[nearSeq.length - 1]);
    const turnBack = runs.lastIndexOf(9) >= 0 && runs.slice(runs.lastIndexOf(9), runs.lastIndexOf(3) + 1).every((v, i, a) => !i || v === a[i - 1] - 1);
    const denJobCells = TINKER_JOBS[js._tk.job2] ? TINKER_JOBS[js._tk.job2].cells : 0;
    // normalised autocorrelation, lags from a fifth of a second to five
    // seconds: what fraction of frames match themselves that far back
    let bestLag = 0, bestScore = 0;
    for (let lag = 12; lag <= 300; lag++) {
      let hit = 0, n = 0;
      for (let i = lag; i < seq.length; i++) { n++; if (seq[i] === seq[i - lag]) hit++; }
      const sc = n ? hit / n : 0;
      if (sc > bestScore) { bestScore = sc; bestLag = lag; }
    }
    return { poses, missing, shot, iou, puff, puff2, loopBest, loopWorst, loopFoot, loopPx, loopH, jobMotion,
             seqLen: seq.length, distinct, jobsSeen, denJobCells, nearOk: nearSeq.every(x => /^(job|turn):/.test(x)), turnIn, talkCells, turnStation, backToWork, turnBack, bestLag, bestScore, tics: seq.filter(x => x === 'tic').length, strikes, jobFrames, visits };
  });

  if (r.err) { console.log('  FAIL ' + r.err); process.exit(1); }
  // ONE RENDERER IN THE ROOM. drawTinker's own measurements above never go through the room's NPC pass, which is
  // where the folk's generic loop drew him small on a work beat of NPC_JOB.ratchet (the cause of "changes its size
  // from big to small"). Through the room's real draw, with a work beat forced, his frame must come from drawTinker.
  const rr = await page.evaluate(async () => {
    loadRoom('A0B');
    const s = G.statics.find(q => q.type === 'npc' && q.extra === 'ratchet');
    G.save.flags['on_' + npcKey(s)] = 1;
    player.x = s.x - 330; G.dialog = null; G.state = 'PLAY'; G.cut = G.tut = G.panels = null;
    const generic = new Set(); let own = 0;
    for (let i = 0; i < 40; i++) {
      s._job = { i: 0, t: 99, col: 0, work: true, ph: i, play: 5, hold: 0, fps: 8, dir: 1 };
      G.npcFrame = null; G.tinkerFrame = null;
      draw(performance.now()); await new Promise(r2 => setTimeout(r2, 16));
      if (G.npcFrame && /^ratchet:/.test(G.npcFrame)) generic.add(G.npcFrame);
      if (G.tinkerFrame) own++;
    }
    return { generic: [...generic], own };
  });

  check('in the room, on a work beat, only his own renderer draws him (one size)', rr.generic.length === 0 && rr.own > 30, rr);
  check('every plate arrived', r.missing.length === 0, r.missing.join(' '));

  const drewAll = r.poses.filter(p => !r.shot[p].drew || r.shot[p].px < 4000);
  check('every pose draws a body', drewAll.length === 0,
        drewAll.map(p => p + ':' + r.shot[p].px + 'px').join(' '));

  // 2 — the silhouette law. Report the worst pair whatever happens: a set that
  // is only just inside the line is a set about to fail after the next re-fire.
  const worst = r.iou.slice().sort((a, b) => b.v - a.v)[0];
  const same = r.iou.filter(p => p.v > IOU_MAX);
  check('no two poses share a silhouette',
        same.length === 0,
        'worst ' + worst.a + '/' + worst.b + ' ' + worst.v.toFixed(3) + ' (max ' + IOU_MAX + ')' +
        (same.length ? ' — ' + same.length + ' pairs over' : ''));

  // 2b — AND THE LOOP MOVES. Twelve frames at 10 fps replaced the two work
  // stills; a strip that came back as twelve copies of one drawing would pass
  // every other check in this file and be exactly the slideshow it replaced.
  check('the work loop actually moves between frames',
        r.loopBest <= IOU_MAX,
        'closest pair of six sampled frames ' + r.loopBest.toFixed(3) +
        ' (max ' + IOU_MAX + '), widest ' + (1 - r.loopWorst).toFixed(3) + ' apart');
  {
    const bad = r.loopFoot.filter(f => Math.abs(f) > 4);
    check('...and it keeps its feet on the floor in every frame', bad.length === 0,
          'foot offsets ' + r.loopFoot.join(',') + 'px');
    const lo2 = Math.min.apply(null, r.loopPx), hi2 = Math.max.apply(null, r.loopPx);
    check('...and does not pump in size while it plays', (hi2 - lo2) / hi2 <= 0.18,
          lo2 + 'px .. ' + hi2 + 'px  spread ' + (((hi2 - lo2) / hi2) * 100).toFixed(1) + '%');
  }

  // 3 — feet on the floor. drawSetPlate anchors the mask bottom to the base, so
  // this is really asking whether the matte left anything hanging below him.
  const float = r.poses.filter(p => Math.abs(r.shot[p].foot) > 4);
  check('feet on the floor in every pose', float.length === 0,
        float.map(p => p + ' ' + r.shot[p].foot + 'px').join(' '));

  // 4 — no popping. AREA, not bounding-box height, and that distinction is the
  // whole check: the first version measured height, every pose came back within
  // 2%, and the photograph showed one plate visibly smaller than the other six.
  // A pose's bounding box is topped by whatever sticks up — here the canister
  // rack — so a small body under a high rack measures the same as a big body
  // under a low one. Silhouette area is what the eye is actually comparing.
  // Folding a body over does cost some area to self-occlusion, hence 18%
  // rather than something tighter.
  const ar = r.poses.map(p => r.shot[p].px);
  const lo = Math.min(...ar), hi = Math.max(...ar);
  const big = r.poses[ar.indexOf(hi)], small = r.poses[ar.indexOf(lo)];
  check('he is the same size in every pose', (hi - lo) / hi <= 0.18,
        small + ' ' + lo + 'px .. ' + big + ' ' + hi + 'px  spread ' +
        (((hi - lo) / hi) * 100).toFixed(1) + '%');
  // ...AND WORKING IS THE SAME BODY AS TALKING (owner, 2026-12-03: "the MPC changes its size from big
  // to small when I go from right to left"). The work LOOP is a strip, the talk and notice beats are
  // plates; the loop was drawn at a fixed cell height, 89% of the plates' silhouette (measured), hunched
  // and three-quarter on top of that. Its median silhouette must match the plates' median within 6%.
  // In his den the loop is his JOB, drawn with its stand and its piece, so the measure is his HEIGHT, not his area.
  if (r.loopH.length) {
    const med = (a) => { const b = a.slice().sort((x, y) => x - y); return b[b.length >> 1]; };
    const lh = med(r.loopH), ph = med(r.poses.filter(p => p !== 'work1' && p !== 'work2').map(p => r.shot[p].h));
    check('working is the same size as talking (his height)', Math.abs(lh - ph) / Math.max(lh, ph) <= 0.10,
          'working ' + lh + 'px  talking ' + ph + 'px  ' + ((lh / ph) * 100).toFixed(0) + '%');
  }

  // the owner's report: "the loop where I see the NPC working is somewhat
  // short... make it not repeat". A fixed-rate cycle of any length shows a
  // sharp peak at its period; a job with stages, bursts and varying tempo has
  // no period to find.
  // ONE JOB, ONE STATION, THE WHOLE VISIT (owner, 2026-12-06): the variety is every frame of his job, unrepeated
  // in rhythm (the period check below), and a different job on the next visit (the visits check)
  check('he draws a long sequence that uses every frame of his job', r.seqLen > 900 && r.distinct === r.denJobCells,
        r.seqLen + ' frames, ' + r.distinct + ' distinct of the job\'s ' + r.denJobCells);
  check('one body and one station in his den: every frame is the one job\'s art', r.jobsSeen.length === 1,
        JSON.stringify(r.jobsSeen));
  check('...when she walks up and when he talks too (never the other robot)', r.nearOk);
  check('he turns from his bench to her: turn cells 3 to 9 in order', r.turnIn);
  check('...talks with his hands while she talks to him (at least 4 of cells 10-14)', r.talkCells >= 4, r.talkCells + ' talk cells');
  check('...his station stands where it was on every frame of the turn', r.turnStation);
  check('...and turns back to his job when she walks off (9 down to 3, then his job)', r.turnBack && r.backToWork);
  check('no short period — he is working, not looping', r.bestScore < 0.55,
        'strongest repeat at ' + (r.bestLag / 60).toFixed(2) + 's matches ' +
        (r.bestScore * 100).toFixed(0) + '% (max 55%)');

  // he WORKS: no twitch in 30 s of him at his bench (owner, 2026-12-03: "just like repeated [tics] ...
  // instead of actually standing next to its working station and working on something")
  // HE IS AT A JOB (owner, 2026-12-03: "there should be an object being worked on ... every time I go inside, it
  // should be doing something different"): in 30 s in his den he is drawn at his job, the blows land (spark + sound),
  // and six visits in a row never give the same job twice running
  check('every job moves: its least alike frames differ (IoU <= 0.86)', Object.values(r.jobMotion).every(v => v != null && v <= 0.86), r.jobMotion && JSON.stringify(r.jobMotion));
  check('in his den he is at a job: an object worked on', r.jobFrames > 1200, r.jobFrames + ' of 1800 frames');
  check('...and the blows land: sparks and a recorded strike', r.strikes >= 8, r.strikes + ' strikes in 30 s');
  check('...and each visit is a different job from the last', r.visits.every((v, i) => !i || v !== r.visits[i - 1]) && new Set(r.visits).size >= 3, r.visits.join(' '));
  check('he never twitches while he works', r.tics === 0, r.tics + ' tic frames in 30 s');
  check('the vent actually smokes', r.puff >= 8, r.puff + ' particles');
  check('...once, not every frame it holds', r.puff2 === r.puff,
        r.puff + ' -> ' + r.puff2);

  if (errs.length) check('no page errors', false, errs[0]);
  await browser.close();
  console.log(fails.length ? '\n' + fails.length + ' FAILED\n' : '\nall good\n');
  process.exit(fails.length ? 1 : 0);
})();
