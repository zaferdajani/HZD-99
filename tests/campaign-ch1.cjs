// CHAPTER ONE, PLAYED (studio audit QA-03, 2026-10-10).
//
// One uninterrupted normal-input playthrough of chapter one, from a cleared
// browser, through the real title and difficulty menus, to the chapter-two
// teaser:
//
//   wake → move/jump → city gate → Ratchet's booth → letter → drawer battery →
//   repair board → explanation → pod → Volt Pack → heal/strike/burst → monument
//   → meadow & Old Servo → A2 landmark → quarry A5 → CV1 → CV1B → CV2 → CV3 →
//   GRAVEHORN → raw marble → Ratchet forges the Purifier → CHIME (A8 → A9) →
//   GA1T → TALLYMAN purified (GA1D) → NULLFANG purified (A3 → A4) →
//   ring under the lion's rock → A14 → the chapter-two teaser.
//
// THE EVIDENCE RULES, and why they are the whole point of this file. Every
// other chapter-one harness STAGES its beat: it writes the save to the moment
// before, or calls doInteract/loadRoom/startGame itself. This one may not.
//
//   - Input is ONLY Playwright keyboard events (page.keyboard) — the keys a
//     player presses. No mouse, no touch, no synthetic DOM events.
//   - It never writes game state: no G.save/flags/inventory/quest writes, no
//     player.x/y, no boss hp, no calls into startGame/loadRoom/doInteract or
//     any strike/rest function, no time-skips, no invincibility, no running the
//     loop faster than real time.
//   - It READS state every frame — room, position, the objective line, the
//     lesson chip, dialogue, enemies, the boss — because that is the bot's eyes:
//     it decides which key to press from what a player could see.
//   - Assists are the game's own, chosen through its own menus with keys, and
//     disclosed in the log (CAMPAIGN_DIFF picks the difficulty row).
//
// Where the bot needs MAP knowledge (which exit leads where) it reads the room
// table the in-game map is drawn from; what the game TOLD the player at each
// step (objective, chip, toasts, dialogue) is logged beside it, so the doc can
// say where the communication and the route disagreed.
//
// The run is real-time and long. It records a 1280x720 video of the whole run
// and logs every step to <out>/campaign.log:
//
//   node tests/campaign-ch1.cjs                         # the full chapter
//   CAMPAIGN_OUT=/some/dir node tests/campaign-ch1.cjs  # where video/log/frames go
//   CAMPAIGN_SEGMENT=path/to/save.json                  # continue a segment from the
//                                                       # localStorage the GAME wrote at a pod
//   CAMPAIGN_STOP=<mission id>                          # stop after a mission (dev)
//   CAMPAIGN_MAX_MIN=90                                 # wall-clock budget
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');

const OUT = process.env.CAMPAIGN_OUT || path.join(__dirname, 'out', 'campaign-ch1');
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(path.join(OUT, 'frames'), { recursive: true });
const LOGF = path.join(OUT, 'campaign.log');
fs.writeFileSync(LOGF, '');
const MAX_MS = (+process.env.CAMPAIGN_MAX_MIN || 55) * 60000;   // inside run.cjs's 60-minute budget
// 0 = the easiest preset (most cores, softest machines); disclosed in the log
const DIFF = process.env.CAMPAIGN_DIFF == null ? 0 : +process.env.CAMPAIGN_DIFF;
const SEGMENT = process.env.CAMPAIGN_SEGMENT || null;
const STOP_AT = process.env.CAMPAIGN_STOP || null;
const VIDEO = process.env.CAMPAIGN_VIDEO !== '0';
const DEBUG = process.env.CAMPAIGN_DEBUG === '1';

// A chapter certificate is stricter than reaching the final mission. These
// are the story beats a clean route must deliver, in causal order. Missing
// GRAVEHORN panels remain an explicit production gap; the harness cannot
// invent non-existent art and count it as delivered.
// ('free' is not on this list any more: the owner took the comic after
// NULLFANG's purification off the room on 2026-11-16 — "You've already showed
// the video with the scene where I purified it" — and it is library-only now.
// The purification's film is what plays, and the lion mission waits it out.)
// (2026-11-19, "When there is a video no need for comic": the wake and the
// forge are told by their films, and Ratchet's two panels by his own lines)
// (2026-11-20, the owner choosing the key moments: the gate, the toolbox, the
// cave mouth, the marble, the maintenance door and the break are library pages)
const REQUIRED_PANELS = ['letter', 'meet', 'chime', 'sage', 'ch2'];   // the bell, then the agent (owner, 2026-11-25)

function campaignCertification(result, panelsSeen, panelsMissed, errors, segment, stopAt) {
  const seen = Array.from(panelsSeen || []);
  const missed = Array.from(panelsMissed || []);
  const pageErrors = Array.from(errors || []);
  const missing = REQUIRED_PANELS.filter(id => !seen.includes(id));
  const orderErrors = [];
  let last = -1;
  for (const id of REQUIRED_PANELS) {
    const at = seen.indexOf(id);
    if (at < 0) continue;
    if (at <= last) orderErrors.push(id);
    last = Math.max(last, at);
  }
  const full = !segment && !stopAt;
  const certified = result === 'complete' && full && !missed.length && !pageErrors.length
    && !missing.length && !orderErrors.length;
  let verdict = result;
  if (result === 'complete' && !full) verdict = 'partial-diagnostic';
  else if (result === 'complete' && pageErrors.length) verdict = 'complete-with-page-errors';
  else if (result === 'complete' && missed.length) verdict = 'complete-with-missed-panels';
  else if (result === 'complete' && missing.length) verdict = 'complete-without-required-panels';
  else if (result === 'complete' && orderErrors.length) verdict = 'complete-with-panel-order-errors';
  return { result: verdict, certified, missing, missed, orderErrors, pageErrors: pageErrors.length, full };
}

