// ===========================================================================
// WIDOWLOOM — the black widow, the Hum's second mini-boss (F5; owner,
// 2026-11-28): "a spider that has webs as special powers. Reaching it will
// require me probably cutting through threads ... Spider can come from the roof
// down using a thread that I will have to hit ... the spider boss is either
// triangular or Black Widow."
//
// A real widow hangs under her web, belly up, the red hourglass showing; she
// drops on her dragline to bite and climbs it back; she throws silk over what
// she catches. So:
//
// THE SIGNATURE, THE DROP: she walks the roof over her, stops, turns head-down
// (the tell: her spinnerets and fangs warm), and drops on her thread to bite.
// Then she HANGS at bite height, swinging on the thread to bite again, and
// climbs back up it.
// THE WEAK POINT: the THREAD. Struck, it parts (js/webs.js), she falls on her
// back, legs curled, the hourglass up: open everywhere for a breath. Blows on
// her hanging body ring off the glossy plate; her legs turn them.
// HER WEB: she strings threads from the roof to the floor between her and her
// prey — walls, to be cut to reach her; she lets sheets of silk fall on the floor
// — a foot in one is held; held too long and she comes down and WRAPS her (a
// cocoon: a core, and held longer).
// PHASE TWO (at half): she comes down and fights on the floor on her long legs —
// the foreleg STAB (spent, the forelegs are in the ground and her head is low:
// open) and the bite — and goes back up her line between bouts.
//
// Sentences:
//   "dropwarn -> drop -> hang [-> bitewarn -> bite] -> climb"   (cut the thread: fall -> winded, open)
//   "stringwarn -> string"   "laywarn -> lay"                  (her web: no opening, it costs her time)
//   held too long: "wrapwarn -> wrap -> climb"
//   phase two, on the floor: "stabwarn -> stab -> stabspent (open)"  "bitewarn -> bite -> bitespent"
// ===========================================================================
const WD = {
  S: 1.12, roofWalk: 230, floorWalk: 140,
  dropWarn: 0.75, drop: 0.36, hang: 2.4, hangUp: 96, climb: 210,
  biteWarn: 0.5, bite: 0.2, biteSpent: 0.6, biteReach: 26, flickWarn: 0.42, flick: 0.16, flickSpent: 0.5,
  stringWarn: 0.6, layWarn: 0.6, sheetFall: 0.65, sheetW: 112, sheetLife: 15, threadsMax: 3, sheetsMax: 3,
  held: 46, fall: 0.42, winded: 1.35, right: 0.45, lineUp: 0.45,
  wrapAfter: 1.1, wrapWarn: 0.45, wrap: 0.9, wrapHold: 1.3,
  stabWarn: 0.55, stab: 0.18, stabSpent: 0.75, stabReach: 150,
  descend: 0.6, bout: [7, 9], decide: [0.75, 1.05], decide2: [0.6, 0.85], notice: 1.0, dazeT: 1.7,
};
const WD_LEGS = (() => {
  // eight legs, alternating tetrapod: L1 R2 L3 R4 step together, then R1 L2 R3 L4
  const out = [], hips = [16, 10, 3, -4], reach = [96, 44, -30, -86], l1 = [72, 64, 62, 74], l2 = [80, 66, 64, 84];   // (long: her knees stand high over her back)
  for (let i = 0; i < 4; i++) for (const side of [1, -1])
    out.push({ hx: hips[i], hy: 46, hz: side * 10, reach: reach[i], spread: 26, group: (i + (side > 0 ? 0 : 1)) % 2, l1: l1[i], l2: l2[i], i });
  return out;
})();
const WD_COL = {
  body: [[30, 28, 34], [6, 6, 8], [120, 122, 140]], head: [[38, 34, 40], [10, 9, 12], [110, 108, 124]],
  red: '#c0141c', leg: 'rgb(26,24,28)', legFar: 'rgb(14,13,16)', joint: 'rgb(60,56,66)', fang: [60, 20, 22],
};
HUM_INIT.widowloom = function (b) {
  const S = WD.S, x = b.cx(), roof = humRoofY(x);
  const R = { x, gy: roof, yaw: Math.PI, vx: 0, lift: 0, pitch: 0, legSpan: 90 * S, inv: 1, surf: (xx) => humRoofY(xx) };
  humGaitInit(R, WD_LEGS.map(L => Object.assign({}, L, { hx: L.hx * S, hy: L.hy * S, hz: L.hz * S, reach: L.reach * S, spread: L.spread * S, l1: L.l1 * S, l2: L.l2 * S })), 64 * S);
  humGaitStep(R, 0, { snap: 1 });
  const H = b.hum; H.R = R;
  R.mode = 'roof';
  H.P = { fang: 0, tell: 0, abd: 0, curl: 0, spin: 0, sway: 0 };
  H.threads = []; H.sheets = [];
  if (b.st === 'dorm') b.t = 1;   // (the constructor leaves it dormant; a body already set in a state keeps it)
  wdBox(b);                        // (up on her roof from the first frame she is seen)
};
function wdFace(b) { return Math.cos(b.hum.R.yaw) >= 0 ? 1 : -1; }
function wdFloorY(x) { return humGroundY(x); }
// her body centre, in the world, for every mode
function wdCentre(b) {
  const R = b.hum.R, S = WD.S;
  if (R.mode === 'roof') return [R.x, R.gy + 46 * S + R.lift];
  if (R.mode === 'floor') return [R.x, R.gy - 46 * S - R.lift];
  return [R.bx, R.by];
}
function wdBox(b) {
  const S = WD.S, c = wdCentre(b), R = b.hum.R;
  const hang = R.mode === 'hang';
  b.w = (hang ? 70 : 118) * S; b.h = (hang ? 110 : 76) * S;
  b.x = c[0] - b.w / 2; b.y = c[1] - b.h / 2;
}
// where her fangs are (the bite IS the drawn fangs): in front of the head, or below it head-down
function wdFang(b) {
  const R = b.hum.R, S = WD.S, c = wdCentre(b), f = wdFace(b);
  if (R.mode === 'hang' || R.mode === 'drop') return [c[0], c[1] + 46 * S + (b.hum.P.fang * 10)];
  if (R.mode === 'roof') return [c[0] + f * 36 * S, c[1] + 8 * S];
  return [c[0] + f * (36 * S + b.hum.P.fang * 16), c[1] + 8 * S];
}
HUM_OPEN.widowloom = function (b, x, y) {
  const st = b.st, R = b.hum.R, f = wdFace(b), c = wdCentre(b);
  if (b.hum.hidden) return 0;
  if (st === 'winded' || st === 'daze' || st === 'down') return 1;
  // spent from the stab, her forelegs are in the ground and her head is low
  if (st === 'stabspent' && (x - c[0]) * f > -10) return 1;
  if (st === 'bitespent' && R.mode === 'floor' && (x - c[0]) * f > 0) return 1;
  return 0;     // the glossy plate and the long legs turn a blow away: only her weak moments are hurt
};
function wdOpenNow(b) { return /^(winded|daze|down|stabspent)$/.test(b.st) || (b.st === 'bitespent' && b.hum.R.mode === 'floor'); }
HUM_DOWN.widowloom = function (b) {
  const H = humInit(b);
  if (b.st === 'down' || b.st === 'leave') { b.hp = Math.max(1, b.hp); return; }
  b.hp = 1; b.humBeaten = 1;
  wdToFree(b, wdCentre(b)); H.R.mode = 'fall'; H.vy = 0;
  if (H.line) { webClear(w => w === H.line); H.line = null; }
  hbSet(b, 'down', 2.4); humVoice('wd_hiss');
  cam.shake = Math.max(cam.shake, 6); G.hitStop = Math.max(G.hitStop || 0, 0.12);
};
// THE DRAGLINE: a real thread (js/webs.js) from her roof point down to her back; strike it and she falls
function wdLine(b, ax) {
  const H = b.hum, roof = humRoofY(ax);
  if (H.line) webClear(w => w === H.line);
  // (the lowest stretch of it is held in her hind legs: a blow there does not part it — WD.held)
  H.line = webThread(ax, roof, ax, roof + 10, { owner: b, silent: true, tag: 'dragline', onCut: () => wdCut(b),
    guard: (x, y) => !b.dead && y > b.hum.R.by - 34 * WD.S - WD.held });
  H.lineX = ax;
}
function wdCut(b) {
  const H = b.hum;
  H.line = null;
  if (/^(hang|bitewarn|bite|bitespent|flickwarn|flick|flickspent|climb|drop|lineup)$/.test(b.st) && !b.dead) {
    H.vy = 0; hbSet(b, 'fall', WD.fall); humVoice('wd_hiss');
  }
}
function wdToFree(b, c) { const R = b.hum.R; R.bx = c[0]; R.by = c[1]; }
function wdLand(b) {
  // standing on the floor: the gait takes her feet
  const R = b.hum.R; R.mode = 'floor'; R.inv = 0; R.surf = null; R.x = R.bx; R.gy = wdFloorY(R.x); R.lift = 0;
  humGaitStep(R, 0, { snap: 1 });
}
function wdToRoof(b) {
  const R = b.hum.R; R.mode = 'roof'; R.inv = 1; R.surf = (xx) => humRoofY(xx); R.x = R.bx; R.gy = humRoofY(R.x); R.lift = 0;
  humGaitStep(R, 0, { snap: 1 });
}
HB_STEP.widowloom = function (b, dt, pure) {
  if (pure) return;
  const H = b.hum, R = H.R, P = H.P, S = WD.S, p2 = b.phase === 2;
  const her = humHer(b), f = wdFace(b);
  if (!H.arena) { const a = humArenaX(wdFloorY ? R.x : R.x); H.arena = [a[0] + TILE * 0.5, a[1] - TILE * 0.5]; }
  const L0 = H.arena[0], R0 = H.arena[1];
  let vx = 0;
  const want = { fang: 0, tell: 0, abd: 0, curl: 0, spin: 0 };
  const decide = () => { const d = p2 ? WD.decide2 : WD.decide; hbSet(b, R.mode === 'floor' ? 'prowl' : 'roam', rnd(d[0], d[1])); };
  // live threads and sheets of hers
  H.threads = H.threads.filter(w => G.webs.includes(w) && !w.cut);
  H.sheets = H.sheets.filter(w => G.webs.includes(w) && !w.gone);
  if (!p2 && b.hp <= b.hpMax / 2 && /^(roam|prowl|winded|climb)$/.test(b.st) && R.mode !== 'fall') {
    b.phase = 2; humVoice('wd_hiss'); H.boutEnd = 0;
  }
  if (b.dazeReq && /^(prowl|stabspent|bitespent)$/.test(b.st) && b.hum.R.mode === 'floor') { b.dazeReq = false; b.dazeCD = 6; hbSet(b, 'daze', WD.dazeT); }
  const turnTo = (tf) => { if (tf !== f && R.mode !== 'hang') { humTurnStart(b, 'turn', 0.4, tf); return true; } return false; };
  b.t -= dt;
  // HELD TOO LONG: she comes for the wrap, from wherever she is (not out of a committed strike)
  if (webHeld() && webHeldFor() > WD.wrapAfter && /^(roam|prowl|hang|climb|turn)$/.test(b.st)) {
    if (R.mode === 'floor') { H.wrapX = her.px; hbSet(b, 'wrapwarn', WD.wrapWarn); }
    else { H.wrapX = her.px; R.x = clamp(her.px, L0, R0); if (R.mode !== 'roof') { wdToFree(b, wdCentre(b)); } hbSet(b, 'wrapwarn', WD.wrapWarn); }
  }
  switch (b.st) {
    case 'dorm': {
      // up in the dark of her hall's roof, still
      H.hidden = true;
      if (!G.bossEntry && player) { H.hidden = false; hbSet(b, 'notice', WD.notice); humVoice('wd_hiss'); }
      break;
    }
    case 'notice': want.fang = 0.6; if (b.t <= 0) decide(); break;
    case 'turn': humTurnStep(b); if (b.t <= 0) decide(); break;
    case 'roam': {
      // on the roof: over her, a little ahead of where she is going
      const goal = clamp(her.px + (player.vx || 0) * 0.3, L0, R0), d = goal - R.x;
      if (Math.abs(d) > 24) { if (turnTo(Math.sign(d))) break; vx = Math.sign(d) * WD.roofWalk; }
      if (b.t <= 0) {
        const over = Math.abs(d) < 90;
        const deck = {
          drop: over ? 3.2 : 0.6,
          string: H.threads.length < WD.threadsMax ? 1.5 : 0,
          lay: H.sheets.length < WD.sheetsMax ? 1.3 : 0,
          descend: p2 && simNow() > (H.boutEnd || 0) + 3 ? 2.2 : 0,
        };
        const mv = hbDraw(b, deck);
        if (mv === 'drop') { wdLine(b, R.x); hbSet(b, 'dropwarn', WD.dropWarn); }
        else if (mv === 'string') hbSet(b, 'stringwarn', WD.stringWarn);
        else if (mv === 'lay') { H.layX = her.px; hbSet(b, 'laywarn', WD.layWarn); }
        else { wdLine(b, R.x); hbSet(b, 'descend', WD.descend); wdToFree(b, wdCentre(b)); R.mode = 'hang'; R.hangFrom = R.by; }
      }
      break;
    }
    case 'dropwarn': {
      // THE TELL: she stops over her, turns head-down, the spinnerets and the fangs warm
      const k = humK(b); want.tell = k; want.fang = k; want.curl = k;
      if (H.line) { H.line.y2 = R.gy + 20 * S; }
      if (b.t <= 0) { wdToFree(b, wdCentre(b)); R.mode = 'drop'; H.dropFrom = R.by; hbSet(b, 'drop', WD.drop); H.hitBite = 0; humVoice('web_creak'); }
      break;
    }
    case 'drop': {
      // down her line, fast, fangs first
      const k = humK(b), to = wdFloorY(R.bx) - WD.hangUp;
      R.by = H.dropFrom + (to - H.dropFrom) * (k * k);
      want.fang = 1; want.curl = 1;
      const fg = wdFang(b);
      if (!H.hitBite && Math.abs(her.px - fg[0]) < 30 + player.w / 2 && fg[1] > player.y - 14 && fg[1] < player.y + player.h + 20) { if (hbHurt(b, 1, fg[0], 'bite')) { H.hitBite = 1; humVoice('wd_bite'); } }
      if (b.t <= 0) { R.mode = 'hang'; hbSet(b, 'hang', WD.hang); R.swing = 0; if (!H.hitBite) humVoice('wd_bite'); }
      break;
    }
    case 'hang': {
      // HANGING on her thread at bite height: she swings on it toward her, and bites if she comes close
      want.curl = 0.8;
      const dx = her.px - R.bx;
      R.swing = (R.swing || 0) + (clamp(dx, -60, 60) - (R.swing || 0)) * Math.min(1, dt * 1.6);
      // HER LINE HAS A GUARD: one coming at it from above her body gets her hind legs (the flick);
      // one beside her on the floor gets the fangs
      if (Math.abs(dx) < 100 && !player.on && her.py < wdFloorY(R.bx) - 30 && b.t < WD.hang - 0.25) { hbSet(b, 'flickwarn', WD.flickWarn); break; }
      if (Math.abs(dx) < 120 && her.py > R.by - 40 && b.t < WD.hang - 0.4) { hbSet(b, 'bitewarn', WD.biteWarn); break; }
      if (b.t <= 0) hbSet(b, 'climb', 3);
      break;
    }
    case 'bitewarn': { const k = humK(b); want.fang = 1; want.tell = k; want.curl = 0.8 - 0.4 * k;
      if (R.mode === 'floor') vx = -f * 30 * k;
      else R.swing = (R.swing || 0) - Math.sign(her.px - R.bx) * 18 * dt * 4;
      if (b.t <= 0) { hbSet(b, 'bite', WD.bite); H.hitBite = 0; humVoice('wd_bite'); H.biteDir = Math.sign(her.px - wdCentre(b)[0]) || f; }
      break; }
    case 'bite': {
      want.fang = 1.4;
      if (R.mode === 'floor') vx = f * 520;
      else R.swing = clamp((R.swing || 0) + H.biteDir * 900 * dt, -110, 110);
      const fg = wdFang(b);
      if (!H.hitBite && Math.abs(her.px - fg[0]) < WD.biteReach + player.w / 2 && fg[1] > player.y - 6 && fg[1] < player.y + player.h + 26) { if (hbHurt(b, 1, fg[0], 'bite')) H.hitBite = 1; }
      if (b.t <= 0) hbSet(b, 'bitespent', WD.biteSpent);
      break;
    }
    case 'flickwarn': { const k = humK(b); want.tell = k; want.curl = -0.6 * k; if (b.t <= 0) { hbSet(b, 'flick', WD.flick); H.hitFlick = 0; humVoice('wd_hiss'); } break; }
    case 'flick': {
      // the hind legs kick up past her abdomen, along her line
      want.curl = -1;
      if (!H.hitFlick && Math.abs(her.px - R.bx) < 84 && player.y + player.h < R.by + 44 && player.y + player.h > R.by - 190) { if (hbHurt(b, 1, R.bx, 'flick')) H.hitFlick = 1; }
      if (b.t <= 0) hbSet(b, 'flickspent', WD.flickSpent);
      break;
    }
    case 'flickspent': want.curl = -0.7; if (b.t <= 0) hbSet(b, 'climb', 3); break;
    case 'bitespent': want.fang = 0.3; if (b.t <= 0) { if (R.mode === 'floor') decide(); else hbSet(b, 'climb', 3); } break;
    case 'climb': {
      // up her own line, hand over hand — and her line still has its guard
      want.curl = 0.4;
      if (Math.abs(her.px - R.bx) < 100 && her.py < wdFloorY(R.bx) - 30 && !player.on && H.line) { hbSet(b, 'flickwarn', WD.flickWarn); break; }
      R.swing = (R.swing || 0) * Math.max(0, 1 - dt * 3);
      const roof = humRoofY(R.bx) + 46 * S;
      R.by = Math.max(roof, R.by - WD.climb * dt);
      if (R.by <= roof + 1) { if (H.line) { webClear(w => w === H.line); H.line = null; } wdToRoof(b); H.boutEnd = simNow(); decide(); }
      break;
    }
    case 'fall': {
      // THE THREAD PARTED: she falls, turning over onto her back
      H.vy = (H.vy || 0) + 1500 * dt; R.by += H.vy * dt;
      const floor = wdFloorY(R.bx) - 30 * S;
      if (R.by >= floor) { R.by = floor; hbSet(b, 'winded', WD.winded); b.dazeCD = Math.max(b.dazeCD || 0, 3); humVoice('hm_thud'); cam.shake = Math.max(cam.shake, 6); }
      break;
    }
    case 'winded': want.curl = 1; if (b.t <= 0) { hbSet(b, 'right', WD.right); } break;
    case 'right': if (b.t <= 0) { wdLand(b); if (p2) { H.boutEnd = simNow() + rnd(WD.bout[0], WD.bout[1]); decide(); } else hbSet(b, 'lineup', WD.lineUp); } break;
    case 'lineup': {
      // a line shot up to the roof, and she climbs it
      want.spin = 1;
      if (b.t <= 0) { wdToFree(b, wdCentre(b)); R.mode = 'hang'; wdLine(b, R.bx); hbSet(b, 'climb', 3); }
      break;
    }
    case 'stringwarn': { const k = humK(b); want.spin = 1; want.tell = k; want.abd = k;
      if (b.t <= 0) {
        // THE WALL OF SILK: from her roof down to the floor between her and her prey
        const side = Math.sign(her.px - R.x) || f, fx = clamp(R.x + side * clamp(Math.abs(her.px - R.x) * 0.55, 70, 220), L0, R0);
        const roof = humRoofY(R.x) + 2, fy = wdFloorY(fx) + 2;
        const th = webThread(R.x, roof, fx, fy, { owner: b, tag: 'wall', grow: 0.25 });
        H.threads.push(th);
        if (H.threads.length > WD.threadsMax) { const old = H.threads.shift(); webCut(old, (old.x1 + old.x2) / 2, (old.y1 + old.y2) / 2); }
        hbSet(b, 'string', 0.3);
      }
      break; }
    case 'string': want.spin = 0.5; if (b.t <= 0) decide(); break;
    case 'laywarn': { const k = humK(b); want.spin = 1; want.tell = k; want.abd = 0.6 * k;
      if (b.t <= 0) {
        // A SHEET lets go from under her and falls on the floor where she aimed (where her prey was)
        const x = clamp(H.layX, L0 + WD.sheetW / 2, R0 - WD.sheetW / 2);
        const sh = webFloor(x - WD.sheetW / 2, WD.sheetW, { owner: b, life: WD.sheetLife, fall: WD.sheetFall, y0: humRoofY(R.x) + 60, tag: 'sheet' });
        H.sheets.push(sh);
        if (H.sheets.length > WD.sheetsMax) { const old = H.sheets.shift(); old.life = old.age; }
        humVoice('web_twang'); hbSet(b, 'lay', 0.35);
      }
      break; }
    case 'lay': want.spin = 0.4; if (b.t <= 0) decide(); break;
    case 'wrapwarn': {
      // she comes down to the one caught in her web
      want.fang = 1; want.tell = humK(b);
      if (R.mode === 'roof') { R.x += clamp(H.wrapX - R.x, -600 * dt, 600 * dt); }
      else if (R.mode === 'floor') vx = clamp(H.wrapX - R.x, -400, 400);
      else { R.bx += clamp(H.wrapX - R.bx, -600 * dt, 600 * dt); }
      if (b.t <= 0) {
        if (R.mode === 'roof') { wdLine(b, R.x); wdToFree(b, wdCentre(b)); R.mode = 'hang'; }
        hbSet(b, 'wrap', WD.wrap); H.wrapped = 0;
      }
      break;
    }
    case 'wrap': {
      // THE COCOON: silk thrown round and round her
      want.spin = 1; want.fang = 0.6;
      if (R.mode !== 'floor') { const to = wdFloorY(her.px) - WD.hangUp + 30; R.bx += (her.px - R.bx) * Math.min(1, dt * 8); R.by += (to - R.by) * Math.min(1, dt * 10); if (H.line) { H.line.x1 = H.line.x2 = R.bx; } }
      if (!H.wrapped && humK(b) > 0.45) {
        H.wrapped = 1; humVoice('web_creak');
        if (webHeld()) { G.webHold.t = Math.max(G.webHold.t, 0) + WD.wrapHold; G.webHold.cocoon = 1; }
        // (the core is taken through her own hurt: the wrap is a blow)
        const iT = player.iT; player.iT = 0; hbHurt(b, 1, R.bx || R.x, 'wrap'); if (player.iT < iT) player.iT = iT;
      }
      if (b.t <= 0) { if (R.mode === 'floor') decide(); else hbSet(b, 'climb', 3); }
      break;
    }
    // PHASE TWO: on the floor
    case 'descend': {
      const k = humK(b), to = wdFloorY(R.bx) - 46 * S;
      R.by = R.hangFrom + (to - R.hangFrom) * k;
      if (H.line) H.line.y2 = R.by - 30 * S;
      if (b.t <= 0) { if (H.line) { webClear(w => w === H.line); H.line = null; } wdLand(b); H.boutEnd = simNow() + rnd(WD.bout[0], WD.bout[1]); decide(); }
      break;
    }
    case 'prowl': {
      // on her long legs, a body's length off her
      const tf = her.dx > 0 ? 1 : -1;
      if (turnTo(tf)) break;
      const goal = her.px - f * 170, d = goal - R.x;
      if (Math.abs(d) > 20) vx = Math.sign(d) * WD.floorWalk;
      if (b.t <= 0) {
        if (simNow() > H.boutEnd) { hbSet(b, 'lineup', WD.lineUp); break; }
        const deck = { stab: her.ad < 260 ? 2.6 : 0.6, bite: her.ad < 170 ? 1.8 : 0.4, lay: H.sheets.length < WD.sheetsMax ? 0.8 : 0 };
        const mv = hbDraw(b, deck);
        if (mv === 'stab') hbSet(b, 'stabwarn', WD.stabWarn);
        else if (mv === 'bite') hbSet(b, 'bitewarn', WD.biteWarn);
        else { H.layX = her.px; hbSet(b, 'laywarn', WD.layWarn); }
      }
      break;
    }
    case 'stabwarn': { const k = humK(b); want.tell = k; want.curl = -k; vx = -f * 25 * k; if (b.t <= 0) { hbSet(b, 'stab', WD.stab); H.hitStab = 0; H.stabX = R.x + f * WD.stabReach * S * 0.75; } break; }
    case 'stab': {
      want.curl = 0.6; vx = f * 200;
      // the two forelegs come down like spears, a body's length ahead
      if (!H.hitStab && Math.abs(her.px - H.stabX) < 52 && her.py > R.gy - 40) { if (hbHurt(b, 1, R.x, 'stab')) H.hitStab = 1; }
      if (b.t <= 0) { hbSet(b, 'stabspent', WD.stabSpent); humVoice('hm_thud'); }
      break;
    }
    case 'stabspent': want.curl = 0.7; if (b.t <= 0) decide(); break;
    case 'daze': want.curl = 0.5; if (b.t <= 0) { if (R.mode === 'floor') decide(); else hbSet(b, 'climb', 3); } break;
    case 'down': {
      // beaten: she lies curled, then draws a last line up into the dark and is gone
      if (R.mode !== 'floor' && R.mode !== 'fall') { R.mode = 'fall'; }
      if (R.mode === 'fall') { H.vy = (H.vy || 0) + 1500 * dt; R.by = Math.min(wdFloorY(R.bx) - 30 * S, R.by + H.vy * dt); }
      want.curl = 1;
      if (b.t <= 0) { wdToFree(b, wdCentre(b)); R.mode = 'hang'; wdLine(b, R.bx); hbSet(b, 'leave', 2.0); }
      break;
    }
    case 'leave': {
      R.by -= 160 * dt; b.fade = Math.max(0, b.t / 2.0);
      if (H.line) { H.line.x1 = H.line.x2 = R.bx; H.line.y2 = R.by - 30; }
      if (b.t <= 0) { if (H.line) { webClear(w => w === H.line); H.line = null; } humGone(b); }
      break;
    }
  }
  // the dragline follows her down and up
  if (H.line && !H.line.cut && /^(drop|hang|bitewarn|bite|bitespent|flickwarn|flick|flickspent|climb|descend|wrap|wrapwarn)$/.test(b.st) && R.mode !== 'roof' && R.mode !== 'floor') {
    H.line.x1 = H.lineX = H.line.x1; H.line.x2 = R.bx + (R.swing || 0) * 0.0; H.line.y2 = R.by - 34 * S;
    // swinging: the body hangs under the line's foot, to one side of the anchor
    R.swing = clamp(R.swing || 0, L0 + 30 - H.line.x1, R0 - 30 - H.line.x1);
    R.bx = H.line.x1 + R.swing;
    H.line.x2 = R.bx;
  }
  // move on the roof or the floor
  if (R.mode === 'roof' || R.mode === 'floor') {
    R.vx = vx; R.x = clamp(R.x + vx * dt, L0, R0);
    humGaitStep(R, dt, { stepT: 0.1, lift: 10, onPlant: () => { if (Math.random() < 0.08) humVoice('wd_steps'); } });
  } else R.vx = 0;
  const ek = Math.min(1, dt * 12);
  for (const k in want) P[k] += (want[k] - P[k]) * ek;
  P.sway = (P.sway || 0) + dt;
  H.hidden = b.st === 'dorm';
  H.openNow = wdOpenNow(b);
  b.face = f; b.vx = R.vx;
  wdBox(b);
};

