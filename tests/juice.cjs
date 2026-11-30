// JUICE — EVERY BLOW AND EVERY STEP SAYS WHAT IT MET (owner, 2026-11-30: "I need juice to be in the
// game for all kingdoms and enemies" — splashes, sounds and ripples, game-wide).
//
// The ledger rows that bind it: an enemy is HEARD over the score, on a phone, as a real animal or a
// real material — recorded, never oscillators, never the same hit twice; no light, rim, halo or ring
// round any body, no white-out; art from the generators, never faked by code (small debris and sparks
// are code, like addPart/metalBurst; the big impact and break pictures wait on docs/logbook/web/juicefx.md).
//
// This is an AUDIT first: it plays every enemy kind (EKIND, the wolves and cats the crawler and hopper
// become in their kingdoms, the yard winch) and every boss kind (BSTAT) in a room of its own kingdom,
// and her movement on every dry surface the rooms use, and PRINTS THE TABLE OF GAPS before it judges.
// Water is another harness's (tests/piranha.cjs and the water helper's own); it is not walked here.
//
// For each body:
//   flash   a blow lands a flash IN ITS MATERIAL (the body's own tint, filled inside its silhouette)
//   stag    a stagger or knockback you can see (thrown, kicked back, or a shudder of a bolted body)
//   stop    a heavy blow holds the frame (hit-stop)
//   bits    impact particles in its material (metal sparks, glass, ice chips, slag and embers, ichor,
//           chitin, wax, cloth)
//   hit     its OWN recorded hit — no other kind plays the same set of takes — at least 2 takes, never
//           the same take twice running, no oscillator, every file on disk, heard over the score
//   die     its OWN recorded death (or break, or binding: a story body is bound, not killed), the same
//           rules
//   break   a death/break effect: debris in its material, not a white flash
//   tell    a recorded sound on its main attack's wind-up
// For her, on each dry surface (grass, metal deck, rock, slag, ice and snow, the nest's flesh, silk,
// sand): her step, her landing and her dash each sound like THAT surface (a take no other surface
// plays), recorded, and each throws dust or debris of that surface.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
const ROOT = path.join(__dirname, '..');
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };

// every body, in a room of its own kingdom (the crawler and hopper are machines only outside the
// wolves' and cats' kingdoms: the Hum's road; inside them they ARE the wolves and the cats)
const ENEMIES = {
  crawler: ['F2', 'crawler'], hopper: ['F2', 'hopper'], wolf: ['A1', 'crawler'], cat: ['C2', 'crawler'],
  guard: ['A1', 'guard'], flier: ['B2', 'flier'], turret: ['B2', 'turret'], winch: ['A0', 'winch'],
  blob: ['C2', 'blob'], bat: ['CV1', 'bat'], surge: ['B2', 'surge'], kiln: ['C2', 'kiln'], rime: ['D2', 'rime'],
  snare: ['E2', 'snare'], sage: ['GA1D', 'sage'],
  worker: ['F2', 'worker'], lancer: ['F2', 'lancer'], grub: ['F2', 'grub'], nurse: ['F2', 'nurse'],
  dangler: ['F2', 'dangler'], spiderling: ['F2', 'spiderling'],
  jumper: ['FS1', 'jumper'], trapdoor: ['FS1', 'trapdoor'], orbweaver: ['FS2', 'orbweaver'], huntsman: ['FS1', 'huntsman'],
};
const BOSSES = { glitch: 'A4', brood: 'B4', atlas: 'C3', zero: 'D3', prism: 'X1', mother: 'E3', alpha: 'A10',
  horn: 'CV3', mirejaw: 'SW3', waxward: 'F3', widowloom: 'F5', venomspire: 'F7',
  chime: 'A9', carrier: 'B8', moth: 'C7', lattice: 'D6', lens: 'E6' };
// her surfaces, each in a room that IS that surface (the deck is the metal city's floor)
const SURFACES = { grass: 'A1', metal: 'B2', rock: 'CV1', slag: 'C2', ice: 'D2', org: 'E2', silk: 'FS1', sand: 'F7' };
// a wind-up's sound: the shared tell family, a guardian's own tell, and the cues the kinds' own
// wind-ups play (each is a warning the kind gives before its strike, not its strike)
// a kind with no strike of its own has no wind-up to hear (said, not hidden)
const NO_STRIKE = { nurse: 'never strikes her: it mends a sister, and its mend is heard (hum_mend)' };
const TELL_CUES = /^(tell|tellmid|tellbig|tell_.*|wolf_snarl|hum_peel|hum_aim|hum_rear|hum_coil|hum_pluck|hum_lid|juice_tell_.*|lumen|vent|castice|snarecast|shard|patch|lob)$/;
// what plays as a body falls that is not ITS fall: the reward, her growth, the purification's chime,
// scrap picked up — and the volatile trait's 'blast' (audio.js, a synth explosion held by
// tests/cuefamily.cjs's LANDED family; reported, not counted: it is a trait's blast, not a body's voice)
const NOT_FALL = '^(win|winSting|powerUp|heal|chargeReady|evoSting|purr|pick|phit|ui|ok|blast)$';

