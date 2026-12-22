// ===========================================================================
// SMOKER — the Eye's agent in the Hum (GF1D; docs/INSECT_KINGDOMS.md, docs/HUM_BUILD.md).
//
// Beekeepers calm a hive with smoke. The Eye made SMOKER to keep the hive dull and
// obedient: a robed machine under a hood of layered wax-paper, a brass censer swung
// on a chain, smoke always at his feet. He must not read like any agent before him,
// so he fights like none of them — at the length of his chain, and out of a cloud.
//
//   THE SMOKE BANK (his signature). He whirls the censer over his head (0.7 s,
//     smoke pouring off it, a recorded hiss) and the smoke rolls out to fill HALF
//     THE ROOM. In it he is gone: no eyes, no body, no wall to walk into, and a
//     blade goes through smoke. From inside it he LASHES: the censer comes out of
//     the smoke's edge and circles there on its chain, rattling (the tell, 0.5 s:
//     it tracks her for 0.3 s and then holds), and is flung straight at where she
//     was, as far as the chain runs, and hauled back. Close to him in the smoke he
//     swings it round at the hip instead (the same tell, its embers in the smoke).
//   THE CENSER (his weak point). Strike it as he swings it — on the lash, on its way
//     back, circling at the edge, or on the floor where a hook left it — and its
//     fire goes out: the smoke falls for a beat, and he is BARED, knocked to one
//     knee, open (1.9 s, 1.5 in phase two: three blows, two in phase two; then he
//     gathers the smoke back). Struck nowhere else, in the smoke he cannot be touched.
//     (It was 1.4/1.1 s, and the censer is cut at the smoke's edge while he kneels
//     seventy pixels inside it: the reader spent most of it crossing to him and landed
//     one and a half of the three blows it promised — 2026-12-04, tests/boss-ladder.cjs G.)
//   Out of the smoke, three more, never the same one twice running:
//     the SWING — the censer drawn back low behind him (0.45 s), then round at the
//       hip in front of him; spent, the chain winds back (0.7 s: the opening)
//     the PUFF — the censer raised to his hood, a breath in (0.5 s), and a cloud of
//       burning smoke rolled along the floor at her (jump it, or be back from it);
//       he coughs it out (1.0 s: the opening — it was 0.7, which ended while the cloud
//       was still rolling at a player standing off him at his chain's length: an opening
//       she could not use, and the reader took nothing in it). Phase two: two of them,
//       0.7 s apart — over both and in at him (she lands in his cough), or the first late
//       and the second the moment she lands. (At 0.6 the second was born where any jump
//       over the first came down: the reader took it every time and died of it.)
//     the HOOK — the censer whirled overhead (0.6 s; it picks her spot at 0.4 s and
//       holds it) and brought down on it; it lies there while he hauls on the chain
//       (0.85 s: strike the CENSER on the floor and he is bared)
//   GREED: an opening holds two blows (one in phase two); the next meets a shove of
//     smoke from point blank. Two blows in his neutral do the same. Face-hugged he
//     steps back (no damage, his one move with no opening).
//   PHASE TWO at half: he GASPS the censer full (1 s, untouchable), and from then the
//     bank lasts longer, he lashes out of it faster and his beat quickens.
//   NO PLACE TO HIDE FROM IT: past the chain's reach of its edge the cloud drifts after her.
//   NO PLACE FOR HER TO HIDE FROM HIM EITHER: the pocket in his chamber's roof is rock while
//     he fights (entities.js agentHoldsRock).
//   A decision every 0.65 s (0.5 in phase two). Tuned against the gauntlet's players
//   (tests/hum-foes.cjs L, tests/boss-ladder.cjs; 2026-12-04, hp 980 -> 860 with the openings
//   that can now be used): the reader wins two in three in about 60-65 s losing one to three
//   cores, and dies when phase two's clouds catch her; the masher, the back-bouncer and the
//   heal-trader die.
//   THE LOCK at 30% like every agent (entities.js sageStruck), and the crystal
//     PURIFIES him: sageTame_GF1D, and the fragment he kept, THE CARRIER NOTE
//     (G.save.flags.carrierNote — js/hum-road.js makes the map read it).
//
// DRAWN IN CODE, A STAND-IN (owner, 2026-11-28): SMOKER_POSE is a pure function of the
// fight's state (world-space joints and the censer); SMOKER_PAINT draws it. The
// fired plates replace the painter later through SMOKER_ART — a row kept here and
// not in AGENT_ART, which is the table of FIRED agents (tests/fired-art.cjs holds it
// at seven, each with its own eight plates); when his are fired, the row moves there.
// No light, rim, halo or outline round his body: the smoke is grey, the censer's
// embers are inside its own brass.
//
// HEARD: a steam hiss for the smoke, a swing's chain for the chain, a chain set down
// on a hard floor for the censer struck (tools/hum-audio.py, CC0, assets/CREDITS.md).
//
// It wraps the agents' duel hooks (js/sage-motion.js, js/agent-duel.js) for GF1D only;
// every other chamber is untouched. tests/hum-foes.cjs, tests/boss-ladder.cjs.
// ===========================================================================
const SMOKER = Object.freeze({
  room: 'GF1D', hp: 860,
  beat1: 0.65, beat2: 0.5, hold: [130, 300],
  swingprep: 0.45, swing: 0.32, swingR: 128, swingRec: 0.7,
  puffprep: 0.5, puff: 0.22, puffV: 300, puffLife: 0.95, puffR: 30, puffH: 58, puffRec: 1.0, puffGap: 0.7,
  hookprep: 0.6, hookLock: 0.4, hook: 0.42, hookH: 150, hookR: 50, hookRec: 0.85,
  bankprep: 0.7, bankGrow: 0.6, bank1: 5.0, bank2: 6.2, bankCd: 5.0, bankH: 2.35,
  lashEvery1: 1.15, lashEvery2: 0.85, lashprep: 0.5, lashLock: 0.3, lash: 0.28, lashBack: 0.36, lashR: 330, lashHit: 18, lurk: 70,
  drift: 70, bared1: 1.9, bared2: 1.5, douse: 0.3, regather: 0.6, bankEnd: 0.5, smokeHug: 0.45, smokeNear: 84,
  censerR: 34, armIdle: 0.1, armBraced: 0.5, regatherK: 0.3,
  greed: 2, greed2: 1, baredGreed: 3, baredGreed2: 2, idleGreed: 2, idleWin: 1.2,
  shoveprep: 0.4, shove: 0.2, shoveR: 78, p2: 0.5, gasp: 1.0, hug: 0.7, backstep: 0.35, bsDist: 150,
});
const SMOKER_ART = {};          // { ready(), paint(c, pose, e) } once his plates are fired
const SMOKER_VOICE = {         // (levels: js/hum-foes.js humTake, the take's own measured loudness)
  sm_puff: [humTake('sm_puff', 1.1)], sm_bank: [humTake('sm_bank', 1.2, 0.95)],
  sm_chain: [humTake('sm_chain1', 1.2), humTake('sm_chain2', 1.2)],
  sm_rattle: [humTake('sm_chain1', 1.35, 0.9, 1.25), humTake('sm_chain2', 1.35, 0.9, 1.25)],   // the tell climbs
  sm_clank: [humTake('sm_clank', 1.3)], sm_douse: [humTake('sm_douse', 1.3)], sm_slam: [humTake('sm_clank', 1.5, 0.8)],
};
const SMOKER_TAKES = { sm_puff: 'puff', sm_bank: 'bank', sm_chain1: 'chain1', sm_chain2: 'chain2', sm_clank: 'clank', sm_douse: 'douse' };
(function smokerVoiceInstall() {
  if (typeof MEDIA_SRC !== 'undefined' && MEDIA_SRC.audio)
    for (const k in SMOKER_TAKES) if (!MEDIA_SRC.audio[k]) MEDIA_SRC.audio[k] = 'assets/sfx/hum/' + SMOKER_TAKES[k] + '.ogg';
  if (typeof FIGHT_VOICE !== 'undefined') Object.assign(FIGHT_VOICE, SMOKER_VOICE);
})();
// his gift: the fragment he kept (entities.js sageTame -> SAGE_GIFT)
if (typeof SAGE_GIFT !== 'undefined') SAGE_GIFT.GF1D = () => { G.save.flags.carrierNote = 1; G.save.scrap += 120; };