// ---------------------------------------------------------------------------
// THE WIDOW, DRAWN (the stand-in; HUM_SHEET.widowloom takes over when fired). Owner, 2026-11-30:
// "Widow looks like an ant !!!!" — her legs were near-black strokes on a near-black cave and did not
// read at all, so what was left was a head and a ball. She is drawn now as her picture
// (assets/source/logbook/widowloom/approve_plate_0.webp): a GREAT glossy black abdomen, the red
// hourglass on its underside, the small head joined straight to it under its front (no waist), the
// Hum's violet in her seams and eyes, and eight long glossy legs, each femur rising to a knee high
// over her back, bronze balls at the knees and ankles (hspLeg, js/hum-spiders.js).
const WD_LEGC = { legs: ['#4a4357', '#3e3849', '#2c2835'], joint: '#9a774c' };
function wdArtReady() { return typeof hspArtReady === 'function' && hspArtReady('widowloom'); }
function wdGloss(c, x, y, rx, ry, a) {
  const g = c.createRadialGradient(x, y, 0.5, x, y, rx);
  g.addColorStop(0, 'rgba(236,232,250,' + a + ')'); g.addColorStop(1, 'rgba(236,232,250,0)');
  c.fillStyle = g; c.beginPath(); c.ellipse(x, y, rx, ry, -0.2, 0, Math.PI * 2); c.fill();
}
function wdDrawBody(c, b, cx, cy, rot, dirX, wk, inv) {
  // in her own frame: x forward, y DOWN on the screen; the abdomen behind, the head ahead
  const P = b.hum.P, S = WD.S;
  c.save(); c.translate(cx, cy); if (inv) c.scale(1, -1); c.rotate(rot); c.scale(dirX, 1);
  const tell = P.tell;
  // the abdomen: a great glossy black globe, its tail lifted; the red hourglass on its underside
  const ax = -36 * S * wk, ay = -12 * S - P.abd * 10 * S, arx = 42 * S * Math.max(0.7, wk), ary = 37 * S, aa = -0.2 - P.abd * 0.4;
  // HER PARTS SHEET, once it is cut (tools/spiderparts.cjs widowloom): the same placements, her own plates
  if (wdArtReady()) {
    hspArtPlate(c, 'widowloom', 'abdomen', [ax, ay], [arx, ary], 1, 1, aa);
    hspArtPlate(c, 'widowloom', 'cephalothorax', [14 * S, 1 * S], [21 * S * Math.max(0.75, wk), 13.5 * S], 1, 1, 0.08);
    hspArtPlate(c, 'widowloom', 'fang', [31 * S, 10 * S], [3 * S, 6 * S + 2 * S * P.fang], 1, 1, 0.2 + P.fang * 0.4);
    if (typeof infEyeMark === 'function') infEyeMark(c, 29 * S, -5 * S, b, 'eye');
    c.restore();
    return;
  }
  humPart(c, 'widowloom', 'abdomen', ax, ay, 0, 84 * S, 76 * S, () => {
    c.save(); c.translate(ax, ay); c.rotate(aa);
    const g = c.createRadialGradient(arx * 0.2, -ary * 0.5, arx * 0.05, 0, 0, arx * 1.05);
    g.addColorStop(0, 'rgb(112,102,138)'); g.addColorStop(0.35, 'rgb(34,29,44)'); g.addColorStop(1, 'rgb(5,4,8)');
    c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, arx, ary, 0, 0, Math.PI * 2); c.fill();
    c.save(); c.clip();
    // the seams between her plates: the Hum's violet, inside her
    c.strokeStyle = 'rgba(150,80,255,0.8)'; c.lineWidth = 1.1 * S; c.lineCap = 'round';
    c.beginPath(); c.ellipse(-arx * 0.05, ary * 0.04, arx * 0.8, ary * 0.78, 0, Math.PI * 1.08, Math.PI * 1.75); c.stroke();
    c.beginPath(); c.moveTo(arx * 0.38, -ary * 0.9); c.quadraticCurveTo(arx * 0.1, 0, arx * 0.3, ary * 0.86); c.stroke();
    // the hourglass: two red triangles tip to tip, on the belly
    c.fillStyle = WD_COL.red;
    const hx = arx * 0.05, hy = ary * 0.66;
    c.beginPath(); c.moveTo(hx - 10 * S, hy - 9 * S); c.lineTo(hx + 10 * S, hy - 9 * S); c.lineTo(hx, hy - 1 * S); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(hx - 9 * S, hy + 7 * S); c.lineTo(hx + 9 * S, hy + 7 * S); c.lineTo(hx, hy); c.closePath(); c.fill();
    // her roundness: the underside falls into shade; the gloss sits on her back
    const sh = c.createLinearGradient(0, -ary, 0, ary);
    sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(0.6, 'rgba(0,0,0,0.1)'); sh.addColorStop(1, 'rgba(0,0,0,0.55)');
    c.fillStyle = sh; c.fillRect(-arx, -ary, arx * 2, ary * 2);
    wdGloss(c, arx * 0.12, -ary * 0.55, arx * 0.42, ary * 0.2, 0.55);
    wdGloss(c, arx * 0.55, -ary * 0.2, arx * 0.12, ary * 0.1, 0.4);
    c.restore();
    c.restore();
    // the spinnerets at the tip: warm when she spins (or winds up)
    hbPlate(c, ax - 40 * S, ay + 6 * S, 8 * S, 6.5 * S, 0, [[44, 38, 44], [12, 10, 14], [90, 86, 100]], { tell: Math.max(tell, P.spin * 0.7), tellK: 1, matte: 1 });
  });
  // the cephalothorax and head: small, glossy, joined straight to the abdomen's front
  humPart(c, 'widowloom', 'head', 14 * S, 2 * S, 0, 46 * S, 32 * S, () => {
    const hx = 14 * S, hy = 1 * S, rx = 21 * S * Math.max(0.75, wk), ry = 13.5 * S;
    // THE FANGS: the chelicerae, spreading with P.fang, amber-warm in the tell (under the head's front)
    const fx = 30 * S, fy = 8 * S, sp = P.fang;
    c.fillStyle = hbMix(WD_COL.fang, HUM_TELL_RGB, tell);
    for (const s of [-1, 1]) {
      c.beginPath(); c.moveTo(fx - 3 * S, fy - 3 * S * s);
      c.quadraticCurveTo(fx + (8 + 6 * sp) * S, fy + s * (2 + 6 * sp) * S, fx + (4 + 8 * sp) * S, fy + (9 + 4 * sp) * S);
      c.lineTo(fx + 1 * S, fy + 2 * S); c.fill();
    }
    c.save(); c.translate(hx, hy); c.rotate(0.08);
    const g = c.createRadialGradient(rx * 0.15, -ry * 0.55, rx * 0.05, 0, 0, rx * 1.05);
    g.addColorStop(0, 'rgb(108,98,132)'); g.addColorStop(0.4, 'rgb(36,31,46)'); g.addColorStop(1, 'rgb(6,5,9)');
    c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); c.fill();
    c.save(); c.clip();
    c.strokeStyle = 'rgba(150,80,255,0.8)'; c.lineWidth = 1 * S;
    c.beginPath(); c.moveTo(-rx * 0.75, -ry * 0.1); c.quadraticCurveTo(0, ry * 0.25, rx * 0.6, -ry * 0.05); c.stroke();
    wdGloss(c, -rx * 0.05, -ry * 0.55, rx * 0.5, ry * 0.22, 0.45);
    c.restore();
    // her eyes: a cluster of lenses at the front of the head, the Hum's violet in the glass
    for (const [ex, ey, r] of [[0.72, -0.42, 2.4], [0.86, -0.18, 2.1], [0.6, -0.62, 1.8], [0.5, -0.3, 1.6], [0.9, -0.5, 1.5]]) {
      const x = ex * rx, y = ey * ry, rr = r * S;
      const lg = c.createRadialGradient(x + rr * 0.25, y - rr * 0.25, rr * 0.1, x, y, rr);
      lg.addColorStop(0, '#a35cff'); lg.addColorStop(0.7, '#3c1670'); lg.addColorStop(1, '#07040c');
      c.fillStyle = lg; c.beginPath(); c.arc(x, y, rr, 0, Math.PI * 2); c.fill();
    }
    if (typeof infEyeMark === 'function') infEyeMark(c, 0.72 * rx, -0.42 * ry, b, 'eye');   // the Eye's mark, at her eyes
    c.restore();
  });
  c.restore();
}
HUM_DRAW.widowloom = function (c, b) {
  const H = b.hum, R = H.R, P = H.P, S = WD.S, st = b.st;
  if (b.st === 'dorm') return;   // the state decides, not a flag the last step left behind
  if (b.fade != null && b.fade < 1) c.globalAlpha = Math.max(0, b.fade);
  const items = [];
  if (R.mode === 'roof' || R.mode === 'floor') {
    const cosY = Math.cos(R.yaw), dirX = cosY >= 0 ? 1 : -1, wk = Math.abs(cosY);
    const pr = (x, y, z) => humProject(R, x, y, z);
    for (const L of R.legs) {
      const hip = pr(L.hx, L.hy, L.hz), foot = humFootScreen(L);
      // a widow's knees stand high over her body
      const knee = humKnee(hip[0], hip[1], foot[0], foot[1], L.l1, L.l2, R.inv ? -1 : 1);
      const near = hip[2] >= 0;
      // the stab: the two front legs lift high, then drive down ahead
      let kk = knee, ff = foot;
      if (L.i === 0 && (st === 'stabwarn' || st === 'stab' || st === 'stabspent')) {
        const k = st === 'stabwarn' ? humK(b) : 1, up = st === 'stabwarn' ? 1 : 0;
        const tip = st === 'stabwarn' ? [hip[0] + dirX * 40 * S, hip[1] - 90 * S * k] : [hip[0] + dirX * WD.stabReach * S * 0.8, R.gy];
        ff = tip; kk = [hip[0] + dirX * 30 * S, hip[1] - (60 + 30 * up) * S];
      }
      const hot = L.i === 0 && st === 'stabwarn' ? humK(b) : 0;
      items.push([hip[2] - 2, () => wdArtReady() ? hspArtLeg(c, 'widowloom', { hip, knee: kk, foot: ff }, !!R.inv) : hspLeg(c, { hip, knee: kk, foot: ff }, 8 * S, WD_LEGC, near ? 0 : 0.4, hot)]);
    }
    const ctr = pr(0, 46 * S, 0);
    // the drop's tell: on the roof she tips head-down toward her prey before she lets go
    const tip = R.inv && st === 'dropwarn' ? Math.min(1, P.curl) * 1.2 * dirX : 0;
    items.push([0, () => wdDrawBody(c, b, ctr[0], ctr[1], (R.pitch || 0) * (R.inv ? -1 : 1) + tip, dirX, wk, R.inv)]);
  } else {
    // FREE: hanging on her line, dropping, falling, on her back
    const dirX = Math.cos(R.yaw) >= 0 ? 1 : -1, cx = R.bx, cy = R.by;
    const onBack = st === 'winded' || st === 'right' || st === 'down' || st === 'fall';
    // head-down on the line: the body turned a quarter, her head toward her prey and the abdomen up
    // toward the thread; on her back, turned over
    const hangs = R.mode === 'hang' || R.mode === 'drop' || st === 'descend';
    const rot = onBack ? Math.PI : hangs ? (Math.PI / 2) * dirX + (R.swing || 0) * 0.004 : 0;
    const t = simNow();
    const curl = clamp(P.curl, 0, 1), fold = onBack ? 0.55 + 0.25 * Math.max(0, Math.sin(t * 9)) : 0.25 * curl;
    // the legs radiate from the cephalothorax to both sides of the body axis: front pairs reach toward
    // the head, hind pairs back toward the abdomen; folded, they draw in over the belly
    const ALONG = [62, 24, -14, -44], OUT = [78, 92, 88, 80];
    for (let i = 0; i < 8; i++) {
      const side = i % 2 ? -1 : 1, j = i >> 1;
      const tw = onBack ? Math.sin(t * 11 + i * 1.7) * 6 : Math.sin(t * 2.2 + i) * 3;
      const ox = 10 * S, oy = 2 * S;
      let fxl = ox + ALONG[j] * S * (1 - fold * 0.6), fyl = oy + side * OUT[j] * S * (1 - fold) + (onBack ? 46 * S * fold : 0) + tw;
      // the flick: the hind pairs kick back past the abdomen, up her line
      if (j >= 2 && P.curl < 0) { const k = -P.curl; fxl = fxl + (-110 * S - fxl) * k; fyl = fyl * (1 - 0.7 * k); }
      const kxl = ox + ALONG[j] * S * 0.55 + (j < 2 ? 8 : -8) * S, kyl = oy + side * OUT[j] * S * 0.62 * (1 - fold * 0.5) - 26 * S * (1 - fold);
      const near = side > 0;
      items.push([near ? 1 : -1, () => {
        c.save(); c.translate(cx, cy); c.rotate(rot); c.scale(dirX, 1);
        const L3 = { hip: [ox, oy], knee: [kxl, kyl], foot: [fxl, fyl] };
        if (wdArtReady()) hspArtLeg(c, 'widowloom', L3, false); else hspLeg(c, L3, 7 * S, WD_LEGC, near ? 0 : 0.4, 0);
        c.restore();
      }]);
    }
    items.push([0, () => wdDrawBody(c, b, cx, cy, rot, dirX, 1, false)]);
    // the cocoon she throws: bands of silk round her prey
    if (st === 'wrap' && H.wrapped) {
      items.push([5, () => { const px = player.x + player.w / 2, py = player.y + player.h / 2; for (let i = 0; i < 5; i++) webStrand(c, px - 16, py - 18 + i * 9, px + 16, py - 14 + i * 9, 3, 0.4, t, 0.9); }]);
    }
  }
  humDepthDraw(items);
};