const T0 = Date.now();
const stamp = () => {
  const s = Math.floor((Date.now() - T0) / 1000);
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
};
const LOG = [];
function log(msg) {
  const line = '[' + stamp() + '] ' + msg;
  LOG.push(line);
  console.log(line);
  fs.appendFileSync(LOGF, line + '\n');
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ===========================================================================
// THE PLANNER. A platformer bot that walks by guesswork gets stuck on the
// first ledge; this one plans with the game's own movement numbers
// (js/entities.js Player.update and moveEnt: 340 px/s, accel 3000, friction
// 2900, jump 920 with a 150 float band, cut to 280 on release, gravity
// 2150 rising / 3050 falling, 24x36 body, tile collision with one-way '='),
// simulating every jump it might make from every standable tile, and then
// executes the plan closed-loop: before each takeoff it re-simulates from the
// ACTUAL position and speed, and only jumps when the jump lands where the plan
// wanted. The heightfield (the drawn curve) is not modelled; replanning on
// every landing absorbs the difference.
// ===========================================================================
const TL = 32, PW = 24, PH = 36;
// the physics step the game is actually taking: 1/60 on a healthy frame, 1/30
// (SIM_STEP) when frames are slow — measured at boot and every minute
let DT = 1 / 60;
let RATE = 1;
let FRAME_S = 1 / 60;   // wall seconds per rendered frame, measured   // game seconds per wall second, measured from the snapshots
const SOLID = c => c === '#' || c === 'B';
const SPIKE = c => c === '^' || c === 'v';
function roomModel(info) {
  const { w, h, rows } = info;
  const at = (x, y) => (y < 0 || y >= h || x < 0 || x >= w) ? '.' : rows[y][x];
  const solid = (x, y) => SOLID(at(x, y));
  const stand = (x, y) => x >= 0 && x < w && y >= 0 && y < h && !solid(x, y) && !solid(x, y - 1) && !SPIKE(at(x, y))
    && (solid(x, y + 1) || at(x, y + 1) === '=');
  const M = { info, w, h, at, solid, stand, nodes: [], idx: new Map(), edges: [], W: w * TL, H: h * TL };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (stand(x, y)) { M.idx.set(x + ',' + y, M.nodes.length); M.nodes.push({ x, y }); }
  M.cellOf = (px, py) => {
    // px,py = the body's top-left; feet may ride a mound up to ~16 px above the tile
    const cx = px + PW / 2, feet = py + PH;
    const tx = Math.floor(cx / TL);
    // the stand tile is the one whose floor is at or just under the feet (a
    // cave's drawn surface can lift her more than a tile above it)
    const f0 = Math.floor((feet + 2) / TL) - 1;
    let best = -1, bs = 60;
    for (const ty of [f0 - 1, f0, f0 + 1, f0 + 2]) {
      for (const dx of [0, -1, 1]) {
        const k = M.idx.get((tx + dx) + ',' + ty);
        if (k == null) continue;
        // the stand tile whose (drawn) floor is nearest her feet, her own column first
        const sc = Math.abs(nodeFeet(M, M.nodes[k], cx) - feet) + (dx ? 18 : 0);
        if (sc < bs) { bs = sc; best = k; }
      }
    }
    return best;
  };
  buildEdges(M);
  return M;
}
// one physics step of the hero, as js/entities.js has it
function simStep(M, s, dir, jumpEdge, jumpHeld) {
  // THE DASH (js/entities.js, inP('DASH')): 0.16 s level at 940 px/s, no gravity, then she falls from
  // rest; after it the run is taken as her ordinary 340 (the game brakes it slower: the plan is short)
  if (s.dashT > 0) {
    s.dashT -= DT; s.vx = s.dashV; s.vy = 0;
    if (s.dashT <= 0) { s.vx = clamp(s.vx, -340, 340); }
  } else if (dir) {
    const turn = Math.sign(s.vx) === -dir ? 1.6 : 1;
    s.vx = clamp(s.vx + dir * 3000 * turn * DT, -340, 340);
  } else { const sg = Math.sign(s.vx); s.vx -= sg * 2900 * DT; if (Math.sign(s.vx) !== sg) s.vx = 0; }
  let grav = s.vy < 0 ? 2150 : 3050;
  if (!s.on && Math.abs(s.vy) < 150) grav *= 0.55;
  if (!(s.dashT > 0)) s.vy = Math.min(s.vy + grav * DT, 1020);
  if (jumpEdge) s.jb = 0.12;
  if (s.jb > 0) { if (s.on || s.coy > 0) { s.vy = -905;  /* 920 in the game; planned a little short so a marginal ledge is not chosen */ s.on = false; s.coy = 0; s.jb = 0; s.jumped = true; } else s.jb -= DT; }
  if (!jumpHeld && s.vy < -280) s.vy = -280;
  // moveEnt, x then y
  s.x += s.vx * DT;
  const t0 = Math.floor(s.y / TL), t1 = Math.floor((s.y + PH - 1) / TL);
  if (s.vx > 0) { const tx = Math.floor((s.x + PW) / TL); for (let ty = t0; ty <= t1; ty++) if (M.solid(tx, ty)) { s.x = tx * TL - PW - 0.01; s.vx = 0; break; } }
  else if (s.vx < 0) { const tx = Math.floor(s.x / TL); for (let ty = t0; ty <= t1; ty++) if (M.solid(tx, ty)) { s.x = (tx + 1) * TL + 0.01; s.vx = 0; break; } }
  const prevB = s.y + PH;
  s.y += s.vy * DT;
  const x0 = Math.floor(s.x / TL), x1 = Math.floor((s.x + PW - 1) / TL);
  let d = false;
  if (s.vy >= 0) {
    const ty = Math.floor((s.y + PH) / TL);
    for (let tx = x0; tx <= x1; tx++) { const c = M.at(tx, ty); if (SOLID(c) || (c === '=' && prevB <= ty * TL + 1)) { s.y = ty * TL - PH - 0.01; s.vy = 0; d = true; break; } }
  } else {
    const ty = Math.floor(s.y / TL);
    let bonk = false;
    for (let tx = x0; tx <= x1; tx++) if (M.solid(tx, ty)) { bonk = true; break; }
    if (bonk) {
      const clearAt = nx => { const a0 = Math.floor(nx / TL), a1 = Math.floor((nx + PW - 1) / TL); for (let tx = a0; tx <= a1; tx++) if (M.solid(tx, ty)) return false; return true; };
      const dxR = (Math.floor(s.x / TL) + 1) * TL + 0.01 - s.x, dxL = s.x + PW - Math.floor((s.x + PW - 1) / TL) * TL + 0.01;
      if (dxR > 0 && dxR <= 8 && clearAt(s.x + dxR)) { s.x += dxR; bonk = false; }
      else if (dxL > 0 && dxL <= 8 && clearAt(s.x - dxL)) { s.x -= dxL; bonk = false; }
    }
    if (bonk) { s.y = (ty + 1) * TL + 0.01; s.vy = 0; }
  }
  // THE HEIGHTFIELD, exactly as moveEnt applies it
  const hf = M.info.hf;
  if (hf && s.vy >= 0) {
    const i = Math.min(hf.n - 1, Math.max(0, Math.round((s.x + PW / 2) / hf.step)));
    const gy = hf.y[i], gTop = hf.t[i];
    if (gy != null && gTop != null && gy < gTop) {
      const feet = s.y + PH;
      if (feet > gy - 0.5 && feet <= gTop + 1.5) { s.y = gy - PH - 0.01; s.vy = 0; d = true; }
      else if (s.on && feet <= gy && gy - feet <= 10 + Math.abs(s.vx) * DT * 1.6) { s.y = gy - PH - 0.01; s.vy = 0; d = true; }
    }
  }
  if (d) { s.on = true; s.coy = 0.1; } else { s.on = false; s.coy -= DT; }
  // spikes, as onSpike reads them
  const sx0 = Math.floor((s.x + 5) / TL), sx1 = Math.floor((s.x + PW - 5) / TL);
  const sy0 = Math.floor((s.y + 6) / TL), sy1 = Math.floor((s.y + PH - 2) / TL);
  for (let ty = sy0; ty <= sy1; ty++) for (let tx = sx0; tx <= sx1; tx++) if (SPIKE(M.at(tx, ty))) s.spike = true;
}
// prog: { dir, hold (s of jump held; 0 = no jump), d0, d1 (window dir is held), vx0 }
function simulate(M, start, prog, maxT = 3) {
  const s = { x: start.x, y: start.y, vx: start.vx, vy: start.vy || 0, on: start.on !== false, coy: start.on !== false ? 0.1 : 0, jb: 0 };
  let t = 0, air = false;
  for (let i = 0; i < maxT / DT; i++) {
    const dir = (t >= prog.d0 && t < prog.d1) ? prog.dir : 0;
    if (prog.dash != null && !s.dashed && t >= prog.dash) { s.dashed = 1; s.dashT = 0.16; s.dashV = prog.dir * 940; }
    simStep(M, s, dir, i === 0 && prog.hold > 0, prog.hold > 0 && t < prog.hold);
    t += DT;
    if (s.spike) return { fail: 'spike', t };
    const cx = s.x + PW / 2;
    if (cx < -2 && M.info.exits.L) return { exit: 'L', t };
    if (cx > M.W + 2 && M.info.exits.R) return { exit: 'R', t };
    if (s.y + PH < -2 && M.info.exits.T) {
      const gap = M.info.tGap;
      if (!gap || (cx >= gap[0] * TL - 8 && cx <= (gap[1] + 1) * TL + 8)) return { exit: 'T', t };
    }
    if (s.y > M.H + 40) return M.info.exits.B ? { exit: 'B', t } : { fail: 'pit', t };
    if (!s.on) air = true;
    if (air && s.on) {
      const k = M.cellOf(s.x, s.y);
      return k < 0 ? { fail: 'edge', t, x: s.x, y: s.y } : { node: k, t, x: s.x, y: s.y };
    }
    if (!air && prog.hold === 0 && t > 0.6) return { fail: 'noair', t };
  }
  return { fail: 'time', t };
}
const PROGS = [];
for (const dir of [-1, 1]) for (const hold of [0.12, 0.2, 0.3, 2]) for (const run of [0, 1])
  for (const [d0, d1] of [[0, 9], [0.18, 9], [0, 0.22], [0, 0.4]]) PROGS.push({ dir, hold, d0, d1, vx0: run ? dir * 340 : 0 });
for (const hold of [0.12, 2]) PROGS.push({ dir: 0, hold, d0: 0, d1: 0, vx0: 0 });
// a running jump with the dash thrown near its top: what crosses A14's twelve-tile pits (the dash is
// NULLFANG's gift; js/world.js A14 says a run-up jump alone carries 317 px of the 384)
const DASH_PROGS = [];
for (const dir of [-1, 1]) for (const dash of [0.3, 0.38, 0.45, 0.52]) DASH_PROGS.push({ dir, hold: 2, d0: 0, d1: 9, vx0: dir * 340, dash });
const WALKOFF = [];
for (const dir of [-1, 1]) for (const d1 of [0.05, 0.15, 0.3, 9]) WALKOFF.push({ dir, hold: 0, d0: 0, d1, vx0: dir * 340, walkoff: 1 });
// where her feet rest on a stand tile at world column cx (the drawn curve may lift them)
function nodeFeet(M, n, cx) {
  let feet = (n.y + 1) * TL;
  const hf = M.info.hf;
  if (hf) {
    const i = Math.min(hf.n - 1, Math.max(0, Math.round(cx / hf.step)));
    if (hf.y[i] != null && hf.t[i] != null && Math.abs(hf.t[i] - feet) < 2 && hf.y[i] < feet) feet = hf.y[i];
  }
  return feet;
}
function nodeStart(M, n, vx) {
  const x = n.x * TL + (TL - PW) / 2;
  return { x, y: nodeFeet(M, n, x + PW / 2) - PH - 0.01, vx, vy: 0, on: true };
}
function buildEdges(M) {
  const E = M.edges = M.nodes.map(() => []);
  M.nodes.forEach((n, i) => {
    for (const dir of [-1, 1]) {
      const k = M.idx.get((n.x + dir) + ',' + n.y);
      if (k != null) E[i].push({ to: k, cost: TL / 340, walk: dir });
      else if (n.x + dir < 0 && M.info.exits.L && dir < 0) E[i].push({ exit: 'L', cost: 0.2, walk: -1 });
      else if (n.x + dir >= M.w && M.info.exits.R && dir > 0) E[i].push({ exit: 'R', cost: 0.2, walk: 1 });
    }
    const seen = new Set();
    const add = (prog, r) => {
      if (r.fail) return;
      const key = r.exit ? 'X' + r.exit : r.node;
      if (r.node === i) return;
      const cost = r.t + (prog.hold ? (prog.hold >= 2 ? 0.15 : 0.35) : 0.05) + (prog.vx0 ? 0.1 : 0) + (prog.dash != null ? 0.6 : 0);
      const prev = E[i].find(e => (e.exit ? 'X' + e.exit : e.to) === key);
      if (prev && prev.cost <= cost) return;
      if (prev && (prev.walk || prev.drop != null)) return;
      if (prev) E[i].splice(E[i].indexOf(prev), 1);
      E[i].push(r.exit ? { exit: r.exit, cost, prog } : { to: r.node, cost, prog });
      seen.add(key);
    };
    // A ONE-TILE HOLE IN THE FLOOR (a broken block: CV2's scrap pocket above the hoppers opens only
    // through the 'B' an up-strike breaks): a 24-px body skims a 32-px gap at a run, so neither a
    // walk nor a walk-off falls through it. The way down is to stand centred over it and let go.
    // (the sim's walk-off falls through it, the game's does not: in a one-tile hole the drop is the only plan)
    const hole1 = dir => { const hx = n.x + dir;
      return !(M.idx.get(hx + ',' + n.y) != null || M.solid(hx, n.y) || M.solid(hx, n.y - 1) || M.solid(hx, n.y + 1) || M.at(hx, n.y + 1) === '=')
        && (M.solid(hx + dir, n.y + 1) || M.at(hx + dir, n.y + 1) === '='); };   // a wider gap is a walk-off's
    for (const dir of [-1, 1]) {
      const hx = n.x + dir;
      if (!hole1(dir)) continue;
      const st = { x: hx * TL + (TL - PW) / 2, y: (n.y + 1) * TL - PH - 0.01, vx: 0, vy: 0, on: false };
      const r = simulate(M, st, { dir: 0, hold: 0, d0: 0, d1: 0, vx0: 0, drop: hx });
      if (r.fail || r.exit || r.node === i) continue;
      E[i].push({ to: r.node, cost: r.t + 0.6, drop: hx, prog: { dir: 0, hold: 0, d0: 0, d1: 0, vx0: 0, drop: hx } });
      seen.add(r.node);
    }
    for (const p of WALKOFF) {
      const ahead = M.idx.get((n.x + p.dir) + ',' + n.y);
      if (ahead != null || hole1(p.dir)) continue;
      add(p, simulate(M, nodeStart(M, n, p.vx0), p));
    }
    for (const p of (M.info.dash ? PROGS.concat(DASH_PROGS) : PROGS)) {
      // (a run-up may come down a slope or up one: the tile behind is on her row or a row off it)
      if (p.vx0) { const bx = n.x - p.dir; if ([0, -1, 1].every(dy => M.idx.get(bx + ',' + (n.y + dy)) == null)) continue; }
      add(p, simulate(M, nodeStart(M, n, p.vx0), p));
    }
  });
}
// distances TO the goal set (reverse Dijkstra). goal: { exit } | { test(node) }
function distTo(M, goal) {
  const D = new Float64Array(M.nodes.length).fill(Infinity);
  const rev = M.nodes.map(() => []);
  const pq = [];
  M.edges.forEach((es, i) => es.forEach(e => {
    const pen = (M.pen && M.pen.get(i + '>' + (e.exit || e.to))) || 0;
    if (e.exit) { if (goal.exit === e.exit) { const c = e.cost + pen; if (c < D[i]) { D[i] = c; pq.push(i); } } }
    else rev[e.to].push({ from: i, cost: e.cost + pen });
  }));
  if (goal.test) M.nodes.forEach((n, i) => { if (goal.test(n)) { D[i] = 0; pq.push(i); } });
  // simple Dijkstra with a sorted frontier (rooms are small)
  const done = new Uint8Array(M.nodes.length);
  while (pq.length) {
    let bi = 0; for (let k = 1; k < pq.length; k++) if (D[pq[k]] < D[pq[bi]]) bi = k;
    const u = pq.splice(bi, 1)[0];
    if (done[u]) continue; done[u] = 1;
    for (const r of rev[u]) { const nd = D[u] + r.cost; if (nd < D[r.from]) { D[r.from] = nd; pq.push(r.from); } }
  }
  return D;
}

// ===========================================================================
// THE PLAYER'S HANDS: the only way this file touches the game.
// ===========================================================================
let page = null;
const HELD = new Set();
async function hold(keyList) {
  const want = new Set(keyList.filter(Boolean));
  for (const k of [...HELD]) if (!want.has(k)) { HELD.delete(k); await page.keyboard.up(k); }
  for (const k of want) if (!HELD.has(k)) { HELD.add(k); await page.keyboard.down(k); }
}
async function tap(key, ms = 60) {
  if (HELD.has(key)) { HELD.delete(key); await page.keyboard.up(key); }
  // a direction is read as HELD during a frame (inD), so a tap shorter than a
  // frame is a press the game never sees; edges (attack, interact) are kept
  if (/^Arrow/.test(key)) ms = Math.max(ms, Math.round(FRAME_S * 1000 * 1.6));
  await page.keyboard.down(key); await sleep(ms); await page.keyboard.up(key);
}

// ===========================================================================
// THE BOT'S EYES: one read of what is on screen. Read-only — nothing here
// assigns to the game.
// ===========================================================================
async function snap() {
  return page.evaluate(() => {
    const f = (G.save && G.save.flags) || {};
    const st = G.tut && !f.tut && typeof TUT_STEPS !== 'undefined' && TUT_STEPS[G.tut.i];
    let tp = null;
    try { tp = st && G.state === 'PLAY' && !G.dialog ? tutPrompt(st) : null; } catch (e) { tp = null; }
    const P = typeof player !== 'undefined' && player;
    const en = (G.enemies || []).filter(e => e && !e.dead).map(e => ({ k: e.kind || (e.constructor && e.constructor.name), x: Math.round(e.x), y: Math.round(e.y), w: e.w, h: e.h, hp: e.hp, mech: e.mechanism || null,
      calm: !!(e.tame || e.friendly || e.freed || e.calm || e.disabled || e.ally), st: e.st || e.state || null, wt: e.windT || 0, mind: e.mind || null, feint: !!e.feint, vx: Math.round(e.vx || 0), co: e.coilT || 0, lu: e.lungeT || 0, wd: e.windedT || 0, pl: !!e.guard, dir: e.dir || 0, cr: e.crouchT || 0, wa: !!e.wasAir, vy: Math.round(e.vy || 0), lt: e.landT || 0,
      sg: e.kind === 'sage' ? { coil: e.coilT || 0, lunge: e.lungeT || 0, winded: e.windedT || 0, gather: e.gatherT || 0, ring: e.ringR == null ? null : e.ringR, locked: !!e.locked, tame: !!e.tame, pure: e.pureM || 0, vx: e.vx || 0,
        st: e.tSt || null, ln: e.lunges | 0, nb: (e.beads || []).length + (e.pendingWave ? 5 : 0), oh: e.openHits || 0, p2: e.hpMax0 ? e.hp <= e.hpMax0 * 0.6 : false, rr: (e.rr || []).map(r => [r.x, r.r]), marks: (e.marks || []).map(k => [k.x, k.t]), waves: (e.waves || []).map(w => [w.x, w.dir]),
        beads: (e.beads || []).map(b => { const a = 450, c = b.y - b.floor, tl = (-b.vy + Math.sqrt(Math.max(0, b.vy * b.vy - 4 * a * c))) / (2 * a); return tl < 0.6 ? b.x + b.vx * tl : null; }).filter(x => x != null) } : null }));
    const projs = (G.projs || []).filter(q => q && !q.dead && !q.friendly).slice(0, 24).map(q => ({ x: Math.round(q.x), y: Math.round(q.y), vx: Math.round(q.vx || 0), vy: Math.round(q.vy || 0), r: q.r || 6, g: q.grav || 0 }));
    const B = G.boss;
    let goal = null; try { goal = typeof opGoalKey === 'function' && opGoalKey() ? ctlFill(t(opGoalKey())) : null; } catch (e) { }
    let doors = [];
    try { doors = (typeof gateDoors === 'function' ? gateDoors() : []).map(d => ({ to: d.to, wx: gateWorldX(d), buried: !!(typeof rubbleFor === 'function' && rubbleFor(d)), style: d.style || null })); } catch (e) { }
    const rub = (G.rubbles || []).filter(r => r.hp > 0).map(r => { let b = null; try { b = rubbleBox(r); } catch (e) { } return { flag: r.flag, hp: r.hp, x: b && b.x, w: b && b.w, y: b && b.y, h: b && b.h }; });
    return {
      t: Date.now(), sim: G.simClock || 0, state: G.state, room: G.roomId,
      w: G.roomDef ? G.roomDef.w : 0, h: G.grid ? G.grid.length : 0,
      menu: G.state === 'MENU' && typeof menuOptions === 'function' ? { opts: menuOptions(), i: G.menuIdx } : null,
      diffIdx: G.diffIdx,
      // RISING THROUGH A HATCH she steers her own landing (owner, 2026-10-13):
      // the ledge beside the hole she just came up through, planned once at
      // the crossing, so the walker can aim for it like a player would
      // (timed on the sim clock from the moment this crossing is first seen:
      // one rise only, never every jump after it)
      upLedge: (() => {
        const V = G.vlinkLast;
        if (!P || !V || V.side !== 'T') return null;
        if (!window.__upLed || window.__upLed.v !== V) {
          let led = null;
          if (!P.on) try { led = topLedge(G.roomId, P.x, P.y, P.face || 1, true); } catch (e) { }
          window.__upLed = { v: V, t0: G.simClock || 0, x1: led ? led.x1 : null };
        }
        if (P.on || (G.simClock || 0) - window.__upLed.t0 > 2.5 || window.__upLed.x1 == null) return null;
        return { x1: window.__upLed.x1 };
      })(),
      p: P ? { x: P.x, y: P.y, vx: P.vx, vy: P.vy, on: !!P.on, face: P.face, cores: P.cores, max: P.maxCores ? P.maxCores() : 0, volts: P.volts, dead: !!P.dead, iT: P.iT || 0,
        healT: P.healT || 0, chargeT: P.chargeT || 0, swing: !!P.swing, stun: P.stunT || 0, dashCD: P.dashCD || 0, dz: P.dizzyT || 0 } : null,
      flags: Object.keys(f).filter(k => f[k]), bag: Object.keys((G.save && G.save.bag) || {}).filter(k => G.save.bag[k]),
      items: (G.save && G.save.items) || {}, scrap: G.save ? G.save.scrap : 0, iq: G.save ? G.save.iq | 0 : 0,
      bench: G.save && G.save.bench ? G.save.bench.room : null, deaths: G.save ? G.save.deaths | 0 : 0,
      weapon: typeof weaponMode === 'function' && G.save ? weaponMode() : null,
      canHeal: typeof healUnlocked === 'function' && G.save ? healUnlocked() : false,
      canBurst: typeof burstUnlocked === 'function' && G.save ? burstUnlocked() : false,
      burstVolts: typeof BURST_VOLTS === 'number' ? BURST_VOLTS : 66, healCost: P && P.healCost ? P.healCost() : 33,
      dialog: G.dialog ? { name: G.dialog.name || '', line: G.dialog.lines[G.dialog.i] || '', i: G.dialog.i, n: G.dialog.lines.length, art: G.dialog.art || null, demo: G.dialog.demo || null } : null,
      tut: st ? { id: st.id, i: G.tut.i, hold: G.tut.hold || 0, action: tp && tp.action, tx: tp && tp.target && tp.target.x, hint: tp && typeof isHero === 'function' && isHero() ? ctlFill(t(tp.hint)) : '', label: tp && tp.label ? t(tp.label) : '' } : null,
      goal, toasts: (G.toasts || []).map(q => q.text),
      near: G.near ? { type: G.near.type, extra: G.near.extra || null } : null,
      en, boss: B ? { k: B.kind, x: Math.round(B.x), y: Math.round(B.y), w: B.w, h: B.h, hp: B.hp, max: B.maxHp || B.hp0 || null, st: B.st, dead: !!B.dead, tame: !!B.tame, meet: !!B.meet, face: B.face, t: B.t, wind: B.windT || 0, cx: B.cx ? B.cx() : B.x + B.w / 2, cy: B.cy ? B.cy() : B.y + B.h / 2, vx: B.vx || 0, vy: B.vy || 0, on: !!B.on, purified: !!(B.purified || B.freed), hide: B.hideK == null ? 1 : B.hideK, turned: B.turnedT || 0, shocks: (B.nfShocks || []).map(q => [Math.round(q.x), q.dir]), orbs: (B.nfOrbs || []).map(q => [Math.round(q.x), Math.round(q.y), Math.round(q.vx)]),
        // GRAVEHORN's horns in the air and the rocks over the floor: what is on screen
        gh: B.kind === 'horn' && B.missiles ? { phase: B.phase, big: B.hornBig !== false, small: B.hornSmall !== false,
          m: B.missiles.map(m => ({ x: Math.round(m.x), y: Math.round(m.y), vx: Math.round(m.vx), vy: Math.round(m.vy), ph: m.ph, locked: !!m.locked })),
          r: B.rocks.map(r => ({ x: Math.round(r.x), ph: r.ph })) } : null } : null, projs,
      doors, rub, dmg: Object.assign({}, G.dmgLog || {}),
      busy: { trans: !!G.trans, gate: !!G.gateWalk, wake: !!G.wake, ask: typeof wrAsk === 'function' && wrAsk(), cut: !!G.cut, entry: !!G.bossEntry, meet: G.meet ? { ph: G.meet.ph, inter: !!G.meet.interactive } : null, brk: G.break ? G.break.ph || 1 : null, rech: !!G.recharge, finish: !!G.finish, hitStop: G.hitStop || 0 },
      panels: G.state === 'PANELS',
      lesson: G.lesson && !(G.lesson.hold > 0) ? G.lesson.id : null,
      pan: G.state === 'PANELS' && G.panels && G.panels.seq ? { id: G.panels.seq.id, i: G.panels.i, n: (G.panels.list || []).length } : null,
      repair: G.state === 'REPAIR' ? (() => { const r = document.getElementById('ratchet-repair'); const a = document.activeElement; return { hint: (r && r.querySelector('#repair-hint') || {}).textContent || '', prog: (r && r.querySelector('.repair-progress') || {}).textContent || '', focus: a && a.dataset ? (a.dataset.piece ? 'piece:' + a.dataset.piece : a.dataset.target ? 'target:' + a.dataset.target : a.classList.contains('repair-power') ? 'power' : (a.textContent || '').slice(0, 20)) : null, focusLabel: a ? (a.getAttribute('aria-label') || a.textContent || '') : '', targets: r ? [...r.querySelectorAll('[data-target]')].map(b => ({ name: b.dataset.target, label: b.getAttribute('aria-label') || b.textContent || '' })) : [], selected: !!(r && r.querySelector('.selected')) }; })() : null,
      trial: G.state === 'TRIAL' && typeof TRI !== 'undefined' ? { game: TRI.game, phase: TRI.memPhase, seq: TRI.memSeq ? TRI.memSeq.slice() : null, st: TRI.st } : null,
      shop: G.state === 'SHOP' && typeof SHOP !== 'undefined' ? { idx: G.shopIdx, n: SHOP.length, type: SHOP[G.shopIdx] && SHOP[G.shopIdx].type } : null,
    };
  });
}
// a narrower look, for the moments a body reacts in: her feet and the duel's floor, nothing else
// (a full look costs about 40 ms on this machine; a ring crest crosses 16 px of her in 80)
async function liteDuel() {
  return page.evaluate(() => {
    const P = player, e = (G.enemies || []).find(q => q && q.kind === 'sage' && !q.dead);
    return { t: Date.now(), px: P.x + P.w / 2, on: !!P.on, st: e ? e.tSt || null : null,
      rr: e ? (e.rr || []).map(r => [r.x, r.r]) : [], waves: e ? (e.waves || []).map(w => [w.x, w.dir]) : [],
      marks: e ? (e.marks || []).filter(k => k.t > -0.25).map(k => k.x) : [], beads: e ? (e.beads || []).length : 0 };
  });
}
async function roomInfo() {
  return page.evaluate(() => {
    const w = G.roomDef.w, h = G.grid.length, rows = [];
    for (let y = 0; y < h; y++) { let r = ''; for (let x = 0; x < w; x++) r += (tileAt(x, y) || '.'); rows.push(r); }
    const ex = G.roomDef.exits || {}, exits = {};
    for (const k of ['L', 'R', 'T', 'B']) if (ex[k]) exits[k] = typeof ex[k] === 'object' ? { to: ex[k].to, open: typeof exitOpen === 'function' ? !!exitOpen(ex[k]) : true } : { to: ex[k], open: true };
    const statics = (G.statics || []).map(q => ({ type: q.type, extra: q.extra || null, x: q.x, y: q.y, w: q.w, h: q.h, opened: !!q.opened }));
    // the drawn surface she really stands on (js/game.js groundColumnAt)
    let hf = null;
    try { const cur = typeof surfaceCurve === 'function' ? surfaceCurve() : null; if (cur) hf = { step: SURF_STEP, n: cur.N, y: Array.from(cur.y, v => isNaN(v) ? null : v), t: Array.from(cur.raw, v => isNaN(v) ? null : v) }; } catch (e) { }
    return { id: G.roomId, w, h, rows, exits, tGap: G.grid.tGap || null, statics, sky: !!G.roomDef.sky, hf,
      dash: typeof hasMod === 'function' && !!hasMod('dash') };
  });
}
// THE MAP: room adjacency, as the map screen knows it (ROOMS exits + doors)
async function worldGraph() {
  return page.evaluate(() => {
    const out = {};
    for (const id of Object.keys(ROOMS)) {
      const d = ROOMS[id], ex = d.exits || {}, links = [];
      for (const k of ['L', 'R', 'T', 'B']) if (ex[k]) links.push({ via: k, to: typeof ex[k] === 'object' ? ex[k].to : ex[k], flag: typeof ex[k] === 'object' ? (ex[k].flag || null) : null, or: typeof ex[k] === 'object' ? (ex[k].or || null) : null });
      let ds = []; try { ds = gateDoorsAll(id); } catch (e) { }
      for (const g of ds) links.push({ via: 'door', to: g.to, need: g.need || g.lock || null, at: g.at });   // a locked ring is a closed door (A4's waits for NULLFANG)
      out[id] = links;
    }
    return out;
  });
}

// ===========================================================================
// THE RUN
// ===========================================================================
const R = { deaths: 0, rooms: [], interactions: [], defects: [], missions: [] };
let S = null, prevS = null;
let model = null, modelKey = '', info = null;
let lastGoal = null, lastChip = null, lastToasts = '', lastDialog = '', lastRoom = null, lastState = null;
let flagsSeen = new Set();

function diffLog(s) {
  if (s.room !== lastRoom) { log('ROOM ' + (lastRoom || '-') + ' -> ' + s.room + (s.p ? '  at x=' + Math.round(s.p.x) : '')); R.rooms.push(s.room); lastRoom = s.room; }
  if (s.state !== lastState) { log('STATE ' + lastState + ' -> ' + s.state); lastState = s.state; }
  if (s.pan && (s.pan.id + s.pan.i) !== R.lastPan) { R.lastPan = s.pan.id + s.pan.i; log('MANHWA ' + s.pan.id + ' panel ' + (s.pan.i + 1) + '/' + s.pan.n); R.pansSeen = R.pansSeen || new Set(); R.pansSeen.add(s.pan.id); if (s.pan.id === 'ch2' || /teaser/.test(s.pan.id)) R.teaserSeen = 1; }
  if (s.goal !== lastGoal) { log('OBJECTIVE "' + s.goal + '"'); lastGoal = s.goal; }
  const chip = s.tut ? s.tut.id + ' | ' + (s.tut.label || '') + ' | ' + (s.tut.hint || '') : null;
  if (chip !== lastChip) { log('CHIP ' + (chip || '(none)')); lastChip = chip; }
  const tt = s.toasts.join(' / ');
  if (tt && tt !== lastToasts) log('TOAST ' + tt);
  lastToasts = tt;
  for (const f of s.flags) if (!flagsSeen.has(f)) { if (flagsSeen.size || !SEGMENT) log('FLAG +' + f); flagsSeen.add(f); }
  if (s.dialog) {
    const dk = s.dialog.name + '|' + s.dialog.i + '|' + s.dialog.line;
    if (dk !== lastDialog) { log('SAY ' + (s.dialog.name ? s.dialog.name + ': ' : '') + JSON.stringify(s.dialog.line) + (s.dialog.art ? ' [card ' + s.dialog.art + ']' : '')); lastDialog = dk; }
  }
  if (prevS && prevS.p && s.p && s.deaths > prevS.deaths) { R.deaths++; log('DEATH #' + R.deaths + ' in ' + s.room + ' (save deaths ' + s.deaths + ')'); }
  if (prevS && prevS.p && s.p && s.p.cores < prevS.p.cores && prevS.room === s.room) {
    const px = s.p.x + 12, py = s.p.y + 18;
    const near = s.en.concat(s.boss ? [{ k: s.boss.k, x: s.boss.x, y: s.boss.y, w: s.boss.w, h: s.boss.h, st: s.boss.st }] : []).map(e => ({ e, d: Math.hypot(e.x + e.w / 2 - px, e.y + e.h / 2 - py) })).sort((a, b) => a.d - b.d)[0];
    const pj = s.projs.map(q => Math.hypot(q.x - px, q.y - py)).sort((a, b) => a - b)[0];
    // what struck her, as the game itself names it (G.dmgLog, the blow's source)
    const src = Object.keys(s.dmg || {}).filter(k => (s.dmg[k] | 0) > ((prevS.dmg || {})[k] | 0)).join('+');
    const sgP = prevS.en.find(e => e.k === 'sage' && e.sg && e.sg.st);
    const how = sgP ? ' [agent ' + sgP.sg.st + ' dist ' + Math.round(Math.abs(sgP.x + sgP.w / 2 - prevS.p.x - 12)) + (prevS.p.on ? ' she on' : ' she air') + ' held ' + [...HELD].join('+') + ']' : '';
    const nP = prevS.en.filter(e => !e.sg).map(e => ({ e, d: Math.hypot(e.x + e.w / 2 - prevS.p.x - 12, e.y + e.h / 2 - prevS.p.y - 18) })).sort((a, b) => a.d - b.d)[0];
    const was = nP ? ' [' + nP.e.k + ' was ' + JSON.stringify({ d: Math.round(nP.d), dx: Math.round(nP.e.x + nP.e.w / 2 - prevS.p.x - 12), cr: +(nP.e.cr || 0).toFixed(2), air: nP.e.wa, lt: +(nP.e.lt || 0).toFixed(2), co: +(nP.e.co || 0).toFixed(2), lu: +(nP.e.lu || 0).toFixed(2), wd: +(nP.e.wd || 0).toFixed(2), vx: nP.e.vx, sheOn: prevS.p.on, held: [...HELD].join('+') }) + ']' : '';
    log('HURT ' + prevS.p.cores + ' -> ' + s.p.cores + ' in ' + s.room + (src ? ' by ' + src : '') + how + was + (near ? ' (nearest ' + near.e.k + (near.e.st ? '/' + near.e.st : '') + ' at ' + Math.round(near.d) + ' px)' : '') + (pj != null && pj < 60 ? ' (a shot ' + Math.round(pj) + ' px away)' : ''));
  }
  if (prevS && prevS.scrap !== s.scrap) log('SCRAP ' + prevS.scrap + ' -> ' + s.scrap);
  if (prevS && JSON.stringify(prevS.items) !== JSON.stringify(s.items)) log('ITEMS ' + JSON.stringify(s.items));
  if (prevS && prevS.bag.join() !== s.bag.join()) log('BAG ' + s.bag.join(','));
  if (prevS && prevS.bench !== s.bench) log('SAVEPOINT ' + prevS.bench + ' -> ' + s.bench);
  if (prevS && prevS.weapon !== s.weapon) log('WEAPON ' + prevS.weapon + ' -> ' + s.weapon);
}

let frameN = 0;
async function frame(name) {
  const f = path.join(OUT, 'frames', String(frameN++).padStart(3, '0') + '-' + name + '.png');
  try { await page.screenshot({ path: f }); log('FRAME ' + path.basename(f)); } catch (e) { }
}

// ---------------- menus and readers ----------------
let lastPress = 0;
async function readerPress(key = 'KeyE') {
  // a reader's pace (js/overlay.js): a press inside 0.22 s of the last is a mash
  // (and a human one: about 0.6 s between presses, so the video can be read too)
  if (Date.now() - lastPress < (+process.env.CAMPAIGN_READ_MS || 600)) return;
  lastPress = Date.now();
  await tap(key, 50);
}
async function handleMenus(s) {
  if (s.state === 'MENU') {
    await hold([]);
    const want = SEGMENT ? 'continue' : 'newgame';
    const i = s.menu.opts.indexOf(want);
    if (i < 0) { log('MENU has no ' + want + ': ' + s.menu.opts.join(',')); await sleep(500); return true; }
    if (s.menu.i !== i) { await tap('ArrowDown'); await sleep(150); return true; }
    log('MENU choose "' + want + '"'); await tap('Enter'); await sleep(400); return true;
  }
  if (s.state === 'CUT' || s.state === 'CINE') {
    await hold([]);
    // CAMPAIGN_SKIPFILM=1: the player's own skip (Escape) for quick dev runs
    if (process.env.CAMPAIGN_SKIPFILM === '1' && !R.filmSkipLogged) { R.filmSkipLogged = 1; log('FILM skipped with Escape (player option)'); await tap('Escape'); await sleep(300); return true; }
    await readerPress('Enter'); await sleep(120); return true;
  }
  if (s.state === 'DIFF') {
    await hold([]);
    if (s.diffIdx !== DIFF) { await tap(s.diffIdx > DIFF ? 'ArrowUp' : 'ArrowDown'); await sleep(200); return true; }
    log('DIFFICULTY row ' + DIFF + ' chosen through the menu' + (DIFF === 0 ? ' (the easiest preset — disclosed assist)' : ''));
    await frame('difficulty');
    await tap('Enter'); await sleep(500); return true;
  }
  if (s.state === 'WHO') { await tap('Enter'); await sleep(300); return true; }
  if (s.state === 'PURIFY') { await hold([]); await sleep(150); await hold(['KeyE']); await sleep(1900); await hold([]); await sleep(300); return true; }
  if (s.state === 'DIALOG') { await hold([]); await readerPress('KeyE'); await sleep(60); return true; }
  if (s.state === 'PANELS') { await hold([]); await readerPress('Enter'); await sleep(80); return true; }
  if (s.state === 'COMICS') { await hold([]); await tap('Escape'); await sleep(200); return true; }
  if (s.state === 'OFFER') { await hold([]); log('OFFER on screen'); await readerPress('Enter'); await sleep(200); return true; }
  if (s.state === 'DEAD') { await hold([]); await sleep(150); return true; }
  if (s.state === 'GAMEOVER') { log('GAME OVER screen'); throw new Error('game over'); }
  if (s.state === 'PAUSE' || s.state === 'MAP' || s.state === 'BAG') { log('closing ' + s.state); await tap('Escape'); await sleep(250); return true; }
  if (s.state === 'REPAIR') { await doRepair(s); return true; }
  if (s.state === 'SHOP') { await doShop(s); return true; }
  if (s.state === 'TRIAL') { await doTrial(s); return true; }
  return false;
}
// THE REPAIR BOARD, BY KEYBOARD. Focus starts on the piece the board wants; the
// hint names where it goes. Arrows move focus, Enter takes and places.
let repairTried = new Set();
async function doRepair(s) {
  await hold([]);
  const r = s.repair;
  if (!R.repairShot) { R.repairShot = 1; await frame('repair-board'); log('REPAIR board: "' + r.hint + '" ' + r.prog + ' focus=' + r.focus); }
  if (r.focus === 'power') { log('REPAIR power'); await tap('Enter'); await sleep(600); return; }
  if (r.focus && r.focus.startsWith('piece:') && !r.selected) { log('REPAIR take ' + r.focus + ' ("' + r.hint + '")'); await tap('Enter'); await sleep(250); return; }
  if (r.selected) {
    // WHERE DOES IT GO? The hint names the target in the board's own words
    // ("...to the + terminal"); the labels are all on screen. A full label in
    // the hint wins; otherwise the one label word no other target shares.
    if (!/try|wrong|again/i.test(r.hint)) R.repairHint = r.hint;
    const hint = (R.repairHint || r.hint || '').toLowerCase();
    const labs = r.targets.map(q => ({ name: q.name, lab: q.label.toLowerCase().trim() }));
    let want = labs.find(q => q.lab && hint.includes(q.lab));
    if (!want) {
      const words = q => q.lab.split(/\s+/).filter(w => w.length > 2);
      want = labs.find(q => words(q).some(w => hint.includes(w) && !labs.some(o => o !== q && words(o).includes(w))));
    }
    const wantFocus = want ? 'target:' + want.name : null;
    if (wantFocus && r.focus === wantFocus) { log('REPAIR place on ' + r.focus + ' (the hint names "' + want.lab + '")'); await tap('Enter'); await sleep(300); return; }
    if (!wantFocus && r.focus && r.focus.startsWith('target:') && !repairTried.has(r.prog + '|' + r.focus)) {
      repairTried.add(r.prog + '|' + r.focus); log('REPAIR the hint names no label; trying ' + r.focus); await tap('Enter'); await sleep(300); return;
    }
    await tap('ArrowRight'); await sleep(120); return;
  }
  await tap('ArrowRight'); await sleep(120);
}
async function doShop(s) {
  await hold([]);
  if (!R.shopShot) { R.shopShot = 1; await sleep(400); await frame('counter'); }
  if (s.flags.includes('heal')) { log('SHOP leave'); await tap('Escape'); await sleep(300); return; }
  if (s.shop.type !== 'cell') { await tap('ArrowDown'); await sleep(200); return; }
  log('SHOP buy the marked row (' + s.shop.type + ') with ' + s.scrap + ' scrap'); await tap('Enter'); await sleep(400);
}
async function doTrial(s) {
  await hold([]);
  const tr = s.trial;
  if (tr && tr.game === 'mem' && tr.phase === 'input' && tr.st !== 'pre') {
    if (!R.trialShot) { R.trialShot = 1; await frame('monument-puzzle'); }
    log('PUZZLE memory: the monument played ' + tr.seq.length + ' notes; answering');
    const KEY = ['ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'];
    for (const k of tr.seq) { await tap(KEY[k], 40); await sleep(110); }
    await sleep(400);
  } else if (tr && tr.game !== 'mem') { log('PUZZLE kind ' + tr.game + ' (no solver yet)'); await sleep(500); }
  else await sleep(120);
}

// ---------------- the opening: follow the chip ----------------
async function followChip(s) {
  const tt = s.tut;
  if (!tt) return false;
  if (tt.hold > 0 || s.busy.rech || s.busy.wake || s.busy.gate || s.busy.trans) { await hold([]); await sleep(80); return true; }
  const x = s.p.x + 12;
  const a = tt.action;
  if (a === 'MOVE' || !a) {
    const right = ['out', 'go', 'move'].includes(tt.id) || tt.tx == null || tt.tx > x + 6;
    if (tt.tx != null && Math.abs(tt.tx - x) < 70 && !['out', 'go', 'move'].includes(tt.id)) {
      await hold([]); await tap(right ? 'ArrowRight' : 'ArrowLeft', 45); await sleep(150);
    } else { await hold([right ? 'ArrowRight' : 'ArrowLeft']); await sleep(70); }
    // a step in the road: the planner would see it, the chip does not say JUMP
    if (prevS && prevS.p && Math.abs(prevS.p.x - s.p.x) < 0.5 && s.p.on && HELD.size) { await tap('Space', 200); }
  } else if (a === 'JUMP') { await hold(['ArrowRight']); await tap('Space', 220); await sleep(80); }
  else if (a === 'UP') { await hold([]); await tap('ArrowUp', 80); await sleep(220); }
  else if (a === 'INT') { await hold([]); await tap('KeyE', 60); await sleep(220); }
  else if (a === 'ATK' && tt.id === 'burst') { await hold([]); log('BURST: holding attack'); await page.keyboard.down('KeyX'); await sleep(950); await page.keyboard.up('KeyX'); await sleep(400); }
  else if (a === 'ATK') { await hold([]); await tap('KeyX', 50); await sleep(260); }
  else if (a === 'HEAL') { await hold([]); log('HEAL: holding heal'); await page.keyboard.down('KeyF'); await sleep(1600); await page.keyboard.up('KeyF'); await sleep(200); }
  else { await hold([]); await sleep(90); }
  return true;
}

// ---------------- moving with the planner ----------------
let flight = null;       // the jump in the air: { prog, t0 }
let stall = { k: -1, since: 0, best: Infinity };
async function ensureModel() {
  // (which exits are open is part of the plan: A3 planned before NULLFANG kept its shut hatch after he opened it)
  const sig = await page.evaluate(() => { const ex = G.roomDef.exits || {}; const op = ['L', 'R', 'T', 'B'].filter(k => ex[k] && (typeof ex[k] !== 'object' || typeof exitOpen !== 'function' || exitOpen(ex[k]))).join('');
    // ...and what the tiles ARE: a floor the story seals and unseals answers tileAt differently with no
    // tile broken (js/progress.js pgHubSealed: A2's hatch is rock until the first meeting, and a plan
    // made before it walked her back and forth looking for a way down that its map said was rock)
    let hsh = 0; const H = (G.grid && G.grid.length) || 0, Wd = G.roomDef.w || 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < Wd; x++) hsh = (hsh * 31 + ((tileAt(x, y) || '.').charCodeAt(0))) | 0;
    return G.roomId + '|' + Object.keys(G.save.broken || {}).length + '|' + (G.grid && G.grid.length) + '|' + op + '|' + hsh + '|' + (typeof hasMod === 'function' && hasMod('dash') ? 'D' : ''); });
  if (sig === modelKey && model) return;
  info = await roomInfo();
  // exits the room will actually let her through right now
  const exits = {};
  for (const k of Object.keys(info.exits)) if (info.exits[k].open) exits[k] = info.exits[k].to;
  const t0 = Date.now();
  model = roomModel({ ...info, exits });
  model.pen = new Map();
  modelKey = sig;
  log('PLAN room ' + info.id + ': ' + model.nodes.length + ' standable tiles, ' + model.edges.reduce((a, e) => a + e.length, 0) + ' moves (' + (Date.now() - t0) + ' ms)');
}
// goal: { exit:'L'|'R'|'T'|'B' } | { x, tol, y? }   (world px)
let curGoalKey = '', curD = null;
function goalTest(goal) {
  if (goal.exit) return { exit: goal.exit };
  return { test: n => Math.abs(n.x * TL + 16 - goal.x) <= Math.max(17, goal.tol || 20) && (goal.y == null || Math.abs((n.y + 1) * TL - goal.y) <= (goal.ytol || 48)) };
}
// one decision of the walker; returns 'arrived' | 'moving' | 'stuck'
async function walkTo(s, goal) {
  await ensureModel();
  const gk = modelKey + '|' + JSON.stringify(goal) + '|' + model.pen.size;
  if (gk !== curGoalKey) { curD = distTo(model, goalTest(goal)); if (gk.split('|')[0] !== curGoalKey.split('|')[0] || !curGoalKey.includes(JSON.stringify(goal))) stall = { k: -1, since: Date.now(), best: Infinity }; curGoalKey = gk; }
  const p = s.p;
  if (!p.on && s.upLedge) {
    flight = null;                       // the jump that brought her up is spent
    const dx = s.upLedge.x1 - p.x;
    await hold(Math.abs(dx) > 6 ? [dx < 0 ? 'ArrowLeft' : 'ArrowRight'] : []);
    return 'moving';
  }
  if (flight) {
    // GAME time, not wall time: on a slow machine the world runs below real
    // time (SIM_MAX), and a jump held for 0.3 wall seconds is held longer in it
    // (extrapolated between snapshots, which arrive about one slow frame late)
    const t = Math.max(s.sim - flight.t0, (Date.now() - flight.w0) / 1000 * RATE);
    const pr = flight.prog;
    // landed = seen in the air, then seen on the ground again (the first
    // snapshots after the press still show her standing: the press lands late)
    if (!p.on) flight.air = true;
    if (!flight.air && t > flight.lead + 0.45) { if (DEBUG) log("  jump never left the ground"); flight = null; }
    else if (flight.air && p.on) {
      const k = model.cellOf(p.x, p.y);
      if (flight.want != null && k !== flight.want && k >= 0) {
        if (DEBUG) log("  landed " + JSON.stringify(model.nodes[k]) + " wanted " + JSON.stringify(model.nodes[flight.want]) + " at x=" + Math.round(p.x) + " y=" + Math.round(p.y));
        const key = flight.from + '>' + flight.want;
        model.pen.set(key, (model.pen.get(key) || 0) + 0.6);
      }
      flight = null;
    } else if (t > 3.5) flight = null;
    else {
      // program time begins when the game sees the press (one lead later);
      // the run is let go as the sim says she touches down, so she does not
      // carry on off a narrow ledge while the next snapshot is on its way
      const tp = t - flight.lead;
      const dir = (tp >= pr.d0 && tp < pr.d1 && tp < flight.landT - flight.lead * 0.5) ? pr.dir : 0;
      await hold([dir < 0 ? 'ArrowLeft' : dir > 0 ? 'ArrowRight' : null, pr.hold > 0 && tp < pr.hold ? 'Space' : null]);
      // the dash, thrown on the planned beat (the key lands a look late: thrown that much early)
      if (pr.dash != null && !flight.dashed && tp >= pr.dash - flight.lead) {
        flight.dashed = 1; await hold([pr.dir < 0 ? 'ArrowLeft' : 'ArrowRight', 'Space']); await tap('KeyC', 40);
        if (DEBUG) log('  DASH in the air at ' + tp.toFixed(2) + ' s');
      }
      return 'moving';
    }
  }
  if (goal.exit === undefined && Math.abs(p.x + 12 - goal.x) <= (goal.tol || 20) && (goal.y == null || Math.abs(p.y + PH - goal.y) <= (goal.ytol || 48)) && p.on) { await hold([]); return 'arrived'; }
  if (!p.on) { await hold(HELD.has('ArrowLeft') ? ['ArrowLeft'] : HELD.has('ArrowRight') ? ['ArrowRight'] : []); return 'moving'; }
  const cur = model.cellOf(p.x, p.y);
  if (cur < 0) { await hold([p.face > 0 ? 'ArrowRight' : 'ArrowLeft']); return 'moving'; }
  if (!goal.exit && curD[cur] === 0) {
    // on a goal tile: settle on the exact x
    const dx = goal.x - (p.x + 12);
    if (Math.abs(dx) <= (goal.tol || 20)) { await hold([]); return 'arrived'; }
    if (Math.abs(dx) < 48) { await hold([]); if (Math.abs(p.vx) < 30) await tap(dx > 0 ? 'ArrowRight' : 'ArrowLeft', 35); return 'moving'; }
    await hold([dx > 0 ? 'ArrowRight' : 'ArrowLeft']); return 'moving';
  }
  // stall watch: progress is the distance dropping
  if (curD[cur] < stall.best - 0.05) { stall.best = curD[cur]; stall.since = Date.now(); }
  if (Date.now() - stall.since > 9000) { stall.best = Infinity; stall.since = Date.now(); return 'stuck'; }
  let best = null, bc = Infinity;
  for (const e of model.edges[cur]) {
    const pen = model.pen.get(cur + '>' + (e.exit || e.to)) || 0;
    const c = e.cost + pen + (e.exit ? (goal.exit === e.exit ? 0 : Infinity) : curD[e.to]);
    if (c < bc) { bc = c; best = e; }
  }
  if (!best || !isFinite(bc)) return 'stuck';
  if (DEBUG && Date.now() - (R.dbgT || 0) > 1500) { R.dbgT = Date.now(); log("  at " + JSON.stringify(model.nodes[cur]) + " D=" + curD[cur].toFixed(2) + " next " + (best.walk ? "walk " + best.walk : (best.exit || JSON.stringify(model.nodes[best.to])) + " " + JSON.stringify(best.prog)) + " x=" + Math.round(p.x) + " y=" + Math.round(p.y)); }
  if (best.walk) {
    // follow the walk chain to where the next jump (or the goal) is, and slow
    // for it: at a dozen frames a second a held key overruns a 3-tile ledge
    let k = cur, steps = 0, endsInJump = false;
    while (steps++ < 60) {
      let nb = null, nc = Infinity;
      for (const e of model.edges[k]) { const pen = model.pen.get(k + '>' + (e.exit || e.to)) || 0; const c = e.cost + pen + (e.exit ? (goal.exit === e.exit ? 0 : Infinity) : curD[e.to]); if (c < nc) { nc = c; nb = e; } }
      if (!nb || !nb.walk || nb.exit || curD[k] === 0) {
        endsInJump = !!(nb && !nb.walk);
        // a RUNNING jump the same way is taken at speed: no slowing for it
        if (nb && nb.prog && nb.prog.vx0 && Math.sign(nb.prog.vx0) === best.walk) endsInJump = 'run';
        // ...and a chain that ends in the room's own exit is walked straight through it: the room's
        // edge read as a ledge, she braked a tile short of the doorway and stood there until the
        // stall watch gave up on her, nine seconds at nearly every side exit of the meadow
        if (nb && nb.exit) endsInJump = 'run';
        break;
      }
      k = nb.to;
    }
    const tx = model.nodes[k].x * TL + (TL - PW) / 2;
    const ddx = tx - p.x;
    const room2 = Math.abs(ddx), brake = (p.vx * p.vx) / (2 * 2900) + Math.abs(p.vx) * FRAME_S * RATE * 1.5;
    const ledge = !model.stand(model.nodes[k].x + Math.sign(ddx || best.walk), model.nodes[k].y);
    if (endsInJump === 'run' || !(endsInJump || ledge) || room2 > brake + 24) { await hold([best.walk < 0 ? 'ArrowLeft' : 'ArrowRight']); return 'moving'; }
    await hold([]);
    if (Math.abs(p.vx) < 40 && room2 > 6) await tap(ddx > 0 ? 'ArrowRight' : 'ArrowLeft', room2 > 20 ? 60 : 30);
    return 'moving';
  }
  if (best.drop != null) {
    // centre over the hole in short taps, then stand still: she falls through it
    const tx = best.drop * TL + (TL - PW) / 2, ddx = tx - p.x;
    if (DEBUG) log('  DROP through the hole at tile ' + best.drop + ' (dx ' + Math.round(ddx) + ')');
    await hold([]);
    if (Math.abs(ddx) > 3 && Math.abs(p.vx) < 30) await tap(ddx > 0 ? 'ArrowRight' : 'ArrowLeft', Math.abs(ddx) > 16 ? 60 : 30);
    return 'moving';
  }
  const pr = best.prog;
  const n = model.nodes[cur];
  const x0 = n.x * TL + (TL - PW) / 2;
  // does the planned move work from where she ACTUALLY is?
  // THE KEYS LAND LATE: the snapshot is about a frame old and the press is
  // seen a frame later, so she keeps doing what she is doing for LEAD game
  // seconds before the jump begins. Predict that, then test the jump.
  const heldDir = HELD.has('ArrowRight') ? 1 : HELD.has('ArrowLeft') ? -1 : 0;
  const lead = clamp(1.5 * FRAME_S * RATE, 0.02, 0.2);
  const st0 = { x: p.x, y: p.y, vx: p.vx, vy: 0, on: true, coy: 0.1, jb: 0 };
  for (let tt = 0; tt < lead; tt += DT) simStep(model, st0, heldDir, false, false);
  const standing = !pr.vx0;
  const r = st0.on ? simulate(model, st0, pr) : { fail: 'air' };
  const okSpeed = standing ? Math.abs(p.vx) < 60 : p.vx * pr.dir > 240;
  const ok = okSpeed && (r.exit ? r.exit === best.exit : (r.node != null && (r.node === best.to || curD[r.node] < curD[cur] - 0.15)));
  if (ok) {
    flight = { prog: pr, t0: s.sim, w0: Date.now(), from: cur, want: best.exit ? null : best.to, lead, landT: r.exit ? 99 : r.t };
    if (DEBUG) log("  jump " + JSON.stringify(model.nodes[cur]) + " -> " + (best.exit || JSON.stringify(model.nodes[best.to])) + " prog " + JSON.stringify(pr) + " from x=" + Math.round(p.x) + " y=" + Math.round(p.y) + " vx=" + Math.round(p.vx));
    const dir = pr.dir && pr.d0 === 0 ? pr.dir : 0;
    // a jump is an EDGE: a Space still held from the last landing must come up first
    if (pr.hold > 0 && HELD.has('Space')) { HELD.delete('Space'); await page.keyboard.up('Space'); await sleep(Math.round(FRAME_S * 1000 * 1.2)); }
    await hold([dir < 0 ? 'ArrowLeft' : dir > 0 ? 'ArrowRight' : null, pr.hold > 0 ? 'Space' : null]);
    return 'moving';
  }
  if (pr.vx0) {
    // a running jump: get behind the takeoff and run through it
    const rel = (p.x - x0) * pr.dir;
    if (rel > -24 || (flight === null && Math.abs(p.vx) < 200 && rel > -56)) { await hold([pr.dir > 0 ? 'ArrowLeft' : 'ArrowRight']); return 'moving'; }
    await hold([pr.dir > 0 ? 'ArrowRight' : 'ArrowLeft']); return 'moving';
  }
  // a standing jump: stop on the takeoff (any spot where the jump tests good will do)
  const dx = x0 - p.x;
  const brake = (p.vx * p.vx) / (2 * 2900) + Math.abs(p.vx) * FRAME_S * RATE;
  if (Math.abs(dx) > 40 && !(Math.sign(dx) === Math.sign(p.vx) && Math.abs(dx) < brake)) { await hold([dx > 0 ? 'ArrowRight' : 'ArrowLeft']); return 'moving'; }
  await hold([]);
  if (Math.abs(p.vx) > 30) return 'moving';
  if (Math.abs(dx) > 4) { await tap(dx > 0 ? 'ArrowRight' : 'ArrowLeft', Math.abs(dx) > 16 ? 60 : 30); await sleep(40); return 'moving'; }
  // aligned and it still does not land: the plan is wrong here; learn it
  const key = cur + '>' + (best.exit || best.to);
  model.pen.set(key, (model.pen.get(key) || 0) + 1);
  return 'moving';
}