function smokerOf(e) { return !!e && e.kind === 'sage' && !!e.smk && !(typeof isHero === 'function' && isHero()); }
function smokerP2(e) { return e.hp <= e.hpMax0 * SMOKER.p2; }
function smokerSet(e, st, t) {
  e.sSt = st; e.sT = t || 0; e.sAge = 0;
  const T = SMOKER;
  e.hideK = /^(swingrec|puffrec|bared)$/.test(st) ? 1 : st === 'hookrec' ? T.armBraced : st === 'regather' ? T.regatherK
    : smokerHidden(e) || st === 'gasp' ? 0 : T.armIdle;
  if (/rec$|^bared$/.test(st)) e.openHits = 0;
  e.lungeT = 0;
}
// IN THE SMOKE: the bank is thick where he stands, and he is not out of it on a move
function smokerHidden(e) {
  const b = e.bank; if (!b || b.dense < 0.55 || e.sSt === 'bared' || e.sSt === 'regather' || e.locked || e.tame) return false;
  const cx = e.x + e.w / 2;
  return cx > b.x0c + 10 && cx < b.x1c - 10;
}
// THE CENSER CAN BE STRUCK: in his swings, on the floor after a hook, at the smoke's edge as it lashes
function smokerCenserOpen(e) {
  const s = e.sSt;
  return s === 'swing' || s === 'hookrec' || s === 'lash' || s === 'lashback' || (s === 'lashprep' && e.sAge > SMOKER.lashprep * 0.4) || (s === 'swingprep' && e.inSmoke);
}

function smokerInit(e) {
  if (e.smk) return;
  // ONE STRENGTH: whatever a common machine rolled, and whatever kingdom it is in
  for (const tr of e.traits || []) if (typeof TRAITS !== 'undefined' && TRAITS[tr]) e.spd /= TRAITS[tr].spd || 1;
  e.traits = [];
  e.hp = e.hpMax0 = Math.round(SMOKER.hp * (typeof DF === 'function' && DF() ? DF().ehp || 1 : 1));
  e.smk = 1;
  e.sageDuel = { home: SMOKER.room, phase: 'idle', elapsed: 0, duration: 0, face: e.dir || 1, ringOrigin: null, chain: 0 };
  e.sageReplantT = 0; e.stepT = 0.9; e.recent = []; e.fx = []; e.haz = []; e.bank = null; e.bankCd = 1.5;
  e.cen = { x: e.x + e.w / 2, y: e.y + e.h * 0.8 }; e.cenTh = 0; e.cenThV = 0;
  smokerSet(e, 'stand', 0);
}

// where the censer is, this step: a pure function of the move and its clock (and the pendulum it hangs on)
function smokerHand(e, f) { return { x: e.x + e.w / 2 + f * e.w * 0.36, y: e.y + e.h * 0.47 }; }
function smokerCenser(e, dt) {
  const f = e.sageDuel.face || 1, h = smokerHand(e, f), T = SMOKER, s = e.sSt, a = e.sAge, cx = e.x + e.w / 2;
  let x, y;
  // hanging: a pendulum on its chain, pushed by his own movement
  e.cenThV += (-e.cenTh * 26 - e.cenThV * 2.2 - (e.vx || 0) * 0.02) * dt; e.cenTh += e.cenThV * dt;
  const hang = () => [h.x + Math.sin(e.cenTh) * 44, h.y + Math.cos(e.cenTh) * 44];
  if (s === 'swingprep') { const k = clamp(a / T.swingprep, 0, 1); x = h.x - f * (20 + 34 * k); y = h.y + 40 - 6 * k; }
  else if (s === 'swing') {
    const p = clamp(a / T.swing, 0, 1), phi = lerp(-1.3, 1.5, p * p * (3 - 2 * p));
    x = h.x + f * Math.sin(phi) * T.swingR; y = h.y + 26 + Math.cos(phi) * 22;
  } else if (s === 'puffprep' || s === 'puff') { x = h.x + f * 6; y = e.y + e.h * 0.2; }
  else if (s === 'hookprep' || s === 'bankprep') {
    const w = s === 'bankprep' ? 13 : 9, r = s === 'bankprep' ? 34 : 40;
    x = cx + Math.cos(a * w) * r * f; y = e.y - 18 + Math.sin(a * w) * r * 0.45;
  } else if (s === 'hook') {
    const p = clamp(a / T.hook, 0, 1); x = lerp(e.hook0.x, e.hookX, p); y = lerp(e.hook0.y, e.hookY, p) - 4 * T.hookH * p * (1 - p);
  } else if (s === 'hookrec') { const p = clamp(a / T.hookRec, 0, 1); const r = p > 0.75 ? (p - 0.75) / 0.25 : 0; x = lerp(e.hookX, h.x, r); y = lerp(e.hookY - 8, h.y + 40, r); }
  else if (s === 'lashprep') {
    // at the smoke's edge nearest her, circling on its chain
    const ex = e.lashEdge, k = clamp(a / T.lashprep, 0, 1);
    x = ex + Math.cos(a * 11) * 16 - e.lashDir * 8 * (1 - k); y = e.lashY + Math.sin(a * 11) * 10;
  } else if (s === 'lash') { const p = clamp(a / T.lash, 0, 1); x = lerp(e.lash0.x, e.lashTo.x, p); y = lerp(e.lash0.y, e.lashTo.y, p); }
  else if (s === 'lashback') { const p = clamp(a / T.lashBack, 0, 1), q = p * p; x = lerp(e.lashTo.x, e.lash0.x, q); y = lerp(e.lashTo.y, e.lash0.y, q) + Math.sin(p * Math.PI) * 18; }
  else if (s === 'bared') { x = cx + f * 30; y = e.y + e.h - 8; }
  else if (s === 'locked' || e.locked || e.tame) { x = cx + f * 26; y = e.y + e.h - 8; }
  else [x, y] = hang();
  e.cen.x = x; e.cen.y = y;
}

