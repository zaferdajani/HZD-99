// ===========================================================================
// LANDING POINTS — a TEST feature (owner, 2026-12-04: "for testing mode ...
// add in the main menu something that we can remove later on, which is saving
// points ... start wherever there is a pod ... Fully loaded with whatever
// skills and items that can be found previously during all the previous
// section").
//
// THE ONE SWITCH IS `LP_ON` BELOW. Set it false and the title has no entry, no
// state is reachable and the save key is the game's own: the hooks in game.js
// (menuOptions, updateMenu, update, draw) and touch.js (tStateKind, tapMenu)
// all ask `lpOn()` first. To remove the feature for good: delete this file
// from source-files.json, the `lp*` hook lines, the `lp_` text layer in
// js/i18n.js, and tests/landing-points.cjs from tests/run.cjs.
//
// WHAT A LANDING IS. Every save pod of CLAWBYTE (every room with a 'bench' in
// it — read from ROOMS, never listed by hand) is a landing point. Choosing one
// starts a NEW run, in its OWN save slot (`<key>_land`, never the player's),
// standing at that pod with everything a player has when she first reaches it
// on the main road.
//
// HOW THE LOADOUT IS MADE — FROM THE GAME'S OWN GRANT POINTS. `LP_ROAD` is the
// story in its order (tests/story-sheet.json's sage route, which
// tests/story-order.cjs walks through the real build), one row per beat that
// changes what she has, and each row CALLS THE CODE THAT PAYS THAT BEAT in the
// game: a guardian is purified through brOffer (TAME_ONLY answers it: a life,
// the spoil) and G.onBossDead (its ability, its cell, its suit, its relic, the
// second sword...), a construct or a Hum boss through G.onBossDead, GRAVEHORN
// through ghGone, an agent through sageTame (its SAGE_GIFT, the map, the
// first sage's reveal), the forge through questPay -> forgeCrystal, the shell
// through swForge, a waking through the cell and NPC_GIFT. A beat with no
// function of its own sets the flags its code line sets (named on the row).
// So what NULLFANG gives is whatever onBossDead gives today — if that changes,
// the landing changes with it. While the road is replayed the cards, sounds,
// films and lessons are held (lpQuiet); a lesson owed is marked learned.
//
// WHICH STEP A POD BELONGS TO is `LP_PODS`: walking the road beat to beat by the
// shortest way the game's own gates allow (checkTransitions, gateEnter, the
// arenas that hold her — the walk tests/story-order.cjs does), the beat after
// which her way on first passes the pod; a pod no stretch of the road passes
// (a grotto, a side stair) is landed on as early as it can be reached.
// That walk takes seconds, so it is not run on the title screen: the table is
// baked here and tests/landing-points.cjs RE-DERIVES it from the build and
// fails, printing the right table, the moment it drifts.
// ===========================================================================
// REVIEW 2026-12-10: this state-skipping tool is explicit QA surface, never a
// production title option. The browser harness opts in with ?qa=landing.
const LP_ON = typeof location !== 'undefined' && /(?:\?|&)qa=landing(?:&|$)/.test(location.search);
function lpOn() {
  return LP_ON && typeof gameLock === 'function' && gameLock() === 'robo';
}
const LP = { live: false, idx: 0, top: 0, rows: null, armT: 0 };