// ---------------- the missions ----------------
// Each mission is a goal the objective line (or the story) has given her;
// done() reads the save; step() decides the next key.
let G_GRAPH = null;
function roomPath(from, to, flags) {
  const q = [[from]], seen = new Set([from]);
  while (q.length) {
    const pth = q.shift(), cur = pth[pth.length - 1];
    if (cur === to) return pth;
    for (const l of (G_GRAPH[cur] || [])) {
      if (l.need && !flags.includes(l.need)) continue;
      if (l.flag && !flags.includes(l.flag) && !(l.or || []).some(f => flags.includes(f))) continue;
      if (seen.has(l.to)) continue;
      seen.add(l.to); q.push(pth.concat([l.to]));
    }
  }
  return null;
}
// leave the current room toward `next`
async function leaveToward(s, next) {
  const links = (G_GRAPH[s.room] || []).filter(l => l.to === next);
  const door = links.find(l => l.via === 'door');
  const edge = links.find(l => l.via !== 'door');
  if (edge && (!door || true)) {
    await ensureModel();
    if (model.info.exits[edge.via]) {
      const r = await walkTo(s, { exit: edge.via });
      if (r === 'stuck') await unstick(s, 'exit ' + edge.via + ' toward ' + next);
      return;
    }
  }
  if (door) {
    const d = s.doors.find(q => q.to === next);
    if (!d) { log('door to ' + next + ' is not built here yet'); await sleep(300); return; }
    if (Math.abs(s.p.x + 12 - d.wx) <= 40 && s.p.on) {
      if (d.buried) { await strikeRubble(s, d); return; }
      await hold([]); log('DOOR up at ' + Math.round(d.wx) + ' -> ' + next); await tap('ArrowUp', 90); await sleep(400); return;
    }
    const r = await walkTo(s, { x: d.wx, tol: 30, y: (s.h - 2) * TL, ytol: 200 });
    if (r === 'stuck') await unstick(s, 'door to ' + next);
    return;
  }
  log('no way from ' + s.room + ' to ' + next); await sleep(500);
}
async function strikeRubble(s, d) {
  const rb = s.rub[0];
  if (!rb) { await tap('ArrowUp', 90); return; }
  const cx = rb.x + rb.w / 2, px = s.p.x + 12;
  const dir = cx > px ? 1 : -1;
  if (Math.abs(cx - px) > rb.w / 2 + 30) { await hold([dir > 0 ? 'ArrowRight' : 'ArrowLeft']); await sleep(60); return; }
  await hold([]);
  if (s.p.face !== dir) { await tap(dir > 0 ? 'ArrowRight' : 'ArrowLeft', 30); }
  log('RUBBLE strike (hp ' + rb.hp + ')');
  await tap('KeyX', 50); await sleep(300);
}
async function unstick(s, what) {
  log('STUCK trying to reach ' + what + ' in ' + s.room + ' at x=' + Math.round(s.p.x) + ',y=' + Math.round(s.p.y));
  R.stuck = (R.stuck || 0) + 1;
  await frame('stuck-' + s.room);
  await hold([]);
  await tap('Space', 300);
  await hold([Math.random() < 0.5 ? 'ArrowLeft' : 'ArrowRight']); await sleep(400); await hold([]);
}
async function goRoom(s, target) {
  if (s.room === target) return true;
  const pth = roomPath(s.room, target, s.flags);
  if (!pth) { log('no known path ' + s.room + ' -> ' + target); await sleep(1000); return false; }
  await leaveToward(s, pth[1]);
  return false;
}
async function talkTo(s, extra, why) {
  await ensureModel();
  const npc = info && info.statics.find(q => q.type === 'npc' && q.extra === extra);
  if (!npc) { log('no ' + extra + ' in ' + s.room); await sleep(400); return false; }
  if (s.near && s.near.extra === extra) {
    await hold([]); log('INTERACT ' + extra + (why ? ' (' + why + ')' : '')); R.interactions.push(s.room + ':' + extra);
    await tap('KeyE', 60); await sleep(350); return true;
  }
  const r = await walkTo(s, { x: npc.x + npc.w / 2, tol: 24, y: npc.y + npc.h, ytol: 60 });
  if (r === 'arrived') { await hold([]); await tap(npc.x + npc.w / 2 > s.p.x + 12 ? 'ArrowRight' : 'ArrowLeft', 40); await sleep(120); }
  return false;
}