// THE SMOKE BANK: half the room, rolling out from him; `dense` is how thick it stands
function smokerBankStep(e, dt) {
  const b = e.bank; if (!b) return;
  const T = SMOKER;
  b.age += dt;
  b.grow = clamp(b.age / T.bankGrow, 0, 1);
  const g = b.grow * (2 - b.grow);
  b.x0c = lerp(b.ox, b.x0, g); b.x1c = lerp(b.ox, b.x1, g);
  // put out by a struck censer, thinning away; back when he gathers it; gone at the end
  const want = b.out > 0 ? 0 : b.ending ? 0 : g;
  b.dense += clamp(want - b.dense, -dt / (b.out > 0 ? T.douse : 0.6), dt / 0.45);
  if (b.out > 0) b.out -= dt;
  // NO PLACE TO HIDE FROM IT: past the chain's reach of its edge, the whole cloud drifts after her
  if (!b.ending && b.grow >= 1 && !player.dead) {
    const px = player.x + player.w / 2, W = G.roomDef.w * TILE, gap = px < b.x0c ? b.x0c - px : px > b.x1c ? px - b.x1c : 0;
    if (gap > T.lashR - 60) {
      const d = (px < b.x0c ? -1 : 1) * Math.min(T.drift * dt, gap), nd = clamp(d, -b.x0, W - b.x1);
      b.x0 += nd; b.x1 += nd; b.x0c += nd; b.x1c += nd; b.ox += nd;
    }
  }
  if (!b.ending && !(b.out > 0) && e.sSt !== 'bared') b.t -= dt;
  if (b.ending && b.dense <= 0.01) e.bank = null;
}
function smokerBankStart(e) {
  const T = SMOKER, W = G.roomDef.w * TILE, cx = e.x + e.w / 2, half = W / 4;
  let x0 = cx - half, x1 = cx + half;
  if (x0 < 0) { x1 -= x0; x0 = 0; } if (x1 > W) { x0 -= x1 - W; x1 = W; }
  e.bank = { x0, x1, ox: cx, x0c: cx, x1c: cx, age: 0, grow: 0, dense: 0, t: smokerP2(e) ? T.bank2 : T.bank1, out: 0, ending: false, floor: e.y + e.h };
  e.lashT = 0.9;
}