// ---- THE ROAD -------------------------------------------------------------
// [beat id (tests/story-sheet.json), the room it happens in, what pays it]
const LP_ROAD = [
  // wakeroom.js wrUnplug / game.js G.wake end: woke; game.js 13688: the city gate opened once
  ['wake', 'W1', () => lpSet('wrUnplug', 'woke', 'gateOpened')],
  // the letter (opening.js opNote), his battery from the toolbox (the chest ch_A0B_1),
  // the waking (game.js doInteract: the cell, on_<key>, NPC_GIFT), his talk and errand
  ['ratchet_wake', 'A0B', () => {
    lpSet('opNote', 'ch_A0B_1');
    invAdd('ratchetCell');
    lpWake('A0B|ratchet', 'ratchetCell');
    lpSet('ratchetRepaired', 'opTold', 'opLore', 'opPod', 'opScrap', 'sawScrap');
    qSet('ratchet_forge', 'active');
  }],
  // game.js updateShop, the first cell: THE PACK (heal + burst)
  ['volt_pack', 'A0B', () => lpSet('heal', 'pack', 'tutBuy', 'opBurst')],
  // opening.js: Servo woken with the spare (the cell, NPC_GIFT A1|servo); the waking floor is behind her (tut)
  ['servo', 'A1', () => { lpWake('A1|servo', 'batt'); lpSet('servoIntro', 'servoMet', 'tut'); }],
  // game.js meetStep
  ['meeting', 'A2', () => lpSet('nfMeet')],
  // game.js, the Deaf System's log
  // (the way down to the caves is cut through a loose floor and a hollow wall: both lessons are behind her)
  ['beacon', 'CV2', () => lpSet('beacon', 'taughtFloor', 'taughtWall')],
  // gravehorn.js: met, then driven off (ghGone: bossHorn, ghWon, the horn-star suit)
  ['gravehorn', 'CV3', () => { lpSet('ghMet'); ghGone(lpBody('horn')); }],
  // entities.js: the stone broken (pl_cshard) and the marble in her bag (questTake)
  ['quarry', 'CV3', () => { lpSet('pl_cshard'); questTake('cshard'); }],
  // quests.js questPay -> forgeCrystal (the blade, Ratchet to the camp).
  // Ratchet offers the optional Alpha errand only after NULLFANG is purified.
  ['forge', 'A0B', () => questPay(questById('ratchet_forge'))],
  // story-opening.js: the break on the sage's road
  ['break', 'A2', () => lpSet('nfBreak')],
  ['chime', 'A9', () => G.onBossDead('chime')],
  ['first_sage', 'GA1D', () => lpAgent()],
  ['nullfang', 'A4', () => {
    lpPurify('glitch');
    if (typeof alphaQuestOffer === 'function') alphaQuestOffer();
  }],
  ['alpha', 'A10', () => G.onBossDead('alpha')],
  // game.js: the end-of-kingdom card, seen on the way into the Conduits
  ['conduits', 'B1', () => lpSet('k1End')],
  ['mono', 'B3B', () => lpWake('B3B|mono', 'batt')],
  ['carrier', 'B8', () => G.onBossDead('carrier')],
  // conduits-road.js: Bilge's fare (her scrap is left alone)
  ['ferry', 'SW1', () => lpSet('ferryPaid')],
  // sewer.js: Rivet asks for the skin
  ['rivet', 'GB1', () => lpSet('smithAsked')],
  ['mirejaw', 'SW3', () => G.onBossDead('mirejaw')],
  // sewer.js swForge: the hide shell, worn (its hammering is not waited for)
  ['shell', 'GB1', () => { swForge(lpBody('swsmith')); if (typeof SW !== 'undefined') SW.forge = null; }],
  ['undertow', 'GB1D', () => lpAgent()],
  // game.js: the vault, its three seals in hand
  ['vault', 'B5', () => lpSet('vaultOpen')],
  ['prowler', 'X1', () => lpPurify('prism')],
  ['furnace', 'C3', () => lpPurify('atlas')],
  // game.js doInteract, the connector: the joined purifier
  ['connector', 'C4', () => { lpSet('sr_connector'); grantWeapon('joined'); }],
  ['talonhost', 'B4', () => lpPurify('brood')],
  ['glaciere', 'D3', () => lpPurify('zero')],
  ['waxward', 'F3', () => G.onBossDead('waxward')],
  ['widowloom', 'F5', () => G.onBossDead('widowloom')],
  ['smoker', 'GF1D', () => lpAgent()],
  ['venomspire', 'F7', () => lpPurify('venomspire')],
  ['mother', 'E3', () => G.onBossDead('mother')],
];