// ---- combat: the few machines that stand in the road ----
function threat(s) {
  if (!s.p) return null;
  const px = s.p.x + 12, py = s.p.y + PH / 2;
  let best = null, bd = 1e9;
  for (const e of s.en) {
    if (e.calm || e.mech === 'winch' || e.k === 'sage') continue;
    const ex = e.x + e.w / 2, ey = e.y + e.h / 2;
    const dx = Math.abs(ex - px), dy = Math.abs(ey - py);
    const reach = (/crawler|hopper|wolf/.test(e.k) ? 200 : 150) + (e.k === 'guard' ? 90 : 0);   // (the armoured walker is three times its old size)
    if (dx < reach && dy < (e.k === 'flier' || e.k === 'bat' ? 140 : 80) && dx < bd) { bd = dx; best = e; }
  }
  return best;
}
async function fight(s, e) {
  const px = s.p.x + 12, ex = e.x + e.w / 2;
  const dir = ex > px ? 1 : -1;
  const dist = Math.abs(ex - px) - e.w / 2;
  if (!R.fightLog || R.fightLog.k !== e.k || Date.now() - R.fightLog.t > 4000) { R.fightLog = { k: e.k, t: Date.now() }; log('FIGHT ' + e.k + ' (hp ' + Math.round(e.hp) + ') in ' + s.room); }
  // THE WALKER'S AND THE CRAWLER'S BEAT, read as a player reads it (js/entities.js, the guard/crawler
  // case): a coil (the tell, its sound) then a lunge along the ground, then it stands WINDED — the
  // opening. The armoured walker (GUARD, three times its measured size) turns every blow on its plate
  // outside that opening, and its lunge runs about 80 px past its own front. So: out of the lunge's
  // reach on the tell (over it with a wall at her back), in and strike while it is winded, and while
  // it is plated keep just outside the distance it notices her from and let it come.
  // THE HOPPER (js/entities.js case 'hopper'): it crouches (the tell), leaps about 110 px at her and
  // LANDS HARD — the ground within 62 px of where it comes down shakes her off her feet — then folds
  // for a third of a second (HOP_LAND_T), the opening. So: never be where it will land, and be at it
  // while it is folded.
  if (e.k === 'hopper') {
    const feet = s.p.y + PH, ebot = e.y + e.h;
    let land = null;
    if (e.wa && e.vy !== 0) { const dy = Math.max(0, feet - ebot); const tl = ((e.vy || 0) + Math.sqrt(Math.max(0, (e.vy || 0) * (e.vy || 0) + 4000 * dy))) / 2000; land = ex + (e.vx || 0) * tl; }
    else if (e.cr > 0) land = ex + (Math.sign(px - ex) || 1) * 115;
    // one coming AT her through the air is met with the blade: her cut reaches past its body before
    // its body reaches hers (it cannot be out-run: a cat's leap is twice her speed)
    const closing = e.wa && Math.sign(e.vx || 0) === Math.sign(px - ex) && Math.abs(e.vx || 0) > 60;
    if (closing && Math.abs(ex - px) < e.w / 2 + 96) {
      if (s.p.face !== dir) await hold([dir > 0 ? 'ArrowRight' : 'ArrowLeft']);
      await hold([]); await tap('KeyX', 30); await sleep(60); return;
    }
    if (land != null && Math.abs(px - land) < 84) {
      const away = Math.sign(px - land) || -dir;
      if (wallBehind(s, away) || (pitAhead(s, away) && s.p.on)) { await hold(['Space']); await sleep(120); await hold([]); return; }
      await hold([away > 0 ? 'ArrowRight' : 'ArrowLeft']); await sleep(70); return;
    }
    if (e.wa) { await hold([]); if (s.p.face !== dir) await tap(dir > 0 ? 'ArrowRight' : 'ArrowLeft', 20); await sleep(30); return; }
  }
  const big = e.k === 'guard';
  const reachOf = big ? e.w / 2 + 150 : e.w / 2 + 120;
  const cd = Math.abs(ex - px);
  if (e.co > 0 || e.lu > 0) {
    if (cd < reachOf) {
      if (wallBehind(s, -dir) || (pitAhead(s, -dir) && s.p.on)) { await hold(['Space', dir > 0 ? 'ArrowRight' : 'ArrowLeft']); await sleep(260); await hold([]); return; }
      await hold([dir > 0 ? 'ArrowLeft' : 'ArrowRight']); await sleep(90); return;
    }
    await hold([]); if (s.p.face !== dir) await tap(dir > 0 ? 'ArrowRight' : 'ArrowLeft', 25); await sleep(40); return;
  }
  // a wind-up (the amber tell) at close range: step out of it, come back after
  if ((e.wt > 0 || /warn/.test(e.st || '')) && dist < 90) { await hold([dir > 0 ? 'ArrowLeft' : 'ArrowRight']); await sleep(180); await hold([]); return; }
  // (the plate is on the side it faces, js/types.js: from behind, or from above, a blow lands whole)
  const behind = (Math.sign(px - ex) || 1) !== (e.dir || 1);
  if (e.pl && !(e.wd > 0) && !behind) {
    // plated and not winded: a blow is turned. Hold off at the edge of its notice and let it commit
    if (cd < e.w / 2 + 120) { if (!wallBehind(s, -dir)) { await hold([dir > 0 ? 'ArrowLeft' : 'ArrowRight']); await sleep(70); return; } }
    else if (cd > e.w / 2 + 165) { if (!pitAhead(s, dir)) { await hold([dir > 0 ? 'ArrowRight' : 'ArrowLeft']); await sleep(50); return; } }
    await hold([]); if (s.p.face !== dir) await tap(dir > 0 ? 'ArrowRight' : 'ArrowLeft', 25); await sleep(40); return;
  }
  // something OVER her (a diving flier): jump and strike upward
  const ey = e.y + e.h / 2, py = s.p.y + PH / 2;
  // (a FLIER: the armoured walker's middle is above hers because it is three times her height, and a
  // jump into it is a jump into its plate)
  if (ey < py - 22 && Math.abs(ex - px) < 80 && s.p.on && e.y + e.h < py) {
    await hold([dir > 0 ? 'ArrowRight' : 'ArrowLeft', 'Space', 'ArrowUp']); await sleep(Math.round(0.18 / Math.max(0.3, RATE) * 1000));
    await tap('KeyX', 40); await sleep(90); await tap('KeyX', 40); await hold([]); await sleep(120); return;
  }
  if (s.p.face !== dir) { await hold([dir > 0 ? 'ArrowRight' : 'ArrowLeft']); await sleep(30); }
  if (dist > 40) {
    const toward = dir > 0 ? 'ArrowRight' : 'ArrowLeft';
    // Walking can meet the crawler's body wall before the planner's 40 px
    // strike decision. Don't spend the whole chapter holding one direction.
    // Keep it a controller retry: read the last sample and press real keys.
    const jam = e.k === 'crawler' && dist <= 75 && s.p.on && Math.abs(s.p.vx) < 5;
    if (jam) {
      const signature = [s.room, Math.round(s.p.x / 4), Math.round(e.x / 4), Math.round(e.hp)].join(':');
      const now = Date.now();
      if (R.crawlerRetry?.signature !== signature) R.crawlerRetry = { signature, since: now, tries: 0 };
      const r = R.crawlerRetry;
      if (now - r.since > 2500) {
        r.since = now;
        log('CRAWLER APPROACH RETRY ' + ++r.tries + ': gap ' + Math.round(dist) + ' px, no movement');
        await hold([]);
        if (r.tries === 1 && s.p.face === dir) {
          await tap('KeyX', 40);
        } else if (!pitAhead(s, dir)) {
          await hold([toward, 'Space']);
          await sleep(Math.max(160, Math.round(180 / Math.max(0.3, RATE))));
          await tap('KeyX', 40);
          await hold([]);
        } else if (!wallBehind(s, -dir)) {
          await backOff(s, -dir, 260);
          await hold([]);
        }
        await sleep(120);
        return;
      }
    } else {
      R.crawlerRetry = null;
    }
    if (pitAhead(s, dir)) { await hold([]); await sleep(60); return; }
    await hold([toward]); await sleep(50); return;
  }
  R.crawlerRetry = null;
  await hold([]);
  await tap('KeyX', 40); await sleep(170);
}
async function maybeHeal(s) {
  if (!s.canHeal || !s.p) return false;
  // keep a burst in hand while the marble still has to be freed
  const reserve = (!s.bag.includes("cshard") && !s.flags.includes("crystal")) ? s.burstVolts : 0;
  // in a duel, mend only out of its reach or while it cannot act
  const sg = s.en.find(e => e.k === 'sage' && !e.sg.tame);
  // (the duel mends on its own terms, in sageFight: a mend is 0.85 s standing still, and held through
  // an exhale it was still being held when the vault's waves and the next lunge arrived)
  if (sg && sg.sg.st && !sg.sg.locked) return false;
  if (sg && !(sg.sg.locked || sg.sg.winded > 0.4 || Math.abs(sg.x + sg.w / 2 - s.p.x - 12) > 220)) return false;
  if (s.boss && !s.boss.dead && Math.abs(s.boss.cx - s.p.x - 12) < 260 && !/rest|dorm|stagger/.test(s.boss.st || '')) return false;
  // the bell hears a mend inside 260 px whatever it is doing (CHIME_TOLL.mend) and answers it at once
  if (s.boss && !s.boss.dead && s.boss.k === 'chime' && s.boss.st !== 'dorm' && Math.abs(s.boss.cx - s.p.x - 12) < 300) return false;
  if ((s.p.cores <= 2 || (s.p.cores <= s.p.max - 3 && s.p.volts >= s.healCost + reserve)) && s.p.volts >= s.healCost && !threat(s) && s.p.on) {
    // Healing needs 0.85 simulated seconds. Keep the usual hold at full pace,
    // but don't under-hold repeatedly when this browser is stepping slowly.
    const holdMs = Math.max(1500, Math.ceil(1100 / Math.max(0.25, RATE)));
    log('HEAL (cores ' + s.p.cores + '/' + s.p.max + ', volts ' + Math.round(s.p.volts) + ', hold ' + holdMs + ' ms)');
    await hold([]); await tap('KeyF', holdMs); await sleep(150);
    return true;
  }
  return false;
}

