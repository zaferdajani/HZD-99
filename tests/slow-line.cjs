// ON A SLOW LINE THE ROOM SHE IS IN COMES FIRST (owner, 2026-12-04, on his phone: "most of the assets are not
// showing in the game"). Measured at 250 KB/s before the fix: 415 requests in flight a minute after New Game —
// the preloader freed its two slots on a timer, not when a sheet landed, and an iPhone (no
// navigator.connection) was taken for a desktop and fetched the whole game — while the waking room's own
// pictures had still not arrived, and the scene ran on without them.
//   A  a touch device that does not say its connection fetches what is near, not the whole game
//   B  the preloader puts no full-size sheet on the wire while 3 are already in flight
//   C  the waking scene holds its black (and says it is loading) until its pictures are in; then it plays
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + JSON.stringify(d) : '')); if (!ok) bad++; };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  console.log('── slow-line — the room she is in comes first');
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + PORT + '/index.html');
  await p.waitForFunction(() => typeof startGame === 'function' && typeof preloadPolicy === 'function', null, { timeout: 30000, polling: 250 });
  const A = await p.evaluate(() => {
    const conn = Object.getOwnPropertyDescriptor(Navigator.prototype, 'connection');
    const touch = Object.getOwnPropertyDescriptor(Navigator.prototype, 'maxTouchPoints');
    Object.defineProperty(navigator, 'connection', { get: () => undefined, configurable: true });
    Object.defineProperty(navigator, 'maxTouchPoints', { get: () => 5, configurable: true });
    const phone = preloadPolicy();
    Object.defineProperty(navigator, 'maxTouchPoints', { get: () => 0, configurable: true });
    const desk = preloadPolicy();
    return { phone, desk };
  });
  check('A  a phone that does not say its connection (every iPhone) fetches what is near, not the whole game', A.phone.far === false && A.desk.far === true, A);
  const B = await p.evaluate(() => {
    const sv = newSave(1); sv.flags.woke = 1; startGame(sv); G.wake = null; G.state = 'PLAY';
    PRE.on = 1; PRE.q.length = 0; PRE.inflight = 0;
    for (const k of ['fakeA', 'fakeB', 'fakeC']) MEDIA_PEND[k] = 2;
    const ks = Object.keys(MEDIA_SRC.images).filter(k => !MEDIA_RAW[k] && !MEDIA_PEND[k]).slice(0, 6);
    for (const k of ks) PRE.q.push([k, 3]);
    const before = PRE.q.length; preloadTick(); preloadTick(); const held = PRE.q.length;
    for (const k of ['fakeA', 'fakeB', 'fakeC']) delete MEDIA_PEND[k];
    PRE.inflight = 0; preloadTick(); const after = PRE.q.length;
    PRE.q.length = 0;
    return { before, held, after };
  });
  check('B  three sheets already on the wire: the preloader puts no full-size one more on it; with the wire free, it does', B.held === B.before && B.after < B.before, B);
  const C = await p.evaluate(() => {
    startGame(newSave(1));
    for (const k of WR_NEED) delete MEDIA_RAW[k];
    for (let i = 0; i < 60 * 5; i++) { update(1 / 60); clearP(); for (const k of WR_NEED) delete MEDIA_RAW[k]; }
    draw(performance.now());
    return { ph: G.wake && G.wake.ph, t: G.wake && G.wake.t, ready: G.wake && G.wake.ready, have: WR.have, need: WR_NEED.length };
  });
  check('C  its pictures missing, the waking scene holds its black: nothing has begun after five seconds', C.ph === 'black' && C.t === 0 && C.ready === false, C);
  await p.evaluate(() => { for (const k of WR_NEED) mediaFetch(k, 1); });
  await p.waitForFunction(() => WR_NEED.every(k => MEDIA_RAW[k] && MEDIA_RAW[k].naturalWidth), null, { timeout: 30000, polling: 250 });
  const C2 = await p.evaluate(() => { for (let i = 0; i < 60 * 3; i++) { update(1 / 60); clearP(); } return { ph: G.wake && G.wake.ph, t: G.wake && +G.wake.t.toFixed(2), ready: G.wake && G.wake.ready }; });
  check('C  ...and once they are in, it plays', C2.ready === true && C2.t > 2 && C2.ph !== 'black', C2);
  check('no page errors', errs.length === 0, errs.slice(0, 2));
  await b.close();
  console.log(bad ? bad + ' failed' : 'OK — the room she is in comes first');
  process.exit(bad ? 1 : 0);
})();
