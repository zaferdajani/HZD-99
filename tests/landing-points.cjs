// LANDING POINTS, A TEST FEATURE (owner, 2026-12-04: "start wherever there is a
// pod ... Fully loaded with whatever skills and items that can be found
// previously during all the previous section"). js/landing.js; LP_ON is its one
// switch. This holds what makes it trustworthy as a TEST tool:
//
//   1. EVERY POD IS ON THE LIST, at the right beat. The pods are every room with
//      a bench. Which beat each belongs to is RE-DERIVED here, through the
//      game's own gates — the walk tests/story-order.cjs does (checkTransitions,
//      gateEnter, an arena holds her until its guardian is resolved) — on the
//      state the landing itself builds after each beat: the first beat after
//      which the pod's room can be reached. js/landing.js LP_PODS must equal it;
//      on a drift the right table is printed.
//   2. THE ROAD IS THE STORY'S. LP_ROAD runs in the sage route's order of
//      tests/story-sheet.json, and after each beat every flag the sheet says
//      that beat sets is set — and no later beat's flag is.
//   3. FOR EVERY LANDING POINT, loaded: she is in that room, standing on the
//      ground (not in rock, not falling), every fight before it is won and none
//      at or after it, and what the story's canon says each fight gives (the
//      dash from NULLFANG, the horn-star from GRAVEHORN, the second sword from
//      the Prowler, a life for each sage...) is hers exactly when it should be.
//      Nothing opens on its own in her first seconds there.
//   4. THE PLAYER'S OWN SAVE IS UNTOUCHED: a landing writes its own slot, and
//      back on the title Continue is his run, byte for byte.
//   5. INPUT: the title's entry by keys (a key moves one cell), by a pad and by
//      a finger; the list by keys (one cell, no wrap), by a finger (a tap
//      chooses, a second lands; the arrows page), the ✕ and Esc close it; on a
//      phone held landscape, tapped through the real touch handler.
//
//   node tests/landing-points.cjs        (TEST_PORT to serve elsewhere than :8220)
const { chromium, devices } = require('playwright');
const fs = require('fs'), path = require('path');
const SHEET = JSON.parse(fs.readFileSync(path.join(__dirname, 'story-sheet.json'), 'utf8'));
const URL = 'http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html?qa=landing';
const fails = [];
const check = (name, ok, info) => { console.log('  ' + (ok ? 'ok   ' : 'FAIL ') + name + (info == null || info === '' ? '' : '  ' + info)); if (!ok) fails.push(name); };
console.log('── landing-points — every pod, loaded as the story would have her there');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await page.goto(URL);
  await page.waitForFunction(() => typeof startGame === 'function' && typeof lpState === 'function', { timeout: 30000 });

  // ---- 1. which beat each pod belongs to, walked through the real gates ----
  const D = await page.evaluate(() => {
    demoOn = () => false;                         // the full game, not the free chapter
    const rubble = {};
    for (const id in GATE_ROOM) for (const d of gateDoorsAll(id)) if (d.rubble) rubble[d.rubble] = 1;   // a pile is physics, not story
    // (tests/story-order.cjs crossings: every way out of a room the production
    // checks let her take, with these flags)
    const crossings = (id) => {
      const def = ROOMS[id], out = [];
      G.roomId = id; G.roomDef = def; G.grid = buildRoom(id); G.boss = null; G.trans = null;
      G.statics = []; G.rubbles = []; G.gateWalk = null; G.tut = null; G.toasts = [];
      G.vlink = vlinkFor(id);
      const realHand = window.vlinkHandover;
      window.vlinkHandover = (sd, dest) => { G.trans = { to: dest, side: sd, seam: true }; };
      const brokeKeep = Object.assign({}, G.save.broken);
      for (const sd of ['T', 'B']) {
        let up = (def.exits || {})[sd]; if (up && typeof up === 'object') up = up.to;
        if (!up || !ROOMS[up]) continue;
        const U = buildRoom(up), rows = sd === 'T' ? [U.length - 3, U.length - 2, U.length - 1] : [0, 1, 2];
        for (const ty of rows) for (let tx = 0; tx < U[0].length; tx++)
          if (U[ty] && (U[ty][tx] === 'B' || U[ty][tx] === 'v')) G.save.broken[up + ':' + tx + ',' + ty] = 1;
      }
      const W = def.w * TILE, H = def.h * TILE;
      const k1Keep = G.save.flags.k1End; G.save.flags.k1End = 1;
      for (const side of Object.keys(def.exits || {})) {
        G.trans = null; player.vx = 0; player.vy = 0; player.lastSafe = { x: 40, y: 40 };
        if (side === 'L') { player.x = -player.w - 4; player.y = (def.h - 4) * TILE; }
        else if (side === 'R') { player.x = W + 4; player.y = (def.h - 4) * TILE; }
        else if (side === 'T') {
          let gap = G.grid.tGap;
          if (!gap) {
            const row = G.grid[0]; let a = -1, b2 = -1;
            for (let x = 0; x < row.length; x++) if (row[x] === '.') { if (a < 0) a = x; b2 = x; } else if (a >= 0) break;
            if (a >= 0) gap = [a, b2];
          }
          player.x = gap ? ((gap[0] + gap[1] + 1) / 2) * TILE - player.w / 2 : W / 2;
          player.y = -player.h - 4;
        } else { player.x = W / 2; player.y = H + 50; }
        checkTransitions();
        if (G.trans) out.push(G.trans.to);
        // (the Sleep Storage's one way out is its own fade, js/wakeroom.js wrExitCheck: she comes out in W2)
        else if (G.wake && G.wake.ph === 'out' && typeof WR !== 'undefined') out.push(WR.door.room);
        G.wake = null;
      }
      window.vlinkHandover = realHand;
      G.save.broken = brokeKeep;
      if (k1Keep) G.save.flags.k1End = k1Keep; else delete G.save.flags.k1End;
      G.trans = null;
      for (const d of gateDoorsAll(id)) {
        G.gateWalk = null;
        player.x = gateWorldX(d) - player.w / 2; player.y = (def.h - 3) * TILE; player.vx = 0;
        // (a door reached only on the floor — the lair's, under its rock — is tried standing on the floor)
        if (d.floorOnly) { player.y = (def.h - 2) * TILE - player.h; player.on = true; }
        if (typeof ringAsleep === 'function' && ringAsleep(d)) G.save.flags[ringWakeKey(d)] = 1;
        if (gateEnter() && G.gateWalk && G.gateWalk.to === d.to) out.push(d.to);
        G.gateWalk = null;
      }
      return out;
    };
    const bossFlag = (k) => (k === 'alpha' ? 'alpha' : 'boss' + k.charAt(0).toUpperCase() + k.slice(1));
    const reach = (F) => {
      G.save.flags = Object.assign({}, F); G.save.visited = {};
      const seen = new Set(['W1']), q = ['W1'];
      while (q.length) {
        const id = q.shift();
        const be = (ROOMS[id].ents || []).find(e => e[0] === 'boss');
        const away = be && typeof k2BossAway === 'function' && (G.save.flags = Object.assign({}, F), k2BossAway(be[3]));
        if (be && !F[bossFlag(be[3])] && !away) continue;
        for (const to of crossings(id)) if (ROOMS[to] && !seen.has(to)) { seen.add(to); q.push(to); }
      }
      return seen;
    };
    // the shortest way from one room to another through the same gates
    const way = (F, from, to) => {
      G.save.flags = Object.assign({}, F); G.save.visited = {};
      const prev = { [from]: null }, q = [from];
      while (q.length) {
        const id = q.shift();
        if (id === to) break;
        const be = (ROOMS[id].ents || []).find(e => e[0] === 'boss');
        const away = be && typeof k2BossAway === 'function' && (G.save.flags = Object.assign({}, F), k2BossAway(be[3]));
        if (be && !F[bossFlag(be[3])] && !away && id !== from) continue;
        for (const to2 of crossings(id)) if (ROOMS[to2] && !(to2 in prev)) { prev[to2] = id; q.push(to2); }
      }
      if (!(to in prev)) return null;
      const p = []; for (let r = to; r != null; r = prev[r]) p.unshift(r);
      return p;
    };
    const pods = Object.keys(ROOMS).filter(id => (ROOMS[id].ents || []).some(e => e[0] === 'bench'));
    const onRoad = {}, early = {}, lost = [];
    for (let k = -1; k < LP_ROAD.length; k++) {
      const sv = lpState(k);
      startGame(sv);
      G.wake = G.cut = G.dialog = G.trans = G.meet = G.break = G.gateWalk = G.bossEntry = null; G.tut = null; G.state = 'PLAY';
      const F = Object.assign({}, rubble, sv.flags);
      // ON THE ROAD: the pods she passes on her way to the next beat, with what she has after this one
      if (k + 1 < LP_ROAD.length) {
        const from = k < 0 ? 'W1' : LP_ROAD[k][1], to = LP_ROAD[k + 1][1];
        const p = way(F, from, to);
        if (!p) lost.push((k < 0 ? 'start' : LP_ROAD[k][0]) + ' ' + from + '->' + to);
        for (const r of p || []) if (onRoad[r] == null && pods.includes(r)) onRoad[r] = k;
      }
      // OFF IT: a pod no stretch of the road passes is landed on as early as it can be reached
      if (pods.some(r => early[r] == null)) {
        const R = reach(F);
        for (const r of pods) if (early[r] == null && R.has(r)) early[r] = k;
      }
    }
    const at = {};
    for (const r of pods) at[r] = onRoad[r] != null ? onRoad[r] : early[r];
    const derived = pods.filter(p => at[p] != null).map(p => [p, at[p] < 0 ? null : LP_ROAD[at[p]][0]]);
    const how = pods.map(p => p + (onRoad[p] != null ? '' : '*'));
    return { pods, derived, never: pods.filter(p => at[p] == null), lost, how, baked: LP_PODS, road: LP_ROAD.map(r => [r[0], r[1]]) };
  });
  check('the pods are read from the world: every room with a bench (' + D.pods.length + ')', D.pods.length >= 20, D.pods.join(' '));
  check('every stretch of the road can be walked through the gates', !D.lost.length, D.lost.join(' | '));
  check('every pod can be reached (* = off the road: its earliest reach)', !D.never.length, D.never.join(',') || D.how.join(' '));
  const want = JSON.stringify(D.derived.slice().sort()), have = JSON.stringify(D.baked.slice().sort());
  check('LP_PODS is the walk: each pod after the beat whose way on first passes it', want === have,
    want === have ? D.derived.map(p => p[0] + '<' + p[1]).join(' ') : '\n    re-derived (paste into js/landing.js LP_PODS):\n' +
      D.derived.map(p => '  [' + JSON.stringify(p[0]) + ', ' + JSON.stringify(p[1]) + '],').join('\n'));

  // ---- 2. the road is the story sheet's, in its order ----
  {
    const ids = D.road.map(r => r[0]), byId = Object.fromEntries(SHEET.beats.map(b => [b.id, b]));
    const unknown = ids.filter(id => !byId[id]);
    check('every beat of the road is a beat of the story sheet', !unknown.length, unknown.join(','));
    const rooms = D.road.filter(r => byId[r[0]] && byId[r[0]].room !== r[1] && byId[r[0]].alt !== r[1]);
    check('...in the room the sheet puts it', !rooms.length, rooms.map(r => r.join('@')).join(','));
    // every sheet beat that hands her something (sets a flag or a relic) is on the road
    const missing = SHEET.beats.filter(b => !b.optional && (b.sets.length || (b.relics || []).length) && ids.indexOf(b.id) < 0).map(b => b.id);
    check('...and every non-optional beat that changes what she has is on it', !missing.length, missing.join(','));
    const bad = ids.filter(id => byId[id]).filter(id => byId[id].requires.some(f => {
      const src = SHEET.beats.filter(b => b.sets.includes(f)).map(b => ids.indexOf(b.id)).filter(i => i >= 0);
      return src.length && Math.min.apply(null, src) > ids.indexOf(id);
    }));
    check('...in an order where each beat\'s requirements came before it', !bad.length, bad.join(','));
  }
  const SF = await page.evaluate((beats) => {
    const out = [];
    const byId = Object.fromEntries(beats.map(b => [b.id, b]));
    for (let k = 0; k < LP_ROAD.length; k++) {
      const sv = lpState(k), b = byId[LP_ROAD[k][0]];
      if (!b) continue;
      const lack = b.sets.filter(f => !sv.flags[f]).concat((b.relics || []).filter(r => !sv.relics.includes(r)));
      const early = [];
      for (let j = k + 1; j < LP_ROAD.length; j++) {
        const b2 = byId[LP_ROAD[j][0]]; if (!b2) continue;
        const own = b2.sets.filter(f => !LP_ROAD.slice(0, k + 1).some(r => byId[r[0]] && byId[r[0]].sets.includes(f)));
        for (const f of own) if (sv.flags[f]) early.push(b2.id + ':' + f);
      }
      if (lack.length || early.length) out.push(LP_ROAD[k][0] + (lack.length ? ' lacks ' + lack.join(',') : '') + (early.length ? ' already has ' + early.join(',') : ''));
    }
    return out;
  }, SHEET.beats);
  check('after each beat her state holds what the sheet says it sets, and nothing a later beat sets', !SF.length, SF.slice(0, 5).join(' | '));

  // ---- 3 + 4. every landing point, loaded ----
  const L = await page.evaluate(() => {
    demoOn = () => false;
    // the player's own run, which must come through all of this untouched
    const real = newSave(1); real.theme = 'robo'; real.scrap = 4321; real.flags.woke = 1; real.bench = { room: 'A0B', x: 900, y: 444 };
    const REAL_KEY = saveKeyFor('robo');
    localStorage.setItem(REAL_KEY, JSON.stringify(real));
    const realBytes = localStorage.getItem(REAL_KEY);
    const frame = () => { inputSuspended = false; update(1 / 60); clearP(); };
    // the canon, as the story tells it: what each fight hands her (and from which beat)
    const CANON = [
      ['volt_pack', 'the volt pack (heal)', s => !!s.flags.heal],
      ['gravehorn', "GRAVEHORN's horn-star", s => (s.arms || []).includes('shard')],
      ['forge', 'the purifier (one blade)', s => !!s.flags.crystal],
      ['alpha', "the Alpha's pack", s => (s.arms || []).includes('pack')],
      ['nullfang', "NULLFANG's dash", s => !!s.abil.dash],
      ['carrier', 'vault seal I', s => s.relics.includes('sigil1')],
      ['mirejaw', 'vault seal II', s => s.relics.includes('sigil2')],
      ['shell', 'the hide shell', s => !!s.flags.shellOn],
      ['undertow', 'vault seal III', s => s.relics.includes('sigil3')],
      ['prowler', 'the second sword', s => !!s.flags.crystal2 && s.weaponMode !== 'single'],
      ['furnace', "FURNACE CHOIR's EMP", s => !!s.abil.emp],
      ['connector', 'the joined purifier', s => !!s.flags.connector],
      ['talonhost', "TALONHOST's double jump", s => !!s.abil.djump],
      ['glaciere', "GLACIERE's kernel key", s => !!s.abil.key],
      ['waxward', 'hive seal I', s => !!s.flags.humSeal1],
      ['widowloom', 'hive seal II', s => !!s.flags.humSeal2],
      ['venomspire', 'the stinger', s => !!s.flags.stinger],
    ];
    const SAGES = ['nullfang', 'prowler', 'furnace', 'talonhost', 'glaciere', 'venomspire'];   // a sage fallen is a life
    const FIGHTS = { chime: 'bossChime', alpha: 'alpha', first_sage: 'sageTame_GA1D', nullfang: 'bossGlitch', carrier: 'bossCarrier', mirejaw: 'bossMirejaw',
      undertow: 'sageTame_GB1D', prowler: 'bossPrism', furnace: 'bossAtlas', talonhost: 'bossBrood', glaciere: 'bossZero', waxward: 'bossWaxward',
      widowloom: 'bossWidowloom', smoker: 'sageTame_GF1D', venomspire: 'bossVenomspire', mother: 'bossMother', gravehorn: 'bossHorn' };
    const base = newSave(1).coresMax;
    const rows = [];
    for (const [room, after] of LP_PODS) {
      const step = LP_ROAD.findIndex(r => r[0] === after);
      const r = { room, after, step, errs: [] };
      try {
        lpLoad(room);
        // every word said to her in her first seconds (the zone's own name card is not a toast)
        const said = [], toast0 = G.toast;
        G.toast = function (m) { said.push(String(m)); return toast0.apply(this, arguments); };
        r.inRoom = G.roomId === room && G.save.bench.room === room;
        r.slot = localStorage.getItem(REAL_KEY) === realBytes && !!localStorage.getItem(REAL_KEY + '_land');
        // what she has, the moment she lands
        const s = G.save;
        r.canon = CANON.filter(([id, , has]) => { const at = LP_ROAD.findIndex(x => x[0] === id); return has(s) !== (at <= step); })
          .map(([id, what, has]) => what + (has(s) ? ' (too early)' : ' (missing)'));
        const lives = SAGES.filter(id => LP_ROAD.findIndex(x => x[0] === id) <= step).length;
        r.lives = s.coresMax === base + lives ? '' : 'cores ' + s.coresMax + ' want ' + (base + lives);
        r.fights = Object.entries(FIGHTS).filter(([id, f]) => !!s.flags[f] !== (LP_ROAD.findIndex(x => x[0] === id) <= step)).map(([id]) => id);
        // the room's own guardian, if it has one, stands as the story has it
        r.boss = G.boss ? (G.boss.dead ? 'dead' : 'alive') : 'none';
        // ...and two seconds of her there, hands off
        let opened = null, minY = 1e9, maxY = -1e9;
        for (let i = 0; i < 150; i++) {
          frame();
          if (!opened && (G.dialog || G.cut || G.panels || (G.state !== 'PLAY' && G.state !== 'DIALOG'))) opened = G.state + (G.dialog ? ':' + (G.dialog.name || '') : '') + (G.cut ? ':cut' : '');
          if (!opened && G.state === 'DIALOG') opened = 'DIALOG:' + ((G.dialog && G.dialog.name) || '');
          // (she settles in the first frames; after two seconds the room's machines may have come for her)
          if (i >= 30 && i < 75) { minY = Math.min(minY, player.y); maxY = Math.max(maxY, player.y); }
          if (i === 75) { r.on = !!player.on; r.y = Math.round(player.y); }
        }
        r.opened = opened;
        G.toast = toast0;
        r.said = said;
        // standing: on the ground, still, and no rock inside her body
        const inRock = [];
        for (let y = player.y + 6; y < player.y + player.h - 6; y += 8)
          for (let x = player.x + 4; x < player.x + player.w - 4; x += 6)
            if (solidAt(Math.floor(x / TILE), Math.floor(y / TILE))) inRock.push(Math.round(x) + ',' + Math.round(y));
        r.still = maxY - minY < 2; r.inRock = inRock.length; r.endY = Math.round(player.y); r.H = G.roomDef.h * TILE;
        r.stayed = G.roomId === room;
      } catch (e) { r.errs.push(String(e && e.stack || e).split('\n').slice(0, 2).join(' / ')); }
      rows.push(r);
    }
    // back to the title: the slot is his again, and Continue is his run
    G.state = 'MENU'; frame();
    const back = loadStored('robo');
    const after = { key: saveKeyFor('robo') === REAL_KEY, bytes: localStorage.getItem(REAL_KEY) === realBytes, scrap: back && back.scrap,
      opts: menuOptions() };
    localStorage.removeItem(REAL_KEY); localStorage.removeItem(REAL_KEY + '_land');
    return { rows, after };
  });
  for (const r of L.rows) {
    const tag = r.room + ' (after ' + r.after + ')';
    if (r.errs.length) { check(tag + ' loads', false, r.errs.join(' | ')); continue; }
    check(tag + ': she wakes at that pod, in the test slot', r.inRoom && r.stayed && r.slot, JSON.stringify({ inRoom: r.inRoom, stayed: r.stayed, slot: r.slot }));
    check(tag + ': standing on the ground (not in rock, not falling)', r.on && r.still && !r.inRock && r.y < r.H && r.endY < r.H, JSON.stringify({ on: r.on, still: r.still, inRock: r.inRock, y: r.y, endY: r.endY, H: r.H }));
    check(tag + ': every fight before it won, none at or after it', !r.fights.length && r.boss !== 'dead', r.fights.join(',') + (r.boss !== 'none' ? ' room boss ' + r.boss : ''));
    check(tag + ': what each fight gives is hers exactly from that fight (and a life per sage)', !r.canon.length && !r.lives, r.canon.concat(r.lives ? [r.lives] : []).join(', '));
    check(tag + ': nothing opens by itself in her first seconds', !r.opened, r.opened || '');
    // ...and nothing she already had is announced to her as new
    check(tag + ': no "now online" for what she already carried', !r.said.length, r.said.join(' | '));
  }
  check('back on the title, the save is the player\'s again and his run is untouched (Continue: his scrap)',
    L.after.key && L.after.bytes && L.after.scrap === 4321 && L.after.opts.includes('continue'), JSON.stringify(L.after));

  // ---- 5. input: keys, pad, finger ----
  const I = await page.evaluate(() => {
    const frame = () => { inputSuspended = false; update(1 / 60); clearP(); };
    const press = (code, n) => { for (let i = 0; i < (n || 1); i++) { keys[code] = 1; keysP[code] = 1; frame(); keys[code] = 0; frame(); } };
    const title = () => { G.save = null; G.state = 'MENU'; G.menuIdx = 0; LP.live = false; frame(); };
    const out = {};
    title();
    const opts = menuOptions(), li = opts.indexOf('landing');
    out.entry = li >= 0 && li === opts.length - 1;
    // a key moves one cell: down, row by row, to the corner entry
    for (let i = 0; i < li; i++) press('ArrowDown');
    out.keyReach = G.menuIdx === li;
    press('Enter'); for (let i = 0; i < 20; i++) frame();
    out.keyOpen = G.state === 'LANDING';
    const sel = () => LP.idx;
    const first = sel(); press('ArrowUp');
    out.noWrapUp = sel() === first;
    press('ArrowDown');
    const pods = LP.rows.map((r, i) => (r.head ? -1 : i)).filter(i => i >= 0);
    out.oneCell = sel() === pods[1];
    // to the bottom: never past the last, never round to the top
    press('ArrowDown', LP.rows.length + 3);
    out.bottom = sel() === pods[pods.length - 1];
    out.scrolled = LP.top > 0;
    press('Escape');
    out.escBack = G.state === 'MENU';
    // the pad: the same rows, the same one cell
    title();
    for (let i = 0; i < li; i++) press('GP_D');
    press('GP_OK'); for (let i = 0; i < 20; i++) frame();
    out.padOpen = G.state === 'LANDING';
    press('GP_D'); out.padCell = sel() === pods[1];
    press('GP_BACK'); out.padBack = G.state === 'MENU';
    // the names: kingdom headings in the game's words, each pod named, all in the window
    out.heads = LP.rows.filter(r => r.head).map(r => t(r.k === 'fights' ? 'lp_fights' : 'z_' + r.k));
    out.names = LP.rows.filter(r => !r.head).map(r => r.room + ':' + r.name);
    // every language has every word
    const keysL = ['lp_menu', 'lp_title', 'lp_test', 'lp_kept', 'lp_before', 'lp_grotto', 'lp_pod', 'lp_with', 'lp_hint_k', 'lp_hint_t', 'lp_fights', 'lp_fight'];
    out.langs = [];
    for (const l of LANGS) {
      LANG = l.id;
      for (const k of keysL) { const v = t(k); if (!v || v === k || (l.id !== 'en' && k !== 'lp_test' && v === (TEXT_LAYERS.find(x => x.en && x.en.lp_menu).en[k]))) out.langs.push(l.id + ':' + k); }
      lpOpen(); const names = LP.rows.filter(r => !r.head).map(r => r.name);
      if (names.some(n => !n || /undefined|%s|lp_|sg_t_|b_/.test(n))) out.langs.push(l.id + ': ' + names.find(n => !n || /undefined|%s|lp_|sg_t_|b_/.test(n)));
      G.state = 'MENU';
    }
    LANG = 'en';
    // the list never runs off its panel, and nothing is drawn wider than the screen
    out.fit = LP_UI.top + LP_UI.vis * LP_UI.step <= LP_UI.y + LP_UI.h - 30;
    return out;
  });
  check('the title has the entry, last in its order (after the game\'s own rows)', I.entry);
  check('a key moves one cell to it, Enter opens the list', I.keyReach && I.keyOpen, JSON.stringify(I));
  check('in the list a key moves one pod (no wrap at the top)', I.noWrapUp && I.oneCell);
  check('...and at the bottom it stops on the last pod, the view following', I.bottom && I.scrolled);
  check('Esc goes back to the title', I.escBack);
  check('a pad opens it, moves one cell and backs out', I.padOpen && I.padCell && I.padBack, JSON.stringify({ o: I.padOpen, c: I.padCell, b: I.padBack }));
  check('grouped by kingdom in the game\'s own names (' + I.heads.length + ')', I.heads.length >= 6 && I.heads.every(h => h && !/^(z_|lp_)/.test(h)), I.heads.join(' > '));
  console.log('       ' + I.names.join('  |  '));
  check('every word in all ' + 5 + ' languages, every pod named in each', !I.langs.length, I.langs.slice(0, 6).join(' | '));
  check('the rows fit the panel', I.fit);

  // a phone, held upright first and then turned: real taps through the page's touch handler
  const pctx = await browser.newContext(Object.assign({}, devices['Pixel 7'], { serviceWorkers: 'block', viewport: { width: 412, height: 839 } }));
  const phone = await pctx.newPage();
  phone.on('pageerror', e => errs.push('phone: ' + String(e)));
  await phone.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); });
  await phone.goto(URL);
  await phone.waitForFunction(() => typeof lpState === 'function' && typeof TOUCH !== 'undefined', { timeout: 30000 });
  await phone.waitForTimeout(1500);
  // where a point of the 960x540 picture is on the glass
  const at = (x, y) => phone.evaluate(([x, y]) => {
    const cv = document.querySelector('canvas'), b = cv.getBoundingClientRect();
    return { x: b.left + x * b.width / 960, y: b.top + y * b.height / 540 };
  }, [x, y]);
  const tap = async (x, y) => { const p = await at(x, y); await phone.touchscreen.tap(p.x, p.y); await phone.waitForTimeout(250); };
  await phone.evaluate(() => { G.state = 'MENU'; G.menuIdx = 0; G.dialog = null; });
  await phone.waitForTimeout(300);
  const st = () => phone.evaluate(() => ({ st: G.state, kind: typeof tStateKind === 'function' ? tStateKind() : '', idx: LP.idx, room: G.roomId, live: LP.live, touch: TOUCH.enabled }));
  // UPRIGHT the rotate screen owns the glass (tests/phone-hold.cjs): a finger on the entry opens nothing
  await tap(LP_PILL_X(), 36);
  const p0 = await st(), up = await phone.evaluate(() => TOUCH.portrait);
  check('phone upright: the rotate screen is up and a finger on the entry opens nothing', up === true && p0.st === 'MENU', JSON.stringify(p0));
  await phone.setViewportSize({ width: 844, height: 390 }); await phone.waitForTimeout(900);
  await tap(LP_PILL_X(), 36);
  const p1 = await st();
  check('phone (landscape): a tap on the title\'s corner opens the list, a menu screen (its ✕ shown)', p1.st === 'LANDING' && p1.kind === 'menu', JSON.stringify(p1));
  const geo = await phone.evaluate(() => { const L = lpLayout(); const v = L.vis.find(v => !LP.rows[v.i].head && v.i !== LP.idx); return { y: v.y, i: v.i, x: L.rowX + 60, room: LP.rows[v.i].room, close: L.close, down: L.down }; });
  await tap(geo.x, geo.y);
  const p2 = await st();
  check('...a tap on a pod chooses it and lands nowhere yet', p2.st === 'LANDING' && p2.idx === geo.i, JSON.stringify(p2));
  await tap(geo.down.x, geo.down.y);
  const p3 = await phone.evaluate(() => LP.top);
  check('...the ▼ pages the list', p3 > 0, 'top ' + p3);
  await tap(geo.close.x, geo.close.y);
  const p4 = await st();
  check('...the ✕ closes it', p4.st === 'MENU', JSON.stringify(p4));
  await tap(LP_PILL_X(), 36);
  const g2 = await phone.evaluate(() => { const L = lpLayout(); const v = L.vis.find(v => !LP.rows[v.i].head && v.i !== LP.idx); return { y: v.y, i: v.i, x: L.rowX + 60, room: LP.rows[v.i].room }; });
  await tap(g2.x, g2.y); await tap(g2.x, g2.y);
  await phone.waitForTimeout(600);
  const p5 = await st();
  check('...and a second tap on the chosen pod lands her there, in the test slot', p5.room === g2.room && p5.live && p5.st !== 'LANDING', JSON.stringify(p5) + ' want ' + g2.room);
  // the gutter ✕ the phone shows on every menu screen presses BACK here too
  const gut = await phone.evaluate(() => {
    G.save = null; G.state = 'MENU'; LP.live = false; lpOpen(); LP.armT = 0;
    const frame = () => { inputSuspended = false; update(1 / 60); clearP(); };
    const L = tLayout();
    const tt = { identifier: 7, clientX: L.lgx + (TOUCH.ox || 0), clientY: 28 + (TOUCH.oy || 0) };
    tStart({ preventDefault() {}, changedTouches: [tt] }); frame();
    if (typeof tEnd === 'function') tEnd({ preventDefault() {}, changedTouches: [tt] });
    for (let i = 0; i < 3; i++) frame();
    return G.state;
  });
  check('...and the phone\'s own ✕ in the gutter closes it too', gut === 'MENU', gut);
  await pctx.close();

  // THE ONE SWITCH: off, the title is the game's own
  const off = await page.evaluate(() => {
    const was = lpOn; lpOn = () => false;
    G.save = null; G.state = 'MENU';
    const o = menuOptions(); lpOn = was;
    return { has: o.includes('landing'), slotPlain: (LP.live = false, saveKeyFor('robo')) === SAVE_KEY + '_robo' };
  });
  check('with the switch off there is no entry, and the save key is the game\'s own', !off.has && off.slotPlain, JSON.stringify(off));
  // NOSTOS has no landing points (its road is another story)
  const hero = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  await hero.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await hero.goto(URL.replace('index.html', 'odyssey.html'));
  await hero.waitForFunction(() => typeof menuOptions === 'function', { timeout: 30000 });
  const h = await hero.evaluate(() => menuOptions().includes('landing'));
  check('NOSTOS\'s title has no entry', !h);
  await hero.close();

  check('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
  await browser.close();
  if (fails.length) { console.log('\nFAILED: ' + fails.length + ' — ' + fails.slice(0, 8).join(' ; ')); process.exit(1); }
  console.log('\nOK — every landing point loads where and as the story has her');
})().catch(e => { console.error(e); process.exit(1); });
function LP_PILL_X() { return 724 + 100; }
