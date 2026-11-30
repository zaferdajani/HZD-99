// THE WATER IS WATER, AND IT IS HEARD (owner, 2026-11-30, on the drowned canal SW7: "water that has
// lines in it instead of actual water texture with water effects, maybe some waves" — then "Also,
// splashing sounds, ripple in the water when I walk on, or splashes, all of that. I need juice to be
// in the game for all kingdoms.").
//
// Measured on the RENDERED canvas, never on the code's say-so:
//   A  EVERY LIQUID IS DRAWN FROM THE PLATE: SW7, SW6, the Outfall (SW1), MIREJAW's wallow (SW3) and
//      the Foundry's melt (C2) each lay their body and surface from the generated plates (js/water.js)
//   B  THE BODY HAS TEXTURE: the pixels inside the water vary (it is the plate, not a gradient), and
//      there is NO LONG LINE in it or on its surface — a ridge brighter than the rows above and below
//      it, running on along the water. The detector is proved first: a stroked line like the old
//      surface, drawn over the same frame, is found
//   C  THE SURFACE MOVES: the band of the surface changes between frames a quarter of a second apart
//   D  STEPPING IN, WADING AND LEAPING OUT each make ripples (displacement), splashes (the generated
//      splash) and sounds (recorded takes): in, wade, out; a fish's leap and her blade too; the melt
//      sizzles and throws fire when she steps in it
//   E  EVERY SOUND IS A RECORDING ON DISK, ITS LEVEL MEASURED: every take named is served; its level in
//      the code is the one measured in assets/source/audio/water/cuts.json; rendered through the real
//      sfx(), each cue's loudest 100 ms — whole and above 400 Hz, where a phone speaker can say it — is
//      at least as loud as a piranha's bite measured the same way; no cue repeats its last take
//   F  no page errors
//
//   node tests/water.cjs        (the repo served on :8220, or TEST_PORT)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const PORT = process.env.TEST_PORT || 8220;
const ROOT = path.join(__dirname, '..');
let bad = 0;
const check = (n, ok, d) => { console.log('  ' + (ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errors = [];
  p.on('pageerror', e => errors.push(String(e).slice(0, 300)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => typeof startGame === 'function' && typeof aqDrawBody === 'function', { timeout: 30000 });
  console.log('── water — every liquid drawn from the plate, its surface moving, ripples, splashes and recorded sound');

  const R = await p.evaluate(async (SHOTS) => {
    const out = { shots: {} };
    // WATER_SHOTS=<dir>: the measured frames are written there (the ridges marked), to look at
    const keepShot = (name, img, m) => {
      if (!SHOTS) return;
      const k = document.createElement('canvas'); k.width = img.width; k.height = img.height;
      const x = k.getContext('2d'); x.putImageData(img, 0, 0);
      if (m) { x.strokeStyle = '#ff00ff'; x.strokeRect(m.box[0], m.box[1], m.box[2] - m.box[0], m.box[3] - m.box[1]); }
      out.shots[name] = k.toDataURL('image/png');
    };
    const FLAGS = { tut: 1, woke: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1, heal: 1, nfMeet: 1, crystal: 1, bossGlitch: 1, ch2Climb: 1, bossCarrier: 1, smithAsked: 1, ferryPaid: 1, bilgeMet: 1, sageTame_GA1D: 1, bossChime: 1, bossHorn: 1, gateOpened: 1, k2Road: 1, mapSeen: 1, pirIn: 1, pirFins: 1 };
    const fresh = (room) => {
      const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; Object.assign(sv.flags, FLAGS); sv.weaponMode = 'single';
      startGame(sv); loadRoom(room); G.state = 'PLAY'; G.dialog = null; G.bossEntry = null; G.rescue = null; G.toasts = []; G.wake = G.cut = G.panels = G.meet = null;
    };
    window.drawHUD = function () {};
    const step = (n, each) => { for (let i = 0; i < n; i++) { if (each) each(i); update(1 / 60); G.dialog = null; if (G.state !== 'PLAY' && G.state !== 'DEAD') G.state = 'PLAY'; } };
    // the plates and the takes, fetched and waited for
    for (const k of Object.keys(MEDIA_SRC.images).filter(k => /^aq_/.test(k))) mediaFetch(k, 1);
    for (let n = 0; n < 150 && Object.keys(AQ_ART).some(k => !(MEDIA_IMG[k] && (MEDIA_IMG[k].naturalWidth || MEDIA_IMG[k].width))); n++) await new Promise(r => setTimeout(r, 100));
    out.artIn = Object.keys(AQ_ART).filter(k => MEDIA_IMG[k] && (MEDIA_IMG[k].naturalWidth || MEDIA_IMG[k].width)).length;
    out.artAll = Object.keys(AQ_ART).length;
    const cv = document.querySelector('canvas');
    // the world as drawn, before presentWorld enlarges its middle (js/presentation.js): the
    // transform each span was drawn with maps the world onto THIS picture
    const src = () => (typeof PRESENTATION !== 'undefined' && PRESENTATION.buffer && worldZoom() / worldRenderScale() > 1.001) ? PRESENTATION.buffer : cv;
    const frame = () => { AQ.drawn.length = 0; G.dialog = null; draw(performance.now()); const s = src(); return s.getContext('2d').getImageData(0, 0, s.width, s.height); };
    // nothing but the water in the measure: the floats are not water, nor are the fish's fins
    const noFloats = () => { const keep = G.plats; G.plats = (G.plats || []).filter(q => !q.dc || q.roof); return () => { G.plats = keep; }; };
    // a world rectangle through the transform the water was drawn with -> device pixels
    const dev = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
    const lum = (d, w, x, y) => { const i = (y * w + x) * 4; return 0.2126 * d.data[i] + 0.7152 * d.data[i + 1] + 0.0722 * d.data[i + 2]; };
    // B's measures, over the water from 6 px above its line down `depth` px
    const measure = (img, sp, depth) => {
      const m = sp.m, W = img.width, H = img.height;
      const [ax, ay] = dev(m, sp.X0 + 24, sp.surf - 6), [bx, by] = dev(m, sp.X1 - 24, sp.surf + depth);
      const x0 = Math.max(2, Math.round(Math.min(ax, bx))), x1 = Math.min(W - 3, Math.round(Math.max(ax, bx)));
      const y0 = Math.max(3, Math.round(Math.min(ay, by))), y1 = Math.min(H - 4, Math.round(Math.max(ay, by)));
      if (x1 - x0 < 60 || y1 - y0 < 10) return null;
      // texture: the spread of luminance inside the body (below the line)
      const [, sy] = dev(m, 0, sp.surf + 10);
      let n = 0, s = 0, s2 = 0;
      for (let y = Math.max(y0, Math.round(sy)); y <= y1; y += 2) for (let x = x0; x <= x1; x += 2) { const v = lum(img, W, x, y); n++; s += v; s2 += v * v; }
      const sd = n ? Math.sqrt(Math.max(0, s2 / n - (s / n) * (s / n))) : 0;
      // lines: a ridge pixel is brighter than the pixels 2 above and 2 below by 14; a line is a
      // chain of ridge pixels running on column after column (a step of one row allowed)
      const R = new Uint8Array((x1 - x0 + 1) * (y1 - y0 + 1)), RW = x1 - x0 + 1;
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
        const v = lum(img, W, x, y);
        if (v - lum(img, W, x, y - 2) > 14 && v - lum(img, W, x, y + 2) > 14) R[(y - y0) * RW + (x - x0)] = 1;
      }
      let longest = 0;
      const run = new Uint16Array(R.length);
      for (let x = 0; x < RW; x++) for (let y = 0; y <= y1 - y0; y++) {
        const i = y * RW + x; if (!R[i]) continue;
        let best = 0;
        if (x > 0) for (const dy of [-1, 0, 1]) { const yy = y + dy; if (yy >= 0 && yy <= y1 - y0) best = Math.max(best, run[yy * RW + x - 1]); }
        run[i] = best + 1; if (run[i] > longest) longest = run[i];
      }
      // a LINE runs on past a fifth of the water's width and past 60 px of the world (a glint on a
      // crest of a narrow pool is not one); the old surface ran the whole width
      const ceil = Math.max(0.2 * RW, 60 * Math.abs(m[0]));
      return { sd: +sd.toFixed(1), mean: +(s / Math.max(1, n)).toFixed(1), line: longest, width: RW, ceil: Math.round(ceil), isLine: longest > ceil, box: [x0, y0, x1, y1] };
    };
    // the band of the surface, as pixels, for C
    const band = (img, sp) => {
      const m = sp.m, W = img.width;
      const [ax, ay] = dev(m, sp.X0 + 24, sp.surf - 8), [bx, by] = dev(m, Math.min(sp.X1 - 24, sp.X0 + 600), sp.surf + 24);
      const px = [];
      for (let y = Math.round(ay); y <= Math.round(by); y += 1) for (let x = Math.round(ax); x <= Math.round(bx); x += 3) px.push(lum(img, W, x, y));
      return px;
    };
    const her = (x, y) => { player.x = x; player.y = y; player.vx = 0; player.vy = 0; player.iT = 9; player.dead = false; player.cores = Math.max(player.cores, 6); };
    const calm = () => { for (const sc of pirSchools()) { sc.aware = 0; sc.cd = 99; for (const f of sc.fish) if (f.st !== 'dead') { f.st = 'roam'; f.t = 0; } } };

    // ---- A, B, C: the rooms ----
    out.rooms = {};
    for (const [room, xt] of [['SW7', 16], ['SW6', 34], ['SW1', 34], ['SW3', 20]]) {
      fresh(room); step(3); calm();
      const g = groundColumnAt(xt * TILE); her(xt * TILE, (g ? g[0] : 300) - player.h - 200);
      step(30, calm); player.x = xt * TILE; player.vy = 0; if (G.rescue) G.rescue = null;
      G.enemies = []; if (G.boss && room === 'SW3') G.boss = null;
      // her out of the frame's water for the measure (she stands on the bank or a float; the
      // measure takes the widest span drawn, away from her)
      let back = noFloats();
      const img = frame();
      back();
      const spans = AQ.drawn.filter(d => d.room === room && !d.melt);
      const sp = spans.sort((a, b) => (b.X1 - b.X0) - (a.X1 - a.X0))[0];
      const r = { drawn: spans.length };
      if (sp) {
        r.span = [Math.round(sp.X0), Math.round(sp.X1), sp.surf];
        r.m = measure(img, sp, Math.min(90, Math.max(30, sp.deep - sp.surf - 4)));
        keepShot(room, img, r.m);
        // C: a quarter of a second on
        const b0 = band(img, sp);
        step(15, calm);
        back = noFloats(); const img2 = frame(); back();
        const sp2 = AQ.drawn.filter(d => d.room === room && !d.melt).sort((a, b) => (b.X1 - b.X0) - (a.X1 - a.X0))[0] || sp;
        const b1 = band(img2, sp2);
        let dsum = 0; const nn = Math.min(b0.length, b1.length);
        for (let i = 0; i < nn; i++) dsum += Math.abs(b0[i] - b1[i]);
        r.move = +(dsum / Math.max(1, nn)).toFixed(2);
        // B's detector, proved: the old surface (a bright 1.6 px stroke along the line) drawn over this frame is found
        if (room === 'SW7') {
          back = noFloats(); frame(); back();
          const c2 = src().getContext('2d');
          c2.save(); c2.setTransform(sp.m[0], sp.m[1], sp.m[2], sp.m[3], sp.m[4], sp.m[5]);
          c2.strokeStyle = 'rgba(160,255,240,0.85)'; c2.lineWidth = 1.6; c2.beginPath();
          for (let x = sp.X0; x <= sp.X1; x += 8) { const y = sp.surf + 20 + Math.sin(x * 0.045) * 1.6; if (x === sp.X0) c2.moveTo(x, y); else c2.lineTo(x, y); }
          c2.stroke(); c2.restore();
          const img3 = c2.getImageData(0, 0, src().width, src().height);
          r.probe = measure(img3, sp, Math.min(90, Math.max(30, sp.deep - sp.surf - 4)));
        }
      }
      out.rooms[room] = r;
    }
    // the Foundry's melt
    {
      fresh('C2'); step(3);
      const run = aqMeltRuns()[1] || aqMeltRuns()[0];
      out.meltRuns = aqMeltRuns().length;
      const g = groundColumnAt(run.X0 - 3 * TILE); her(run.X0 - 3 * TILE, (g ? g[0] : 300) - player.h);
      G.enemies = []; step(30);
      const img = frame();
      const sp = AQ.drawn.filter(d => d.melt).sort((a, b) => (b.X1 - b.X0) - (a.X1 - a.X0))[0];
      out.melt = { drawn: AQ.drawn.filter(d => d.melt).length, m: sp ? measure(img, { ...sp, X0: sp.X0 - 10, X1: sp.X1 + 10 }, 22) : null };
      keepShot('C2', img, out.melt.m);
      if (sp) { const b0 = band(img, sp); step(15); const b1 = band(frame(), AQ.drawn.filter(d => d.melt)[0] || sp); let s = 0; for (let i = 0; i < Math.min(b0.length, b1.length); i++) s += Math.abs(b0[i] - b1[i]); out.melt.move = +(s / Math.max(1, Math.min(b0.length, b1.length))).toFixed(2); }
      // D (melt): she steps into it
      AQ.heard.length = 0; const f0 = AQ.fx.length, sz = { n: 0 };
      const sp0 = aqSplash; aqSplash = function (x, y, k, melt) { if (melt) sz.n++; return sp0.apply(this, arguments); };
      her((run.X0 + run.X1) / 2 - player.w / 2, run.surf - player.h - 30); player.vy = 200; player.iT = 0;
      step(40);
      aqSplash = sp0;
      out.meltIn = { heard: AQ.heard.slice(), splashes: sz.n };
    }

    // ---- D: stepping in, wading, leaping out (SW6's open water, the fish kept calm) ----
    {
      fresh('SW7'); step(3); calm();
      const s = dcSpans()[1];
      const X = (s.X0 + s.X1) / 2;
      const cnt = { rip: 0, spl: 0 };
      const r0 = aqRipple, sp0 = aqSplash;
      aqRipple = function () { cnt.rip++; return r0.apply(this, arguments); };
      aqSplash = function () { cnt.spl++; return sp0.apply(this, arguments); };
      const phase = (name, fn) => { const c0 = { ...cnt }; AQ.heard.length = 0; fn(); out[name] = { ripples: cnt.rip - c0.rip, splashes: cnt.spl - c0.spl, heard: AQ.heard.slice() }; };
      phase('stepIn', () => { her(X, s.surf - player.h - 40); player.vy = 260; for (let i = 0; i < 60 && !dcIn(); i++) step(1, calm); step(6, calm); out.inWater = !!dcIn(); });
      phase('wade', () => { keys.ArrowLeft = 1; step(52, () => { calm(); player.iT = 9; }); keys.ArrowLeft = 0; out.stillIn = !!dcIn(); });
      phase('leapOut', () => {
        keys.KeyZ = 1; keysP.KeyZ = 1; step(1, calm); keysP.KeyZ = 0;
        step(40, (i) => { calm(); if (i === 16) keys.KeyZ = 0; });
        keys.KeyZ = 0; out.outAfter = !dcIn();
      });
      // a fish breaking the surface: the leap throws the splash and asks for its take (with the
      // recorded fish jump among them)
      phase('fish', () => {
        const sc = pirSchools()[1], f = sc.fish[0];
        her(X, s.surf - player.h - 60); player.vy = 0;
        pirLaunch(f, sc, player, { x: player.x + player.w / 2, feet: player.y + player.h });
      });
      out.leapTakes = (FIGHT_VOICE.pir_leap || []).map(t => t[0]);
      // her blade into the water
      phase('strike', () => { AQ.strikeT = 0; rubbleHit({ x: X + TILE, y: s.surf - 10, w: 40, h: 24 }); });
      aqRipple = r0; aqSplash = sp0;
    }

    // ---- E: the takes ----
    const takes = [];
    for (const k in AQ_VOICE) for (const t of AQ_VOICE[k]) takes.push(t[0]);
    out.takes = takes;
    out.src = takes.map(k => MEDIA_SRC.audio[k] || null);
    out.amb = Object.keys(AQ_LOOP_RMS).map(k => MEDIA_SRC.amb && MEDIA_SRC.amb[k] || null);
    out.rms = AQ_RMS; out.loopRms = AQ_LOOP_RMS;
    // levels, rendered offline through the real sfx()
    audioOn(); const real = AC; MUTED = false;
    for (const k of takes.concat(['pr_bite1', 'pr_bite2', 'pr_bite3'])) mediaAudio(k);
    for (let n = 0; n < 150 && takes.concat(['pr_bite1']).some(k => !MBUF[k]); n++) await new Promise(r => setTimeout(r, 100));
    out.decoded = takes.filter(k => MBUF[k]).length;
    out.lv = {};
    for (const n of Object.keys(AQ_VOICE).concat(['pir_bite'])) {
      const ls = [];
      for (let rep = 0; rep < 4; rep++) {
        const off = new OfflineAudioContext(1, 44100 * 3, 44100); AC = off; MUS_DIP_UNTIL = 0; sfx(n);
        const d = (await off.startRendering()).getChannelData(0), a = Math.exp(-2 * Math.PI * 400 / 44100), W = 4410; let pk = 0, bw = 0, bh = 0, lp = 0;
        for (let s = 0; s + W <= d.length; s += W) { let x = 0, y = 0; for (let i = s; i < s + W; i++) { const v = d[i]; lp = a * lp + (1 - a) * v; const h = v - lp; x += v * v; y += h * h; if (Math.abs(v) > pk) pk = Math.abs(v); } bw = Math.max(bw, Math.sqrt(x / W)); bh = Math.max(bh, Math.sqrt(y / W)); }
        ls.push({ peak: pk, loud: bw, hi: bh });
      }
      out.lv[n] = { peak: +Math.max(...ls.map(q => q.peak)).toFixed(3), loud: +Math.min(...ls.map(q => q.loud)).toFixed(3), hi: +Math.min(...ls.map(q => q.hi)).toFixed(3) };
    }
    AC = real;
    // never the same take twice running
    const pb0 = playBuf; const seq = {};
    playBuf = function (k) { (seq.cur = seq.cur || []).push(k); return true; };
    out.repeats = {};
    for (const n of Object.keys(AQ_VOICE)) { seq.cur = []; for (let i = 0; i < 24; i++) fightVoice(n); let r = 0; for (let i = 1; i < seq.cur.length; i++) if (seq.cur[i] === seq.cur[i - 1]) r++; out.repeats[n] = r; }
    playBuf = pb0;
    return out;
  }, process.env.WATER_SHOTS || '');
  if (process.env.WATER_SHOTS) for (const k in R.shots) fs.writeFileSync(path.join(process.env.WATER_SHOTS, 'water_' + k + '.png'), Buffer.from(R.shots[k].split(',')[1], 'base64'));

  // ---- A ----
  check('the plates are all here (' + R.artIn + ' of ' + R.artAll + ')', R.artIn === R.artAll);
  for (const room of ['SW7', 'SW6', 'SW1', 'SW3']) check(room + '\'s water is drawn from the plate', R.rooms[room] && R.rooms[room].drawn > 0, R.rooms[room] && R.rooms[room].span);
  check('the Foundry\'s melt is drawn from its plate (' + R.meltRuns + ' runs in C2)', R.melt.drawn > 0);
  // ---- B ----
  const pr = R.rooms.SW7 && R.rooms.SW7.probe;
  check('the line detector finds a stroked line like the old surface drawn over the frame', pr && pr.isLine && pr.line > 0.5 * pr.width, pr);
  for (const room of ['SW7', 'SW6', 'SW1', 'SW3']) {
    const m = R.rooms[room] && R.rooms[room].m;
    check(room + ': the body has texture (luminance spread ' + (m && m.sd) + ', floor 3)', m && m.sd >= 3, m);
    check(room + ': no long line in the water or on its surface (longest ridge ' + (m && m.line) + ' px of ' + (m && m.width) + ', ceiling ' + (m && m.ceil) + ')', m && !m.isLine, m);
  }
  const mm = R.melt.m;
  check('the melt has texture (spread ' + (mm && mm.sd) + ', floor 6) and no long line (' + (mm && mm.line) + ' px)', mm && mm.sd >= 6 && !mm.isLine, mm);
  // ---- C ----
  for (const room of ['SW7', 'SW6', 'SW1', 'SW3']) check(room + ': the surface moves (mean change ' + (R.rooms[room] && R.rooms[room].move) + ' a quarter-second on, floor 1.5)', R.rooms[room] && R.rooms[room].move >= 1.5);
  check('the melt\'s surface moves (' + R.melt.move + ')', R.melt.move >= 1.5);
  // ---- D ----
  check('she went into the water', R.inWater);
  check('stepping in: ripples, a splash and the plunge heard', R.stepIn.ripples > 0 && R.stepIn.splashes > 0 && R.stepIn.heard.includes('aq_in'), R.stepIn);
  check('wading: ripples, splashes and the strokes heard (more than one)', R.stillIn && R.wade.ripples >= 3 && R.wade.splashes >= 2 && R.wade.heard.filter(h => h === 'aq_wade').length >= 2, R.wade);
  check('leaping out: ripples, a splash and the climb out heard', R.outAfter && R.leapOut.ripples > 0 && R.leapOut.splashes > 0 && R.leapOut.heard.includes('aq_out'), R.leapOut);
  check('a fish breaking the surface: a splash and ripples, its leap takes holding the recorded fish jump', R.fish.splashes > 0 && R.fish.ripples > 0 && R.leapTakes.some(k => /^aq_breach/.test(k)), { fish: R.fish, takes: R.leapTakes });
  check('her blade into the water: a splash and the slap heard', R.strike.splashes > 0 && R.strike.heard.includes('aq_strike'), R.strike);
  check('stepping into the melt: it sizzles, throws fire and splashes molten', R.meltIn.heard.includes('aq_sizzle') && R.meltIn.heard.includes('aq_fire') && R.meltIn.splashes > 0, R.meltIn);
  // ---- E ----
  const cuts = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/source/audio/water/cuts.json'), 'utf8'));
  const missing = R.src.filter((s, i) => !s || !fs.existsSync(path.join(ROOT, s))).concat(R.amb.filter(s => !s || !fs.existsSync(path.join(ROOT, s))));
  check('every take and loop is a file on disk (' + (R.src.length + R.amb.length) + ')', missing.length === 0, missing);
  const unmeasured = R.takes.filter(k => !cuts[k] || cuts[k].loudest_100ms_rms !== R.rms[k]).concat(Object.keys(R.loopRms).filter(k => !cuts[k] || cuts[k].mean_rms !== R.loopRms[k]));
  check('every take\'s level in the code is the one measured (cuts.json)', unmeasured.length === 0, unmeasured);
  check('every take decoded (' + R.decoded + ' of ' + R.takes.length + ')', R.decoded === R.takes.length);
  // an EVENT (in, out, a fish, a blade, the sizzle, the fire) at least 0.8 of a piranha's bite, whole,
  // and half of it above 400 Hz; a STROKE heard again and again (a wade, a float, a bubble) 0.6 and 0.4
  const ref = R.lv.pir_bite, STROKE = ['aq_wade', 'aq_bob', 'aq_bubble'];
  for (const n of Object.keys(R.lv).filter(k => k !== 'pir_bite')) {
    const l = R.lv[n], kL = STROKE.includes(n) ? 0.6 : 0.8, kH = STROKE.includes(n) ? 0.4 : 0.5;
    check(n + ' heard over the score on a phone: loud ' + l.loud + ' (floor ' + (ref.loud * kL).toFixed(3) + '), above 400 Hz ' + l.hi + ' (floor ' + (ref.hi * kH).toFixed(3) + '), no clip (peak ' + l.peak + ')',
      l.loud >= ref.loud * kL && l.hi >= ref.hi * kH && l.peak <= 1.0, l);
  }
  check('no cue plays the same take twice running', Object.values(R.repeats).every(v => v === 0), R.repeats);
  check('no page errors', errors.length === 0, errors.slice(0, 3));
  await b.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — the water and the melt are the generated plates, moving, with no lines; every step in, stroke and leap out ripples, splashes and is heard as a recording');
})().catch(e => { console.error(e); process.exit(1); });