// ---- the fight, one step ----------------------------------------------------------
function smokerStep(e, dt) {
  const T = SMOKER, m = e.sageDuel, px = player.x + player.w / 2, py = player.y + player.h, cx = e.x + e.w / 2;
  const face = Math.sign(px - cx) || m.face || 1, dx = px - cx, ad = Math.abs(dx), p2 = smokerP2(e), floorY = e.y + e.h;
  e.vy += 900 * dt; e.sT -= dt; e.sAge += dt;
  if (e.idleT > 0) e.idleT -= dt;
  if (e.bankCd > 0 && !e.bank) e.bankCd -= dt;
  smokerBankStep(e, dt);
  smokerHazards(e, dt);
  smokerFx(e, dt);
  if (e.locked) {
    // THE DUEL IS OVER: he kneels, the smoke falls, and the choice is hers
    if (e.bank) e.bank.ending = true;
    e.vx = 0; moveEnt(e, dt); if (e.sSt !== 'locked') smokerSet(e, 'locked', 0); e.hideK = 1;
    const goal = e.hpMax0 * 0.45; if (e.hp < goal) e.hp = Math.min(goal, e.hp + e.hpMax0 * 0.06 * dt);
    smokerCenser(e, dt); return;
  }
  const turn = (d) => { m.face = d; e.dir = d; e.faceVis = d; };
  const start = (k) => {
    e.recent = [k, ...(e.recent || [])].slice(0, 2); e.vx = 0; turn(face);
    if (k === 'swing') { smokerSet(e, 'swingprep', T.swingprep); e.inSmoke = false; sfx('sm_chain'); }
    else if (k === 'puff') { smokerSet(e, 'puffprep', T.puffprep); e.puffN = p2 ? 2 : 1; sfx('sm_puff'); }
    else if (k === 'hook') { smokerSet(e, 'hookprep', T.hookprep); e.hookX = px; e.hookY = py; sfx('sm_chain'); }
    else if (k === 'bank') { smokerSet(e, 'bankprep', T.bankprep); sfx('sm_bank'); }
    sfx('tellmid');
  };
  switch (e.sSt) {
    case 'stand': case 'walk': {
      if (p2 && !e.p2done) { e.p2done = 1; e.vx = 0; smokerSet(e, 'gasp', T.gasp); sfx('sm_bank'); sfx('tellbig'); cam.shake = Math.max(cam.shake, 6); break; }
      // he keeps her at the length of his chain
      e.vx = ad > T.hold[1] ? face * e.spd * 0.55 : ad < T.hold[0] ? -face * e.spd * 0.45 : 0;
      turn(face); moveEnt(e, dt);
      e.sSt = Math.abs(e.vx) > 12 ? 'walk' : 'stand'; e.hideK = T.armIdle;
      if (e.idleHits >= T.idleGreed && e.idleT > 0) { e.idleHits = 0; e.inSmoke = false; smokerSet(e, 'shoveprep', T.shoveprep); sfx('sm_puff'); sfx('tellmid'); break; }
      e.hugT = ad < 64 ? (e.hugT || 0) + dt : 0;
      if (e.hugT > T.hug) { e.hugT = 0; e.vx = 0; e.bsDir = -face; smokerSet(e, 'backstep', T.backstep); break; }
      if ((e.stepT -= dt) <= 0 && !player.dead && ad < 560) {
        if (!e.duelMus) { e.duelMus = 1; if (typeof setMusic === 'function') setMusic('sage'); }
        e.stepT = p2 ? T.beat2 : T.beat1;
        const Wt = ad < 150 ? { swing: 40, puff: 18, hook: 14, bank: 28 } : ad < 320 ? { hook: 34, puff: 30, bank: 30, swing: 6 } : { bank: 46, hook: 30, puff: 24 };
        if (e.bank || e.bankCd > 0) delete Wt.bank;
        // NO MOVE TWICE RUNNING, and the one before that at half
        if (e.recent[0]) delete Wt[e.recent[0]]; if (e.recent[1] && Wt[e.recent[1]]) Wt[e.recent[1]] *= 0.5;
        let sum = 0; for (const k in Wt) sum += Wt[k]; let r = Math.random() * sum, pick = Object.keys(Wt)[0];
        for (const k in Wt) { r -= Wt[k]; if (r <= 0) { pick = k; break; } }
        start(pick);
      }
      break;
    }
    // ---- the swing ----
    case 'swingprep': e.vx = 0; moveEnt(e, dt); if (e.sT <= 0) { smokerSet(e, 'swing', T.swing); e.hitOnce = 0; sfx('sm_chain'); } break;
    case 'swing': e.vx = 0; moveEnt(e, dt);
      if (!e.hitOnce && smokerCenserHits(e, T.lashHit + 6)) { e.hitOnce = 1; smokerHurt(e, 'swing'); }
      if (e.sT <= 0) { if (e.inSmoke) { e.inSmoke = false; smokerSet(e, 'lurk', 0); } else smokerSet(e, 'swingrec', T.swingRec); }
      break;
    case 'swingrec': case 'puffrec': e.vx = 0; moveEnt(e, dt); if (e.sT <= 0) smokerAfterOpening(e, ad); break;
    // ---- the puff ----
    case 'puffprep': e.vx = 0; moveEnt(e, dt);
      if (e.sT <= 0) { smokerPuff(e, face); e.puffN--; smokerSet(e, 'puff', e.puffN > 0 ? T.puffGap : T.puff); }
      break;
    case 'puff': e.vx = 0; moveEnt(e, dt);
      if (e.sT <= 0) { if (e.puffN > 0) { smokerPuff(e, face); e.puffN--; smokerSet(e, 'puff', T.puff); } else smokerSet(e, 'puffrec', T.puffRec); }
      break;
    // ---- the hook ----
    case 'hookprep': e.vx = 0; moveEnt(e, dt);
      if (e.sAge < T.hookLock) { e.hookX = px; e.hookY = py; }               // it picks her spot, then holds it
      if (e.sT <= 0) {
        e.hookX = clamp(e.hookX, 30, G.roomDef.w * TILE - 30);
        e.hookY = smokerFloor(e.hookX, floorY); e.hook0 = { x: e.cen.x, y: e.cen.y }; smokerSet(e, 'hook', T.hook); sfx('sm_chain');
      }
      break;
    case 'hook': e.vx = 0; moveEnt(e, dt);
      if (e.sT <= 0) {
        if (Math.abs(px - e.hookX) < T.hookR && py > e.hookY - 70 && py < e.hookY + 10) smokerHurt(e, 'hook');
        sfx('sm_slam'); cam.shake = Math.max(cam.shake, 5);
        if (!G.artProbe) { burst(e.hookX, e.hookY - 4, 14, '#ff9a4a', 220, 0.4, 300, 2.4, true); burst(e.hookX, e.hookY - 2, 10, '#6a625a', 160, 0.6, 200, 3); }
        smokerSet(e, 'hookrec', T.hookRec);
      }
      break;
    case 'hookrec': e.vx = 0; moveEnt(e, dt); if (e.sT <= 0) smokerAfterOpening(e, ad); break;
    // ---- the bank ----
    case 'bankprep': e.vx = 0; moveEnt(e, dt); if (e.sT <= 0) { smokerBankStart(e); smokerSet(e, 'lurk', 0); } break;
    case 'lurk': {
      const b = e.bank;
      if (!b || b.t <= 0) { if (b) b.ending = true; e.bankCd = T.bankCd; smokerSet(e, 'bankend', T.bankEnd); break; }
      // inside the cloud he works toward the edge nearest her, never out of it
      const edge = px < cx ? b.x0c : b.x1c, side = px < cx ? -1 : 1, want = clamp(edge - side * T.lurk, b.x0c + 30, b.x1c - 30);
      e.vx = Math.abs(want - cx) > 8 ? Math.sign(want - cx) * e.spd * 0.5 : 0; turn(face); moveEnt(e, dt);
      e.hideK = smokerHidden(e) ? 0 : T.armIdle;
      // she is in the smoke with him: the swing at the hip, out of the cloud
      const inSm = px > b.x0c && px < b.x1c;
      e.hugT = inSm && ad < T.smokeNear ? (e.hugT || 0) + dt : 0;
      if (e.hugT > T.smokeHug) { e.hugT = 0; e.vx = 0; e.inSmoke = true; turn(face); smokerSet(e, 'swingprep', T.swingprep); sfx('sm_rattle'); break; }
      if (b.dense > 0.7 && (e.lashT -= dt) <= 0 && !inSm) {
        e.lashDir = side; e.lashEdge = side < 0 ? b.x0c : b.x1c; e.lashY = clamp(player.y + player.h * 0.4, e.y + 10, floorY - 14);
        e.lashTo = { x: px, y: player.y + player.h * 0.5 }; smokerSet(e, 'lashprep', T.lashprep); sfx('sm_rattle'); sfx('tellmid');
      }
      break;
    }
    case 'lashprep': e.vx = 0; moveEnt(e, dt);
      if (e.sAge < T.lashLock) e.lashTo = { x: px, y: player.y + player.h * 0.5 };   // it tracks her, then holds
      if (e.sT <= 0) {
        e.lash0 = { x: e.cen.x, y: e.cen.y };
        const dx2 = e.lashTo.x - e.lash0.x, dy2 = e.lashTo.y - e.lash0.y, d2 = Math.hypot(dx2, dy2) || 1, r = Math.min(d2 + 30, T.lashR);
        e.lashTo = { x: e.lash0.x + dx2 / d2 * r, y: e.lash0.y + dy2 / d2 * r }; e.hitOnce = 0;
        smokerSet(e, 'lash', T.lash); sfx('sm_chain');
      }
      break;
    case 'lash': case 'lashback': e.vx = 0; moveEnt(e, dt);
      if (!e.hitOnce && smokerCenserHits(e, T.lashHit)) { e.hitOnce = 1; smokerHurt(e, 'lash'); }
      if (e.sT <= 0) {
        if (e.sSt === 'lash') smokerSet(e, 'lashback', T.lashBack);
        else { e.lashT = smokerP2(e) ? T.lashEvery2 : T.lashEvery1; smokerSet(e, 'lurk', 0); }
      }
      break;
    case 'bared': e.vx = 0; moveEnt(e, dt);
      if (e.sT <= 0) {
        if (e.bank && e.bank.t > 0.6) { smokerSet(e, 'regather', T.regather); sfx('sm_bank'); }
        else { if (e.bank) e.bank.ending = true; e.bankCd = T.bankCd; smokerSet(e, 'bankend', T.bankEnd); }
      }
      break;
    case 'regather': e.vx = 0; moveEnt(e, dt); if (e.sT <= 0) { e.lashT = 0.7; smokerSet(e, 'lurk', 0); } break;
    case 'bankend': e.vx = 0; moveEnt(e, dt); if (e.sT <= 0) { e.stepT = 0.4; smokerSet(e, 'stand', 0); } break;
    // ---- greed's answer, the backstep, phase two ----
    case 'shoveprep': e.vx = 0; moveEnt(e, dt); if (e.sT <= 0) { smokerSet(e, 'shove', T.shove); sfx('sm_puff');
      if (Math.abs(px - cx) < T.shoveR && py > e.y + 20 && player.y < floorY) smokerHurt(e, 'shove');
      if (!G.artProbe) for (let i = 0; i < 10; i++) smokerPuffFx(e, cx + face * rnd(10, 60), floorY - rnd(10, 60), face * rnd(60, 180), rnd(-40, 10), 0.6); }
      break;
    case 'shove': e.vx = 0; moveEnt(e, dt); if (e.sT <= 0) { e.stepT = 0.5; smokerSet(e, 'stand', 0); } break;
    case 'backstep': { const p = clamp(e.sAge / T.backstep, 0, 1); e.vx = e.bsDir * T.bsDist / T.backstep; if (p < 0.5) e.vy = Math.min(e.vy, -110); moveEnt(e, dt);
      if (e.sT <= 0) { e.vx = 0; e.stepT = 0.2; smokerSet(e, 'stand', 0); } break; }
    case 'gasp': e.vx = 0; moveEnt(e, dt); e.hideK = 0; if (e.sT <= 0) { e.stepT = 0.3; smokerSet(e, 'stand', 0); } break;
    default: smokerSet(e, 'stand', 0);
  }
  smokerCenser(e, dt);
}
function smokerAfterOpening(e, ad) {
  e.stepT = Math.min(e.stepT, 0.25);
  if (!e.openHits) e.denied = (e.denied || 0) + 1; else e.denied = 0;
  smokerSet(e, 'stand', 0);
}
function smokerFloor(x, near) {
  const gc = typeof groundColumnAt === 'function' ? groundColumnAt(x) : null;
  return gc && Math.abs(gc[0] - near) < TILE * 2 ? gc[0] : near;
}
function smokerHurt(e, move) { if (!player.dead && player.iT <= 0) player.hurt(DF().edmg, e.cen ? e.cen.x : e.x + e.w / 2, 'sage.' + move, e); }
function smokerCenserHits(e, r) {
  const b = { x: player.x, y: player.y, w: player.w, h: player.h };
  const qx = clamp(e.cen.x, b.x, b.x + b.w), qy = clamp(e.cen.y, b.y, b.y + b.h);
  return Math.hypot(e.cen.x - qx, e.cen.y - qy) < r;
}
// THE PUFF: a cloud of burning smoke rolled along the floor at her (it rides the ground)
function smokerPuff(e, f) {
  const cx = e.x + e.w / 2;
  e.haz.push({ k: 'puff', x: cx + f * 30, y: e.y + e.h, dir: f, life: SMOKER.puffLife, hit: 0 });
  sfx('sm_puff');
}
function smokerHazards(e, dt) {
  const T = SMOKER, pcx = player.x + player.w / 2, pb = player.y + player.h;
  for (const h of e.haz) {
    h.life -= dt;
    if (h.k === 'puff') {
      h.x += h.dir * T.puffV * dt;
      const gy = typeof fxSurfaceY === 'function' ? fxSurfaceY(h.x, h.y, 30) : h.y;
      if (isNaN(gy) || h.x < 0 || h.x > G.roomDef.w * TILE) { h.life = 0; continue; } h.y = gy;
      if (!h.hit && Math.abs(pcx - h.x) < T.puffR + player.w / 2 && pb > h.y - T.puffH && pb <= h.y + 6) { h.hit = 1; if (!player.dead && player.iT <= 0) player.hurt(DF().edmg, h.x, 'sage.puff', e); }
      if (!G.artProbe && chance(dt * 30)) smokerPuffFx(e, h.x + rnd(-14, 14), h.y - rnd(6, 40), h.dir * rnd(20, 70), rnd(-40, -10), 0.7);
    }
  }
  e.haz = e.haz.filter(h => h.life > 0);
}
// the smoke at his feet, and the puffs off his moves: soft particles, grey, no light
function smokerPuffFx(e, x, y, vx, vy, life) { if (e.fx.length < 40) e.fx.push({ x, y, vx, vy, t: 0, life, r: rnd(7, 13) }); }
function smokerFx(e, dt) {
  if (!G.artProbe && !e.locked && chance(dt * (e.tame ? 3 : 7))) smokerPuffFx(e, e.x + e.w / 2 + rnd(-22, 22), e.y + e.h - rnd(0, 6), rnd(-14, 14), rnd(-22, -6), rnd(1.2, 2));
  if (!G.artProbe && (e.sSt === 'bankprep' || e.sSt === 'hookprep' || e.sSt === 'gasp') && chance(dt * 26)) smokerPuffFx(e, e.cen.x, e.cen.y, rnd(-30, 30), rnd(-50, -10), 1.1);
  for (const p of e.fx) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= Math.pow(0.4, dt); p.r += dt * 9; }
  e.fx = e.fx.filter(p => p.t < p.life);
}
// WHAT LOOKS SHARP CUTS: the blade's own box meets the censer's brass (and a blow whose centre is
// on it, for a strike that has no swing — a thrown edge)
function smokerBladeMeetsCenser(e, x, y) {
  const c = e.cen, box = { x: c.x - 12, y: c.y - 12, w: 24, h: 24 };
  if (typeof player !== 'undefined' && player && player.swing && typeof swingTouches === 'function') return swingTouches(player, box);
  return Math.hypot(x - c.x, y - c.y) < SMOKER.censerR;
}
// THE CENSER IS STRUCK: its fire goes out, the smoke falls, and he is on one knee
function smokerDouse(e, x, y) {
  const T = SMOKER, p2 = smokerP2(e);
  sfx('sm_clank'); sfx('sm_douse');
  if (!G.artProbe) { burst(e.cen.x, e.cen.y, 12, '#d8cfc0', 200, 0.4, 200, 2.2); burst(e.cen.x, e.cen.y, 6, '#ffb070', 160, 0.25, 300, 1.8, true); }
  G.hitStop = Math.max(G.hitStop || 0, 0.07); cam.shake = Math.max(cam.shake, 4);
  if (e.bank) { e.bank.out = (p2 ? T.bared2 : T.bared1) + 0.2; }
  e.inSmoke = false;
  smokerSet(e, 'bared', p2 ? T.bared2 : T.bared1);
  e.douseN = (e.douseN | 0) + 1; G.smokerDouse = (G.smokerDouse | 0) + 1;
}

