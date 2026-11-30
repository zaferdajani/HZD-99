// THE PIRANHAS' WATER — Kingdom 2's water chapter (owner, 2026-11-30: "there
// should be a watery challenge or passage or chapter in the kingdom that has
// piranha, fish inside water, so if you fall down, you get hit").
//
// Holds what he asked for and the ledger's rows it touches:
//   A  THE CHAPTER IS ON THE ROAD: the reedbank -> the drowned canal (SW6) ->
//      the culvert run (SW7) -> the weir head (SW8) -> MIREJAW's wallow (SW3),
//      the wallow reached only through it, the arrow leading each step, a pod
//      before the crocodile; the fish live in the canal and the Outfall, NONE
//      in MIREJAW's water (his fight stays his)
//   B  FALLING IN HURTS BY BITES OVER TIME: the school swarms her, a core a
//      bite, paced (never all at once), the first a beat after she goes in;
//      and the water is never a pit: if she stays, it gives her back to a bank
//   C  ...AND SHE CAN GET OUT: in the water a jump takes her out onto a float
//   D  A LOW JUMP DRAWS A LEAP, WITH A READABLE TELL: the fin breaks the
//      surface first (and is heard: pir_fin) for at least 0.4 s, then the
//      leap; she can strike the fish in the air and it breaks
//   E  A HIGH JUMP IS SAFE: full jumps over the same water draw no leap and
//      cost nothing
//   F  PIRANHAS NEVER LEAVE THE WATER: every fish, every frame of every run
//      above, is under its own water's line over a water column, except in a
//      leap — and every leap starts and ends in its own water
//   G  the Outfall: off Bilge's raft the school bites, and the water gives her
//      back on the dock side
//   H  HEARD AS RECORDINGS: every cue is a take on disk (FIGHT_VOICE), never
//      an oscillator
//   I  no page errors
//
//   node tests/piranha.cjs      (needs the repo served on :8220)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const fails = [];
  const check = (name, ok, info) => { console.log('  ' + (ok ? 'ok   ' : 'FAIL ') + name + (info == null ? '' : '  ' + info)); if (!ok) fails.push(name); };
  const errors = [];
  const p = await b.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  p.on('pageerror', e => errors.push(String(e)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => typeof startGame === 'function' && typeof pirStep === 'function', { timeout: 30000 });
  console.log('── piranha — the drowned canal on the road, the school, the fin and the leap, the bite in the water');
  const R = await p.evaluate(async () => {
    const out = {};
    const FLAGS = { tut: 1, woke: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1, heal: 1, nfMeet: 1, crystal: 1, bossGlitch: 1, ch2Climb: 1, bossCarrier: 1, smithAsked: 1, ferryPaid: 1, bilgeMet: 1, sageTame_GA1D: 1, bossChime: 1, bossHorn: 1, gateOpened: 1, k2Road: 1, mapSeen: 1, pirIn: 1, pirFins: 1 };
    const fresh = (room, extra) => { const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; Object.assign(sv.flags, FLAGS, extra || {}); sv.weaponMode = 'single'; startGame(sv); loadRoom(room); G.state = 'PLAY'; G.dialog = null; G.bossEntry = null; G.rescue = null; };
    // every sound asked for, by name
    const heard = [];
    const sf0 = window.sfx; window.sfx = function (n) { heard.push(n); return sf0.apply(this, arguments); };
    // F, watched on every frame of every run: where each fish is
    const F = { frames: 0, bad: [], leaps: 0, leapBad: [] };
    const watch = () => {
      F.frames++;
      for (const sc of pirSchools()) {
        const s = sc.s;
        for (const f of sc.fish) {
          if (f.st === 'leap') { if (!f._seen) { f._seen = 1; F.leaps++; if (!(dcDepth(s, f.x) > 0 || s.shallow)) F.leapBad.push('from ' + Math.round(f.x)); } continue; }
          if (f._seen && f.st === 'down') { f._seen = 0; if (!(f.x >= s.X0 && f.x <= s.X1)) F.leapBad.push('into ' + Math.round(f.x)); }
          if (f.st === 'dead') continue;
          const inX = f.x >= s.X0 && f.x <= s.X1 && (s.shallow || dcDepth(s, f.x) > 0);
          if (!inX || !(f.y > s.surf)) F.bad.push(G.roomId + ':' + f.st + '@' + Math.round(f.x) + ',' + Math.round(f.y) + ' surf ' + s.surf);
        }
      }
    };
    const step = (n, each) => { for (let i = 0; i < n; i++) { if (each) each(i); update(1 / 60); G.dialog = null; watch(); } };
    const aware = () => { for (const sc of pirSchools()) { sc.aware = 2; sc.lostT = 99; sc.cd = 0; } };

    // ---- A. the road ----
    const ex = (id) => { const e = ROOMS[id].exits || {}; const o = {}; for (const k in e) o[k] = typeof e[k] === 'object' ? e[k].to : e[k]; return o; };
    out.exits = { SW2: ex('SW2'), SW6: ex('SW6'), SW7: ex('SW7'), SW8: ex('SW8'), SW3: ex('SW3') };
    out.into3 = Object.keys(ROOMS).filter(id => Object.values(ex(id)).includes('SW3'));
    out.steps = {};
    for (const id of ['SW2', 'SW6', 'SW7', 'SW8']) {
      fresh(id);
      const g = progressGoal(G.save.flags), st = g ? pgRouteStep(pgGoalRoom(g, G.save.flags)) : null;
      out.steps[id] = { goal: g, step: st && (st.to || st) };
    }
    out.pod = (ROOMS.SW8.ents || []).some(e => e[0] === 'bench');
    out.schools = {};
    for (const id of ['SW1', 'SW6', 'SW7', 'SW8', 'SW3']) { fresh(id); step(2); out.schools[id] = pirSchools().map(sc => sc.fish.length); }
    // the floats, the swing and the current are there
    fresh('SW6'); step(2); out.sw6plats = G.plats.filter(q => q.dc).map(q => q.kind || 'x');
    fresh('SW7'); step(2); out.sw7plats = G.plats.filter(q => q.dc).map(q => q.kind || (q.swing ? 'swing' : 'x'));
    { const pl = G.plats.find(q => q.kind === 'plank'); const x0 = pl.x; step(60); out.drift = Math.round(pl.x - x0); }

    // ---- B. falling in: bites over time, then the bank ----
    fresh('SW6'); step(3); aware();
    const sB = dcSpans()[1];
    player.x = 31.5 * TILE; player.y = sB.surf - player.h - 20; player.vx = 0; player.vy = 150; player.iT = 0;
    let c0 = player.cores, tIn = null, bites = [], rescued = null;
    for (let i = 0; i < 300 && !G.rescue; i++) {
      step(1);
      const I = dcIn(); if (I && tIn == null) tIn = i / 60;
      if (player.cores < c0) { bites.push(+(i / 60 - (tIn || 0)).toFixed(2)); c0 = player.cores; }
      if (G.rescue) rescued = +(i / 60 - (tIn || 0)).toFixed(2);
    }
    step(60);
    out.fall = { tIn, bites, rescued, out: sB.out, alive: !player.dead, cores: player.cores,
      safe: !dcIn() && player.on && !dcWaterAt(player.x + player.w / 2), log: G.dmgLog && G.dmgLog['piranha.bite'] };

    // ---- C. she can get out: in the water by the crate, a jump onto it ----
    fresh('SW6'); step(3); aware();
    const crate = G.plats.find(q => q.kind === 'crate' && q.x > 30 * TILE);
    player.x = crate.x - 60; player.y = sB.surf - player.h + 10; player.vx = 0; player.vy = 100; player.iT = 0;
    c0 = player.cores;
    step(20);
    out.outIn = !!dcIn();
    keys.ArrowRight = 1; keys.KeyZ = 1; keysP.KeyZ = 1;
    let landed = false;
    step(1); keysP.KeyZ = 0;
    for (let i = 0; i < 90 && !landed; i++) { step(1); if (i === 14) keys.KeyZ = 0; if (player.on && !dcIn()) landed = true; }
    keys.ArrowRight = 0; keys.KeyZ = 0;
    out.getOut = { landed, rescue: !!G.rescue, lost: c0 - player.cores, onCrate: player.on && Math.abs(player.y + player.h - crate.y) < 8 };

    // ---- D. low hops between two floats draw the fin, then the leap; she strikes it ----
    // hop from the drum to the crate and back: a tap (low) or the whole jump
    // (high), steered onto the other float's middle; the tell is timed from
    // the frame a fin is ordered up, the fin measured while it is up
    const hops = (high, n, stopAt) => {
      const T = { tell: null, leap: null, fin: false, leaps: 0, lost: 0, t: 0, landedOn: 0, wet: 0 };
      const c00 = player.cores;
      let dir = 1;
      for (let h = 0; h < n; h++) {
        const from = G.plats.find(q => q.kind === (dir > 0 ? 'drum' : 'crate') && q.x < 22 * TILE);
        const to = G.plats.find(q => q.kind === (dir > 0 ? 'crate' : 'drum') && q.x < 22 * TILE);
        player.x = from.x + from.w / 2 - player.w / 2; player.y = from.y - player.h; player.vx = 0; player.vy = 0;
        step(10); T.t += 10;
        keys.KeyZ = 1; keysP.KeyZ = 1;
        const steer = () => { const d = to.x + to.w / 2 - (player.x + player.w / 2); keys.ArrowRight = d > 8 ? 1 : 0; keys.ArrowLeft = d < -8 ? 1 : 0; };
        steer(); step(1); T.t++; keysP.KeyZ = 0; if (!high) keys.KeyZ = 0;
        for (let i = 0; i < 80; i++) {
          steer(); step(1); T.t++;
          if (dcIn()) T.wet++;
          const sc = pirSchools()[0];
          for (const f of sc.fish) {
            if ((f.st === 'tell' || f.st === 'hold') && T.tell == null) T.tell = (T.t - 1) / 60;
            if ((f.st === 'tell' || f.st === 'hold') && f.y - PIR_KIND.hgt * 0.5 < sc.s.surf) T.fin = true;
            if (f.st === 'leap' && !f._cnt) { f._cnt = 1; T.leaps++; if (T.leap == null) T.leap = (T.t - 1) / 60; if (stopAt && stopAt(f)) return T; }
          }
          if (player.on && i > 4) { if (Math.abs(player.y + player.h - to.y) < 8) T.landedOn++; break; }
        }
        keys.ArrowRight = 0; keys.ArrowLeft = 0; keys.KeyZ = 0;
        dir = -dir;
      }
      T.lost = c00 - player.cores;
      return T;
    };
    fresh('SW6'); step(3); aware(); player.iT = 0;
    heard.length = 0;
    let caught = null;
    const D = hops(false, 16, (f) => { caught = f; return true; });
    out.low = Object.assign({}, D, { finHeard: heard.includes('pir_fin'), leapHeard: heard.includes('pir_leap') });
    // ...and the blade breaks it in the air (any blow: js/drowned.js wraps rubbleHit)
    if (caught) {
      const nPick = G.pickups.length;
      rubbleHit({ x: caught.x - 24, y: caught.y - 24, w: 48, h: 48 }, false);
      out.strike = { st: caught.st, scrap: G.pickups.length - nPick, respawn: pirSchools()[0].respawn.length };
      step(30);
    }

    // ---- E. high jumps over the same water: no leap, no cost ----
    fresh('SW6'); step(3); aware(); player.iT = 0;
    out.high = hops(true, 12);

    // ---- G. the Outfall: off the raft, the school bites and the water gives her back ----
    fresh('SW1'); step(5);
    c0 = player.cores;
    player.x = 30 * TILE; player.y = 15 * TILE; player.vy = 200; player.iT = 0;
    step(150);
    out.outfall = { lost: c0 - player.cores, bite: G.dmgLog && G.dmgLog['piranha.bite'], x: Math.round(player.x / TILE), inWater: !!dcIn() };

    // ---- H. the voice ----
    out.voice = {};
    for (const k of ['pir_fin', 'pir_leap', 'pir_back', 'pir_bite', 'pir_chatter'])
      out.voice[k] = (FIGHT_VOICE[k] || []).map(q => MEDIA_SRC.audio[q[0]] || null);
    out.watch = { frames: F.frames, bad: F.bad.slice(0, 6), nBad: F.bad.length, leaps: F.leaps, leapBad: F.leapBad.slice(0, 6) };
    out.heardAll = [...new Set(heard)].filter(n => /^pir_/.test(n));
    return out;
  });

  const E = R.exits;
  check('A  the chapter is on the road: reedbank -> canal -> culvert run -> weir head -> the wallow',
    E.SW2.R === 'SW6' && !E.SW2.B && E.SW6.L === 'SW2' && E.SW6.R === 'SW7' && E.SW7.L === 'SW6' && E.SW7.R === 'SW8' && E.SW8.L === 'SW7' && E.SW8.B === 'SW3' && E.SW3.T === 'SW8',
    JSON.stringify(E));
  check('   ...and it is the only way into MIREJAW\'s wallow', R.into3.length === 1 && R.into3[0] === 'SW8', R.into3.join(','));
  check('   ...the arrow leads through it, room by room, to the crocodile',
    ['SW2', 'SW6', 'SW7', 'SW8'].every(id => R.steps[id].goal === 'pg_goal_mire') && R.steps.SW2.step === 'SW6' && R.steps.SW6.step === 'SW7' && R.steps.SW7.step === 'SW8' && R.steps.SW8.step === 'SW3',
    JSON.stringify(R.steps));
  check('   ...with a pod at the weir head, before the crocodile', R.pod);
  check('   ...schools in the canal and the Outfall, none in MIREJAW\'s water',
    R.schools.SW6.length === 2 && R.schools.SW7.length === 2 && R.schools.SW1.length === 1 && R.schools.SW1[0] === 6 && R.schools.SW3.length === 0 && R.schools.SW8.length === 0,
    JSON.stringify(R.schools));
  check('   ...the canal floats things, sinks one; the run has a current, planks and a swing',
    R.sw6plats.includes('lid') && R.sw6plats.includes('buoy') && R.sw7plats.includes('plank') && R.sw7plats.includes('swing') && R.drift > 40,
    JSON.stringify({ sw6: R.sw6plats, sw7: R.sw7plats, drift: R.drift }));
  const fl = R.fall;
  check('B  falling in hurts: the school bites her over time (two or more bites, the first a beat after she goes in)',
    fl.bites.length >= 2 && fl.bites[0] >= 0.2 && fl.log >= 2, JSON.stringify(fl));
  check('   ...paced, never all at once (at least a second between bites)',
    fl.bites.every((t, i) => i === 0 || t - fl.bites[i - 1] >= 1.0), fl.bites.join(' '));
  check('   ...and the water is never a pit: after its time (plus the bites\' hit-stops) it gives her back to a bank, alive',
    fl.rescued != null && fl.rescued >= fl.out - 0.05 && fl.rescued <= fl.out + 0.5 && fl.alive && fl.safe, JSON.stringify({ rescued: fl.rescued, out: fl.out, safe: fl.safe }));
  check('C  she can get out: in the water a jump puts her on a float', R.outIn && R.getOut.landed && !R.getOut.rescue && R.getOut.onCrate, JSON.stringify(R.getOut));
  const L = R.low;
  check('D  a low jump draws a leap', L.leaps >= 1 && L.leap != null, JSON.stringify(L));
  check('   ...with a readable tell first: the fin breaks the surface, at least 0.4 s before the leap',
    L.tell != null && L.fin && L.leap - L.tell >= 0.4 - 1e-6, JSON.stringify({ tell: L.tell, leap: L.leap, fin: L.fin }));
  check('   ...heard: the fin, then the leap', L.finHeard && L.leapHeard);
  check('   ...and her blade breaks the fish in the air (scrap into the water, another rises later)',
    R.strike && R.strike.st === 'dead' && R.strike.scrap > 0 && R.strike.respawn === 1, JSON.stringify(R.strike));
  check('E  a high jump is safe: full jumps over the same water draw no leap and cost nothing',
    R.high.leaps === 0 && R.high.lost === 0 && R.high.landedOn >= 10 && R.high.wet === 0, JSON.stringify(R.high));
  check('F  piranhas never leave the water (every fish, every frame, under its line over a water column)',
    R.watch.nBad === 0 && R.watch.frames > 600, JSON.stringify(R.watch));
  check('   ...and every leap starts and ends in its own water', R.watch.leaps >= 1 && R.watch.leapBad.length === 0, JSON.stringify(R.watch.leapBad));
  check('G  the Outfall: off the raft the school bites, and she is given back on the dock side',
    R.outfall.lost >= 1 && R.outfall.bite >= 1 && R.outfall.x < 30 && !R.outfall.inWater, JSON.stringify(R.outfall));
  const V = R.voice;
  check('H  heard as recordings: every cue a take on disk', Object.values(V).every(a => a.length && a.every(Boolean)), JSON.stringify(V));
  const files = [...new Set(Object.values(V).flat())];
  const missing = [];
  for (const f of files) { const r = await p.evaluate(async (u) => (await fetch(u, { method: 'HEAD' })).status, f); if (r !== 200) missing.push(f + ' ' + r); }
  check('   ...and every take is there', missing.length === 0, missing.join(' ') || files.length + ' takes');
  check('I  no page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  await b.close();
  console.log(fails.length ? '\nFAILED: ' + fails.join('; ') : '\nOK — the canal is played: fins, leaps, bites, and a way out of the water');
  process.exit(fails.length ? 1 : 0);
})();