const MISSIONS = [];
function mission(id, done, step) { MISSIONS.push({ id, done, step }); }
// 1. THE OPENING — the lesson chain, followed chip by chip
mission('opening', s => s.flags.includes('tut'), async s => {
  if (await followChip(s)) return;
  if (s.room === 'A0') { await walkTo(s, { exit: 'R' }); return; }
  await hold([]); await sleep(100);
});
// 2. OLD SERVO — the Power Cell from Ratchet wakes him; he offers the coil
mission('servo', s => s.flags.includes('servoMet'), async s => {
  if (s.room !== 'A1') { await goRoom(s, 'A1'); return; }
  await talkTo(s, 'servo', 'wake him with the spare Power Cell');
});
// The existing quarry hatch is locked until the nonlethal A2 meeting, and the
// meeting is the room itself (owner, 2026-11-30: "the moment I enter the room,
// he appears"): walk into A2 and it happens.
mission('first-meeting', s => s.flags.includes('nfMeet'), async s => {
  if (s.room !== 'A2') { await goRoom(s, 'A2'); return; }
  await hold([]); await sleep(100);
});
// 3. THE RAW MARBLE — under the meadow, through the hub's loose floor, the
// quarry's buried mouths, to the white pillar in CV3; claws glance, the burst frees it
mission('marble', s => s.bag.includes('cshard') || s.flags.includes('crystal'), async s => {
  // the quarry's own road: CV1 -> the Seam, CV1B, where the quarrymen's survey
  // charts the quarry -> the pod in the beacon hall, CV2 -> CV3. (The Seam's
  // pod became that survey terminal when the save points were thinned, and the
  // cave's one pod stands in CV2: this road used to rest in CV1B and stood
  // there for fifty minutes looking for a pod that is not there any more.)
  if (!s.flags.includes('pgSurvey')) {
    if (s.room !== 'CV1B') { await travel(s, 'CV1B'); return; }
    await readSurvey(s); return;
  }
  // a burst needs charge; the pod gives it
  if (R.needCharge && s.p && s.p.volts < s.burstVolts) {
    if (s.room !== 'CV2') { await travel(s, 'CV2'); return; }
    await restAt(s); if (s.p.volts >= s.burstVolts) R.needCharge = 0; return;
  }
  // GRAVEHORN stands on the stone (js/gravehorn.js): rested and charged at the
  // quarry's pod first, then the fight, then the pillar
  if (!s.flags.includes('bossHorn') && s.room !== 'CV3' && !(await readyFor(s, 'CV2', 'CV3'))) return;
  if (s.room === 'CV3' && s.boss && s.boss.k === 'horn' && !s.boss.dead) { await bossFight(s); return; }
  if (s.room === 'CV3') { await quarryPillar(s); return; }
  await travel(s, 'CV3');
});
// the pod/bench in this room: walk in, press E, wait out the rest
// the quarrymen's survey in the Seam: walk to the terminal and read it
async function readSurvey(s) {
  await ensureModel();
  const tm = info.statics.find(q => q.type === 'term');
  if (!tm) { log('no survey terminal in ' + s.room); await sleep(400); return; }
  if (s.near && s.near.type === 'term') {
    if (Date.now() - (R.readT || 0) < 3000) { await hold([]); await sleep(200); return; }
    R.readT = Date.now();
    await hold([]); log('READ the survey in ' + s.room);
    R.interactions.push(s.room + ':survey'); await tap('KeyE', 60); await sleep(600); return;
  }
  const r = await walkTo(s, { x: tm.x + tm.w / 2, tol: 14, y: tm.y + tm.h, ytol: 50 });
  if (r === 'stuck') await unstick(s, 'the survey in ' + s.room);
}
async function restAt(s) {
  await ensureModel();
  const b = info.statics.find(q => q.type === 'bench');
  if (!b) { log('no pod in ' + s.room); await sleep(400); return; }
  if (s.busy.rech) { await hold([]); await sleep(150); return; }
  if (s.near && s.near.type === 'bench') {
    if (Date.now() - (R.restT || 0) < 4000) { await hold([]); await sleep(200); return; }
    R.restT = Date.now();
    await hold([]); log('REST at the pod in ' + s.room + ' (cores ' + s.p.cores + '/' + s.p.max + ', volts ' + Math.round(s.p.volts) + ')');
    R.interactions.push(s.room + ':pod'); await tap('KeyE', 60); await sleep(600); return;
  }
  const r = await walkTo(s, { x: b.x + b.w / 2, tol: 14, y: b.y + b.h, ytol: 50 });
  if (r === 'stuck') await unstick(s, 'the pod in ' + s.room);
}
// 4. THE FORGE — carry it home; Ratchet shapes the Purifier
mission('forge', s => s.flags.includes('crystal'), async s => {
  if (s.room !== 'A0B') { await travel(s, 'A0B'); return; }
  await talkTo(s, 'ratchet', 'hand over the raw marble');
});
// 5. THE FIRST SAGE — the maintenance passage beside the quarry, GA1T, GA1D
// before a fight, a player low on cores tops up at the last pod on the way
// (the game says it: "This pod saves your progress and recharges you")
async function readyFor(s, pod, bossRoom) {
  if (s.room === bossRoom) { R.readied = null; return true; }
  if (R.readied === bossRoom) return true;
  // ready = the pod on the way is the save point (a death comes back here, not
  // three rooms away) and the cores are nearly full
  if (s.bench === pod && s.p.cores >= s.p.max - 1) { R.readied = bossRoom; return true; }
  if (!R.restLogged || R.restLogged !== bossRoom) { R.restLogged = bossRoom; log('READY: before ' + bossRoom + ' (cores ' + s.p.cores + '/' + s.p.max + ', save point ' + s.bench + ') — resting at the pod in ' + pod + ' first'); }
  if (s.room !== pod) { await travel(s, pod); return false; }
  await restAt(s);
  return false;
}
// 6. CHIME — the bell on the climb above the meadow (A8 -> A9)
mission('chime', s => s.flags.includes('bossChime'), async s => {
  // (NULLFANG's break has no pages in the game since 2026-11-20 — the owner
  // chose the key moments — so there is nothing to wait for on the road)
  if (!(await readyFor(s, 'A3', 'A9'))) return;
  if (s.room !== 'A9') { await travel(s, 'A9'); return; }
  await bossFight(s);
});
// THE AGENT, right before NULLFANG (owner, 2026-11-25): its ring wakes when the bell is silent
mission('sage', s => s.flags.includes('sageTame_GA1D'), async s => {
  if (!(await readyFor(s, 'CV2', 'GA1D'))) return;
  if (s.room !== 'GA1D') { await travel(s, 'GA1D'); return; }
  await bossFight(s);
});
// 7. NULLFANG — in his enclosure past the camp (A3 -> A4)
// a story beat's manhwa opens once the room is calm: a player stays to watch
async function linger(s, seqId, maxMs) {
  if (R.pansSeen && R.pansSeen.has(seqId)) return true;
  R.lingerT = R.lingerT || {};
  if (!R.lingerT[seqId]) { R.lingerT[seqId] = Date.now(); log('LINGER for the ' + seqId + ' panels in ' + s.room); }
  if (Date.now() - R.lingerT[seqId] > maxMs) { log('LINGER ' + seqId + ': the panels did not open within ' + Math.round(maxMs / 1000) + ' s'); R.pansSeen = R.pansSeen || new Set(); R.pansSeen.add(seqId); R.pansMissed = (R.pansMissed || []).concat([seqId]); return true; }
  const e = threat(s);
  if (e) { await fight(s, e); return false; }
  await hold([]); await sleep(150); return false;
}
mission('lion', s => s.flags.includes('bossGlitch') && (s.state === 'PLAY' || s.room !== 'A4'), async s => {
  // purified: the film and the ring he wakes play themselves; a player watches
  if (s.flags.includes('bossGlitch')) { await hold([]); await sleep(200); return; }
  if (!(await readyFor(s, 'A3', 'A4'))) return;
  if (s.room !== 'A4') { await travel(s, 'A4'); return; }
  await bossFight(s);
});
// 8. THE CROSSING INTO THE CONDUITS — the chapter-two teaser plays over the
// doorway into B1 (owner, 2026-10-12: comics at a screen change, never mid-room)
mission('teaser', s => (R.teaserSeen || (R.pansMissed || []).includes('ch2')) && s.state === 'PLAY', async s => {
  if (s.room !== 'B1') { await travel(s, 'B1'); return; }
  await linger(s, 'ch2', 40000);
});