// ===========================================================================
// HIS POSE (world-space, a pure function of the fight) and HIS PAINTER
// ===========================================================================
function smokerPose(e) {
  const f = e.sageDuel ? e.sageDuel.face || e.dir || 1 : e.dir || 1, s = e.sSt || 'stand', T = SMOKER, a = e.sAge || 0;
  const H = e.h, cx = e.x + e.w / 2, feet = e.y + e.h;
  const k = (d) => clamp(a / d, 0, 1);
  let lean = 0, crouch = 0, flare = 0, armUp = 0, armBack = 0, kneel = 0, slump = 0, tell = 0;
  if (s === 'swingprep') { tell = k(T.swingprep); lean = -0.12 * tell; crouch = 0.12 * tell; armBack = tell; }
  else if (s === 'swing') { lean = 0.16; crouch = 0.1; }
  else if (s === 'swingrec' || s === 'puffrec') { slump = 1 - k(s === 'swingrec' ? T.swingRec : T.puffRec) * 0.6; lean = 0.18 * slump; crouch = 0.12 * slump; }
  else if (s === 'puffprep') { tell = k(T.puffprep); flare = tell; armUp = 0.6; lean = -0.06 * tell; }
  else if (s === 'puff') { flare = 0.6; lean = 0.12; armUp = 0.5; }
  else if (s === 'hookprep') { tell = k(T.hookprep); armUp = 1; lean = -0.08; }
  else if (s === 'hook') { armUp = 0.4; lean = 0.2; }
  else if (s === 'hookrec') { lean = -0.14; crouch = 0.1; slump = 0.4; }
  else if (s === 'bankprep' || s === 'gasp') { tell = k(s === 'gasp' ? T.gasp : T.bankprep); armUp = 1; flare = 1; }
  else if (s === 'lashprep') { tell = k(T.lashprep); armBack = 0.5; }
  else if (s === 'lash' || s === 'lashback') { lean = 0.14; }
  else if (s === 'bared') { kneel = 0.7; slump = 1; flare = 0.3; }
  else if (s === 'shoveprep') { tell = k(T.shoveprep); flare = tell; lean = -0.1 * tell; }
  else if (s === 'shove') { lean = 0.2; flare = 0.6; }
  else if (s === 'backstep') { lean = -0.18; }
  if (e.locked || e.tame) { kneel = 1; slump = e.tame ? 0.3 : 0.8; lean = 0.1; flare = 0; }
  if (e.tame && Math.abs(e.vx || 0) > 12) { kneel = 0; slump = 0; lean = 0.04; }     // purified, he walks his rounds
  // breath, and the robe's sway with his walk
  const br = Math.sin((e.anim || 0) * 2.1) * 0.012, sway = Math.sin((e.walkD || 0) / 24) * (Math.abs(e.vx || 0) > 12 ? 0.05 : 0);
  // struck like a body: the hood goes back
  const struck = (e.hurtT || 0) > 0 && !e.locked ? 1 : 0;
  const hidden = smokerHidden(e) ? 1 : 0;
  const bh = H * 0.84 * (1 - crouch - kneel * 0.32) * (1 + br);   // (the agents' drawing scale, EDRAW_ROBO.sage, lifts this by a fifth: his hat stands over her by three quarters)
  const P = (lx, ly) => { const c = Math.cos(lean * f), si = Math.sin(lean * f); return [cx + (lx * c - ly * si), feet + (lx * si + ly * c)]; };
  const shoulder = P(f * 4, -bh * 0.74), head = P(f * (7 + struck * -3), -bh * 0.86 - 2), hem = feet;
  const hand = e.cen ? smokerHandPose(e, f, shoulder, armUp, armBack) : P(f * 18, -bh * 0.45);
  return { f, cx, feet, bh, H, w: e.w, lean, sway, flare, kneel, slump, tell, struck, hidden, shoulder, head, hand, hem,
    cen: e.cen ? { x: e.cen.x, y: e.cen.y } : { x: cx + f * 20, y: feet - 20 }, ember: e.locked || e.tame ? 0.2 : (s === 'bared' ? 0.1 : 1),
    pure: !!e.tame, eyes: [P(f * 10, -bh * 0.86 - 2), P(f * 4, -bh * 0.86 - 2)], anim: e.anim || 0, walkD: e.walkD || 0, st: s };
}
function smokerHandPose(e, f, sh, armUp, armBack) {
  // the hand reaches toward the censer along the chain, as far as the arm goes
  const dx = e.cen.x - sh[0], dy = e.cen.y - sh[1], d = Math.hypot(dx, dy) || 1, reach = Math.min(d, e.h * 0.4);
  return [sh[0] + dx / d * reach, sh[1] + dy / d * reach];
}
function smokerPaint(c, p, e) {
  const sil = typeof FOE_READ !== 'undefined' && FOE_READ.sil;
  const robe = p.pure ? '#4a5868' : '#3a2a22', robeDk = p.pure ? '#232c36' : '#1c130f', brass = p.pure ? '#9fb2c4' : '#b08a3c', brassDk = p.pure ? '#5a6a7a' : '#5e4316';
  const paper = p.pure ? '214,226,238' : '222,188,118';     // honey wax-paper (purified: pale)
  const f = p.f, cx = p.cx, feet = p.feet, bh = p.bh;
  c.save();
  if (p.hidden) c.globalAlpha *= 0;                          // in the smoke he is gone (and from the read pass that lifts a body off its room)
  // ---- the chain and the censer behind him when it hangs on his far side ----
  // ---- the robe: a long bell from the shoulders, the hem in tatters, a brass band ----
  c.save(); c.translate(cx, feet); c.rotate(p.lean * f + p.sway); c.translate(-cx, -feet);
  const top = feet - bh * 0.78, hw = p.w * (0.42 + p.kneel * 0.12), sh = p.w * 0.3;
  const g = c.createLinearGradient(cx - hw, 0, cx + hw, 0);
  g.addColorStop(0, f > 0 ? robeDk : robe); g.addColorStop(1, f > 0 ? robe : robeDk);
  c.fillStyle = g; c.beginPath();
  c.moveTo(cx - sh, top);
  c.quadraticCurveTo(cx - hw * 0.9, feet - bh * 0.35, cx - hw, feet);
  for (let i = 0; i <= 8; i++) { const x = cx - hw + (2 * hw) * i / 8; c.lineTo(x, feet - (i % 2 ? 7 : 1) - Math.sin(p.anim * 3 + i) * 1.5); }
  c.quadraticCurveTo(cx + hw * 0.9, feet - bh * 0.35, cx + sh, top);
  c.closePath(); c.fill();
  // the brass band at the hem and the cord at the waist (set into the cloth)
  c.fillStyle = brassDk; c.fillRect(cx - hw * 0.92, feet - 14, hw * 1.84, 3);
  c.fillStyle = brass; c.fillRect(cx - p.w * 0.3, feet - bh * 0.5, p.w * 0.6, 2.5);
  // the far sleeve, then the near one reaching for the chain
  const shp = p.shoulder, hd = p.hand;
  c.strokeStyle = robeDk; c.lineCap = 'round'; c.lineWidth = 9;
  c.beginPath(); c.moveTo(shp[0] - f * 8, shp[1] + 4); c.lineTo(cx - f * 4, feet - bh * 0.42); c.stroke();
  c.restore();
  c.strokeStyle = robe; c.lineWidth = 10; c.lineCap = 'round';
  c.beginPath(); c.moveTo(shp[0], shp[1]); c.quadraticCurveTo((shp[0] + hd[0]) / 2, (shp[1] + hd[1]) / 2 + 8, hd[0], hd[1]); c.stroke();
  c.fillStyle = '#2a2420'; c.beginPath(); c.arc(hd[0], hd[1], 4.2, 0, 7); c.fill();          // the metal hand
  // ---- the hood: a beekeeper's broad hat, and under its brim a veil of layered wax-paper
  //      sheets, each lip scalloped like comb, falling to his shoulders; his face a dark mesh ----
  const hx = p.head[0], hy = p.head[1], hat = p.pure ? '#7d8e9e' : '#7a5424', hatDk = p.pure ? '#46525e' : '#3e2a12';
  const brimY = hy - 13 - p.flare * 2, brimW = 27 + p.flare * 5;
  for (let L = 2; L >= 0; L--) {
    // the sheets hang from the brim, the outer ones longer; a flare lifts them (a breath, the bank)
    const w0 = brimW * (0.86 - L * 0.08), w1 = w0 + 4 + p.flare * (5 + L * 2), len = 24 + L * 6 - p.flare * 3, al = 0.62 + L * 0.1;
    const sw = Math.sin(p.anim * 1.7 + L) * 1.2 + p.lean * f * 6;
    c.fillStyle = 'rgba(' + paper + ',' + al.toFixed(2) + ')';
    c.beginPath(); c.moveTo(hx - w0, brimY + 2);
    c.lineTo(hx - w1 + sw, brimY + len);
    const n = 9;
    for (let i = 0; i <= n; i++) { const x = hx - w1 + sw + (2 * w1) * i / n; c.lineTo(x, brimY + len + (i % 2 ? 4.5 : 0)); }
    c.lineTo(hx + w0, brimY + 2); c.closePath(); c.fill();
    // the paper's own grain, and the comb pressed into it (inside the sheet)
    c.strokeStyle = 'rgba(140,100,40,' + (0.2 - L * 0.04).toFixed(2) + ')'; c.lineWidth = 0.8;
    c.beginPath(); for (let i = 1; i < 4; i++) { const x = hx - w0 + 2 * w0 * i / 4; c.moveTo(x, brimY + 4); c.lineTo(x + sw * 0.5, brimY + len - 2); } c.stroke();
  }
  // the face behind the veil: a dark mesh, and his eyes in it
  c.fillStyle = 'rgba(14,10,8,0.92)'; c.beginPath(); c.ellipse(hx + f * 6, hy + 1, 8.5, 9.5, 0, 0, 7); c.fill();
  c.strokeStyle = 'rgba(80,64,40,0.55)'; c.lineWidth = 0.6; c.beginPath();
  for (let i = -3; i <= 3; i++) { c.moveTo(hx + f * 6 + i * 2.4, hy - 8); c.lineTo(hx + f * 6 + i * 2.4, hy + 9); c.moveTo(hx + f * 6 - 8, hy + i * 2.6); c.lineTo(hx + f * 6 + 8, hy + i * 2.6); }
  c.stroke();
  if (!p.hidden && typeof infEyeMark === 'function') for (const ey of p.eyes) infEyeMark(c, ey[0], ey[1], e, 'smoker');
  // the hat over all of it: a wide domed brim of waxed straw, a crown with a band
  const hg = c.createLinearGradient(0, brimY - 14, 0, brimY + 3);
  hg.addColorStop(0, hat); hg.addColorStop(1, hatDk);
  c.fillStyle = hg;
  c.beginPath(); c.ellipse(hx, brimY, brimW, 4.2, p.lean * f * 0.5, 0, 7); c.fill();
  c.beginPath(); c.ellipse(hx, brimY - 3, 12, 11, 0, Math.PI, 0); c.fill();
  c.fillStyle = brassDk; c.fillRect(hx - 12, brimY - 4, 24, 2.4);
  c.restore();
}
function smokerPaintCenser(c, p, brass, brassDk) {
  const hd = p.hand, ce = p.cen, mx = (hd[0] + ce.x) / 2, my = Math.max(hd[1], ce.y) + 12;
  // the chain: links along its sag
  c.fillStyle = brassDk;
  const n = Math.max(4, Math.min(26, Math.round(Math.hypot(ce.x - hd[0], ce.y - hd[1]) / 7)));
  for (let i = 0; i <= n; i++) {
    const u = i / n, x = (1 - u) * (1 - u) * hd[0] + 2 * u * (1 - u) * mx + u * u * ce.x, y = (1 - u) * (1 - u) * hd[1] + 2 * u * (1 - u) * my + u * u * ce.y;
    c.beginPath(); c.ellipse(x, y, 2.2, 1.4, i % 2 ? 0.6 : -0.6, 0, 7); c.fill();
  }
  // the censer: a perforated brass ball with a domed lid, its embers seen through the holes
  const g = c.createRadialGradient(ce.x - 3, ce.y - 4, 1, ce.x, ce.y, 10);
  g.addColorStop(0, '#f0d79a'); g.addColorStop(0.5, brass); g.addColorStop(1, brassDk);
  c.fillStyle = g; c.beginPath(); c.arc(ce.x, ce.y, 9.5, 0, 7); c.fill();
  c.fillStyle = brassDk; c.beginPath(); c.ellipse(ce.x, ce.y - 9, 5, 3, 0, Math.PI, 0); c.fill();
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2 + p.anim * 0.7, x = ce.x + Math.cos(a) * 5, y = ce.y + Math.sin(a) * 4;
    const hot = p.ember * (0.6 + 0.4 * Math.sin(p.anim * 9 + i));
    c.fillStyle = hot > 0.2 ? 'rgb(255,' + Math.round(120 + 80 * hot) + ',60)' : '#2a1c10';
    c.beginPath(); c.arc(x, y, 1.3, 0, 7); c.fill();
  }
}
// the smoke: at his feet, off his moves, the rolling puffs, and THE BANK over all of it
function smokerPaintSmoke(c, e) {
  if (G.artProbe || (typeof FOE_READ !== 'undefined' && FOE_READ.sil)) return;
  const pure = !!e.tame, col = pure ? '210,222,232' : '150,140,130';
  c.save();
  for (const p of e.fx) {
    const a = (1 - p.t / p.life) * 0.42;
    const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
    g.addColorStop(0, 'rgba(' + col + ',' + a.toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + col + ',0)');
    c.fillStyle = g; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill();
  }
  for (const h of e.haz) if (h.k === 'puff') {
    // the rolling cloud, as tall as it hurts, its embers inside it
    const a = clamp(h.life / SMOKER.puffLife * 2, 0, 1);
    for (let i = 0; i < 5; i++) {
      const x = h.x + Math.sin(e.anim * 5 + i * 1.7) * 14, y = h.y - 12 - i * 10, r = 20 - i * 1.5;
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(120,100,86,' + (0.75 * a).toFixed(3) + ')'); g.addColorStop(1, 'rgba(120,100,86,0)');
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    }
    c.fillStyle = 'rgba(255,150,70,' + (0.8 * a).toFixed(3) + ')';
    for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(h.x + Math.sin(e.anim * 13 + i * 2) * 12, h.y - 8 - ((e.anim * 60 + i * 11) % 44), 1.4, 0, 7); c.fill(); }
  }
  const b = e.bank;
  if (b && b.dense > 0.01) {
    // a wall of soft puffs from the floor to well over his hood, thickest at its heart
    const top = b.floor - e.h * SMOKER.bankH, W = b.x1c - b.x0c, cols = Math.max(2, Math.ceil(W / 30)), rows = 6;
    for (let j = 0; j < rows; j++) for (let i = 0; i <= cols; i++) {
      const u = i / cols, x = b.x0c + W * u + Math.sin(e.anim * 0.9 + i * 1.3 + j) * 9, y = lerp(b.floor - 8, top, j / (rows - 1)) + Math.sin(e.anim * 1.2 + i + j * 2) * 7;
      const edge = Math.min(1, Math.min(u, 1 - u) * 5), r = 30 + ((i * 7 + j * 13) % 9);
      const a = b.dense * (0.55 + 0.4 * edge) * (j === rows - 1 ? 0.6 : 1);
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(' + col + ',' + a.toFixed(3) + ')'); g.addColorStop(0.6, 'rgba(' + col + ',' + (a * 0.7).toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + col + ',0)');
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    }
  }
  c.restore();
}
function smokerPainter() { const A = SMOKER_ART.GF1D; return A && A.ready && A.ready() ? A.paint : smokerPaint; }
// HIS BODY is drawn at the agents' scale (EDRAW_ROBO.sage, about his feet) like every agent; what he
// SWINGS — the censer, its chain, the smoke — is drawn where it is in the world, which is where it
// hurts and where a blade meets it (the ledger: what looks sharp cuts)
function smokerScale() { return (typeof EDRAW_ROBO !== 'undefined' && EDRAW_ROBO.sage) || 1; }
function smokerDraw(c, e) {
  const p = smokerPose(e), k = smokerScale(), sil = typeof FOE_READ !== 'undefined' && FOE_READ.sil;
  G.smokerPose = p;                                     // the last pose drawn, for the harness
  if (!G.artProbe && !p.hidden) groundShadow(c, p.cx, p.feet, e.w * 0.62 * k, 0.34);
  const br = p.pure ? '#9fb2c4' : '#b08a3c', bd = p.pure ? '#5a6a7a' : '#5e4316';
  // his hand, where the scaled body puts it; the chain runs from there to the censer
  const handW = [p.cx + (p.hand[0] - p.cx) * k, p.feet + (p.hand[1] - p.feet) * k];
  const behind = (p.cen.x - p.cx) * p.f < -6;
  const censer = () => {
    if (sil || (p.hidden && !smokerCenserOpen(e))) return;
    let hand = handW;
    // in the smoke the chain runs back into the cloud: from its edge, not from a hidden hand
    if (p.hidden && e.bank) { const b = e.bank, ex = p.cen.x < p.cx ? b.x0c : b.x1c; hand = [clamp(ex, Math.min(handW[0], p.cen.x), Math.max(handW[0], p.cen.x)), p.cen.y - 6]; }
    smokerPaintCenser(c, Object.assign({}, p, { hand }), br, bd);
  };
  if (behind) censer();
  c.save(); c.translate(p.cx, p.feet); c.scale(k, k); c.translate(-p.cx, -p.feet);
  try { smokerPainter()(c, p, e); } finally { c.restore(); }
  if (!behind) censer();
  smokerPaintSmoke(c, e);
  G.sageMotion = { revision: 'smoker-20261128', home: SMOKER.room, phase: e.sSt, pose: e.sSt, art: 'code', frame: 0, face: p.f };
}

