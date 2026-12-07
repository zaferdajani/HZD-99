// THE BOOMERANG FLIES LIKE ONE (owner, 2026-12-07: "Boomerang should throw the two swords further away. It should
// move in a boomerang motion ... What I'm throwing right now looks so much similar to the supercharged sword
// attack"). js/entities.js updateBoomer / drawBoomer, BOOMER.
//   A  it goes far: at least 350 px out (it used to stop at ~250)
//   B  it goes up and down: it leaves at hand height, climbs at least 80 px where it turns, and comes back down
//   C  it comes home into her paw (the catch), well inside two seconds
//   D  it is drawn as the blades, never with the twin swirl's light (sk_boomer / the dual swing's fx)
//   node tests/boomerang.cjs      (needs the repo served on TEST_PORT, default 8220)
const { chromium } = require('playwright');
let bad = 0;
const check = (n, ok, d) => { console.log('  ' + (ok ? 'ok  ' : 'FAIL') + ' ' + n + (d != null ? '  ' + JSON.stringify(d) : '')); if (!ok) bad++; };
(async () => {
  console.log('── boomerang — far, up and down, home to her paw, its own look');
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const p = await b.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
  await p.waitForFunction(() => typeof lpState === 'function', null, { polling: 250, timeout: 30000 });
  const r = await p.evaluate(async () => {
    const sv = lpState(lpStepIdx('glaciere')); sv.bench = { room: 'D2', x: 6 * TILE, y: 10 * TILE }; startGame(sv); G.state = 'PLAY'; G.wake = null;
    // an open stretch: an empty room-wide floor
    G.enemies = []; G.boss = null;
    for (let i = 0; i < 30; i++) { update(1 / 60); clearP(); }
    mediaFetch('heroJoinedProjectile', 1);
    for (let i = 0; i < 100 && !(MEDIA_RAW.heroJoinedProjectile && MEDIA_RAW.heroJoinedProjectile.naturalWidth); i++) await new Promise(z => setTimeout(z, 50));
    player.face = 1; player.chargeT = 1;
    const thrown = player.releaseCharged();
    const x0 = G.boomer ? G.boomer.x : 0, y0 = G.boomer ? G.boomer.y : 0;
    let maxX = 0, minY = 0, t = 0, caught = false, fx = 0;
    const lp = typeof drawBossVfxLoop === 'function' ? drawBossVfxLoop : null;
    if (lp) drawBossVfxLoop = function (cc, key) { if (key === 'sk_boomer') fx++; return lp.apply(this, arguments); };
    const di = CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage = function (im) { if (im === MEDIA_RAW.swingDualFx) fx++; return di.apply(this, arguments); };
    for (let i = 0; i < 150; i++) {
      player.update(1 / 60); player.vx = 0;
      if (!G.boomer) { caught = true; break; }
      t += 1 / 60;
      maxX = Math.max(maxX, (G.boomer.x - x0) * player.face);
      minY = Math.min(minY, G.boomer.y - y0);
      drawBoomer(c);
    }
    CanvasRenderingContext2D.prototype.drawImage = di; if (lp) drawBossVfxLoop = lp;
    return { thrown, room: G.roomId, maxX: Math.round(maxX), climb: Math.round(-minY), t: +t.toFixed(2), caught, fx };
  });
  check('A  it goes far: at least 350 px out', r.thrown && r.maxX >= 350, r);
  check('B  it climbs at least 80 px where it turns, and comes back down', r.climb >= 80 && r.caught, r);
  check('C  it comes home into her paw inside two seconds', r.caught && r.t < 2, r);
  check('D  drawn as the blades, never with the twin swirl\'s light', r.fx === 0, r);
  check('no page errors', !errs.length, errs.slice(0, 3));
  await b.close();
  console.log(bad ? '\n' + bad + ' failed' : '\nall good');
  process.exit(bad ? 1 : 0);
})();