// ---- WHICH BEAT EACH POD COMES AFTER (derived; tests/landing-points.cjs) ----
// [pod room, the LP_ROAD beat after which she first comes to it]
const LP_PODS = [
  ['A0B', 'wake'], ['CV2', 'meeting'], ['A8', 'break'], ['GA1', 'chime'], ['A10R', 'nullfang'], ['GA2', 'alpha'],
  ['A3', 'first_sage'],
  ['V2', 'nullfang'], ['B3', 'conduits'], ['B7', 'mono'], ['GB1', 'ferry'], ['SW2', 'rivet'], ['SW8', 'rivet'],
  ['B5', 'undertow'],
  ['C2', 'prowler'], ['GX1', 'prowler'], ['C6', 'furnace'], ['GC1', 'furnace'],
  ['D2', 'talonhost'], ['D5', 'talonhost'], ['GD1', 'glaciere'],
  ['F2', 'glaciere'], ['F4', 'waxward'], ['FS3', 'waxward'], ['GF1', 'widowloom'], ['F6', 'venomspire'],
  ['E2', 'venomspire'], ['E5', 'venomspire'], ['GE1', 'mother'],
];

// ---- the grant helpers ----------------------------------------------------
function lpSet() { const f = G.save.flags; for (const k of arguments) f[k] = 1; }
// a body for the code that pays a fight to read (it reads where, never how)
function lpBody(kind) {
  return { kind, x: 0, y: 0, w: 1, h: 1, hp: 0, vx: 0, missiles: [], rocks: [], shocks: [],
    cx() { return 0; }, die() {} };
}
// a waking: the cell goes in, the unit is on, it gives back (game.js doInteract)
function lpWake(key, item) {
  if (!invTake(item)) return;
  G.save.flags['on_' + key] = 1;
  (NPC_GIFT[key] || NPC_GIFT['*'])();
}
// a guardian purified: the fork answers itself (braid.js TAME_ONLY: the life,
// the spoil), then what the guardian leaves (G.onBossDead)
function lpPurify(kind) {
  G.forkBoss = lpBody(kind);
  brOffer(kind === 'glitch' ? 'firstboss' : 'boss');
  if (G.offer && !G.offer.done) brAnswer('L');
  G.forkBoss = null; G.offer = null;
  G.onBossDead(kind);
}
// an agent purified in its own chamber (entities.js sageTame: SAGE_GIFT, the map, the reveal)
function lpAgent() { sageTame(lpBody('sage')); }

// While the road is replayed nothing is shown or heard and nothing is written:
// these are the game's own presentation calls, held for the length of the
// replay and put back. A lesson owed is a lesson she has had by then.
const LP_HUSH = ['showItem', 'sfx', 'persist', 'persistSoon', 'setMusic', 'stopMusic', 'burst',
  'cleanseBegin', 'iqNudge', 'loadoutTagCard', 'padRumble', 'mediaFetch', 'checkEvo', 'spawnStatic',
  'startPurifyCut', 'purifyPreload', 'spoilLater', 'playBuf', 'sageDuelReset',
  'lessonStart', 'armLessonStart'];
function lpQuiet(fn) {
  const held = {}, snap = Object.assign({}, G), had = player, cs = typeof cam !== 'undefined' ? cam.shake : 0;
  for (const n of LP_HUSH) if (typeof window[n] === 'function') { held[n] = window[n]; window[n] = () => null; }
  window.lessonStart = (id) => { if (G.save) G.save.flags['les_' + id] = 1; };
  window.armLessonStart = (id) => { if (G.save) G.save.flags['les_arm_' + id] = 1; };
  G.toast = () => {}; G.dropScrap = () => {}; G.addRing = () => {};
  G.enemies = []; G.statics = []; G.pickups = [];
  if (!player) player = { x: 0, y: 0, w: 20, h: 38, cores: 5, volts: 0, maxCores() { return 5; } };
  try { return fn(); }
  finally {
    for (const n in held) window[n] = held[n];
    for (const k in G) if (!(k in snap)) delete G[k];
    Object.assign(G, snap);
    player = had;
    if (typeof cam !== 'undefined') cam.shake = cs;
  }
}