// ---- the hooks: GF1D's agent is SMOKER, every other chamber keeps its own ----------
(function smokerInstall() {
  if (typeof sageDuelInit !== 'function') return;
  const _init = sageDuelInit;
  sageDuelInit = function (e) {
    if (e && e.kind === 'sage' && typeof G !== 'undefined' && G.roomId === SMOKER.room && !(typeof isHero === 'function' && isHero())) { smokerInit(e); return; }
    return _init(e);
  };
  const _act = sageDuelActive;
  sageDuelActive = function (e) { return smokerOf(e) ? !!e.sageDuel : _act(e); };
  const _tick = sageDuelTick;
  sageDuelTick = function (e, dt) {
    if (!smokerOf(e)) return _tick(e, dt);
    e.sageDuel.elapsed += dt;
    if (e.hitPoseT > 0) e.hitPoseT -= dt;
    e.kbT = 0; e.stagT = 0; e.ringR = null; e.lungeT = 0; e.coilT = 0; e.gatherT = 0; e.windedT = 0; e.sageReplantT = 0;
  };
  const _step = sageDuelStep;
  sageDuelStep = function (e, dt) { if (!smokerOf(e)) return _step(e, dt); smokerStep(e, dt); };
  if (typeof agentRigMove === 'function') {
    const _rm = agentRigMove;
    agentRigMove = function (e) { return smokerOf(e) ? (e.tame ? 'pure' : e.locked ? 'lock' : e.sSt || 'stand') : _rm(e); };
  }
  // THE PLATE, THE SMOKE, THE CENSER, GREED
  const _ss = sageStruck;
  sageStruck = function (e, dm, x, y) {
    if (!smokerOf(e) || e.locked || e.tame) return _ss(e, dm, x, y);
    const T = SMOKER;
    // the censer first: where the blow landed
    if (smokerCenserOpen(e) && smokerBladeMeetsCenser(e, x, y)) { smokerDouse(e, x, y); return 0; }
    // ...then his body: the blade's drawn shape against it (a blow that met only the chain's reach is nothing)
    const body = { x: e.x - 6, y: e.y - 14, w: e.w + 12, h: e.h + 14 };
    const near = typeof player !== 'undefined' && player && player.swing && typeof swingTouches === 'function'
      ? swingTouches(player, body) : (x > body.x - 16 && x < body.x + body.w + 16 && y > body.y - 16 && y < body.y + body.h + 10);
    if (!near) return 0;                                         // (a blow in the chain's reach, but on nothing)
    if (smokerHidden(e)) {                                       // through the smoke: nothing there to strike
      if (!G.artProbe) burst(x, y, 6, '#9a9088', 90, 0.4, -40, 3);
      if (typeof sfx === 'function') sfx('whiff');
      return 0;
    }
    const k = e.hideK == null ? 1 : e.hideK;
    if (/rec$|^bared$/.test(e.sSt) && k >= 1 - 1e-6 || e.sSt === 'bared') {
      e.openHits = (e.openHits || 0) + 1;
      const lim = e.sSt === 'bared' ? (smokerP2(e) ? T.baredGreed2 : T.baredGreed) : (smokerP2(e) ? T.greed2 : T.greed);
      if (e.openHits > lim) {
        // GREED: the blow meets smoke, and the shove is already coming
        burst(x, y, 8, '#e8e0d4', 220, 0.25, 100, 2, true); e.turnedT = 0.25; if (typeof sfx === 'function') sfx('block');
        const r0 = _ss(e, dm * T.armIdle, x, y);
        if (!e.locked) { smokerSet(e, 'shoveprep', T.shoveprep); sfx('sm_puff'); sfx('tellmid'); }
        return r0;
      }
    } else if (e.sSt === 'stand' || e.sSt === 'walk') { e.idleHits = (e.idleT > 0 ? e.idleHits : 0) + 1; e.idleT = T.idleWin; }
    if (k < 1) { burst(x, y, 7, '#e8e0d4', 200, 0.25, 100, 2, true); e.turnedT = 0.25; if (typeof sfx === 'function') sfx('block'); }
    // (the agents' own wrapper reads hideK the same way: pass him through it whole, the cut taken here)
    const keep = e.hideK; e.hideK = 1;
    try { return _ss(e, dm * k, x, y); } finally { e.hideK = keep; }
  };
  // the blade meets the censer where it is, not only where his body is
  if (typeof hurtBoxOf === 'function') {
    const _hb = hurtBoxOf;
    hurtBoxOf = function (e) {
      const b = _hb(e);
      if (!smokerOf(e) || e.locked || e.tame || !smokerCenserOpen(e)) return b;
      const r = SMOKER.censerR, x0 = Math.min(b.x, e.cen.x - r), y0 = Math.min(b.y, e.cen.y - r), x1 = Math.max(b.x + b.w, e.cen.x + r), y1 = Math.max(b.y + b.h, e.cen.y + r);
      return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    };
  }
  // in the smoke he is no wall to walk into
  if (typeof bodySolid === 'function') {
    const _bs = bodySolid;
    bodySolid = function (e) { if (smokerOf(e) && smokerHidden(e)) return false; return _bs(e); };
  }
  const _ds = drawSage;
  drawSage = function (c, e) { if (!smokerOf(e)) return _ds(c, e); smokerDraw(c, e); };
  // ...and his whole drawing is his own: the shared one lays a shadow under him even when he is gone in
  // the smoke, and scales the censer away from where it is
  if (typeof Enemy !== 'undefined') {
    const _d = Enemy.prototype.draw;
    Enemy.prototype.draw = function (c) { if (!smokerOf(this)) return _d.apply(this, arguments); smokerDraw(c, this); };
  }
})();