(async () => {
  console.log('── juice — every blow, fall and step says what it met');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => { try { localStorage.setItem('cb_intro_seen', '1'); } catch (e) {} });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const R = await page.evaluate(async ({ ENEMIES, BOSSES, SURFACES, TELL_SRC, NOT_FALL }) => {
    const TELL = new RegExp(TELL_SRC), NOTF = new RegExp(NOT_FALL);
    window.requestAnimationFrame = () => 0;
    const fresh = () => {
      const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; sv.weaponMode = 'single';
      Object.assign(sv.flags, { tut: 1, woke: 1, heal: 1, nfMeet: 1, crystal: 1, ratchetRepaired: 1, 'on_A0B|ratchet': 1, gateOpened: 1 });
      Object.assign(sv.abil, { dash: 1, djump: 1 });
      return sv;
    };
    startGame(fresh()); audioOn(); MUTED = false;
    for (const k in MEDIA_SRC.audio) mediaAudio(k);
    for (let n = 0; n < 200 && Object.keys(MEDIA_SRC.audio).some(k => !MBUF[k] && !(MBUF_PEND[k] === 'failed')); n++) await new Promise(r => setTimeout(r, 100));
    const unloaded = Object.keys(MEDIA_SRC.audio).filter(k => !MBUF[k]);
    // ---- the listeners: what sfx() is asked for, what recordings play, and any synth ----
    let log = null;
    const osc0 = BaseAudioContext.prototype.createOscillator;
    BaseAudioContext.prototype.createOscillator = function () { if (log) log.osc++; return osc0.apply(this, arguments); };
    const nb0 = window.noiseBuf; window.noiseBuf = function () { if (log) log.osc++; return nb0.apply(this, arguments); };
    const PB = window.playBuf;
    window.playBuf = function (k) { if (log) { log.rec.push(k); if (!MBUF[k]) log.miss.push(k); } return PB.apply(this, arguments); };
    const SFX = window.sfx;
    window.sfx = function (n) { if (log) log.cues.push(n); return SFX.apply(this, arguments); };
    const listen = (fn) => { const L = { cues: [], rec: [], miss: [], osc: 0 }; const was = log; log = L; try { fn(); } finally { log = was; } return L; };
    // the takes a cue plays: asked twenty times, every recording it reached
    const takesOf = (cue) => { const S = new Set(); let osc = 0, seq = []; for (let i = 0; i < 24; i++) { const L = listen(() => SFX(cue)); L.rec.forEach(k => S.add(k)); osc += L.osc; seq.push(L.rec.join('+')); }
      const rep = seq.filter((k, i) => i && k && k === seq[i - 1]).length; return { takes: [...S].sort(), osc, rep }; };
    const clean = () => { G.dialog = G.cut = G.panels = G.meet = G.wake = G.tut = G.bossEntry = null; G.state = 'PLAY'; G.hitStop = 0; };
    const room = (id) => { startGame(fresh()); MUTED = false; loadRoom(id); clean(); for (let i = 0; i < 30; i++) { player.iT = 9; update(1 / 60); clean(); } };
    // (the juice's own pieces live in their own list, js/engine.js partsFx: both are what she sees)
    const AP = () => parts.concat(typeof partsFx !== 'undefined' ? partsFx : []), CLRP = () => { parts.length = 0; if (typeof partsFx !== 'undefined') partsFx.length = 0; };
    const partSig = (P) => P.map(p => (p.mat || p.surf || '') + '|' + p.color);
    const matOf = (e) => typeof juiceMatOf === 'function' ? juiceMatOf(e) : null;
    const flashOf = (e) => typeof juiceFlashCol === 'function' ? juiceFlashCol(e) : '#ffffff';
    const units = [];
    // ===== THE ENEMIES =====
    for (const key in ENEMIES) {
      const [rid, kind] = ENEMIES[key];
      const u = { key, kind, room: rid, side: 'enemy' };
      try {
        room(rid); G.enemies = []; G.boss = null;
        const gy = player.y + player.h, px = player.x + 200;
        let e;
        if (kind === 'winch') e = new YardWinch(px, gy - EKIND.turret.h);
        else e = new Enemy(kind, px, gy - EKIND[kind].h - (e ? 0 : 0));
        if (kind !== 'winch') { e.y = gy - e.h; }
        e.actorRole = e.actorRole || STORY_ACTOR_ROLES[kind]; e.storyKey = rid + ':juice:' + kind;
        if (kind === 'turret' && typeof mountTurret === 'function') mountTurret(e);
        G.enemies.push(e);
        u.mat = matOf(e); u.isWolf = typeof isWolf === 'function' && isWolf(e); u.isCat = typeof isCheetah === 'function' && isCheetah(e);
        // --- the blow ---
        const hb = typeof hurtBoxOf === 'function' ? hurtBoxOf(e) : e;
        const hx = hb.x + hb.w / 2, hy = hb.y + hb.h / 2;
        CLRP(); e.hp = 9999; e.hpMax = 9999;
        const now0 = performance.now(); const x0 = e.x;
        const L = listen(() => { const d = dealDmg(e, 6, null, hx, hy, true, 'slash'); u.dealt = d; attackKnock(e, 'slash', 1, 0); SFX(foeHitSound(e, false)); });
        u.flash = (e.impactUntil || 0) > now0; u.flashCol = flashOf(e);
        const P = AP(); u.bits = P.filter(p => p.metal).length; u.bitMats = [...new Set(P.filter(p => p.metal).map(p => p.mat || 'plain'))];
        for (let i = 0; i < 8; i++) { try { e.update(1 / 60); } catch (er) {} }
        u.moved = Math.abs(e.x - x0); u.kb = (e.kbT || 0) > 0 || u.moved > 2; u.jolt = (e.juiceJolt || 0) > 0 || (e.juiceJoltT || 0) > 0;
        u.hitCue = foeHitSound(e, false);
        const T = takesOf(u.hitCue); u.hitTakes = T.takes; u.hitOsc = T.osc; u.hitRep = T.rep;
        G.hitStop = 0; attackFreeze('finisher', false); u.stop = G.hitStop;
        // --- the fall (a story body is BOUND, not killed: that is its fall) ---
        e.hp = 0; CLRP();
        const D = listen(() => { try { e.die(1, -0.3); } catch (er) { u.dieErr = String(er); } });
        u.dieCues = D.cues.filter(c => !NOTF.test(c)); u.dieRec = D.rec; u.blast = D.cues.includes('blast');
        const DP = AP(); u.breakN = DP.length; u.breakMat = DP.filter(p => p.mat && p.mat === u.mat).length;
        u.breakWhite = DP.filter(p => /^#f{6}$/i.test(p.color)).length;
        const dieTakes = new Set(); u.dieOsc = 0; for (const c of u.dieCues) { const t = takesOf(c); t.takes.forEach(k => dieTakes.add(k)); u.dieOsc += t.osc; } u.dieTakes = [...dieTakes].sort();
        // --- the wind-up: ten seconds beside her, every cue it gives. Played where the game puts it (a
        // room of its kingdom that holds one), she stands a lunge away (under it, for what hangs from
        // the roof); a kind no room places is set down on open ground beside her ---
        const want = kind === 'winch' ? 'turret' : kind;
        const has = (id) => ROOMS[id] && (ROOMS[id].ents || []).some(d => d[0] === want);
        const z0 = ROOMS[rid] && ROOMS[rid].zone;
        const rid2 = has(rid) ? rid : (Object.keys(ROOMS).filter(has).find(id => ROOMS[id].zone === z0) || rid);
        room(rid2); G.boss = null;
        let e2 = G.enemies.find(x => x.kind === want && !x.dead && !x.disabled && !x.calm && juiceKey(x) === key && (kind !== 'winch') === !(x instanceof YardWinch));
        if (e2) {
          const roof = ['dangler', 'huntsman', 'turret', 'bat', 'flier'].includes(kind) && e2.y < player.y - 60;
          const off = roof ? 30 : 150, side = (e2.x + e2.w / 2 < G.roomDef.w * TILE / 2) ? 1 : -1;
          player.x = e2.x + e2.w / 2 + side * off - player.w / 2; player.vx = player.vy = 0;
          player.y = roof ? e2.y + e2.h + 20 : e2.y + e2.h - player.h - 4;
          for (let i = 0; i < 40 && !player.on; i++) { player.iT = 9; clean(); const ex = e2.x, ey = e2.y; update(1 / 60); e2.x = ex; e2.y = ey; }
        } else {
          let dx0 = 170;
          for (const dx of [170, -170, 220, -220, 130, -130, 260, -260]) {
            const tx = Math.floor((player.x + dx) / TILE), ty = Math.floor((player.y + player.h + 4) / TILE);
            if (solidAt(tx, ty) && !solidAt(tx, ty - 1) && !solidAt(tx, ty - 2) && tileAt(tx, ty) !== '^') { dx0 = dx; break; }
          }
          e2 = kind === 'winch' ? new YardWinch(player.x + dx0, player.y + player.h - EKIND.turret.h) : new Enemy(kind, player.x + dx0, 0);
          if (kind !== 'winch') e2.y = player.y + player.h - e2.h;
          if (kind === 'turret' && typeof mountTurret === 'function') mountTurret(e2);
          e2.actorRole = STORY_ACTOR_ROLES[kind] || e2.actorRole;
          if (['dangler', 'huntsman'].includes(kind)) { e2.x = player.x; e2.y = player.y - 150; }
        }
        G.enemies = [e2]; u.tellRoom = rid2;
        // up to twenty seconds; every two without a wind-up she is put where it would strike: in front of
        // it at its own level, or under it if it hangs or flies
        // (the dice pinned, so a run is the same run every time: a seeded sequence, not a constant)
        let hsd = 11; const r0 = Math.random; Math.random = () => ((hsd = Math.imul(hsd ^ (hsd >>> 15), 2246822519) + 0x9e3779b9 >>> 0) % 100000) / 100000;
        let W; try { W = listen(() => { for (let f = 0; f < 2400; f++) {
          if (log.cues.some(c => TELL.test(c))) break;
          if (f % 120 === 0) (u.trace = u.trace || []).push([Math.round(e2.x - player.x), Math.round(e2.y + e2.h - player.y - player.h), e2.aware, e2.dead ? 'D' : e2.disabled ? 'B' : '', e2.hs || '', +(juiceWind(e2)).toFixed(2), player.on, player.face]);
          if (f && f % 120 === 0 && !e2.dead && !e2.disabled) {
            const air = ['dangler', 'huntsman', 'bat', 'flier', 'worker', 'lancer', 'nurse'].includes(kind);
            const ddx = player.x + player.w / 2 - (e2.x + e2.w / 2), ddy = player.y + player.h - (e2.y + e2.h);
            // (a walker can only come for her over ground it would walk: never across molten iron or a
            // spike bed it holds at the edge of — js/entities.js groundAhead — nor through a wall. Stood on
            // the far side of one, a body that would come is measured as one that never winds up.)
            const reach = (fx) => { const bx = { x: e2.x, y: e2.y, w: e2.w, h: e2.h }, dir = Math.sign(fx - (e2.x + e2.w / 2)) || 1;
              for (let n = 0; n < 40 && Math.abs(bx.x + bx.w / 2 - fx) > bx.w / 2 + 4; n++) {
                if (!groundAhead(bx, dir)) return false;
                const ftx = Math.floor((dir > 0 ? bx.x + bx.w + 3 : bx.x - 3) / TILE), fty = Math.floor((bx.y + bx.h - 6) / TILE);
                if (solidAt(ftx, fty) && solidAt(ftx, fty - 1)) return false;
                bx.x += dir * TILE / 2;
              }
              return true; };
            if (air ? Math.abs(ddx) > 60 : (Math.abs(ddx) > 200 || Math.abs(ddy) > 40 || !reach(player.x + player.w / 2))) {
              // the nearest ground at its own level, in front of it first, then behind, nearer each time
              const fwd = e2.dir || e2.faceTo || 1, feet = e2.y + e2.h; let put = null;
              if (air) put = e2.x + e2.w / 2 + 12;
              else for (const d of [150 * fwd, -150 * fwd, 110 * fwd, -110 * fwd, 80 * fwd, -80 * fwd, 60 * fwd]) {
                const fx = e2.x + e2.w / 2 + d, tx = Math.floor(fx / TILE), ty = Math.floor((feet + 4) / TILE);
                if (!solidAt(tx, ty - 1) && !solidAt(tx, ty - 2) && !solidAt(tx, ty - 3) && reach(fx)) { put = fx; break; }   // (room for her, on ground it can cross to her)
              }
              if (put != null) { player.x = put - player.w / 2; if (!air) player.y = feet - player.h - 4; player.vx = player.vy = 0; }
            }
          }
          // (every two seconds she turns: a cat freezes while she looks at it and comes when she looks away)
          const toIt = (e2.x + e2.w / 2 > player.x + player.w / 2) ? 1 : -1; player.face = (Math.floor(f / 120) % 2) ? -toIt : toIt;
          player.iT = 9; player.cores = Math.max(player.cores, 3); player.dead = false; clean(); for (const k in keys) keys[k] = 0; try { update(1 / 60); } catch (er) {} } }); } finally { Math.random = r0; }
        const tells = [...new Set(W.cues.filter(c => TELL.test(c)))];
        u.tells = tells; u.tellRec = tells.filter(c => { const t = takesOf(c); return t.takes.length > 0 && t.osc === 0; });
      } catch (er) { u.err = String(er && er.stack || er).slice(0, 300); }
      units.push(u);
    }
    // ===== THE BOSSES =====
    for (const kind in BOSSES) {
      const u = { key: kind, kind, room: BOSSES[kind], side: 'boss' };
      try {
        room(BOSSES[kind]);
        let b = G.boss;
        if (!b || b.kind !== kind) { b = new Boss(kind, player.x + 260, player.y + player.h - BSTAT[kind].h); G.boss = b; }
        u.mat = matOf(b);
        const now0 = performance.now(); CLRP(); b._kickV = 0;
        const hx = b.x + b.w / 2, hy = b.y + b.h / 2;
        listen(() => combatImpact(b, hx, hy, 'slash'));
        u.flash = (b.impactUntil || 0) > now0; u.flashCol = flashOf(b);
        const P = AP(); u.bits = P.filter(p => p.metal).length; u.bitMats = [...new Set(P.filter(p => p.metal).map(p => p.mat || 'plain'))];
        u.kb = !!b._kickV; u.jolt = (b.juiceJolt || 0) > 0 || (b.juiceJoltT || 0) > 0;
        u.hitCue = foeHitSound(b, true);
        const T = takesOf(u.hitCue); u.hitTakes = T.takes; u.hitOsc = T.osc; u.hitRep = T.rep;
        G.hitStop = 0; attackFreeze('finisher', true); u.stop = G.hitStop;
        const tc = b.tellCue(); const TT = takesOf(tc); u.tells = [tc]; u.tellRec = TT.takes.length && !TT.osc ? [tc] : [];
        CLRP(); b.hp = 0;
        const D = listen(() => { try { b.die(); } catch (er) { u.dieErr = String(er).slice(0, 200); } });
        u.dieCues = D.cues.filter(c => !NOTF.test(c)); u.dieRec = D.rec; u.blast = D.cues.includes('blast');
        const DP = AP(); u.breakN = DP.length; u.breakMat = DP.filter(p => p.mat && p.mat === u.mat).length;
        u.breakWhite = DP.filter(p => /^#f{6}$/i.test(p.color)).length;
        const dieTakes = new Set(); u.dieOsc = 0; for (const c of u.dieCues) { const t = takesOf(c); t.takes.forEach(k => dieTakes.add(k)); u.dieOsc += t.osc; } u.dieTakes = [...dieTakes].sort();
      } catch (er) { u.err = String(er && er.stack || er).slice(0, 300); }
      units.push(u);
    }
    // ===== HER, ON EVERY DRY SURFACE =====
    const surf = [];
    for (const s in SURFACES) {
      const o = { surf: s, room: SURFACES[s] };
      try {
        room(SURFACES[s]); G.enemies = []; G.boss = null; G.projs = [];   // (her feet alone: no fight in the room)
        // ...on the room's own ground, not a deck: the widest flat run of ground tiles near the middle
        { const W0 = G.roomDef.w, H0 = G.roomDef.h, top = (tx) => { for (let ty = H0 - 1; ty > 3; ty--) if (solidAt(tx, ty) && !solidAt(tx, ty - 1) && !solidAt(tx, ty - 2) && !solidAt(tx, ty - 3)) return ty; return -1; };
          let best = null;
          for (let tx = 3; tx < W0 - 3; tx++) { const t0 = top(tx); if (t0 < 0 || tileAt(tx, t0) === '=') continue; let n = 0; while (tx + n < W0 - 3 && top(tx + n) === t0 && tileAt(tx + n, t0) !== '=') n++; if (!best || n > best.n) best = { tx, ty: t0, n }; }
          if (best) { player.x = (best.tx + best.n / 2) * TILE - player.w / 2; player.y = best.ty * TILE - player.h - 2; player.vx = player.vy = 0; } }
        for (let i = 0; i < 40 && !player.on; i++) { player.iT = 9; update(1 / 60); clean(); }
        const dustSeen = new Set(), seeDust = () => { for (const p of AP()) if (p.surf) dustSeen.add((p.surf || '') + '|' + p.color); };
        o.juiceSurf = typeof juiceSurface === 'function' ? juiceSurface(player) : null;
        // walk
        CLRP();
        // (toward the middle of the room and back: never out through a door, which clears the room)
        const inK = player.x < G.roomDef.w * TILE / 2 ? 'ArrowRight' : 'ArrowLeft', outK = inK === 'ArrowRight' ? 'ArrowLeft' : 'ArrowRight';
        const Wk = listen(() => { for (let f = 0; f < 90; f++) { player.iT = 9; clean(); for (const k in keys) keys[k] = 0; keys[f < 50 ? inK : outK] = 1; update(1 / 60); seeDust(); } keys.ArrowRight = keys.ArrowLeft = 0; });
        o.stepCues = [...new Set(Wk.cues)].filter(c => /^step/.test(c));
        const stepT = new Set(); o.stepOsc = 0; for (const c of o.stepCues) { const t = takesOf(c); t.takes.forEach(k => stepT.add(k)); o.stepOsc += t.osc; }
        o.step = [...stepT].sort(); o.stepDust = [...dustSeen];
        for (let i = 0; i < 30; i++) { player.iT = 9; clean(); update(1 / 60); }
        // land: lifted and dropped
        CLRP();
        player.y -= 220; player.vy = 900; player.on = false;
        const Ld = listen(() => { for (let f = 0; f < 60; f++) { player.iT = 9; clean(); for (const k in keys) keys[k] = 0; update(1 / 60); if (player.on && f > 2) break; } });
        o.land = [...new Set(Ld.rec)].sort(); o.landOsc = Ld.osc; o.landDust = partSig(AP());
        o.landSurf = AP().filter(p => p.surf).length;
        for (let i = 0; i < 30; i++) { player.iT = 9; clean(); update(1 / 60); }
        // dash, from the ground
        CLRP(); player.dashCD = 0;
        const dK = player.x < G.roomDef.w * TILE / 2 ? 'ArrowRight' : 'ArrowLeft';
        const Ds = listen(() => { for (const k in keysP) keysP[k] = 0; for (const k in keys) keys[k] = 0; keys[dK] = 1; keysP.KeyC = 1; player.iT = 9; clean(); update(1 / 60); for (const k in keysP) keysP[k] = 0; keys[dK] = 0; for (let f = 0; f < 10; f++) { clean(); update(1 / 60); } });
        o.dash = [...new Set(Ds.rec)].sort(); o.dashOsc = Ds.osc; o.dashDust = partSig(AP().filter(p => p.surf));
      } catch (er) { o.err = String(er && er.stack || er).slice(0, 300); }
      surf.push(o);
    }
    // ===== HOW LOUD: every hit and fall, rendered offline through the real sfx() =====
    window.playBuf = PB; window.sfx = SFX;
    const lv = {};
    const cues = new Set(); for (const u of units) { if (u.hitCue) cues.add(u.hitCue); for (const c of (u.dieCues || [])) if (!/^(win|winSting|ui|ok|phit|pick)$/.test(c)) cues.add(c); }
    const real = AC;
    for (const n of cues) {
      let loud = 0, hi = 0, pk = 0;
      for (let rep = 0; rep < 3; rep++) {
        const off = new OfflineAudioContext(1, 44100 * 2, 44100); AC = off; MUS_DIP_UNTIL = 0;
        try { SFX(n); } catch (er) {}
        const d = (await off.startRendering()).getChannelData(0), a = Math.exp(-2 * Math.PI * 400 / 44100), Wn = 4410; let lp = 0;
        for (let s0 = 0; s0 + Wn <= d.length; s0 += Wn) { let x = 0, y = 0; for (let i = s0; i < s0 + Wn; i++) { const v = d[i]; lp = a * lp + (1 - a) * v; const h = v - lp; x += v * v; y += h * h; if (Math.abs(v) > pk) pk = Math.abs(v); } loud = Math.max(loud, Math.sqrt(x / Wn)); hi = Math.max(hi, Math.sqrt(y / Wn)); }
      }
      lv[n] = { loud: +loud.toFixed(3), hi: +hi.toFixed(3), peak: +pk.toFixed(3) };
    }
    AC = real;
    const files = {}; for (const k in MEDIA_SRC.audio) files[k] = MEDIA_SRC.audio[k];
    return { units, surf, lv, files, unloaded };
  }, { ENEMIES, BOSSES, SURFACES, TELL_SRC: TELL_CUES.source, NOT_FALL });

  // ======================= THE TABLE OF GAPS =======================
  const U = R.units, L = R.lv;
  const sig = (a) => (a || []).join(',');
  const hitOwner = {}, dieOwner = {};
  for (const u of U) { (hitOwner[sig(u.hitTakes)] = hitOwner[sig(u.hitTakes)] || []).push(u.key); (dieOwner[sig(u.dieTakes)] = dieOwner[sig(u.dieTakes)] || []).push(u.key); }
  const onDisk = (k) => R.files[k] && fs.existsSync(path.join(ROOT, R.files[k]));
  const HER_HIT = 0.07;
  const gaps = {};
  for (const u of U) {
    const g = [];
    if (u.err) g.push('ERROR ' + u.err);
    if (!u.flash) g.push('flash: none');
    else if (!u.mat) g.push('flash: white for every body (no material)');
    if (!(u.kb || u.jolt)) g.push('stagger: none');
    if (!(u.stop > 0)) g.push('hit-stop: none');
    if (!u.mat) g.push('bits: no material');
    else if (!u.bitMats || !u.bitMats.includes(u.mat)) g.push('bits: not ' + u.mat + ' (' + (u.bitMats || []).join('/') + ')');
    if (!u.hitTakes || u.hitTakes.length < 2) g.push('hit: ' + ((u.hitTakes || []).length) + ' take(s)');
    else if (hitOwner[sig(u.hitTakes)].length > 1) g.push('hit: shared with ' + hitOwner[sig(u.hitTakes)].filter(k => k !== u.key).join('/'));
    if (u.hitOsc) g.push('hit: oscillator');
    if (u.hitRep) g.push('hit: same take twice running');
    if ((u.hitTakes || []).some(k => !onDisk(k))) g.push('hit: file missing');
    if (u.hitCue && L[u.hitCue] && (L[u.hitCue].loud < HER_HIT * 0.85 || L[u.hitCue].hi < 0.03)) g.push('hit: quiet ' + L[u.hitCue].loud + '/' + L[u.hitCue].hi);
    if (!u.dieTakes || !u.dieTakes.length) g.push('die: silent');
    else if (u.dieTakes.length < 2) g.push('die: 1 take');
    else if (dieOwner[sig(u.dieTakes)].length > 1) g.push('die: shared with ' + dieOwner[sig(u.dieTakes)].filter(k => k !== u.key).join('/'));
    if (u.dieOsc) g.push('die: oscillator');
    if ((u.dieTakes || []).some(k => !onDisk(k))) g.push('die: file missing');
    const dq = (u.dieCues || []).filter(c => L[c] && L[c].loud < HER_HIT * 0.85 && /^juice_die_/.test(c)); if (dq.length) g.push('die: quiet ' + dq.map(c => L[c].loud).join(','));
    if (!u.mat || !(u.breakMat >= 6)) g.push('break: ' + (u.breakN ? u.breakN + ' bits, ' + (u.breakMat || 0) + ' in material' : 'nothing'));
    if (u.breakN && u.breakWhite > u.breakN * 0.3) g.push('break: white flash');
    if (!NO_STRIKE[u.key] && (!u.tellRec || !u.tellRec.length)) g.push('tell: ' + ((u.tells || []).length ? 'not recorded (' + u.tells.join(',') + ')' : 'none heard'));
    gaps[u.key] = g;
  }
  // her surfaces: a take, a dust no other surface has
  const S = R.surf, sgaps = {};
  const own = (field) => { const m = {}; for (const o of S) for (const k of (o[field] || [])) (m[k] = m[k] || new Set()).add(o.surf); return m; };
  const stepOwn = own('step'), landOwn = own('land'), dashOwn = own('dash');
  const dustKey = (a) => [...new Set(a || [])].sort().join(';');
  const dustOwn = (field) => { const m = {}; for (const o of S) { const k = dustKey(o[field]); (m[k] = m[k] || []).push(o.surf); } return m; };
  const sd = dustOwn('stepDust'), ld = dustOwn('landDust'), dd = dustOwn('dashDust');
  for (const o of S) {
    const g = [];
    if (o.err) g.push('ERROR ' + o.err);
    const mine = (arr, owners) => (arr || []).filter(k => owners[k] && owners[k].size === 1);
    if (!o.step || !o.step.length) g.push('step: silent'); else if (!mine(o.step, stepOwn).length) g.push('step: ' + o.step.join('/') + ' (not its own)');
    if (o.stepOsc) g.push('step: oscillator');
    if (!o.land || !o.land.length) g.push('land: silent'); else if (!mine(o.land, landOwn).length) g.push('land: ' + o.land.join('/') + ' (same everywhere)');
    if (!o.dash || !o.dash.length) g.push('dash: silent'); else if (!mine(o.dash, dashOwn).length) g.push('dash: ' + o.dash.join('/') + ' (same everywhere)');
    if (!o.stepDust || !o.stepDust.length) g.push('step dust: none'); else if (sd[dustKey(o.stepDust)].length > 1) g.push('step dust: not its own');
    if (!o.landSurf) g.push('land dust: ' + (o.landDust && o.landDust.length ? 'grey, the same everywhere' : 'none'));
    else if (ld[dustKey(o.landDust)].length > 1) g.push('land dust: not its own');
    if (!o.dashDust || !o.dashDust.length) g.push('dash dust: none'); else if (dd[dustKey(o.dashDust)].length > 1) g.push('dash dust: not its own');
    sgaps[o.surf] = g;
  }
  console.log('\nTHE TABLE OF GAPS (' + U.length + ' bodies, ' + S.length + ' surfaces)');
  console.log('  ' + 'body'.padEnd(12) + 'room'.padEnd(6) + 'material'.padEnd(9) + 'gaps');
  for (const u of U) console.log('  ' + (u.key + (u.side === 'boss' ? '*' : '')).padEnd(12) + u.room.padEnd(6) + String(u.mat || '-').padEnd(9) + (gaps[u.key].length ? gaps[u.key].join(' · ') : '—'));
  console.log('  her, by surface:');
  for (const o of S) console.log('  ' + o.surf.padEnd(12) + o.room.padEnd(6) + String(o.juiceSurf || '-').padEnd(9) + (sgaps[o.surf].length ? sgaps[o.surf].join(' · ') : '—'));
  const nGap = Object.values(gaps).reduce((a, g) => a + g.length, 0) + Object.values(sgaps).reduce((a, g) => a + g.length, 0);
  for (const k in NO_STRIKE) console.log('  (' + k + ': no wind-up asked — ' + NO_STRIKE[k] + ')');
  console.log('  ' + nGap + ' gap(s); * = a boss\n');
  if (process.env.JUICE_DUMP) fs.writeFileSync(process.env.JUICE_DUMP, JSON.stringify(R, null, 1));

  // ======================= THE VERDICT =======================
  const col = (name) => U.filter(u => gaps[u.key].some(g => g.startsWith(name)));
  for (const [n, label] of [['flash', 'A  every body flashes in its own material when struck'], ['stagger', 'B  every body staggers or is thrown'],
    ['hit-stop', 'C  a heavy blow holds the frame'], ['bits', 'D  impact particles in its material'], ['hit', 'E  its own recorded hit, 2+ takes, varied, heard'],
    ['die', 'F  its own recorded fall (death, break or binding), 2+ takes'], ['break', 'G  a break effect in its material, not a white flash'],
    ['tell', 'H  a recorded sound on its wind-up'], ['ERROR', 'I  every body could be played']]) {
    const f = col(n); check(label, f.length === 0, f.length ? f.map(u => u.key + ': ' + gaps[u.key].filter(g => g.startsWith(n)).join(' / ')).join(' | ') : U.length + ' bodies');
  }
  const sf = (n) => S.filter(o => sgaps[o.surf].some(g => g.startsWith(n)));
  for (const [n, label] of [['step:', 'J  her step is the surface\'s own recording'], ['land:', 'K  her landing is the surface\'s own'], ['dash:', 'L  her dash scuffs the surface\'s own'],
    ['step dust', 'M  her steps kick up that surface'], ['land dust', 'N  her landing throws that surface'], ['dash dust', 'O  her dash throws that surface']]) {
    const f = sf(n); check(label, f.length === 0, f.length ? f.map(o => o.surf + ': ' + sgaps[o.surf].filter(g => g.startsWith(n)).join(' / ')).join(' | ') : S.length + ' surfaces');
  }
  const clip = Object.keys(L).filter(n => L[n].peak >= 0.98);
  check('P  nothing clips', clip.length === 0, clip.map(n => n + ' ' + L[n].peak).join(' '));
  check('Q  no page errors', errs.length === 0, errs.slice(0, 3));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — every body and every surface answers in its own material');
})().catch(e => { console.error(e); process.exit(1); });