// travel between rooms, with the few things on the road that are not walking
async function travel(s, target) {
  // a pod on the way is used when she is low: it saves and recharges
  if (s.p && s.p.cores <= 2 && !s.canHeal) { }
  const pth = roomPath(s.room, target, s.flags);
  if (!pth) { log('no known path ' + s.room + ' -> ' + target); await sleep(1000); return; }
  const next = pth[1];
  // THE LANDMARK: the hub's loose floor down to the quarry is broken from above
  if (s.room === 'A2' && next === 'A5') {
    // (where the hatch is, the game says: PG_HUB — it moved on 2026-11-14 and the bot kept striking the old tiles)
    await ensureModel();
    const hub = await page.evaluate(() => typeof PG_HUB !== 'undefined' ? { x0: PG_HUB.tx0, x1: PG_HUB.tx1, y: PG_HUB.ty } : { x0: 12, x1: 14, y: 15 });
    const rowB = y => (model.info.rows[y] || '').slice(hub.x0, hub.x1 + 1).includes('B');
    if (rowB(hub.y) || rowB(hub.y + 1)) { await breakFloor(s, hub.x0, hub.x1); return; }
  }
  await leaveToward(s, next);
}
// a down-strike: over the tiles, jump, hold DOWN, strike on the way down
async function breakFloor(s, x0, x1) {
  const cx = (x0 + x1 + 1) / 2 * TL;
  const px = s.p.x + 12;
  // in the air: strike down only OVER the hatch — a down-strike anywhere else bounces her off the
  // floor, and striking on every fall kept her bouncing in place for forty minutes
  if (!s.p.on) { if (Math.abs(px - cx) <= 20) { await hold(['ArrowDown']); if (s.p.vy > 0) await tap('KeyX', 40); } else await hold([]); await sleep(40); return; }
  if (Math.abs(px - cx) > 14) { const r = await walkTo(s, { x: cx, tol: 12 }); if (r === 'stuck') await unstick(s, 'the loose floor'); return; }
  log('DOWN-STRIKE at the loose floor (tiles ' + x0 + '-' + x1 + ')');
  await hold([]);
  await page.keyboard.down('Space'); await sleep(260); await page.keyboard.up('Space');
  await page.keyboard.down('ArrowDown');
  for (let i = 0; i < 10; i++) { await sleep(70); await tap('KeyX', 40); }
  await page.keyboard.up('ArrowDown');
}
// the white pillar: claws glance off it (the game says so), the Volt Burst frees it
async function quarryPillar(s) {
  await ensureModel();
  const pil = info.statics.find(q => q.type === 'pillar');
  if (!pil) { log('no pillar in CV3'); await sleep(500); return; }
  const px = s.p.x + 12, cx = pil.x + pil.w / 2;
  // THE PILLAR STANDS AGAINST CV3's EAST WALL (x 1657..1703, the rock from 1704). The pillar is no body,
  // so she walks into it; once her middle was past its middle the bot chose the east side to strike from,
  // a spot inside the rock, and it pressed into the wall calling itself stuck until a random hop put her
  // back west (campaign run 2026-12-06: eight STUCKs at x=1672). A player strikes it from where she can
  // stand: the side whose spot is open ground.
  const open = x => !model || !model.solid(Math.floor(x / TL), Math.floor((pil.y + pil.h - 8) / TL));
  let side = px < cx ? -1 : 1;
  if (!open(cx + side * (pil.w / 2 + 22))) side = -side;
  const stand = cx + side * (pil.w / 2 + 22);
  if (Math.abs(px - stand) > 14 || !s.p.on) { const r = await walkTo(s, { x: stand, tol: 12, y: pil.y + pil.h, ytol: 40 }); if (r === 'stuck') await unstick(s, 'the marble pillar'); return; }
  await hold([]);
  if (s.p.face !== -side) await tap(side < 0 ? 'ArrowRight' : 'ArrowLeft', 30);
  if (!R.pillarClaw) { R.pillarClaw = 1; log('PILLAR: a plain strike first'); await tap('KeyX', 50); await sleep(500); await frame('pillar-claws'); return; }
  if (s.p.volts < s.burstVolts) { log('PILLAR: not enough charge for a burst (' + Math.round(s.p.volts) + '/' + s.burstVolts + ')'); R.needCharge = 1; await sleep(400); return; }
  log('PILLAR: Volt Burst (hold attack, release)');
  await page.keyboard.down('KeyX'); await sleep(1000); await page.keyboard.up('KeyX'); await sleep(700);
}