// THE STATE AT A BEAT: a new run (Normal), the road replayed through beat `n`
// (-1: none), then what every step of the road leaves standing in the world:
// the rings whose locks are open are awake, the rooms of the road are visited,
// the comics already earned are offered, her growth adopted rather than celebrated.
function lpState(n, diff) {
  const sv = newSave(diff == null ? 1 : diff);
  sv.theme = 'robo'; sv.storyVersion = STORY_VERSION; sv.time = 0;
  lpQuiet(() => {
    G.save = sv;
    for (let k = 0; k <= n && k < LP_ROAD.length; k++) {
      const [, room, pay] = LP_ROAD[k];
      G.roomId = room; G.roomDef = ROOMS[room];
      pay();
      sv.visited[room] = 1;
    }
    // every ring whose lock is open has been woken by a player who came this far
    for (const rid in (typeof GATE_ROOM !== 'undefined' ? GATE_ROOM : {})) {
      G.roomId = rid; G.roomDef = ROOMS[rid];
      for (const d of gateDoorsAll(rid)) if (ringAsleep(d)) sv.flags[ringWakeKey(d, rid)] = 1;
    }
    sv.comics = sv.comics || {};
    if (typeof ComicRewards !== 'undefined') {
      for (const ch of ComicRewards.available(sv, ComicRewards.manifest)) sv.comics[ch.id] = { offered: true, revision: ch.revision };
    }
    sv.evo = evoTier(); sv.evoCard = 0;
    // what the game says "online" on the first frame she has it was said back then (grapple.js, soar.js)
    if (typeof grapUnlocked === 'function' && grapUnlocked()) sv.flags.grapSeen = 1;
    if (typeof soarUnlocked === 'function' && soarUnlocked()) sv.flags.soarSeen = 1;
  });
  return sv;
}
function lpStepIdx(id) { return LP_ROAD.findIndex(r => r[0] === id); }

