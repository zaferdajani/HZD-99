// A FIRST VISIT ON A PHONE (owner, 2026-12-06, a private tab on his iPhone: "It fell back to the old music instead
// of the regular music, and there was no graphics... the first scene looks like very low in frame rate"). Nothing
// was cached, so the opening's theme, its film, 375 sound effects and the first room's art all went out on the
// line at once: the theme had no data for fourteen seconds, the music watchdog gave it up for the title track,
// and the film crawled.
//
// On the real build, as an iPhone loads it (touch, no navigator.connection, no Ogg), over a throttled line, from
// New Game into the opening film:
//   A. the film's clips are the light cut (assets/video/light/), never the masters;
//   B. while the film plays, none of the sound bank's tail goes out (only its core set, before);
//   C. the film plays under her theme (the title slot's lead): nothing is marked dead, no other track plays, and
//      the retired history track (mus_intro, owner 2026-12-06: "a redundant one that it was supposed to be deleted")
//      is neither shipped nor requested;
//   E. every film shipped is one the game plays (no superseded take left on disk);
//   D. the watchdog itself: a track that has not played a note yet, twenty seconds in with no error, is still
//      waiting (not rebuilt, not dead); with a real error it is let go as before.
const { chromium, devices } = require('playwright');
const fails = [];
const check = (name, ok, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); if (!ok) fails.push(name); };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium',
    args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ ...devices['iPhone 13 landscape'], deviceScaleFactor: 1 });
  await ctx.addInitScript(() => {
    try { Object.defineProperty(Navigator.prototype, 'connection', { get: () => undefined }); } catch (e) {}
    const cp = HTMLMediaElement.prototype.canPlayType;
    HTMLMediaElement.prototype.canPlayType = function (t) { return /ogg|webm/i.test(t) ? '' : cp.call(this, t); };
  });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  const cdp = await ctx.newCDPSession(p);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 60, downloadThroughput: 6e6 / 8, uploadThroughput: 1e6 / 8 });
  const reqs = []; const t0 = Date.now();
  p.on('request', r => reqs.push({ u: r.url().replace(/^https?:\/\/[^/]+\/(HZD-99\/)?/, '').split('?')[0], t: Date.now() - t0 }));
  await p.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html', { timeout: 90000 });
  await p.waitForFunction(() => typeof G !== 'undefined' && G.state === 'MENU', { timeout: 90000 });
  let cutAt = -1;
  for (let i = 0; i < 6 && cutAt < 0; i++) {
    await p.keyboard.press('Enter');
    await p.waitForTimeout(1500);
    if (await p.evaluate(() => G.state === 'CUT')) cutAt = Date.now() - t0;
  }
  check('New Game starts the opening film', cutAt >= 0);
  const core = await p.evaluate(() => AUDIO_CORE.map(k => audioSrc(MEDIA_SRC.audio[k])).filter(Boolean));
  const seen = [];
  for (let i = 0; i < 50; i++) {
    await p.waitForTimeout(500);
    const s = await p.evaluate(() => ({ st: G.state, key: RECNODE ? RECNODE.key : null, dead: Object.keys(MUS_DEAD) }));
    if (s.st !== 'CUT') break;
    seen.push(s);
  }
  const filmEnd = Date.now() - t0;
  const vids = reqs.filter(r => /^assets\/video\/.*\.mp4$/.test(r.u));
  check('A. the opening is played from the light cut on a phone', vids.length > 0 && vids.every(r => r.u.indexOf('assets/video/light/') === 0),
    vids.slice(0, 4).map(r => r.u).join(' '));
  const tail = reqs.filter(r => r.t > cutAt + 300 && r.t < filmEnd && /^assets\/(sfx|vox|aac)\//.test(r.u) && core.indexOf(r.u) < 0);
  check('B. no sound-bank tail on the wire while the film plays', tail.length === 0, tail.length + ' requests, e.g. ' + tail.slice(0, 3).map(r => r.u).join(' '));
  const dead = seen.length ? seen[seen.length - 1].dead : [];
  const other = seen.filter(s => s.key !== 'mus_hero').map(s => s.key);
  const retired = (await p.evaluate(() => !!(window.MUS_FILES && window.MUS_FILES.mus_intro))) || reqs.some(r => /mus_intro/.test(r.u));
  check('C. the film plays under her theme, never given up and never the retired history track', seen.length >= 10 && dead.length === 0 && other.length === 0 && !retired,
    seen.length + ' samples; dead [' + dead.join(',') + ']; other streams [' + [...new Set(other)].join(',') + ']; history track shipped ' + retired);
  const d = await p.evaluate(() => {
    const now = Date.now();
    const mk = (err) => ({ readyState: 0, networkState: err ? 3 : 2, currentTime: 0, paused: false, error: err ? { code: 4 } : null,
      src: 'x', play() { return Promise.resolve(); }, pause() {}, removeAttribute() {}, load() {} });
    const keep = RECNODE; const dead0 = Object.assign({}, MUS_DEAD); const fails0 = Object.assign({}, MUS_FAILS);
    const node = { el: mk(false), key: 'mus_probe', target: 0.5, bornAt: now - 20000, movedAt: now - 20000, lastT: 0 };
    RECNODE = node; musKick();
    const waited = RECNODE === node && !MUS_DEAD.mus_probe && !MUS_FAILS.mus_probe;
    const node2 = { el: mk(true), key: 'mus_probe2', target: 0.5, bornAt: now - 20000, movedAt: now - 20000, lastT: 0 };
    RECNODE = node2; musKick();
    const letGo = RECNODE !== node2 && MUS_FAILS.mus_probe2 >= 1;
    RECNODE = keep; for (const k in MUS_DEAD) if (!(k in dead0)) delete MUS_DEAD[k]; for (const k in MUS_FAILS) if (!(k in fails0)) delete MUS_FAILS[k];
    return { waited, letGo };
  });
  check('D. a track not yet started is waited for; a broken one is let go', d.waited && d.letGo, JSON.stringify(d));
  // E. nothing shipped that the game never plays (owner, 2026-12-06: the history track "was supposed to be
  // deleted... making it heavier than it should be"): every film on disk is named by the game's code
  const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
  const code = fs.readdirSync(path.join(root, 'js')).filter(f => f.endsWith('.js')).map(f => fs.readFileSync(path.join(root, 'js', f), 'utf8')).join('\n');
  const films = fs.readdirSync(path.join(root, 'assets/video')).filter(f => /\.(mp4|webm)$/.test(f)).map(f => f.replace(/\.\w+$/, ''));
  const unplayed = [...new Set(films)].filter(k => !new RegExp("['\"/]" + k + "['\".]|\\b" + k + ":").test(code));
  check('E. every film shipped is one the game plays', unplayed.length === 0, unplayed.join(' '));
  check('no page errors', errs.length === 0, errs.slice(0, 2).join(' | '));
  await b.close();
  console.log(fails.length ? '\nFAILED: ' + fails.join(', ') : '\nall passed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