// ---- the fights that are the chapter's beats ----
// close the distance to a fighter: the planner when far (pits, ledges), a held
// key when near — but never a step into a column with no floor
async function approach(s, tx, near = 140) {
  const px = s.p.x + 12;
  if (Math.abs(tx - px) > near) { const r = await walkTo(s, { x: tx, tol: near - 20 }); if (r === 'stuck') await unstick(s, 'the fight'); return; }
  const dir = tx > px ? 1 : -1;
  if (pitAhead(s, dir)) { await hold([]); await sleep(40); return; }
  await hold([dir > 0 ? 'ArrowRight' : 'ArrowLeft']); await sleep(40);
}
function pitAhead(s, dir) {
  if (!model || !s.p.on) return false;
  const cx = s.p.x + 12 + dir * 28, tx = Math.floor(cx / TL);
  const feetRow = Math.floor((s.p.y + PH + 8) / TL);
  for (let y = feetRow; y < Math.min(model.h, feetRow + 4); y++) if (model.solid(tx, y) || model.at(tx, y) === '=') return false;
  return true;
}
// a rock face right behind her: backing away into it moves nothing, so a
// "step out to a gap" against a wall is a loop that never ends (release run,
// 2026-10-10: wedged 37 minutes between GA1D's rock pillar and the kneeling
// Sage, every retreat and every watchdog step pressing into the stone)
function wallBehind(s, dir) {
  if (!model) return false;
  const edge = dir > 0 ? s.p.x + PW + 4 : s.p.x - 4, tx = Math.floor(edge / TL);
  const t0 = Math.floor(s.p.y / TL), t1 = Math.floor((s.p.y + PH - 2) / TL);
  for (let ty = t0; ty <= t1; ty++) if (model.solid(tx, ty)) return true;
  return false;
}
async function backOff(s, dir, ms = 80) {   // dir = the way AWAY
  if (pitAhead(s, dir)) { await hold(['Space', dir > 0 ? 'ArrowRight' : 'ArrowLeft']); await sleep(ms); return; }
  await hold([dir > 0 ? 'ArrowRight' : 'ArrowLeft']); await sleep(ms);
}
const bLog = (s, msg) => { if (!R.bossLog || Date.now() - R.bossLog > 3000) { R.bossLog = Date.now(); log(msg + ' | cores ' + s.p.cores + '/' + s.p.max + ' volts ' + Math.round(s.p.volts)); } };
async function bossFight(s) {
  // the Sage is a duelist in the chamber's enemy list, not a G.boss
  // (the agent itself: if the room ever holds more than one robed body, the one still fighting or kneeling)
  const sages = s.en.filter(e => e.k === 'sage');
  const sage = sages.find(e => e.sg && e.sg.locked) || sages.find(e => e.sg && !e.sg.tame) || sages[0];
  if (sages.length > 1 && !R.sagesLogged) { R.sagesLogged = 1; log('NOTE ' + sages.length + ' robed bodies in ' + s.room + ': ' + JSON.stringify(sages.map(e => [e.x, e.sg && e.sg.locked, e.sg && e.sg.tame]))); }
  // WATCHDOG: a fight that has not moved in 25 s (no hp, no purity) gets a
  // fresh approach from a few steps away — and the log says it happened
  const sig = sage ? Math.round(sage.hp) + '/' + sage.sg.pure : s.boss ? Math.round(s.boss.hp) : '';
  if (sig !== (R.fightSig || {}).v) R.fightSig = { v: sig, t: Date.now() };
  else if (Date.now() - R.fightSig.t > 25000) {
    R.fightSig.t = Date.now(); log('FIGHT WATCHDOG: no progress in 25 s — stepping back to come in again');
    const tx = sage ? sage.x + sage.w / 2 : s.boss ? s.boss.cx : s.p.x;
    const away = tx > s.p.x + 12 ? -1 : 1;
    // cornered: the only way to "come in again" is over the fighter
    if (wallBehind(s, away)) { await hold(['Space', away > 0 ? 'ArrowLeft' : 'ArrowRight']); await sleep(420); await hold([]); return; }
    await backOff(s, away, 450); await hold([]); return;
  }
  if (s.room === 'GA1D' && sage) { await sageFight(s, sage); return; }
  if (s.boss && s.boss.k === 'chime') { await chimeFight(s, s.boss); return; }
  if (s.boss && s.boss.k === 'glitch') { await lionFight(s, s.boss); return; }
  if (s.boss && s.boss.k === 'horn') { await hornFight(s, s.boss); return; }
  await genericBoss(s);
}
// THE SAGE (docs/combat/SAGE.md): coil -> lunge -> lunge -> EXHALE (the
// opening); gather -> a grounded EMBER RING (jump it). At 30% it song-locks;
// then only the sword's strikes fill its purity.
async function sageFight(s, e) {
  const g = e.sg, px = s.p.x + 12, feet = s.p.y + PH;
  const cx = e.x + e.w / 2, dir = cx > px ? 1 : -1, dist = Math.abs(cx - px) - e.w / 2;
  bLog(s, 'SAGE hp=' + e.hp + (g.locked ? ' SONG-LOCKED purity=' + g.pure.toFixed(2) : '') + (g.winded > 0 ? ' exhale' : g.coil > 0 ? ' coil' : g.lunge > 0 ? ' lunge' : g.gather > 0 ? ' gather' : '') + (g.ring != null ? ' ring=' + Math.round(g.ring) : '') + ' dist=' + Math.round(dist));
  const face = async () => { if (s.p.face !== dir) await tap(dir > 0 ? 'ArrowRight' : 'ArrowLeft', 25); };
  // A STRIKE NEEDS A GAP: overlapping its body, a turn-to-face tap walks her
  // through it and flips which side it is on, forever. Step out to a small
  // gap, walk back in (she faces where she walks), then strike.
  const strike = async () => {
    if (dist < 6) {
      // no room behind her: hop over it and take the gap on its far side
      if (wallBehind(s, -dir)) { log('cornered against the rock: over the top'); await hold(['Space', dir > 0 ? 'ArrowRight' : 'ArrowLeft']); await sleep(360); await hold([]); return; }
      await backOff(s, -dir, 90); await hold([]); return;
    }
    if (s.p.face !== dir) { await backOff(s, -dir, 70); await hold([dir > 0 ? 'ArrowRight' : 'ArrowLeft']); await sleep(60); await hold([]); return; }
    await hold([]); await tap('KeyX', 40); await sleep(140);
  };
  if (g.tame) { await hold([]); await sleep(200); return; }
  // the ring rolls along the floor: be in the air as it passes
  if (g.ring != null && s.p.on && !g.st) {
    const d = Math.hypot(px - cx, feet - (e.y + e.h));
    if (d - g.ring > -4 && d - g.ring < 52) { log('SAGE ring: jump'); await hold([]); await tap('Space', 260); return; }
  }
  if (g.locked) {
    // KNEELING, the crystal fills its purity a quarter a blow. Blows that come off nothing are a sign
    // she is striking from where the blade does not meet it: a player tries the other side of it
    if (R.lockPure == null || g.pure > R.lockPure + 0.01) { R.lockPure = g.pure; R.lockTries = 0; }
    if (R.lockTries >= 6) {
      log('SAGE kneeling: ' + R.lockTries + ' blows and its purity still ' + g.pure.toFixed(2) + ' (she at ' + Math.round(px) + ' facing ' + s.p.face + ', it at ' + Math.round(cx) + ', dist ' + Math.round(dist) + ') — from its other side');
      R.lockTries = 0; await hold(['Space', dir > 0 ? 'ArrowRight' : 'ArrowLeft']); await sleep(450); await hold([]); return;
    }
    if (dist > 30) { await approach(s, cx); return; }
    if (dist >= 6 && s.p.face === dir) R.lockTries = (R.lockTries || 0) + 1;
    await strike(); return;
  }
  R.lockPure = null;
  // THE DUEL (js/agent-duel.js), read as the boss ladder's careful player reads it
  // (tests/gauntlet/bots/tally_skilled.cjs, ported to the keyboard): what is already in the air or on
  // the floor first — a fire ring or a ground wave is hopped, a burning mark or a bead's landing is a
  // wall — then the agent's own move. A breath holds two blows (one in phase two): the next is turned
  // on the staff and wakes the riposte, so she takes her blows and steps out.
  if (g.st) {
    const L = 'ArrowLeft', Rt = 'ArrowRight', W = ((model && model.info && model.info.w) || 44) * TL, key = d => d > 0 ? Rt : L;
    const near = d => (d < 0 ? px < 130 : px > W - 130);
    const st = g.st, chain = /^(coil|lunge|replant|lastcoil)$/.test(st);
    // a breath is one opening: count her own blows in it (the snapshot's count lags the key)
    if (st === 'exhale' && R.duelSt !== 'exhale') R.duelBlows = 0;
    R.duelSt = st;
    // WHAT RUNS THE FLOOR, timed: each ember-ring crest (200 px/s, it burns her within 16 px while she
    // stands — js/agent-duel.js sageDuelTick) and each ground wave off the vault (380 px/s, 26 px tall,
    // 26 px either side of her middle) is hopped on its time to reach her, not on a fixed distance — the
    // wave covers 56 px in a seventh of a second, about one look of the bot's eyes, and a fixed window
    // was met as often late as on time. The look is a little old when the key lands: that is `lag`.
    const lag = Math.max(0, (Date.now() - s.t) / 1000) * RATE + 0.04;
    const ttcs = [];
    for (const [x, r] of (g.rr || [])) { const q = Math.abs(px - x) - r; if (q > -16) ttcs.push((q - 16) / 200 - lag); }
    for (const [x, d] of (g.waves || [])) { const q = (px - x) * d; if (q > -26) ttcs.push((q - 26) / 380 - lag); }
    if (DEBUG && ttcs.length) log('  ttc ' + ttcs.map(t => t.toFixed(2)).join(',') + ' st=' + st + ' on=' + s.p.on + ' age=' + (Date.now() - s.t) + 'ms');
    if (s.p.on && ttcs.some(t => t < 0.16)) { if (DEBUG) log('  HOP ttc=' + Math.min(...ttcs).toFixed(3) + ' lag=' + lag.toFixed(3) + ' px=' + Math.round(px) + ' rr=' + JSON.stringify(g.rr) + ' w=' + JSON.stringify(g.waves)); await hold([]); await tap('Space', 120); return; }
    // A BURNING MARK OR A BEAD'S LANDING IS A WALL: never walk into one (a mark erupts 0.7 s after it is
    // laid, 56 px wide, for a quarter second), and step off one she is standing on
    const hz = (g.marks || []).filter(([x, t]) => t > -0.25).map(([x]) => [x, 52]).concat((g.beads || []).map(x => [x, 27]));   // (a bead burns her within its 7 px and her own 12 of her middle; they land 80-90 px apart, and the gap between is where she stands)
    const inHz = hz.find(([x, r]) => Math.abs(px - x) < r);
    if (DEBUG && (g.marks || []).some(([x]) => Math.abs(px - x) < 120)) log('  MARKS px=' + Math.round(px) + ' ' + JSON.stringify((g.marks || []).map(([x, t]) => [Math.round(x), +t.toFixed(2)])) + ' st=' + st + ' inHz=' + !!inHz + ' face=' + s.p.face);
    const blocked = d => hz.some(([x, r]) => { const ahead = px + d * 40; return Math.abs(ahead - x) < r && Math.abs(ahead - x) < Math.abs(px - x) + 1; })
      || (d < 0 ? px < 60 : px > W - 60);
    if (inHz) { let d = px >= inHz[0] ? 1 : -1; if (R.runFor && R.runDir && !(R.runDir < 0 ? px < 60 : px > W - 60)) d = R.runDir; await hold([key(blocked(d) && !(R.runFor && d === R.runDir) ? -d : d)]); await sleep(60); return; }
    const go = async (d, ms = 60) => { if (blocked(d)) { await hold([]); await sleep(30); return; } await hold([key(d)]); await sleep(ms); };
    // OUT: away from it; with a wall at her back, over it while it stands still for its wind-up (the coil
    // is planted for half a second: the lunge then runs on away from her and re-aims from further off)
    const out = async (ms) => {
      if (near(-dir) || blocked(-dir)) {
        if ((/^(coil|lastcoil|replant|lunge|gather|vaultcrouch|countprep|sightprep|exhale)$/.test(st) && dist < 120 || (st === 'lunge' && dist < 200)) && s.p.on) {
          log('SAGE cornered on its ' + st + ': over the top'); await hold(['Space', key(dir)]); await sleep(420); return; }
        await hold([]); await sleep(30); return;
      }
      await hold([key(-dir)]); await sleep(ms);
    };
    // (one is coming, but not yet: stand for it — walking on into it shortens the time it gives her —
    // and WATCH it come with the narrow look, so the hop is timed on the crest, not on the last full look)
    if (s.p.on && !chain && !/^(spin|vault$)/.test(st) && !inHz && !(g.beads || []).length && ttcs.some(t => t < 0.7)) {
      await hold([]);
      const tEnd = Date.now() + 900;
      while (Date.now() < tEnd) {
        const q = await liteDuel(); if (!q.on) return;
        const lg = Math.max(0, (Date.now() - q.t) / 1000) * RATE + 0.03, tt = [];
        for (const [x, r] of q.rr) { const d = Math.abs(q.px - x) - r; if (d > -16) tt.push((d - 16) / 200 - lg); }
        for (const [x, d0] of q.waves) { const d = (q.px - x) * d0; if (d > -26) tt.push((d - 26) / 380 - lg); }
        if (!tt.length || /^(coil|lunge|replant|lastcoil|spin|vault)/.test(q.st || '') || q.beads || q.marks.some(x => Math.abs(q.px - x) < 46)) return;
        // (off the ground takes a frame to be seen and 35 ms to clear a wave's 26 px; the air holds her
        // half a second, so early is safe and late is a core)
        if (tt.some(t => t < 0.15)) { if (DEBUG) log('  HOP (watched) ttc=' + Math.min(...tt).toFixed(3)); await tap('Space', 120); return; }
        if (!tt.some(t => t < 0.7)) return;
      }
      return;
    }
    // (every bead still in the air, and phase two's second five still to come, not only the ones about
    // to land: she was turning back for the opening while the row was still falling round her)
    // ...and the marks too: phase two lays three, 110 px apart, the far one where a short run ends
    const markNear = (g.marks || []).some(([x, t]) => t > -0.25 && Math.abs(px - x) < 110);
    if ((g.nb || markNear) && !chain && R.runFor && R.runDir) { await go(blocked(R.runDir) ? -R.runDir : R.runDir, 50); return; }
    if (!/^(countprep|volley|sightprep|mark)$/.test(st) && !g.nb && !markNear) R.runFor = null;
    switch (st) {
      case 'exhale': {
        // THE OPENING: two blows (one in phase two), then out past the staff's reach at the hip (150 px
        // from its middle) before the breath ends on a greedy player
        const allow = g.p2 ? 1 : 2;
        // (a second blow only with time left to be past 95 px of its middle when the breath ends: two
        // blows and a player still inside that wake the staff at the hip)
        if (g.oh >= allow || R.duelBlows >= allow || (R.duelBlows >= 1 && g.winded < 0.35)) { if (dist < 140) await out(80); else { await hold([]); await sleep(30); } return; }
        if (dist > 34) { await go(dir, 50); return; }
        if (dist < 6) { await go(-dir, 50); return; }
        if (s.p.face !== dir) { await hold([key(dir)]); await sleep(25); await hold([]); return; }
        await hold([]); R.duelBlows++; await tap('KeyX', 40); await sleep(150); return; }
      case 'coil': case 'lunge': case 'replant': case 'lastcoil': {
        // each lunge carries it about 82 px (2.2 x its 170 px/s for 0.22 s) and it re-aims between them:
        // stand just past what is left of the chain, not across the room — the breath after the last
        // lunge (0.7 s; 0.55 in phase two) is the opening, and it is only worth anything from near
        const left = g.ln + 1, need = left * 95 + 40;
        if (dist < need) await out(80); else { await hold([]); await face(); await sleep(25); } return; }
      case 'vaultcrouch': await hold([]); await sleep(30); return;
      case 'vault': if (R.vaultFrom == null) R.vaultFrom = px; if (Math.abs(px - R.vaultFrom) < 100) { const d = near(1) ? -1 : near(-1) ? 1 : -dir; await go(d, 70); } else { await hold([]); await sleep(20); } return;
      case 'spinprep': case 'spin': if (dist < 150) await out(80); else { await hold([]); await sleep(30); } return;
      case 'plumbprep': case 'sweep': if (!s.p.on || dist < 160) await out(80); else { await hold([]); await sleep(30); } return;
      case 'unbind': if (dist < 150) await out(80); else { await hold([]); await sleep(30); } return;
      // its own wind-ups at range: stand still (the bead volley and the sighting aim where she IS, so
      // she moves once they have chosen — the mark and the beads above are walls)
      case 'gather': case 'gather2': if (dist < 60) await out(60); else { await hold([]); await face(); await sleep(30); } return;
      // THE COUNT AND THE SIGHTING AIM WHERE SHE STANDS when they let go (beads 80-90 px apart in a row,
      // five and then five more between them in phase two; one mark, or three 110 px apart): a row of
      // fire is not stepped between, it is run out of. So she runs while it counts and while it sights,
      // to the side with the floor to run on, and keeps running until what it threw has landed.
      case 'countprep': case 'sightprep': case 'mark': case 'volley': {
        if (R.runFor !== st && !(R.runFor && /^(countprep|volley|sightprep|mark)$/.test(R.runFor) && /^(volley|mark)$/.test(st))) {
          const roomL = px - 60, roomR = W - 60 - px, away = -dir;
          R.runDir = (away < 0 ? roomL : roomR) > 260 ? away : (roomL > roomR ? -1 : 1);
        }
        R.runFor = st;
        if (blocked(R.runDir)) R.runDir = -R.runDir;
        if (R.runDir === dir && dist < 60) { await hold([]); await face(); await sleep(30); return; }
        await go(R.runDir, 70); return; }
      default: {
        R.vaultFrom = null;
        // A MEND, when it is safe to stand still for one: far from it, nothing on the floor or in the air,
        // and let go the instant that changes (a released mend is lost, a mend under a lunge is a core)
        const quiet = !(g.rr || []).length && !(g.waves || []).length && !(g.marks || []).length && !(g.beads || []).length;
        const wantHeal = s.canHeal && s.p.volts >= s.healCost && (s.p.cores <= 2 || s.p.cores <= s.p.max - 3);
        if (wantHeal && dist < 300 && !near(-dir) && !blocked(-dir)) { await out(70); return; }
        if (quiet && wantHeal && s.p.on && dist > 260) {
          log('HEAL in the duel (cores ' + s.p.cores + '/' + s.p.max + ', volts ' + Math.round(s.p.volts) + ', dist ' + Math.round(dist) + ')');
          await hold([]); await page.keyboard.down('KeyF');
          for (let i = 0; i < 11; i++) {
            await sleep(90);
            const q = await snap(), a = q.en.find(x => x.k === 'sage');
            if (!a || !a.sg || !q.p) break;
            const d2 = Math.abs(a.x + a.w / 2 - q.p.x - 12) - a.w / 2;
            if ((a.sg.rr || []).length || (a.sg.waves || []).length || (a.sg.marks || []).length || (a.sg.beads || []).length
              || d2 < 150 || /^(vault|coil|lunge|countprep|sightprep|volley|mark)/.test(a.sg.st || '')) break;
          }
          await page.keyboard.up('KeyF'); return;
        }
        // NEUTRAL: it turns blows and two wake the riposte, so nothing is thrown here. Keep just past the
        // reach of its lunge chain's first strike and let it commit (it walks in from past 160 px)
        if (dist > 170) { await go(dir, 50); return; }
        if (dist < 110) { await out(70); return; }
        await hold([]); await face(); await sleep(40); return; }
    }
  }
  if (g.lunge > 0 && dist < 110) { await hold([]); await tap('Space', 300); return; }
  if (g.coil > 0) { if (dist < 140) await backOff(s, -dir, 60); else { await hold([]); await sleep(40); } return; }
  if (g.gather > 0) { await hold([]); await sleep(40); return; }
  // neutral: it keeps 70-160 px; stand just outside its lunge and wait for the
  // sentence — or take the free hit when it drifts close
  if (dist < 34 && !g.st) { await strike(); return; }      // (the duel turns blows in its neutral and two wake the riposte)
  if (dist < 60 && g.st) { await backOff(s, -dir, 60); return; }
  if (dist > 150) { await approach(s, cx); return; }
  await hold([]); await face(); await sleep(50);
}
// CHIME: a flying construct that hovers above and beside her and sings notes.
// Get under it, jump, strike upward; step out of its aimed fan.
async function chimeFight(s, b) {
  // CHIME, read the way a careful player reads it (the boss ladder's own CHIME player,
  // tests/gauntlet/bots/chime_skilled.cjs, ported to the keyboard): get beside and under it, jump and
  // strike — and before every press, try each way she could move for the next half second against
  // every note in the air and its own body, and take the one that is hit last. It is plated while it
  // acts and open while it rests; the notes are what end a run, not its plate.
  const P = s.p, px = P.x + PW / 2, py = P.y + PH / 2;
  const d = b.cx - px, adx = Math.abs(d), sy = b.cy;
  bLog(s, 'CHIME st=' + b.st + ' hp=' + b.hp + ' dx=' + Math.round(d) + ' dy=' + Math.round(sy - py));
  if (b.st === 'dorm') { await approach(s, b.cx); return; }
  let dir = 0, jump = false, swing = false;
  // THE TOLL (js/entities.js CHIME_TOLL, 2026-11-27): the spot under the bell is not safe any more —
  // stand there a quarter second, or put two blows into one of its breaths, and it shivers (half a
  // second, amber, a sound), drops and rings the floor 64 px either side of where it lands, then sits
  // on the floor a breath, open, before it rises. A player who has seen it once fights it from beside
  // it, never under it: steps out on the shiver, and takes the bell on the floor.
  const TOLL_CLEAR = 112;                        // the ring's 64 + her half-width + a margin for the drift
  const wallAt = sd => sd > 0 ? px > (s.w || 40) * TL - 90 : px < 90;
  if (b.st === 'tollwarn' || b.st === 'toll') {
    if (!R.tollLogged || Date.now() - R.tollLogged > 2500) { R.tollLogged = Date.now(); log('CHIME shivers (the toll): out from under it, dx=' + Math.round(d)); }
    if (adx < TOLL_CLEAR) { let out = -(Math.sign(d) || 1); if (wallAt(out) && adx < 40) out = -out; dir = out; }
    // (no jump: the ring takes her in the air over its footprint too)
  } else if (b.st === 'tollrest') {
    // on the floor, open, and soft to touch: in beside it and strike level
    if (adx > 58) dir = Math.sign(d);
    else if (adx < 30) dir = -Math.sign(d);
    swing = adx < 120;
  } else {
    // beside it, out of the spot under it (60 px) and inside a sword's reach: jump and strike level
    if (adx > 104) dir = Math.sign(d); else if (adx < 72) dir = -Math.sign(d);
    if (adx < 125 && P.on && sy < py - 20) jump = true;
    if (adx < 135 && Math.abs(sy - py) < 120) swing = true;
    // greed: one blow in each of its breaths is all it allows near it (two wake the toll), so after a
    // blow lands she lets that breath go (counted off its health, as a player sees the hit spark)
    if (R.chimeHp != null && b.hp < R.chimeHp - 0.5) R.chimeHitAt = Date.now();
    if (Date.now() - (R.chimeHitAt || 0) < 1150 / Math.max(0.3, RATE)) swing = false;
  }
  if (b.st === 'tollrest' && R.chimeHp != null && b.hp < R.chimeHp - 0.5) R.chimeHitAt = Date.now();
  R.chimeHp = b.hp;
  const G2 = 2100, JV = 920, floor = P.on ? P.y : (s.chimeFloor || P.y); if (P.on) s.chimeFloor = P.y;
  const path = (dx, jp, t) => { const x = P.x + dx * 340 * t; let y;
    if (P.on && jp) y = P.y - (JV * t - 0.5 * G2 * t * t); else if (!P.on) y = P.y + (P.vy || 0) * t + 0.5 * G2 * t * t; else y = P.y;
    if ((!P.on || jp) && y > floor) y = floor; return { x, y }; };
  const lagC = Math.max(0, (Date.now() - s.t) / 1000) * RATE + 0.04;
  const hits = (dx, jp) => { let worst = 9;
    for (let k = 0; k <= 15; k++) { const t = k / 30, q0 = path(dx, jp, t);
      // (the notes are seen a moment late — the look's age, and the key's — so they are where they will be)
      for (const q of s.projs) { const tq = t + lagC, qx = q.x + q.vx * tq, qy = q.y + q.vy * tq + 0.5 * (q.g || 0) * tq * tq, m = (q.r || 6) + 12;
        if (qx > q0.x - m && qx < q0.x + PW + m && qy > q0.y - m && qy < q0.y + PH + m) worst = Math.min(worst, t); } }
    for (let k = 0; k <= 9; k++) { const t = k / 30, q0 = path(dx, jp, t), bx = b.x + (b.vx || 0) * t, by = b.y + (b.vy || 0) * t;
      if (q0.x < bx + b.w + 2 && q0.x + PW > bx - 2 && q0.y < by + b.h + 2 && q0.y + PH > by - 2) worst = Math.min(worst, t + 0.05); }
    return worst; };
  if (hits(dir, jump) < 9) {
    let best = null, bt = -1;
    for (const o of [[dir, false], [-dir || 1, false], [0, false], [dir, true], [-dir || 1, true], [1, true], [-1, true], [1, false], [-1, false]]) {
      const t = hits(o[0], o[1]); if (t > bt) { bt = t; best = o; } }
    dir = best[0]; jump = best[1]; swing = false;
  }
  // the drop shaft in A9 (cols 11-14): never walk into it — jump it
  if (dir && P.on && pitAhead(s, dir)) jump = true;
  const keys = [];
  if (dir > 0) keys.push('ArrowRight'); else if (dir < 0) keys.push('ArrowLeft');
  if (jump || (!P.on && (P.vy || 0) < 0 && sy < py - 40)) keys.push('Space');
  // a level strike needs her facing it: with no move held, a touch toward it turns her
  if (swing && !dir && (P.face || 1) !== (Math.sign(d) || 1)) keys.push(d > 0 ? 'ArrowRight' : 'ArrowLeft');
  await hold(keys);
  if (swing) await tap('KeyX', 30);
  await sleep(Math.round(0.05 / Math.max(0.3, RATE) * 1000));
}
// NULLFANG, read the way the boss ladder's careful player reads him (tests/gauntlet/bots/
// glitch_skilled.cjs, ported to the keyboard, 2026-11-25): he is plated while he acts and in his neutral;
// his openings are the break, the recovery, the end of the null field, the stop after the bite and the
// first instant after a move. Everything else is spacing: out of the swipe, under the bite, away from the
// rear-up, over the floor shocks, aside from the bolts.
const NFC = { last: '', prev: '', enter: 0, cross: 0, crossDir: null, disc: false };
async function lionFight(s, b) {
  const P = s.p, pc = P.x + PW / 2, d = b.cx - pc, ad = Math.abs(d), dir = d > 0 ? 1 : -1;
  const toward = dir > 0 ? 'ArrowRight' : 'ArrowLeft', away = dir > 0 ? 'ArrowLeft' : 'ArrowRight';
  const front = (Math.sign(-d) || 1) === (b.face || 1);
  const RW = (s.w || 40) * TL, cornered = dir > 0 ? P.x < 200 : P.x + PW > RW - 200;
  const st = b.st || '';
  bLog(s, 'NULLFANG st=' + st + ' hp=' + b.hp + ' dist=' + Math.round(ad));
  const K = new Set(); let strike = false, jumpNow = false;
  const jump = () => { jumpNow = true; };
  const cut = () => { if (ad < 72) { K.add(away); return; } if (ad > 150) K.add(toward); else if ((P.face || 1) !== dir) K.add(toward); if (ad < 205 && (P.face || 1) === dir) strike = true; };
  const keep = (lo, hi) => {
    if (NFC.cross > 0 || (cornered && ad < hi + 20 && /idle|recover|stalk|run|daze|nullend/.test(st))) { NFC.cross = NFC.cross > 0 ? NFC.cross - 1 : 8; K.add(NFC.crossDir || (NFC.crossDir = toward)); if (ad < 200) jump(); if (NFC.cross <= 0) NFC.crossDir = null; return; }
    if (cornered && ad < lo) { if ((P.face || 1) !== dir) K.add(toward); if (ad < 205) strike = true; return; }
    if (ad < lo) K.add(away); else if (ad > hi) K.add(toward); };
  for (const w of (b.shocks || [])) { const dx = w[0] - pc; if (Math.sign(dx) !== w[1] && Math.abs(dx) < 80) jump(); }
  for (const o of (b.orbs || [])) { const dx = o[0] - pc; if (Math.abs(dx) < 90) K.add(dx > 0 ? 'ArrowLeft' : 'ArrowRight'); }
  NFC.disc = NFC.disc || (b.hide < 1 && b.turned > 0);
  const now = Date.now(); if (st !== NFC.last) { NFC.enter = now; NFC.prev = NFC.last; NFC.last = st; }
  const since = (now - NFC.enter) / 1000 * RATE;
  if (st === 'pounce' || st === 'dive' || st === 'nullhop') { if (ad < 330) jump(); K.add(away); }
  // the ambush from the leaves (js/nullfang-duel.js NF_AMB): run from the clump that shakes (his
  // cx is that clump while he hides), over it with her back to a wall; his landing is the opening
  else if (st === 'coverwarn' || st === 'coverin' || st === 'lurk') keep(240, 300);
  else if (st === 'lurkwarn' || st === 'lurkpounce') { if (cornered && ad < 200) { K.add(toward); if (ad < 220) jump(); } else K.add(away); }
  else if (st === 'lurkland') cut();
  else if (st === 'perch') { if ((b.t || 1) < 0.34 && ad < 220) { jump(); K.add(away); } else keep(150, 260); }
  else if (st === 'spring' || st === 'springwarn') keep(150, 260);
  else if (st === 'crouch') { if (!front && ad < 150 && !NFC.disc) cut(); else keep(230, 300); }
  else if (st === 'swipewarn' || st === 'swipe') {
    if (!front && ad < 150 && !NFC.disc) cut();
    else if (cornered) { K.add(toward); if (ad < 200) jump(); }
    else { if (ad < 270 && since > 0.05) jump(); K.add(away); } }
  else if (st === 'rakewarn' || st === 'rake') { if (!front && ad < 160) { if (ad < 80) jump(); K.add(away); } else cut(); }
  else if (st === 'rearwarn' || st === 'rear' || st === 'swatwarn' || st === 'swat') K.add(away);
  else if (st === 'bitewarn' || st === 'bite') { if (front && ad < 330) { jump(); K.add(toward); } else if (!front && ad < 150) cut(); }
  else if (st === 'bitestop') cut();
  else if (st === 'spitwarn') keep(240, 400);
  else if (st === 'roar') { if (since < 0.25 && ad < 200 && !NFC.disc) cut(); else keep(260, 420); }
  else {
    const open = st === 'daze' || st === 'recover' || st === 'nullend' || (st === 'nullcharge' && !NFC.disc) || st === 'winded'
      || (st === 'idle' && /swipe|rake|rear|recover|pounce|spitwarn|nullend|daze/.test(NFC.prev) && since < 0.22);
    if (open) cut(); else { keep(240, 270); if (ad < 210 && !NFC.disc) strike = true; }
  }
  if (K.has('ArrowLeft') && K.has('ArrowRight')) K.delete(toward);
  if (jumpNow) K.add('Space');
  await hold([...K]);
  if (strike) await tap('KeyX', 30);
  await sleep(Math.round((jumpNow ? 0.16 : 0.05) / Math.max(0.3, RATE) * 1000));
}
// GRAVEHORN (docs/combat/BOSS_GRAVEHORN.md), played the way the doc says it
// is answered, with the keyboard only:
//   the horn missile — get out from under its lock (it flies straight after
//     it), then punish the hornless head
//   the charge — stand with a wall at her back so it ends in rock, jump it as
//     it arrives (the measured window is 0.25-0.5 s before contact), punish the
//     stun from behind
//   the toss — strike the horn in the last beat of the wind-up (the parry), or
//     take the throw and wait out the stars
//   the kick (phase two) — step out from behind him
// Openings are the recoveries the doc lists; neutral is a respectful distance.
const GH_OPEN = /^(hornless|hornseat|stunned|recover|skid|tossrecover|kickrecover|stagger|daze|rest|wallslam)$/;
async function hornFight(s, b) {
  const st = b.st || '', gh = b.gh || {}, p = s.p;
  const px = p.x + 12, bx = b.cx, face = b.face || -1;
  const dir = bx > px ? 1 : -1;
  const toward = dir > 0 ? 'ArrowRight' : 'ArrowLeft', away = dir > 0 ? 'ArrowLeft' : 'ArrowRight';
  const front = Math.sign(px - bx) === face;
  const snout = bx + face * 150, rump = bx - face * 100;
  const dSn = Math.abs(px - snout), dR = Math.abs(px - rump);
  const W = (s.w || 56) * TL;
  bLog(s, 'GRAVEHORN p' + (gh.phase || 1) + ' st=' + st + ' hp=' + Math.round(b.hp) + ' front=' + front + ' dSnout=' + Math.round(dSn) + (p.dz > 0 ? ' DIZZY' : ''));
  // the beats that are his to play (the entrance, the knees, the exit)
  if (/^(dorm|ghwake|ghspeak|ghbellow|kneel|rage|beaten|ghspeak2|retreat)$/.test(st)) {
    if (st === 'dorm') { await hold([toward]); await sleep(80); return; }
    await hold([]); await sleep(80); return;
  }
  if (!R.ghLogged || R.ghLogged !== st) {
    R.ghLogged = st;
    if (/^(chargewarn|hornprep|tossprep|kickprep)$/.test(st)) log('GRAVEHORN tells ' + st);
  }
  // stars round her head: she can only walk — away
  if (p.dz > 0) { await backOff(s, -dir, 90); return; }
  // a horn in the air and coming: once it has LOCKED it flies straight, so a
  // step out of its line is the answer; before the lock, keep moving
  const live = (gh.m || []).filter(m => m.ph === 'fly');
  for (const m of live) {
    const dx = px - m.x, dy = (p.y + 18) - m.y, d = Math.hypot(dx, dy);
    const closing = dx * m.vx + dy * m.vy > 0;
    if (d < 230 && closing) {
      // run along the floor away from where it is heading; jump a low, flat one
      const side = Math.sign(m.vx) || -dir;
      const run = side > 0 ? 'ArrowLeft' : 'ArrowRight';
      const flat = Math.abs(m.vy) < Math.abs(m.vx) * 0.5 && Math.abs(dy) < 40;
      await hold(flat && p.on ? [run, 'Space'] : [run]); await sleep(110); return;
    }
  }
  // THE CHARGE: wait for it, then jump it as it arrives
  if (st === 'chargewarn') { await hold([]); if (p.face !== dir) await tap(toward, 25); await sleep(30); return; }
  if (st === 'rush') {
    const v = Math.max(420, Math.abs(b.vx));
    const coming = Math.sign(b.vx || face) === Math.sign(px - bx);
    const ttc = (dSn - 12) / v;
    // jump in place, in the middle of the measured window (0.25-0.52 s)
    if (coming && ttc <= 0.38 && p.on) {
      log('GRAVEHORN charge: jump at ' + ttc.toFixed(2) + ' s to contact');
      await hold(['Space']); await sleep(480); await hold([]); return;
    }
    await hold([]); await sleep(15); return;
  }
  // THE TOSS: the parry is a strike on the horn in the last beat of its wind-up
  if (st === 'tossprep') {
    if (front && dSn < 110 && b.t <= 0.14) {
      if (p.face !== dir) await tap(toward, 20);
      log('GRAVEHORN toss: strike the horn (parry) at t=' + b.t.toFixed(2));
      await tap('KeyX', 40); await sleep(120); return;
    }
    await hold([]); if (p.face !== dir) await tap(toward, 20); await sleep(20); return;
  }
  if (st === 'toss') { await hold([]); await sleep(40); return; }
  // THE KICK: out from behind him
  if (st === 'kickprep' || st === 'kick') { await backOff(s, rump > px ? -1 : 1, 220); await hold([]); return; }
  // the missile's wind-up: get out from under where it will lock
  if (st === 'hornprep' || st === 'hornfire') {
    const out = px < bx ? -1 : 1;
    if (Math.abs(px - bx) < 360 && !wallBehind(s, out)) { await backOff(s, out, 120); return; }
    await hold([]); await sleep(40); return;
  }
  // AN OPENING: the head when it is hornless and in front of her, else his rear
  if (GH_OPEN.test(st)) {
    // the head when she is already on its side (hornless it bites deeper);
    // his rear when she is behind him — never through his body
    const head = front && (st === 'hornless' || st === 'hornseat' || st === 'stagger' || st === 'daze' || st === 'tossrecover');
    let tx = head ? snout + face * 26 : (front ? snout + face * 26 : rump - face * 30);
    if (tx < 30 || tx > W - 30) tx = front ? snout + face * 26 : rump - face * 30;
    if (Math.abs(px - tx) > 22) {
      const go = tx > px ? 'ArrowRight' : 'ArrowLeft';
      if (pitAhead(s, Math.sign(tx - px))) { await hold([]); await sleep(40); return; }
      await hold([go]); await sleep(45); return;
    }
    await hold([]);
    if (p.face !== dir) await tap(toward, 25);
    await tap('KeyX', 40); await sleep(170); await tap('KeyX', 40); await sleep(170);
    if (/tossrecover|kickrecover|recover|skid/.test(st)) { await backOff(s, -dir, 140); await hold([]); }
    return;
  }
  // NEUTRAL: well off his snout, on the side of him with the most floor — so
  // a charge she jumps runs on into the rock behind her and stuns him there
  const AR = 38 * TL;                            // the arena: mouth rock to the shelf's face
  const want = clamp(bx + (bx < AR / 2 ? 340 : -340), 120, AR - 260);
  if (Math.abs(px - want) > 40 && !(dSn < 150 && front)) {
    const go = want > px ? 'ArrowRight' : 'ArrowLeft';
    await hold([go]); await sleep(60); return;
  }
  if (front && dSn < 150) { await backOff(s, -dir, 120); await hold([]); return; }
  await hold([]); if (p.face !== dir) await tap(toward, 25); await sleep(40);
}
async function genericBoss(s) {
  const b = s.boss;
  if (!b || b.dead || b.tame) { await hold([]); await sleep(200); return; }
  const px = s.p.x + 12, bx = b.x + b.w / 2;
  const dir = bx > px ? 1 : -1, dist = Math.abs(bx - px) - b.w / 2;
  if (!R.bossLog || Date.now() - R.bossLog > 3000) { R.bossLog = Date.now(); log('BOSS ' + b.k + ' st=' + b.st + ' hp=' + b.hp + (b.max ? '/' + b.max : '') + ' dist=' + Math.round(dist) + ' cores=' + s.p.cores); }
  if (dist > 36) { await hold([dir > 0 ? 'ArrowRight' : 'ArrowLeft']); await sleep(50); return; }
  await hold([]);
  if (s.p.face !== dir) await tap(dir > 0 ? 'ArrowRight' : 'ArrowLeft', 25);
  await tap('KeyX', 40); await sleep(160);
}