// ---- the list: pods, grouped by kingdom, in the order the road reaches them --
function lpKingdom(room) {
  const g = /^G([A-FX])\d$/.exec(room);              // a guardian's grotto belongs to its kingdom
  if (g) return g[1];
  if (/^CV/.test(room)) return 'A';                   // the quarry caves under the Meadows
  if (/^V\d/.test(room)) return 'B';                  // the vault under the Conduits
  return (ROOMS[room] && ROOMS[room].zone) || 'A';
}
// a fight's name, the head of the game's own line for it ("CHIME — it is singing at you")
function lpFoeName(kind) {
  const k = 'mini_' + kind, base = (typeof I18N !== 'undefined') && ((I18N[LANG] && I18N[LANG][k]) || (I18N.en && I18N.en[k]));
  if (base) return String(base).split(/\s*—+\s*/)[0].trim();
  return String(bossBarName({ kind })).split(/[,،，]/)[0].trim();
}
// its name, from the game's own words: a grotto by its agent; else the road's
// next fight if it waits next door, else a guardian next door the road never
// asks for; else who is there with her; else its number in the kingdom
function lpPodName(room, step, n) {
  if (/^G[A-FX]\d$/.test(room)) {
    const k = 'sg_t_' + room + 'D', s = t(k);
    if (s !== k) return t('lp_grotto').replace('%s', s.split(' — ')[0]);
  }
  const def = ROOMS[room] || {}, near = new Set();
  for (const sd in def.exits || {}) { const v = def.exits[sd]; near.add(v && typeof v === 'object' ? v.to : v); }
  try { for (const d of gateDoorsAll(room)) near.add(d.to); } catch (e) {}
  const bossIn = id => { const be = ROOMS[id] && (ROOMS[id].ents || []).find(e => e[0] === 'boss'); return be && be[3]; };
  let next = null;
  for (let j = step + 1; j < LP_ROAD.length && !next; j++) if (bossIn(LP_ROAD[j][1])) next = LP_ROAD[j][1];
  let kind = next && near.has(next) ? bossIn(next) : null;
  if (!kind) for (const id of near) if (bossIn(id) && !LP_ROAD.some(r => r[1] === id)) { kind = bossIn(id); break; }
  if (kind) return t('lp_before').replace('%s', lpFoeName(kind));
  const npc = (def.ents || []).find(e => e[0] === 'npc');
  if (npc && t('n_' + npc[3]) !== 'n_' + npc[3]) return t('lp_with').replace('%s', t('n_' + npc[3]));
  return t('lp_pod').replace('%s', n);
}
function lpRows() {
  const pods = LP_PODS.filter(p => ROOMS[p[0]] && (ROOMS[p[0]].ents || []).some(e => e[0] === 'bench'))
    .map((p, i) => ({ room: p[0], step: lpStepIdx(p[1]), k: lpKingdom(p[0]), i }));
  const first = {};
  for (const p of pods) if (first[p.k] == null || p.step < first[p.k]) first[p.k] = p.step;
  pods.sort((a, b) => (first[a.k] - first[b.k]) || (a.k < b.k ? -1 : a.k > b.k ? 1 : 0) || (a.step - b.step) || (a.i - b.i));
  const rows = []; let k = null, n = 0;
  // every fight first, in the order the road comes to them
  rows.push({ head: 1, k: 'fights' });
  for (const f of lpFights()) rows.push({ fight: f, room: f.room, step: f.step, k: 'fights', name: t('lp_fight').replace('%s', lpFightName(f)) });
  for (const p of pods) {
    if (p.k !== k) { k = p.k; n = 0; rows.push({ head: 1, k }); }
    n++;
    rows.push({ room: p.room, step: p.step, k, name: lpPodName(p.room, p.step, n) });
  }
  return rows;
}
// ---- EVERY FIGHT (owner, 2026-12-07: "create a saving point for all bosses to choose from, and just attack
// them and try it out") --------------------------------------------------------------------------------------
// Every boss, guardian and agent in the world, read from ROOMS (a 'boss' or a 'sage' in a room — never listed by
// hand), each a landing of its own: she stands at its arena's door with everything she has when she first comes to
// it, and it is alive. On the road, that is the road through the beat before it; off the road, a grotto's agent
// is met with what its pod gives, and a side fight with what she has at the end of its kingdom's road.
// Dying there wakes her at the same door, so a fight can be tried again at once.
function lpFights() {
  const out = [];
  for (const room in ROOMS) {
    const ents = ROOMS[room].ents || [];
    const be = ents.find(e => e[0] === 'boss' || e[0] === 'sage');
    if (!be) continue;
    const kind = be[0] === 'sage' ? 'sage' : be[3];
    let step = -2;
    const beat = LP_ROAD.findIndex(r => r[1] === room && !/^(quarry|shell|rivet|connector|forge|vault|ferry)$/.test(r[0]));
    if (beat >= 0) step = beat - 1;
    else {
      const pod = LP_PODS.find(p => p[0] === room.replace(/D$/, ''));
      if (pod) step = lpStepIdx(pod[1]);
      else {
        const k = lpKingdom(room);
        for (let j = 0; j < LP_ROAD.length; j++) if (lpKingdom(LP_ROAD[j][1]) === k) step = j;
      }
    }
    if (step < -1) continue;
    out.push({ room, kind, step, tx: be[1], ty: be[2] });
  }
  out.sort((a, b) => (a.step - b.step) || (a.room < b.room ? -1 : 1));
  return out;
}
function lpFightName(f) {
  if (f.kind === 'sage') { const k = 'sg_t_' + f.room, s = t(k); return s !== k ? s.split(' — ')[0] : f.room; }
  return lpFoeName(f.kind);
}
// the door she comes in by: the side of the room the road comes from (the exit whose room she has been in by
// then), else the side away from the fight; three tiles in, on the ground
function lpFightDoor(f, sv) {
  const def = ROOMS[f.room], W = def.w * TILE, bx = f.tx * TILE;
  let side = bx > W / 2 ? 'L' : 'R';
  for (const sd of ['L', 'R']) {
    const v = (def.exits || {})[sd], to = v && typeof v === 'object' ? v.to : v;
    if (to && sv.visited[to]) { side = sd; break; }
  }
  return side === 'L' ? 3 * TILE : W - 3 * TILE;
}
function lpFightLoad(f) {
  const sv = lpState(f.step);
  const x = lpFightDoor(f, sv);
  sv.bench = { room: f.room, x, y: 0 };
  sv.visited[f.room] = 1;
  LP.live = true;
  G.pendTheme = 'robo';
  startGame(sv);
  if (G.roomId !== f.room) loadRoom(f.room);
  // on ground: from the door inward, the first column whose floor is solid to the room's bottom (a room entered
  // from below has its way in under the door's side — HOARFROST's — and standing there she falls back out)
  const H = G.roomDef.h, dir = f.tx * TILE > x ? 1 : -1;
  let px = x, top = null;
  for (let i = 0; i < 24 && top == null; i++) {
    const tx = Math.floor((x + i * dir * TILE + 10) / TILE);
    if (!solidAt(tx, H - 1)) continue;
    let ty = H - 1; while (ty > 0 && solidAt(tx, ty - 1)) ty--;
    if (G.grid[ty] && G.grid[ty][tx] === 'B') continue;    // (a breakable wall is not ground: the aerie's wall to B5)
    top = ty * TILE; px = tx * TILE + 2;
  }
  const gc = typeof groundColumnAt === 'function' ? groundColumnAt(px + 10) : null;
  const floor = gc && gc.length && top != null ? Math.min(top, Math.min.apply(null, gc)) : top != null ? top : (H - 2) * TILE;
  player.x = px; player.y = floor - player.h - 1; player.vx = player.vy = 0;
  G.save.bench = { room: f.room, x: player.x, y: player.y };
  player.lastSafe = { x: player.x, y: player.y, room: f.room };
  player.face = f.tx * TILE > x ? 1 : -1;
  updateCam(player.x, player.y, G.roomDef.w * TILE, G.roomDef.h * TILE, 1);
  G.wake = null; G.winT = 0; G.mapGive = null; G.mapBtnNew = 0; G.mapPointT = 0;
  G.state = 'PLAY';
  if (typeof artVeilStart === 'function') artVeilStart(G.roomId);   // (the room shown when its pictures are in)
  persist();
  return true;
}
// load one: a new run in the test slot, standing at the pod
function lpLoad(room) {
  const pod = LP_PODS.find(p => p[0] === room);
  if (!pod) return false;
  const sv = lpState(lpStepIdx(pod[1]));
  const be = (ROOMS[room].ents || []).find(e => e[0] === 'bench');
  // the pod's own geometry, as js/progress.js progressBenchGuard places a waking there
  sv.bench = { room, x: be[1] * TILE + (TILE - 44) / 2, y: be[2] * TILE - 38 };
  sv.visited[room] = 1;
  LP.live = true;                                         // the test slot, from here until the title
  G.pendTheme = 'robo';
  startGame(sv);
  const s = (G.statics || []).find(q => q.type === 'bench');
  if (s && player) {
    G.save.bench = { room, x: s.x, y: s.y + s.h - 38 };
    player.x = s.x; player.y = G.save.bench.y; player.vx = player.vy = 0;
    player.lastSafe = { x: player.x, y: player.y, room };
    updateCam(player.x, player.y, G.roomDef.w * TILE, G.roomDef.h * TILE, 1);
  }
  G.wake = null; G.winT = 0; G.mapGive = null; G.mapBtnNew = 0; G.mapPointT = 0;
  G.state = 'PLAY';
  if (typeof artVeilStart === 'function') artVeilStart(G.roomId);   // (the room shown when its pictures are in)
  persist();
  return true;
}