// ---- his words, in the five languages -------------------------------------------------
if (typeof TEXT_LAYERS !== 'undefined') TEXT_LAYERS.push({
  robo: true,
  en: { sg_t_GF1D: 'SMOKER — THE CARRIER NOTE', sg_t_GF1Dd: 'The Eye\'s agent SMOKER kept the hive dull and still. Purified, he gives up the bar of the song the hive carried: the map shows you where it is still pure.' },
  ar: { sg_t_GF1D: 'المُدخِّن — نغمة الحاملات', sg_t_GF1Dd: 'عميل العين SMOKER أبقى الخلية خاملة ساكنة. بعد تطهيره يسلّم مقطع الأغنية الذي حملته الخلية: الخريطة تريكِ أين ما زالت نقية.' },
  tr: { sg_t_GF1D: 'TÜTSÜCÜ — TAŞIYICI NOTA', sg_t_GF1Dd: 'Göz\'ün ajanı SMOKER kovanı uyuşuk ve sessiz tuttu. Arındırılınca kovanın taşıdığı şarkı ölçüsünü verir: harita, şarkının hâlâ saf olduğu yerleri gösterir.' },
  zh: { sg_t_GF1D: '熏烟者 — 传颂之音', sg_t_GF1Dd: '「眼」的特工 SMOKER 让蜂巢昏沉而静默。净化后，他交出蜂巢传颂的那一段歌：地图会告诉你歌声仍然纯净的地方。' },
  ru: { sg_t_GF1D: 'ДЫМАРЬ — НОТА НОСИТЕЛЕЙ', sg_t_GF1Dd: 'Агент Ока SMOKER держал улей сонным и тихим. Очищенный, он отдаёт такт песни, которую нёс улей: карта покажет, где она ещё чиста.' },
});
