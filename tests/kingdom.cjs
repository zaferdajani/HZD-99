// THE KINGDOM HARNESS — one kingdom at a time, the protocol driven live.
//
// docs/SESSION_FLEET.md, KINGDOMS ARE THE UNIT: a kingdom runs from its opening to its
// sage and the sage's cave; it has at least one NPC with a PLACE, at least one
// bench, and its guardian. Every one of those reads fine in the source and
// breaks silently in play — the monuments were orphaned for half a day by a
// commit that never touched them (docs/ART_QUEUE.md §2ag). So for each
// kingdom this asks, of the running game:
//
//   every room's declared art is on disk and known to the manifest;
//   every enemy placed in it shows at least four different pictures alive;
//   the guardian can be hurt, can be staggered, can die, and has a lair;
//   every NPC has a place of its own — a booth, a den, a cave, a housing;
//   a bench stands on the road before the guardian;
//   every depth door DRAWS — walked, one by one, with the door withheld and
//   the frame compared — and a door whose plate is declared draws the plate;
//   every one-shot sound decays (tests/tails.cjs); the zone's music streams.
//
//   node tests/kingdom.cjs            # every kingdom
//   node tests/kingdom.cjs A          # one
const { chromium } = require('playwright');
const fs = require('fs'), { spawnSync } = require('child_process');
const ZONES = process.argv.slice(2).length ? process.argv.slice(2).map(z => z.toUpperCase()) : ['A', 'B', 'C', 'D', 'E', 'X'];
const RA = JSON.parse(fs.readFileSync('assets/roomassets.json', 'utf8'));

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 20000 });
  const fails = [];
  const check = (name, ok, detail) => {
    console.log('  ' + (ok ? 'ok   ' : 'FAIL ') + name + (detail == null ? '' : '  ' + detail));
    if (!ok) fails.push(name + (detail == null ? '' : ' — ' + detail));
  };
  console.log('── kingdom — the protocol, driven live, kingdom by kingdom');

  // the sound law once, for everyone: it is not per kingdom, and it is a gate
  const tails = spawnSync(process.execPath, ['tests/tails.cjs'], { encoding: 'utf8' });
  const tailsOk = tails.status === 0;

  // paths the page's media table names, checked on disk from here
  const mediaSrc = await page.evaluate(() => Object.assign({}, MEDIA_SRC.images));

  for (const Z of ZONES) {
    console.log('  ── kingdom ' + Z);
    const r = await page.evaluate(async ({ Z }) => {
      const DT = 1 / 60, out = { rooms: [], enemies: {}, npcs: [], doors: [] };
      // WHICH KINGDOM A ROOM IS IN is the game's own answer, not its palette:
      // every cave is BUILT in zone 'X' for its look, and the marble quarry
      // under the meadow (CV1-CV3) belongs to kingdom A (world.js CAVE_KINGDOM,
      // the map label, the death text). Reading the palette handed the
      // quarry's guardian GRAVEHORN to the Crystal Cache. Grotto networks keep
      // their own rule below.
      const kingdomOf = (id) => (id[0] !== 'G' && ROOMS[id].cave && typeof CAVE_KINGDOM !== 'undefined' && CAVE_KINGDOM[id]) || ROOMS[id].zone;
      const ids = Object.keys(ROOMS).filter(id => kingdomOf(id) === Z && (Z !== 'X' || id[0] !== 'G'));
      // the kingdom's own grotto belongs to it, whatever palette it wears
      for (const id of Object.keys(ROOMS)) if (id.startsWith('G' + Z) && !ids.includes(id)) ids.push(id);
      out.rooms = ids;
      const boot = (room, abil) => {
        const sv = newSave(1); sv.time = 99; sv.flags.tut = 1; sv.flags.sawScrap = 1; Object.assign(sv.flags, { crystal: 1, crystal2: 1, connector: 1 });   // (TALONHOST is home once the throw is hers) sv.abil = abil || { dash: 1, djump: 1, wall: 1, emp: 1, key: 1 };
        startGame(sv); loadRoom(room); G.dialog = null; G.state = 'PLAY'; G.toasts = [];
        G.bossEntry = null; G.gateWalk = null; G.wake = null;
      };
      // ---- 1. the cast: enemies placed here, the guardian, the NPCs, the benches
      const kinds = new Set(); let bossRoom = null, bossKind = null; const benches = [];
      // THE KINGDOM'S GUARDIAN is the one with a lair behind it (its grotto
      // network). A kingdom may hold other fights — GRAVEHORN on the marble —
      // and which one this picked used to be whichever the room list happened
      // to name last. With no lair-holder at all, the last boss is still
      // taken, and the lair check below fails exactly as it always did.
      const hasLair = (id) => { const l = (typeof GATE_ROOM !== 'undefined' && GATE_ROOM[id]) || null;
        return !!(l && [].concat(l).some(d => d.to && d.to[0] === 'G' && ROOMS[d.to])); };
      let lairBoss = null;
      for (const id of ids) for (const e of (ROOMS[id].ents || [])) {
        if (typeof EKIND !== 'undefined' && EKIND[e[0]]) kinds.add(e[0]);
        if (e[0] === 'boss' && BSTAT[e[3]] && !(typeof MINIS !== 'undefined' && MINIS[e[3]])) {
          bossRoom = id; bossKind = e[3];
          if (hasLair(id)) lairBoss = [id, e[3]];
        }
        if (e[0] === 'bench') benches.push(id);
        if (e[0] === 'npc') out.npcs.push({ id: e[3], room: id });
      }
      if (lairBoss) { bossRoom = lairBoss[0]; bossKind = lairBoss[1]; }
      out.bossRoom = bossRoom; out.bossKind = bossKind; out.benches = benches;
      // ---- 2. every enemy shows four pictures alive
      const maskOf = (e) => {
        const cvs = document.createElement('canvas'); cvs.width = 200; cvs.height = 200;
        const x = cvs.getContext('2d', { willReadFrequently: true });
        x.translate(100 - (e.x + e.w / 2), 170 - (e.y + e.h));
        try { e.draw(x); } catch (err) { return null; }
        const d = x.getImageData(0, 0, 200, 200).data; const m = new Uint8Array(40000); let n = 0;
        for (let i = 0, p = 0; i < d.length; i += 4, p++) if (d[i + 3] > 40) { m[p] = 1; n++; }
        return n ? m : null;
      };
      const iou = (A, B) => { let i = 0, u = 0; for (let k = 0; k < A.length; k++) { if (A[k] || B[k]) u++; if (A[k] && B[k]) i++; } return u ? i / u : 1; };
      // each kind is measured WHERE THE WORLD PUTS IT — its first placement in
      // this kingdom — so a turret is on its ledge and a bat in its air, not
      // dropped onto whatever floor the first room has
      const place = {};
      for (const id of ids) for (const e of (ROOMS[id].ents || [])) if (EKIND[e[0]] && !place[e[0]]) place[e[0]] = { room: id, tx: e[1], ty: e[2] };
      const stage = ids.find(id => !ROOMS[id].cave && !(ROOMS[id].ents || []).some(e => e[0] === 'boss')) || ids[0];
      // Every fetch this page has started that has not FULLY landed. Not
      // `!MEDIA_RAW[k]`: mediaFetch(urgent) also pulls the quarter-scale copy,
      // which fills MEDIA_RAW while the real sheet is still coming, so that
      // test calls a stand-in "arrived" and the sharp one still lands in the
      // middle of the measurement. MEDIA_LOW 3 is set by the full sheet's own
      // onload and means exactly what is needed here: nothing left in flight.
      const artPending = () => Object.keys(MEDIA_PEND).filter(k => MEDIA_LOW[k] !== 3);
      const measure = async (kind, room, tx, ty) => {
        boot(room); G.enemies = []; if (G.boss) G.boss.st = 'dorm';
        const ex = tx * TILE, ey = ty * TILE;
        let e = new Enemy(kind, ex, ey); G.enemies.push(e);
        // she stands on the FLOOR under it (a bat hangs from a ceiling; a
        // turret sits on a ledge), two tiles off, stepping in and out so the
        // thing has a reason to do everything it does
        let fty = ty; while (fty < G.roomDef.h - 1 && !solidAt(Math.floor((ex + 8) / TILE), fty)) fty++;
        const px0 = ex - 2 * TILE - player.w, py = fty * TILE - player.h;
        const seen = [];
        // ...AND THE ART IS IN BEFORE THE FIRST SAMPLE IS TAKEN. This is the
        // third and largest source of the same disagreement: these creatures
        // are drawn from authored sheets when the sheet is there and
        // procedurally when it is not, and the sheets are fetched lazily by
        // the first draw that wants one. So a measurement started cold sampled
        // a hand-drawn guard for its first seconds and an authored one for the
        // rest — two different animals, counted as one — and how many of each
        // depended entirely on the network. A few frames kick the fetches; the
        // drain waits for them.
        for (let f = 0; f < 6; f++) { update(DT); maskOf(e); }
        const tArt = Date.now();
        while (Date.now() - tArt < 15000 && artPending().length) await new Promise(r => setTimeout(r, 50));
        // THE PICTURES ARE ON THE WALL CLOCK, SO THE WALL CLOCK IS DRIVEN.
        //
        // Ten seconds of simulation are stepped here at a fixed DT, which
        // looks deterministic and is not: these bodies breathe, spin, flicker
        // and blink off `performance.now()`, not off the sim clock. So how
        // much of a creature's animation the hundred samples actually catch
        // depended on how fast this loop happened to run — and under a full
        // suite sharing four cores, a hundred samples could land inside a
        // couple of real seconds and see one wingbeat. Measured on an
        // UNCHANGED build: zone B failed one run in three, and it was a
        // different creature each time (turret 3, blob 4, sage 3), which is
        // the signature of a sampling race rather than of missing art.
        //
        // The clock now advances one step per step, the way it would if the
        // game were being played, so the frames sampled are the frames the
        // player would see and the count is the same on every machine.
        //
        // ...AND THE DICE ARE SEEDED, for the other half of the same problem.
        // A creature's poses are chosen by its own state machine off
        // Math.random, so ten seconds of it is a different ten seconds every
        // run: the sage came back with 3 pictures, then 13, then 4 on one
        // unchanged build. Freezing the dice to a constant (what
        // tests/shopread.cjs does, correctly, to hold a PICTURE still) would
        // be wrong here — a creature that always rolls the same number never
        // changes state and the answer would be 1. So the stream is SEEDED
        // instead: still varied, still the creature's own behaviour, and the
        // same stream on every machine and every run. Seeded per kind, so two
        // creatures measured back to back do not walk the same numbers.
        const realNow = performance.now, realRand = Math.random;
        let clk = realNow.call(performance);
        performance.now = () => clk;
        let sd = 0; for (let i = 0; i < kind.length; i++) sd = (sd * 131 + kind.charCodeAt(i)) >>> 0;
        sd = (sd + 0x9e3779b9) >>> 0;
        Math.random = () => {   // mulberry32
          sd = (sd + 0x6d2b79f5) >>> 0;
          let x = sd;
          x = Math.imul(x ^ (x >>> 15), x | 1);
          x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
          return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
        };
        // and the creature is BUILT under the seeded dice, not before them: a
        // body's phase offsets are rolled in its own constructor, and a
        // measurement that seeds afterwards starts every run from a different
        // point in the animation it is about to count.
        boot(room); G.enemies = []; if (G.boss) G.boss.st = 'dorm';
        e = new Enemy(kind, ex, ey); G.enemies.push(e);
        try {
          for (let f = 0; f < 600; f++) {
            clk += DT * 1000;
            player.x = px0 + (f % 140 < 70 ? 0 : 56); player.y = py; player.iT = 99; player.vx = 0; player.vy = 0;
            update(DT);
            if (f % 6 === 0 && !e.dead) { const m = maskOf(e); if (m && !seen.some(s => iou(s, m) > 0.85)) seen.push(m); }
          }
        } finally { performance.now = realNow; Math.random = realRand; }
        return seen.length;
      };
      for (const kind of kinds) {
        const P = place[kind];
        // where its room puts it, and on the kingdom's open floor: the better of the two
        const a = await measure(kind, P.room, P.tx, P.ty);
        const b = await measure(kind, stage, 11, G.roomDef.h - 2 - (/flier|bat/.test(kind) ? 7 : 0));
        out.enemies[kind] = Math.max(a, b);
      }
      // ---- 3. the guardian
      if (bossRoom) {
        boot(bossRoom); const b = G.boss; const g = {};
        // a guardian is only ever freed by the forged blade (brNeedsBlade,
        // js/braid.js); the gates make sure she owns it before she can stand
        // here, so the save that stands here owns it — she still swings claws
        G.save.flags.crystal = 1;
        if (b) {
          b.st = 'stalk'; b.t = 9; b.dead = false; b.hp = b.hpMax;
          // her own claw is the only way a guardian is hurt: stand at it, swing
          const swing = () => {
            player.x = b.cx() - b.w / 2 - player.w - 4; player.y = b.y + b.h - player.h; player.vx = 0; player.face = 1; player.faceVis = 1; player.iT = 99;
            for (let i = 0; i < 40; i++) { if (i % 12 === 0) { keysP.KeyX = 1; keys.KeyX = 1; update(DT); keysP.KeyX = 0; keys.KeyX = 0; } else update(DT); b.st = b.dead ? b.st : 'stalk'; b.t = 9; b.x = b.x; }
          };
          swing();
          g.hurtT = b.hp < b.hpMax; g.hpAfter = b.hp;
          // Wrappers hide the underlying method's source. Exercise the timer
          // through the real update instead of searching a function string.
          b.stagT = 0.2; b.st = 'stalk'; b.t = 9;
          b.update(0.05);
          g.stagger = b.stagT > 0 && b.stagT < 0.2 && b.st === 'stalk';
          b.stagT = 0;
          g.daze = !!BSTAT[bossKind].dazeAt;
          b.hp = 1; swing();
          for (let i = 0; i < 20; i++) update(DT);
          g.rescuePrompt = G.state === 'PURIFY' && G.purification?.b === b && !b.dead && b.hp === 1;
          g.death = !!(b.dead || (b.deathAnimT || 0) > 0 || b.purified || b.deathFinale);
          const lair = (typeof GATE_ROOM !== 'undefined' && GATE_ROOM[bossRoom]) || null;
          const lairTo = lair && (Array.isArray(lair) ? lair : [lair]).map(d => d.to).find(t => t && t[0] === 'G');
          g.lair = lairTo && !!ROOMS[lairTo]; g.lairId = lairTo;
        } else g.missing = true;
        out.guardian = g;
        // ---- 5. a bench on the road before the guardian: BFS from the kingdom's entry
        const nbrs = (id) => { const o = []; const ex = ROOMS[id].exits || {}; for (const k in ex) { const v = ex[k]; o.push(typeof v === 'object' ? v.to : v); } for (const d of (typeof GATE_ROOM !== 'undefined' && GATE_ROOM[id] ? [].concat(GATE_ROOM[id]) : [])) if (d.to) o.push(d.to); return o.filter(x => ROOMS[x]); };
        const entry = ids.find(id => nbrs(id).some(n => kingdomOf(n) !== Z && !n.startsWith('G'))) || ids[0];
        const prev = { [entry]: null }; const q = [entry];
        while (q.length) { const id = q.shift(); if (id === bossRoom) break; for (const n of nbrs(id)) if (!(n in prev)) { prev[n] = id; q.push(n); } }
        const path = []; for (let id = bossRoom; id; id = prev[id]) path.unshift(id);
        out.road = path; out.entry = entry;
        out.benchOnRoad = path.some(id => benches.includes(id)) || benches.some(bch => nbrs(bch).includes(bossRoom));
      }
      // ---- 4. every NPC has a place
      for (const n of out.npcs) {
        const rd = ROOMS[n.room];
        const inside = Object.values(GATE_ROOM || {}).some(d => [].concat(d).some(x => x.to === n.room && x.style));
        const prop = typeof ROOM_PROPS !== 'undefined' && ROOM_PROPS[n.room] && ROOM_PROPS[n.room].length > 0;
        n.place = inside ? 'interior' : prop ? 'housing' : rd.cave ? 'cave' : null;
      }
      // ---- 6. every depth door draws — walked
      // THE DOORS THIS WORLD HAS (gateDoorsAll), not the raw GATE_ROOM table. Since 2026-11-25 (owner:
      // "the robot story leaves the Meadows through NULLFANG's door", commit 1abe395e) the robot story
      // stands GATE_STORY's Kingdom-2 ring in A4 where the meadow ring to GA1 stood, and adds its own
      // doors (the quarry's ring to GA1T, the gallery's hatch). Walking GATE_ROOM measured a door the
      // game does not draw there — withheld, the frame did not change (A4 > GA1 "0.3%") because the
      // door that IS there kept being drawn. A door is withheld now from the list the game draws from.
      const realDoorsAll = gateDoorsAll;
      for (const id of ids) {
        boot(id);
        const defs = typeof realDoorsAll === 'function' ? realDoorsAll(id).slice()
          : (typeof GATE_ROOM !== 'undefined' && GATE_ROOM[id]) ? [].concat(GATE_ROOM[id]) : [];
        for (let di = 0; di < defs.length; di++) {
          const def = defs[di];
          boot(id); G.enemies = []; if (G.boss) G.boss.st = 'dorm';
          // every door open, whatever the save says
          if (def.need) G.save.flags[def.need] = 1;
          // ...a lock too (a door a fight opens: measured open, not dimmed and rusted shut)
          if (def.lock) G.save.flags[def.lock] = 1;
          const wx = G.roomDef.w * TILE * def.at;
          player.x = wx - player.w / 2 - 140; player.y = (G.roomDef.h - 2) * TILE - player.h; player.vx = 0;
          // ...BUT NOT ON A HAZARD. C5's forge door stands past the pour hall's
          // spike strip, and 140 px short of it is ON the strip: thirty frames
          // there sent her back to lastSafe at the room's left edge, the door
          // left the frame, and the check read 0.0% for weeks — a harness
          // parking her on spikes and reporting the door absent. Step toward
          // the door until the footing is safe; the door column itself always is.
          while (typeof onSpike === 'function' && onSpike(player) && player.x < wx) player.x += TILE;
          player.lastSafe = { x: player.x, y: player.y };
          for (let i = 0; i < 30; i++) update(DT);
          // the plate this door would wear, if its family has one
          const dest = ROOMS[def.to];
          // (a guardian's network that is not rock — the sewer — is marked `grotto`, as the game reads it)
          const guard = dest && (dest.cave || dest.grotto) && !(G.roomDef.cave || G.roomDef.grotto) && def.to[0] === 'G' && !def.style;
          const integrated = def.gx != null && ROOM_VISTA[id] && !INTERIOR_FIT[ROOM_VISTA[id]] && (G.roomDef.cave || (dest && dest.cave));
          // A RING, wherever one stands (owner, 2026-11-15; ringGateFor in
          // js/game.js): the machine ring is the door's plate now, in front of
          // a painted opening as much as in a bare wall. The mouth and vista
          // families keep the job only where no ring does.
          const ring = typeof ringGateFor === 'function' ? ringGateFor(def) : null;
          const key = ring || (integrated ? ROOM_VISTA[id] : guard ? GATE_PLATE_BY_ZONE[G.roomDef.zone] : (dest && dest.cave && !def.style) ? MOUTH_PLATE_BY_ZONE[G.roomDef.zone] : null);
          // Meadow guardian doors use the cave-mouth fallback; named NPC
          // structures have their own plates. They need the same load barrier
          // as the other guardian plates before their visibility is measured.
          const waitKey = key || ((G.roomDef.cave || (dest && dest.cave))
            ? MOUTH_PLATE_BY_ZONE[G.roomDef.zone]
            : ({ booth: 'boothFront', oracle: 'oracleBooth', forge: 'forgeFront',
                carrel: 'carrelFront', hollow: 'hollowFront', kerf: 'kerfFront',
                culvert: 'culvertMouth', hatch: 'sewerHatch' })[def.style]);
          // WAIT FOR THE FULL TIER, NOT FOR THE FIRST PICTURE.
          //
          // mediaFetch(urgent) asks for TWO images: the quarter-scale stand-in
          // and the real sheet. MEDIA_IMG[key].naturalWidth goes truthy the
          // moment the SMALL one lands (MEDIA_LOW 2) while the full one is
          // still in flight — so the three shots below were taken across a
          // picture that could change for a reason that is not the door. The
          // full plate arriving between A and B inflates `drawn`; arriving
          // after C2 has nulled MEDIA_IMG[key] puts the plate straight back and
          // reports it as contributing nothing. That is why this one check read
          // 32% of its frame on one run and 0.1% on the next as soon as the
          // kingdom grew two more doors ahead of it in the loop.
          //
          // MEDIA_LOW 3 is set by the full sheet's own onload, so it means the
          // real image is in AND nothing is pending: the frame cannot move
          // under the measurement any more.
          if (waitKey && MEDIA_SRC.images[waitKey]) {
            mediaFetch(waitKey, true);
            const t0 = Date.now();
            while (Date.now() - t0 < 20000 && MEDIA_LOW[waitKey] !== 3) await new Promise(r => setTimeout(r, 50));
            if (MEDIA_LOW[waitKey] !== 3) throw new Error('Door plate did not load: ' + waitKey);
          }
          // Async loading can let the room's arrival dialogue open. Measure
          // the structure itself, not a dimmed frame under its story panel.
          G.dialog = null; G.state = 'PLAY'; G.toasts = []; G.zoneToast = null;
          // ...and not the black an arriving comic holds while its pages load
          // (js/panels.js panelsCovering: a story beat due in this room plays
          // over the crossing, before the room is shown)
          if (typeof PN !== 'undefined') { PN.arrival = false; PN.hold = 0; }
          const shot = () => {
            draw();
            const sx = Math.round(wx - camSX()), scale = cv.width / 960;
            const x0 = Math.max(0, Math.round((sx - 220) * scale));
            const x1 = Math.min(cv.width, Math.round((sx + 220) * scale));
            // getImageData uses physical buffer pixels, unlike draw's scaled
            // coordinates. At low quality a 960x540 crop samples empty space.
            return { d: c.getImageData(x0, 0, Math.max(1, x1 - x0), cv.height).data, x0, x1 };
          };
          const A = shot();
          gateDoorsAll = (rid) => realDoorsAll(rid).filter(d => !((rid == null ? G.roomId : rid) === id && d.to === def.to && d.at === def.at));
          let B; try { B = shot(); } finally { gateDoorsAll = realDoorsAll; }
          const diff = (P, Q) => { let n = 0, t = P.d.length / 4; for (let i = 0; i < P.d.length; i += 4) if (Math.abs(P.d[i] - Q.d[i]) + Math.abs(P.d[i + 1] - Q.d[i + 1]) + Math.abs(P.d[i + 2] - Q.d[i + 2]) > 24) n++; return n / t; };
          const door = { room: id, to: def.to, style: def.style || (guard ? 'gate' : dest && dest.cave ? 'mouth' : 'plain'), drawn: diff(A, B), key };
          if (key) {
            const im = MEDIA_IMG[key], sp = SCENE_PLATE[key];
            door.plateLoaded = !!(im && im.naturalWidth);
            MEDIA_IMG[key] = null; SCENE_PLATE[key] = null;
            // under the art probe the door draws NOTHING in the plate's place
            // rather than its procedural stand-in, so the difference is the
            // plate and not the plate against a look-alike (the deep gate's
            // dark rock plate against the dark rock cave mouth read as 3%)
            G.artProbe = 1;
            const C2 = shot(); G.artProbe = 0; MEDIA_IMG[key] = im; SCENE_PLATE[key] = sp;
            door.plate = diff(A, C2);
          }
          out.doors.push(door);
        }
      }
      // ---- 8. the music streams: every track of the slot is a file the build knows
      const slot = RECORDED_TRACKS[Z] || [];
      out.music = slot.map(([name]) => name + ':' + (window.MUS_FILES && window.MUS_FILES[name] ? 'yes' : 'NO'));
      return out;
    }, { Z });

    // 1. every room's declared art
    const missing = [];
    for (const id of r.rooms) {
      const keys = (RA.rooms[id] && RA.rooms[id].keys) || [];
      for (const k of keys) { const p = mediaSrc[k]; if (!p) missing.push(id + ':' + k + ' (no such key)'); else if (!fs.existsSync(p)) missing.push(id + ':' + k + ' (' + p + ' missing)'); }
    }
    check(Z + ': every room\'s declared art is a real file the manifest knows (' + r.rooms.length + ' rooms)', missing.length === 0, missing.slice(0, 4).join(', '));
    // 2. enemies
    const few = Object.entries(r.enemies).filter(([k, n]) => n < 4);
    check(Z + ': every enemy shows four different pictures alive', few.length === 0,
      Object.entries(r.enemies).map(([k, n]) => k + ' ' + n).join(', ') || 'no enemies placed');
    // 3. the guardian
    if (r.bossRoom) {
      const g = r.guardian;
      check(Z + ': the guardian ' + r.bossKind + ' stands in ' + r.bossRoom, !g.missing);
      check(Z + ': ...it can be hurt', !!g.hurtT, g.hurtErr);
      check(Z + ': ...it can be staggered', !!g.stagger);
      console.log('       ' + (g.daze ? 'daze: a hit-group opens it (dazeAt ' + '' + ')' : 'daze: none declared for this guardian'));
      check(Z + ': ...the final hit reaches its terminal rescue or defeat state', !!g.rescuePrompt || !!g.death);
      check(Z + ': ...and it has a lair', !!g.lair, g.lairId || 'no G' + Z + ' door on ' + r.bossRoom);
      check(Z + ': a bench stands on the road before it', !!r.benchOnRoad, 'road ' + (r.road || []).join('>') + '  benches ' + r.benches.join(','));
    } else check(Z + ': a guardian is placed', false, 'no boss room');
    // 4. NPCs
    // an NPC may stand outside their place (the trader at his camp); the place is theirs if ANY of their rooms is
    const byId = {};
    for (const n of r.npcs) { byId[n.id] = byId[n.id] || []; byId[n.id].push(n); }
    for (const id in byId) { const have = byId[id].find(n => n.place); check(Z + ': ' + id + ' has a place of their own', !!have, have ? have.room + ' (' + have.place + ')' : byId[id].map(n => n.room).join(',') + ' — nothing that is theirs'); }
    if (!r.npcs.length) check(Z + ': at least one NPC lives here', false);
    // 6. doors
    for (const d of r.doors) {
      check(Z + ': the ' + d.style + ' door ' + d.room + ' > ' + d.to + ' draws', d.drawn >= 0.015, (d.drawn * 100).toFixed(1) + '% of its frame');
      if (d.key) {
        if (!d.plateLoaded) check(Z + ': ...its plate ' + d.key + ' loads', false);
        // the plate must be a real share of what the door draws — a monument
        // parked at the room edge shows little of anything (§2ad), but a
        // declared plate that accounts for none of the door is §2ag again
        else check(Z + ': ...and wears its plate ' + d.key, d.plate >= Math.max(0.004, d.drawn * 0.25), (d.plate * 100).toFixed(1) + '% is the plate of ' + (d.drawn * 100).toFixed(1) + '% drawn');
      }
    }
    if (!r.doors.length) console.log('       no depth doors in this kingdom');
    // 7 + 8
    check(Z + ': the music streams from files the build knows', r.music.every(m => /:yes$/.test(m)), r.music.join(' '));
  }
  check('every one-shot sound in the game decays (tests/tails.cjs)', tailsOk, tailsOk ? '' : (tails.stdout || '').split('\n').filter(l => /FAIL/.test(l)).slice(0, 3).join(' | '));
  check('no page errors', errs.length === 0, errs.slice(0, 3).join(' | '));
  await browser.close();
  if (fails.length) { console.log('\nFAILED:\n' + fails.map(f => '  ' + f).join('\n')); process.exit(1); }
  console.log('\nOK — every kingdom holds its own rules, measured');
})();
