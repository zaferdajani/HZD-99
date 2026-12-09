// TALONHOST IS THE ROBOT PEREGRINE (owner, 2026-12-07: "it needs a whole new artwork for the game, for the play, for
// the fights, for everything ... it was so bad and so basic"). The owner's ChatGPT sheets of 2026-12-09, cut by
// tools/talon-cut.py and drawn by js/talon.js, replaced a heraldic eagle hung on a ceiling cable (js/eagle.js).
//   A  every beat of its fight is drawn from its own strip (th_*), the right move for the beat
//   B  never the old eagle: no eagleParts figure and no cable is drawn for it, alive or dead
//   C  on the ground it stands ON the ground: the drawn feet within 6 px of the ground under it
//   D  it wakes on the floor (not hung in the air) and climbs to its hunting height
//   E  its thrown feather is the sheet's blade; no page errors
//   node tests/talon-art.cjs      (needs the repo served on TEST_PORT, default 8220)
const { chromium } = require('playwright');
let bad = 0;
const check = (n, ok, d) => { console.log('  ' + (ok ? 'ok  ' : 'FAIL') + ' ' + n + (d != null ? '  ' + JSON.stringify(d) : '')); if (!ok) bad++; };
(async () => {
  console.log('── talon-art — TALONHOST drawn as the robot peregrine, every beat its own frames, standing on the ground');
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const p = await b.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
  await p.waitForFunction(() => typeof lpFights === 'function' && typeof drawTalon === 'function', null, { polling: 250, timeout: 30000 });
  await p.evaluate(() => { const f = lpFights().find(x => JSON.stringify(x).includes('brood')); lpFightLoad(f); G.state = 'PLAY'; G.wake = null; thFetchAll(); });
  await p.waitForFunction(() => TH_MOVES.every(m => MEDIA_RAW['th_' + m] && MEDIA_RAW['th_' + m].naturalWidth) && MEDIA_RAW.th_feather && MEDIA_RAW.th_feather.naturalWidth, null, { polling: 250, timeout: 60000 });
  const r = await p.evaluate(() => {
    const B = G.boss, cv = Object.assign(document.createElement('canvas'), { width: 1600, height: 700 }), x = cv.getContext('2d');
    let old = 0;
    const wrap = (n) => { const f = window[n]; if (typeof f !== 'function') return; window[n] = function () { old++; return f.apply(this, arguments); }; };
    for (const n of ['drawEagle', 'egFigA', 'egCableStroke', 'egFlap']) wrap(n);
    const out = { spawn: { y: B.y + B.h, floor: (G.roomDef.h - 2) * TILE, homeY: B.homeY }, beats: {} };
    const floor = (G.roomDef.h - 2) * TILE;
    // the beats, each set as the machine sets it, then drawn
    const beats = {
      dorm: { st: 'dorm', y: floor - B.h, want: 'awake', ground: 1 },
      idle: { st: 'idle', y: 60, want: 'run' },
      volley: { st: 'volley', y: 60, t: 1.5, fired: 0, want: 'atk1' },
      swoopwarn: { st: 'swoopwarn', y: 120, t: 0.4, want: 'atk2' },
      swoop: { st: 'swoop', y: 300, t: 0.5, want: 'atk2' },
      stoopclimb: { st: 'stoopclimb', y: 40, t: 0.8, want: 'atk3' },
      stoop: { st: 'stoop', y: 250, t: 0, want: 'atk3' },
      bind: { st: 'bind', y: 120, t: 0.5, want: 'bind', again: 0.3 },   // (its first 0.1 s is the stoop's strike, talons thrown forward)
      stoopland: { st: 'stoopland', y: floor - B.h, t: 0.6, want: 'stuck', ground: 1 },
      restlow: { st: 'restlow', y: 12.4 * TILE, t: 1.5, want: 'hide', ground: 1 },
      cffloor: { st: 'cffloor', y: 12.9 * TILE, t: 1.2, want: 'hurt', ground: 1 },
      broodcall: { st: 'broodcall', y: 60, t: 1.2, want: 'special1' },
      recover: { st: 'recover', y: 300, t: 0.3, want: 'run' },
    };
    for (const k in beats) {
      const s = beats[k];
      B.st = s.st; B.y = s.y; B.t = s.t != null ? s.t : 1; if ('fired' in s) B.fired = s.fired; B.dead = false;
      B.anim += 0.4; x.clearRect(0, 0, 1600, 700); B.draw(x);
      if (s.again) { B.anim += s.again; B.draw(x); }
      const d = B._th && B._th.drawn;
      const gy = shadowGroundY(B, 400);
      out.beats[k] = { key: d && d.key, want: 'th_' + s.want, ground: !!s.ground, grounded: !!(d && d.grounded), feetGap: d && s.ground ? Math.round(Math.abs(d.y - gy)) : null };
    }
    // dead, fallen, then purified
    B.st = 'idle'; B.y = 200; B.dead = true; B.purified = false; B.deathAnimT = 0.1; B.anim += 0.4; B.draw(x);
    const dd = B._th.drawn; out.dead = { key: dd.key, grounded: dd.grounded, feetGap: Math.round(Math.abs(dd.y - shadowGroundY(B, 600))) };
    B.dead = false;
    out.old = old;
    // the feather: drawn from th_feather, as long as it is meant to be
    const f = new Proj(200, 100, 520, 0, false, 1, 7, '#ff4c5c', 0, 4); f.feather = true;
    let used = null; const di = CanvasRenderingContext2D.prototype.drawImage;
    const fx = Object.assign(document.createElement('canvas'), { width: 400, height: 200 }).getContext('2d');
    fx.drawImage = function (im) { used = im; return di.apply(this, arguments); };
    f.draw(fx);
    out.feather = used === MEDIA_RAW.th_feather;
    // D: it climbs from the floor when the fight wakes
    B.dead = false; B.st = 'idle'; B.y = floor - B.h; B.t = 1;
    let top = B.y;
    for (let i = 0; i < 240; i++) { update(1 / 60); clearP(); top = Math.min(top, B.y); if (player) { player.iT = 9; player.cores = player.maxCores(); } }
    out.climbed = { top: Math.round(top), homeY: B.homeY };
    return out;
  });
  const wrongs = Object.entries(r.beats).filter(([k, v]) => v.key !== v.want).map(([k, v]) => k + ':' + v.key);
  check('A  every beat draws its own strip (' + Object.keys(r.beats).length + ' beats)', wrongs.length === 0, wrongs);
  check('B  never the old eagle: no eagle figure, flap or cable drawn for it', r.old === 0, { calls: r.old });
  const off = Object.entries(r.beats).filter(([k, v]) => v.ground && (!v.grounded || v.feetGap > 6)).map(([k, v]) => k + ':' + v.feetGap);
  check('C  on the ground its feet are on the ground (within 6 px)', off.length === 0, off);
  check('C  ...and fallen, it lies on the ground', r.dead.key === 'th_end' && r.dead.grounded && r.dead.feetGap <= 6, r.dead);
  check('D  it wakes on the floor, not hung in the air', Math.abs(r.spawn.y - r.spawn.floor) <= 2, r.spawn);
  check('D  ...and climbs to its hunting height', r.climbed.top < r.spawn.floor - 200, r.climbed);
  check('E  its thrown feather is the sheet\'s blade', r.feather === true);
  check('E  no page errors', errs.length === 0, errs.slice(0, 3));
  await b.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nall good');
})();