// the localStorage exactly as the game wrote it (never edited) — for a segmented run
async function dumpSave(name) {
  try {
    const blob = await page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
    fs.writeFileSync(path.join(OUT, name), JSON.stringify(blob));
  } catch (e) { }
}
async function runMissions(s) {
  for (const m of MISSIONS) {
    if (R.missions.includes(m.id)) continue;
    if (m.done(s)) { if (!R.missions.includes(m.id)) { R.missions.push(m.id); log('MISSION DONE ' + m.id); await frame('done-' + m.id); await dumpSave('save-after-' + m.id + '.json'); if (STOP_AT === m.id) return 'stop'; } continue; }
    if (R.curMission !== m.id) { R.curMission = m.id; log('MISSION ' + m.id + ' (objective: "' + s.goal + '")'); flight = null; stall = { k: -1, since: Date.now(), best: Infinity }; }
    if (s.p && s.state === 'PLAY') {
      if (await maybeHeal(s)) return;
      const e = threat(s);
      // (in a duel the agent's floor is what kills: its fight reads the hazards, so a bat in the
      // chamber is struck only when it comes to her there, never chased across the burning floor)
      const duel = s.en.find(q => q.k === 'sage' && q.sg && !q.sg.tame && !q.sg.locked && Math.abs(q.x + q.w / 2 - s.p.x - 12) < 600);
      if (e && !s.tut && !duel) { stall.since = Date.now(); await fight(s, e); return; }
    }
    await m.step(s);
    return;
  }
  return 'complete';
}

if (require.main !== module) module.exports = { roomModel, distTo, simulate, PROGS, DASH_PROGS, nodeStart, nodeFeet,
  campaignCertification, REQUIRED_PANELS };
else (async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, ...(VIDEO ? { recordVideo: { dir: OUT, size: { width: 1280, height: 720 } } } : {}) });
  page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => { errors.push(String(e)); log('PAGE ERROR ' + String(e).slice(0, 300)); });
  // a cleared browser, or the save the game itself wrote at a pod
  await page.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
  await page.evaluate(seg => {
    localStorage.clear();
    if (seg) for (const [k, v] of Object.entries(seg)) localStorage.setItem(k, v);
  }, SEGMENT ? JSON.parse(fs.readFileSync(SEGMENT, 'utf8')) : null);
  await page.reload();
  await page.waitForFunction(() => typeof G !== 'undefined' && G.state === 'MENU', null, { timeout: 60000 });
  log('BOOT ' + (SEGMENT ? 'continuing from the game\'s own pod save ' + SEGMENT : 'cleared browser storage') + '; difficulty row ' + DIFF + '; video ' + (VIDEO ? 'on' : 'off'));
  G_GRAPH = await worldGraph();
  // the window has to have been clicked once for audio; a keypress counts too
  let result = 'timeout';
  let lastSave = 0, fpsT = Date.now(), fpsSim = 0;
  while (Date.now() - T0 < MAX_MS) {
    let s;
    const tS0 = Date.now();
    if (DEBUG) { R.loopN = (R.loopN || 0) + 1; if (R.loopT0 && Date.now() - R.loopT0 > 5000) { log('  LOOP ' + ((Date.now() - R.loopT0) / R.loopN).toFixed(0) + ' ms/iter, snap ' + (R.snapMs / R.loopN).toFixed(0) + ' ms'); R.loopT0 = Date.now(); R.loopN = 0; R.snapMs = 0; } if (!R.loopT0) { R.loopT0 = Date.now(); R.snapMs = 0; } }
    try { s = await snap(); if (DEBUG) R.snapMs += Date.now() - tS0; } catch (e) {
      log('snap failed: ' + e.message);
      if (/closed|crash/i.test(e.message)) { result = 'browser closed'; break; }
      await sleep(500); continue;
    }
    S = s;
    // Room transitions deliberately clear game input: release the driver's
    // physical held keys too so the next movement is a fresh keydown.
    if(prevS && prevS.room !== s.room) await hold([]);
    // the map changes as the story does (doors are built by flags): re-read it per room
    if (s.room && s.room !== lastRoom) { try { G_GRAPH = await worldGraph(); } catch (e) { } }
    diffLog(s);
    // health of the run: the world clock against the wall clock
    if (s.p && Date.now() - (R.statusT || 0) > 8000) {
      R.statusT = Date.now();
      log('  . ' + s.room + ' x=' + Math.round(s.p.x) + ' y=' + Math.round(s.p.y) + ' vx=' + Math.round(s.p.vx) + (s.p.on ? ' on' : ' air') + ' cores=' + s.p.cores + '/' + s.p.max + ' volts=' + Math.round(s.p.volts)
        + (s.tut ? ' tut=' + s.tut.id + '/' + s.tut.action + '@' + Math.round(s.tut.tx || -1) : '') + ' mission=' + R.curMission + ' held=' + [...HELD].join('+') + (threat(s) ? ' threat=' + JSON.stringify(threat(s)) : '') + (s.near ? ' near=' + s.near.type + ':' + s.near.extra : ''));
    }
    if (prevS && s.state === 'PLAY' && prevS.state === 'PLAY' && s.t > prevS.t) RATE = clamp(RATE * 0.9 + 0.1 * ((s.sim - prevS.sim) / ((s.t - prevS.t) / 1000)), 0.2, 1.2);
    if (Date.now() - fpsT > 60000 || !R.dtMeasured) {
      R.dtMeasured = 1;
      const fms = await page.evaluate(() => new Promise(res => { const ts = []; const f = t => { ts.push(t); if (ts.length < 12) requestAnimationFrame(f); else { const d = []; for (let i = 1; i < ts.length; i++) d.push(ts[i] - ts[i - 1]); d.sort((a, b) => a - b); res(d[d.length >> 1]); } }; requestAnimationFrame(f); }));
      FRAME_S = fms / 1000;
      const nd = fms > 25 ? 1 / 30 : 1 / 60;
      if (nd !== DT) { DT = nd; modelKey = ''; }
      log('FRAMES median ' + fms.toFixed(0) + ' ms -> planner step 1/' + Math.round(1 / DT) + ', game time ' + RATE.toFixed(2) + 'x wall');
    }
    if (Date.now() - fpsT > 60000) { log('PACE sim ' + (s.sim - fpsSim).toFixed(1) + ' s per 60 s wall (pace dial / slow frames)'); fpsT = Date.now(); fpsSim = s.sim; }
    // keep the game's own save after every pod rest, for a segmented run
    if (prevS && prevS.bench !== s.bench || (Date.now() - lastSave > 120000 && s.state === 'PLAY')) {
      lastSave = Date.now();
      const blob = await page.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
      fs.writeFileSync(path.join(OUT, 'save-latest.json'), JSON.stringify(blob));
      if (prevS && prevS.bench !== s.bench) fs.writeFileSync(path.join(OUT, 'save-pod-' + s.room + '-' + stamp().replace(':', '') + '.json'), JSON.stringify(blob));
    }
    try {
      if (await handleMenus(s)) { prevS = s; continue; }
      if (s.state !== 'PLAY' || !s.p) { await hold([]); await sleep(100); prevS = s; continue; }
      if (s.busy.brk && !R.brkLogged) { R.brkLogged = 1; log('BEAT NULLFANG\'s break plays in ' + s.room + ' — watching'); await frame('nullfang-break'); }
      // THE FIRST MEETING (A2): he drops in as she enters, roars, the pages, and he
      // turns and leaps away (owner, 2026-11-30) — she watches; nothing in it is hers to do
      if (s.busy.meet && !R.meetLogged) { R.meetLogged = 1; log('MEET NULLFANG drops in as she enters ' + s.room + ' (' + s.busy.meet.ph + '): watching'); await frame('nullfang-meet'); }
      if (s.busy.meet && s.busy.meet.ph === 'turn' && R.meetLogged === 1) { R.meetLogged = 2; log('MEET he turns away from her and goes'); await frame('nullfang-meet-turn'); }
      // she wakes in the Cradle and the card asks for the interact key, twice — get up, unplug (js/wakeroom.js)
      if (s.busy.ask) { await hold([]); await sleep(300); await tap('KeyE', 60); await sleep(200); prevS = s; continue; }
      if (s.busy.trans || s.busy.gate || s.busy.wake || s.busy.cut || s.busy.entry || s.busy.brk || s.busy.meet) { if (!flight) await hold([]); await sleep(60); prevS = s; continue; }
      // A NEW POWER'S CHIP (the dash jets after the lion): it waits until she
      // has done it once, so she does it — the chip names the key
      if (s.lesson && s.p.on) {
        if (R.lessonLogged !== s.lesson) { R.lessonLogged = s.lesson; log('LESSON chip: ' + s.lesson + ' — doing it'); await frame('lesson-' + s.lesson); }
        if (s.lesson === 'dash') { await hold([pitAhead(s, s.p.face) ? (s.p.face > 0 ? 'ArrowLeft' : 'ArrowRight') : null]); await tap('KeyC', 60); await sleep(300); await hold([]); prevS = s; continue; }
      }
      const r = await runMissions(s);
      if (r === 'stop') { result = 'stopped at ' + STOP_AT; break; }
      if (r === 'complete') { result = 'complete'; break; }
    } catch (e) { log('ERROR ' + e.stack); if (/game over/.test(e.message)) { result = 'game over'; break; } await sleep(300); }
    prevS = s;
    await sleep(15);
  }
  const certification = campaignCertification(result, R.pansSeen, R.pansMissed, errors, SEGMENT, STOP_AT);
  result = certification.result;
  await hold([]);
  await frame('end');
  log('MANHWA seen: ' + [...(R.pansSeen || [])].join(', ') + (R.pansMissed ? '  (did not open: ' + R.pansMissed.join(', ') + ')' : ''));
  log('RESULT ' + result + '  wall ' + stamp() + '  deaths ' + R.deaths + '  missions ' + R.missions.join(',') + '  stuck ' + (R.stuck || 0) + '  page errors ' + errors.length);
  const vid = page.video();
  await ctx.close();
  if (vid) { const vp = await vid.path(); const dst = path.join(OUT, 'campaign-ch1.webm'); try { fs.renameSync(vp, dst); log('VIDEO ' + dst); } catch (e) { log('VIDEO ' + vp); } }
  await browser.close();
  fs.writeFileSync(path.join(OUT, 'result.json'), JSON.stringify({ result, certified: certification.certified,
    missingPanels: certification.missing, panelOrderErrors: certification.orderErrors,
    wall: stamp(), deaths: R.deaths, missions: R.missions, rooms: R.rooms,
    panelsSeen: [...(R.pansSeen || [])], panelsMissed: R.pansMissed || [], difficulty: DIFF,
    segment: SEGMENT, stopAt: STOP_AT, errors }, null, 1));
  if (!certification.certified) process.exitCode = 1;
})().catch(e => { log('FATAL ' + e.stack); process.exit(1); });