// ---- THE SLOT: a landing never writes the player's own save ------------------
(function lpSlot() {
  if (!LP_ON) return;
  const base = saveKeyFor;
  saveKeyFor = function (theme) { return base(theme) + (LP.live ? '_land' : ''); };
})();
// back on the title the slot is the player's again (Continue is his run)
function lpMenuTick() { LP.live = false; }

// ---- THE SCREEN -------------------------------------------------------------
// one geometry, read by the drawing and by the finger (the rule of tests/tap.cjs)
const LP_UI = { x: 150, y: 46, w: 660, h: 456, top: 130, step: 34, vis: 10 };
function lpLayout() {
  const U = LP_UI, rows = LP.rows || [];
  const top = Math.max(0, Math.min(LP.top, Math.max(0, rows.length - U.vis)));
  const vis = [];
  for (let i = top; i < Math.min(rows.length, top + U.vis); i++) vis.push({ i, y: U.top + (i - top) * U.step + U.step / 2 });
  return {
    top, vis,
    close: { x: U.x + U.w - 40, y: U.y + 30, r: 22 },
    up: { x: U.x + U.w - 40, y: U.top + 18, r: 20, on: top > 0 },
    down: { x: U.x + U.w - 40, y: U.top + U.vis * U.step - 18, r: 20, on: top + U.vis < rows.length },
    rowX: U.x + 30, rowW: U.w - 110,
  };
}
function lpSel() { return (LP.rows || [])[LP.idx]; }
function lpLand(r) { return r.fight ? lpFightLoad(r.fight) : lpLoad(r.room); }
function lpScrollTo() {
  const U = LP_UI;
  // the kingdom's heading stays in sight above the first of its pods
  const want = LP.idx > 0 && LP.rows[LP.idx - 1].head ? LP.idx - 1 : LP.idx;
  if (want < LP.top) LP.top = want;
  if (LP.idx >= LP.top + U.vis) LP.top = LP.idx - U.vis + 1;
}
function lpOpen() {
  LP.rows = lpRows();
  LP.idx = LP.rows.findIndex(r => !r.head);
  LP.top = 0; LP.armT = 0.25;                   // a key still down from the title opens nothing
  G.state = 'LANDING';
}
function lpMove(d) {
  const rows = LP.rows || [];
  for (let i = LP.idx + d; i >= 0 && i < rows.length; i += d) if (!rows[i].head) { LP.idx = i; lpScrollTo(); sfx('ui'); return; }
}
function lpBack() { G.state = 'MENU'; sfx('ui'); }
function lpUpdate() {
  if (LP.armT > 0) { LP.armT -= 1 / 60; return; }
  if (inP('BACK') || inP('PAUSE')) { lpBack(); return; }
  if (inP('UP')) lpMove(-1);
  if (inP('DOWN')) lpMove(1);
  if (inP('OK')) { const r = lpSel(); if (r && !r.head) { sfx('ok'); lpLand(r); } }
}
// a tap: the ✕ closes, the arrows page, a row is chosen and a second tap on it lands
function lpTap(x, y) {
  if (G.state !== 'LANDING') return false;
  const L = lpLayout(), hit = (b) => Math.hypot(x - b.x, y - b.y) <= b.r + 8;
  if (hit(L.close)) { lpBack(); return true; }
  if (L.up.on && hit(L.up)) { LP.top = Math.max(0, L.top - (LP_UI.vis - 2)); sfx('ui'); return true; }
  if (L.down.on && hit(L.down)) { LP.top = L.top + (LP_UI.vis - 2); sfx('ui'); return true; }
  if (x < L.rowX - 10 || x > L.rowX + L.rowW + 10) return false;
  for (const v of L.vis) {
    if (Math.abs(y - v.y) > LP_UI.step / 2) continue;
    const r = LP.rows[v.i];
    if (!r || r.head) return true;
    if (v.i === LP.idx) { sfx('ok'); lpLand(r); }
    else { LP.idx = v.i; sfx('ui'); }
    return true;
  }
  return false;
}
function lpDraw(tsec) {
  const U = LP_UI, L = lpLayout(), rows = LP.rows || [];
  LP.top = L.top;
  c.fillStyle = '#060a10'; rr(c, U.x, U.y, U.w, U.h, 12); c.fill();    // the title's mascot stays behind it
  dimPanel(U.x, U.y, U.w, U.h);
  ftxt(t('lp_title'), U.x + 30, U.y + 32, 26, '#eef3fa', 'left', '#37ffd0');
  c.font = '700 26px "Segoe UI", Tahoma, sans-serif';
  const tw = c.measureText(t('lp_title')).width;
  lpTag(U.x + 46 + tw, U.y + 32);
  ftxt(t('lp_kept'), U.x + 30, U.y + 64, 13, '#8aa2b5', 'left');
  for (const v of L.vis) {
    const r = rows[v.i];
    if (r.head) { ftxt(t(r.k === 'fights' ? 'lp_fights' : 'z_' + r.k), L.rowX, v.y, 15, '#ffd98a', 'left', null, '800'); continue; }
    const sel = v.i === LP.idx;
    if (sel) { c.fillStyle = 'rgba(55,255,208,0.13)'; rr(c, L.rowX - 8, v.y - U.step / 2 + 2, L.rowW + 16, U.step - 4, 8); c.fill(); }
    ftxt((sel ? '▸ ' : '   ') + r.name, L.rowX + 14, v.y, 18, sel ? '#eef3fa' : '#9fb8c8', 'left', sel ? '#37ffd0' : null);
  }
  const btn = (b, s) => {
    c.globalAlpha = b.on === false ? 0.25 : 1;
    c.fillStyle = 'rgba(20,36,50,0.9)'; c.beginPath(); c.arc(b.x, b.y, b.r, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(120,200,255,0.5)'; c.lineWidth = 1.5; c.stroke();
    ftxt(s, b.x, b.y + 1, 18, '#eef3fa');
    c.globalAlpha = 1;
  };
  btn(L.close, '✕'); btn(L.up, '▲'); btn(L.down, '▼');
  const touch = typeof TOUCH !== 'undefined' && TOUCH.enabled;
  ftxt(t(touch ? 'lp_hint_t' : 'lp_hint_k'), 480, U.y + U.h - 18, 13, '#6c8296');
}
function lpTag(x, y) {
  c.fillStyle = 'rgba(255,170,60,0.18)'; rr(c, x - 4, y - 11, 52, 22, 6); c.fill();
  c.strokeStyle = 'rgba(255,170,60,0.7)'; c.lineWidth = 1; rr(c, x - 4, y - 11, 52, 22, 6); c.stroke();
  ftxt(t('lp_test'), x + 22, y, 11, '#ffc27a', 'center', null, '800');
}
// THE TITLE'S ENTRY: a pill in the top corner, apart from the game's own rows
// (the column is full), reached by the same up/down as every row and by a tap
const LP_PILL = { x: 724, y: 18, w: 216, h: 36 };
function lpMenuDraw(sel) {
  const P = LP_PILL;
  c.fillStyle = sel ? 'rgba(40,70,60,0.95)' : 'rgba(10,18,26,0.8)'; rr(c, P.x, P.y, P.w, P.h, 10); c.fill();
  c.strokeStyle = sel ? '#37ffd0' : 'rgba(255,170,60,0.6)'; c.lineWidth = sel ? 2 : 1.2; rr(c, P.x, P.y, P.w, P.h, 10); c.stroke();
  ftxt((sel ? '▸ ' : '') + t('lp_menu'), P.x + 14, P.y + P.h / 2, 15, sel ? '#eef3fa' : '#cfe3ef', 'left', sel ? '#37ffd0' : null);
  lpTag(P.x + P.w - 56, P.y + P.h / 2);
}
function lpMenuTap(x, y) {
  if (!lpOn() || G.state !== 'MENU') return false;
  const P = LP_PILL;
  if (x < P.x || x > P.x + P.w || y < P.y - 6 || y > P.y + P.h + 6) return false;
  const i = menuOptions().indexOf('landing');
  if (i < 0) return false;
  G.menuIdx = i; sfx('ok'); lpOpen();
  return true;
}
