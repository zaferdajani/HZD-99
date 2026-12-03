// THE KINGDOMS' OWN BEASTS (owner, 2026-12-03: "analyze whatever you have so far from GPT that you
// approve and push it to the game"). The Foundry's hunters are the SALAMANDER and the Frozen Archives'
// the FENRIR PUP, drawn whole by ChatGPT and cut by tools/kbeast-strips.py (js/wolves.js KBEAST_ART).
// Measured here, in the real build:
//   A  every strip the beasts draw is in the manifest and on disk, and is the width kbeast.json says
//   B  a cat-line hunter is a salamander in the Foundry, a pup in the Archives; the caves and the
//      Nest keep the cheetah
//   C  each state wears ITS OWN drawing: rest, walk, run, the tell, the strike, the leap, hurt, the fall
//   D  every grounded cell stands ON the floor line (its lowest body pixel at the strip's pad)
//   E  a blow finds the drawn body: the hurt box spans most of the drawn length, and the body is drawn
//      at least as big as the cheetah it replaces ("This enemy is so small")
//   F  each is heard as its animal: the pup as a wolf, the salamander as the hissing cat line
//   G  no page errors
//   node tests/kingdom-beasts.cjs
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
(async () => {
  const fails = [];
  const check = (n, ok, d) => { console.log('  ' + (ok ? 'ok   ' : 'FAIL ') + n + (d == null ? '' : '  ' + (typeof d === 'string' ? d : JSON.stringify(d)))); if (!ok) fails.push(n); };
  console.log('── kingdom-beasts — the Foundry\'s salamander and the Archives\' Fenrir pup, drawn whole');
  const meta = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/characters/beasts/kbeast.json'), 'utf8'));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const page = await b.newPage({ viewport: { width: 960, height: 540 } });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => localStorage.setItem('cb_intro_seen', '1'));
  await page.goto('http://127.0.0.1:8220/index.html');
  await page.waitForFunction(() => typeof startGame === 'function', null, { timeout: 30000 });

  // A
  const man = await page.evaluate(() => {
    const out = {};
    for (const sp in KBEAST_ART) for (const st in KBEAST_ART[sp]) { const a = KBEAST_ART[sp][st]; out[a.img] = { src: MEDIA_SRC.images[a.img], cells: a.cells, sp }; }
    return out;
  });
  const badA = [];
  for (const k in man) {
    const m = man[k];
    if (!m.src || !fs.existsSync(path.join(ROOT, m.src))) { badA.push(k + ' not on disk'); continue; }
    const buf = fs.readFileSync(path.join(ROOT, m.src));
    const w = buf.readUInt32LE(0) === 0x46464952 && buf.toString('ascii', 12, 16) === 'VP8X' ? 1 + buf.readUIntLE(24, 3) : null;
    if (w != null && w !== meta[m.sp].cell[0] * m.cells) badA.push(k + ' ' + w + ' wide, not ' + meta[m.sp].cell[0] * m.cells);
  }
  check('A  every strip the beasts draw is in the manifest, on disk, and cut to its cells', Object.keys(man).length >= 20 && !badA.length, badA.length ? badA : Object.keys(man).length + ' strips');

  // load every strip, then measure in the page
  const r = await page.evaluate(async () => {
    const sv = newSave(1); sv.time = 99; sv.flags.tut = 1; startGame(sv);
    const keys = new Set(); for (const sp in KBEAST_ART) for (const st in KBEAST_ART[sp]) keys.add(KBEAST_ART[sp][st].img);
    for (const k of ['cheetahRest', 'cheetahWarn', 'cheetahRun']) keys.add(k);
    for (const k of keys) mediaFetch(k, 1);
    for (let n = 0; n < 300 && [...keys].some(k => !(MEDIA_IMG[k] && MEDIA_IMG[k].naturalWidth)); n++) await new Promise(q => setTimeout(q, 50));
    const out = { rooms: {}, poses: {}, feet: {}, box: {}, voice: {}, loaded: [...keys].filter(k => MEDIA_IMG[k] && MEDIA_IMG[k].naturalWidth).length, want: keys.size };
    const cv = document.createElement('canvas'); cv.width = 960; cv.height = 540; const x = cv.getContext('2d');
    const want = { salamander: 'C', icewolf: 'D' };
    // B: who stands in which kingdom
    for (const id of ['C2', 'D2', 'CV2', 'E1']) {
      if (!ROOMS[id]) continue;
      loadRoom(id); G.boss = null;
      const cats = G.enemies.filter(e => !e.dead && isCheetah(e));
      const seen = new Set();
      for (const e of cats) { e._shownImg = null; e.draw(x); seen.add(String(e._shownImg || '').replace(/_.*$/, '').replace(/^kb$/, 'kb:' + String(e._shownImg).split('_')[1])); }
      out.rooms[id] = { zone: ROOMS[id].zone, n: cats.length, imgs: [...new Set(cats.map(e => e._shownImg))] };
    }
    // C, E, F: one body of each, posed
    for (const sp of ['salamander', 'icewolf']) {
      loadRoom(sp === 'salamander' ? 'C2' : 'D2'); G.boss = null;
      const e = G.enemies.find(q => !q.dead && (q.kind === 'crawler' || q.kind === 'hopper') && isCheetah(q));
      if (!e) { out.poses[sp] = null; continue; }
      const P = {};
      const pose = (name, set) => {
        const keep = {}; for (const k of ['coilT', 'lungeT', 'kbT', 'hurtT', 'disabled', 'vx', 'vy', 'on', 'airT', '_fallAt', 'anim', 'windedT', 'landT', 'crouchT', 'diveT', 'rollT', 'thrashT', 'snarlT']) keep[k] = e[k];
        for (const k of ['coilT', 'lungeT', 'kbT', 'hurtT', 'windedT', 'landT', 'crouchT', 'diveT']) e[k] = 0;
        e.disabled = false; e.vx = 0; e.vy = 0; e.on = true; e.airT = 0;
        set(e); e._shownImg = null; e.draw(x); P[name] = e._shownImg;
        Object.assign(e, keep);
      };
      pose('rest', () => {});
      pose('walk', q => { q.vx = 40; q._lastX = q.x - 12; });
      pose('run', q => { q.vx = 160; q._lastX = q.x - 30; });
      pose('coil', q => { q.coilT = 0.3; });
      pose('lunge', q => { q.lungeT = 0.2; });
      pose('air', q => { q.on = false; q.airT = 0.3; q.vy = -200; });
      pose('hurt', q => { q.hurtT = 0.2; });
      pose('down', q => { q.disabled = true; q._fallAt = (q.anim || 0) - 0.4; });
      pose('winded', q => { q.windedT = 0.4; });
      pose('land', q => { q.landT = 0.2; q.land0 = 0.4; });
      out.poses[sp] = P;
      // E: the box a blow must find against the drawn body, and the body against the cheetah's
      const A = KBEAST_ART[sp].rest, im = MEDIA_IMG[A.img];
      const dh = e.h * A.k, cellW = im.naturalWidth / A.cells, dw = dh * cellW / im.naturalHeight;
      const len = dh * KBEAST_BODY[sp].l / KBEAST_CH, hgt = dh * KBEAST_BODY[sp].h / KBEAST_CH;
      const hb = hurtBoxOf(e);
      const C = CHEETAH_ART.rest, ci = MEDIA_IMG[C.img];
      const cdh = e.h * C.k, clen = cdh * (ci.naturalWidth * (524 / 640)) / ci.naturalHeight;
      out.box[sp] = { len: +len.toFixed(1), hgt: +hgt.toFixed(1), hbw: +hb.w.toFixed(1), hbh: +hb.h.toFixed(1), catLen: +clen.toFixed(1), catH: +cdh.toFixed(1), dw: +dw.toFixed(1) };
      out.voice[sp] = foeHitSound(e, false);
    }
    // H: the Foundry's flier is the cinder wyrmling, every state its own drawing; elsewhere it stays the small TALONHOST
    {
      const W = { pose: {}, here: null, away: null, box: null };
      for (const k of ['idle', 'glide', 'fly', 'coil', 'lunge', 'air', 'hurt', 'end']) mediaFetch('kb_wyrmling_' + k, 1);
      for (let n = 0; n < 200 && ['idle', 'glide', 'fly', 'coil', 'air', 'hurt', 'end'].some(k => !(MEDIA_IMG['kb_wyrmling_' + k] && MEDIA_IMG['kb_wyrmling_' + k].naturalWidth)); n++) await new Promise(q => setTimeout(q, 50));
      const room = ['C6', 'C7', 'C2'].find(id => ROOMS[id] && ROOMS[id].zone === 'C');
      if (room) {
        loadRoom(room); G.boss = null;
        let f = G.enemies.find(q => q.kind === 'flier');
        if (!f) { f = new Enemy('flier', 300, 200); G.enemies.push(f); }
        W.here = room;
        const pose = (name, set) => {
          const keep = {}; for (const k of ['holdT', 'packetT', 'riseT', 'hurtT', 'perched', 'disabled', 'vx', 'vy', '_fallAt']) keep[k] = f[k];
          for (const k of ['holdT', 'packetT', 'riseT', 'hurtT']) f[k] = 0; f.perched = false; f.disabled = false; f.vx = 30; f.vy = 0;
          set(f); f._shownImg = null; f.draw(x); W.pose[name] = f._shownImg; Object.assign(f, keep);
        };
        pose('glide', () => {});
        pose('fly', q => { q.vx = 260; });
        pose('tell', q => { q.holdT = 0.3; });
        pose('rise', q => { q.riseT = 0.3; });
        pose('hurt', q => { q.hurtT = 0.2; });
        pose('perch', q => { q.perched = true; q.vx = 0; });
        pose('down', q => { q.disabled = true; q._fallAt = (q.anim || 0) - 0.4; });
        const hb = hurtBoxOf(f), len = f.w * KBEAST_FLY.len;
        W.box = { hbw: +hb.w.toFixed(1), len: +len.toFixed(1) };
      }
      loadRoom('A2'); G.boss = null;
      const fa = G.enemies.find(q => q.kind === 'flier') || (() => { const q = new Enemy('flier', 300, 200); G.enemies.push(q); return q; })();
      fa._shownImg = null; fa.draw(x); W.away = String(fa._shownImg || '');
      out.wyrm = W;
    }
    // D: feet on the floor line, read off each grounded strip's own pixels
    for (const sp of ['salamander', 'icewolf']) {
      const R = {};
      for (const st of ['rest', 'walkStrip', 'runStrip', 'coil', 'lunge', 'hurt', 'down', 'windedStrip', 'landStrip']) {
        const A = KBEAST_ART[sp][st], im = MEDIA_IMG[A.img];
        const c2 = document.createElement('canvas'); c2.width = im.naturalWidth; c2.height = im.naturalHeight;
        const q = c2.getContext('2d'); q.drawImage(im, 0, 0);
        const d = q.getImageData(0, 0, c2.width, c2.height).data, cw = c2.width / A.cells, worst = [];
        for (let j = 0; j < A.cells; j++) {
          let low = -1;
          for (let yy = c2.height - 1; yy >= 0 && low < 0; yy--) for (let xx = Math.floor(j * cw); xx < Math.floor((j + 1) * cw); xx += 1) if (d[(yy * c2.width + xx) * 4 + 3] > 40) { low = yy; break; }
          worst.push(c2.height - 1 - low);
        }
        R[st] = worst;
      }
      out.feet[sp] = R;
    }
    return out;
  });
  check('   (every strip loaded)', r.loaded === r.want, r.loaded + '/' + r.want);
  // B
  const isKb = (imgs, sp) => imgs.length > 0 && imgs.every(i => String(i).indexOf('kb_' + sp + '_') === 0);
  const isCat = (imgs) => imgs.length > 0 && imgs.every(i => /^cheetah/.test(String(i)));
  check('B  the Foundry\'s hunters are salamanders', r.rooms.C2 && r.rooms.C2.n > 0 && isKb(r.rooms.C2.imgs, 'salamander'), r.rooms.C2);
  check('   ...the Archives\' hunters are Fenrir pups', r.rooms.D2 && r.rooms.D2.n > 0 && isKb(r.rooms.D2.imgs, 'icewolf'), r.rooms.D2);
  check('   ...and the caves and the Nest keep the cheetah', ['CV2', 'E1'].every(id => !r.rooms[id] || !r.rooms[id].n || isCat(r.rooms[id].imgs)), { CV2: r.rooms.CV2, E1: r.rooms.E1 });
  // C
  for (const sp of ['salamander', 'icewolf']) {
    const P = r.poses[sp] || {};
    const own = { rest: 'idle', walk: 'walk', run: 'run', coil: 'coil', lunge: 'lunge', air: 'air', hurt: 'hurt', down: 'end', winded: 'winded', land: 'land' };
    const bad = Object.keys(own).filter(k => P[k] !== 'kb_' + sp + '_' + own[k]);
    check('C  the ' + sp + ' wears its own drawing in every state', r.poses[sp] && !bad.length, bad.length ? bad.map(k => k + '=' + P[k]) : P);
  }
  // D
  for (const sp of ['salamander', 'icewolf']) {
    const pad = meta[sp].pad, F = r.feet[sp] || {};
    const off = Object.entries(F).filter(([, v]) => v.some(gap => Math.abs(gap - pad) > 2)).map(([k, v]) => k + ':' + v.join(','));
    check('D  every grounded cell of the ' + sp + ' stands on the floor line (lowest body pixel ' + pad + ' px above the foot)', Object.keys(F).length === 9 && !off.length, off.length ? off : undefined);
  }
  // E
  for (const sp of ['salamander', 'icewolf']) {
    const B = r.box[sp];
    check('E  a blow finds the ' + sp + '\'s drawn body (its hurt box spans 75%+ of the drawn length and height)', B && B.hbw >= B.len * 0.75 && B.hbh >= B.hgt * 0.75, B);
  }
  check('   ...and the salamander is drawn longer than the cheetah, the pup taller', r.box.salamander && r.box.salamander.len >= r.box.salamander.catLen && r.box.icewolf && r.box.icewolf.hgt >= r.box.icewolf.catH, r.box);
  // F
  check('F  the pup is struck as a wolf, the salamander as the hissing cat line', r.voice.icewolf === 'hit_wolf' && r.voice.salamander === 'hit_cat', r.voice);
  { const W = r.wyrm || {}, P = W.pose || {};
    const own = { glide: 'glide', fly: 'fly', tell: 'coil', rise: 'air', hurt: 'hurt', perch: 'idle', down: 'end' };
    const bad = Object.keys(own).filter(k => P[k] !== 'kb_wyrmling_' + own[k]);
    check('H  the Foundry\'s flier is the cinder wyrmling, each state its own drawing', !!W.here && !bad.length, bad.length ? bad.map(k => k + '=' + P[k]) : W.here + ' ' + JSON.stringify(P));
    check('   ...a blow finds its drawn body', W.box && W.box.hbw >= W.box.len * 0.75, W.box);
    check('   ...and outside the Foundry the flier is not the wyrmling', W.away.indexOf('kb_wyrmling') < 0, W.away); }
  check('G  no page errors', !errs.length, errs.slice(0, 2));
  await b.close();
  console.log(fails.length ? '\nFAILED: ' + fails.length : '\nOK — the Foundry and the Archives hunt with their own beasts, whole, on the ground');
  process.exit(fails.length ? 1 : 0);
})();
