// NO CODE-DRAWN STAND-IN FOR A DOOR'S STRUCTURE (the ledger: art is never faked by code; the owner, on a first
// visit, 2026-12-06, saw a dark code-drawn tent where Ratchet's booth stands while its picture was still on the
// way). The six shop-door structures — the trader's booth, the Oracle's shrine, the Tinker's forge, the Sage's
// carrel, the Nymph's hollow, the Kerf — each draw their own painted plate, and nothing at all until it is here.
//   A. with its plate missing, each draws no pixel, and asks for the plate as urgent;
//   B. with its plate here, each draws it (the door is never left invisible once the art has arrived).
const { chromium } = require('playwright');
const fails = [];
const check = (name, ok, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); if (!ok) fails.push(name); };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
  await p.waitForFunction(() => typeof drawBooth === 'function' && typeof startGame === 'function', { timeout: 30000 });
  const r = await p.evaluate(async () => {
    const sv = newSave(1); sv.time = 99; startGame(sv); loadRoom('A1'); G.state = 'PLAY';
    const set = [['drawBooth', 'boothFront'], ['drawOracleBooth', 'oracleBooth'], ['drawTinkerForge', 'forgeFront'],
      ['drawSageCarrel', 'carrelFront'], ['drawLumenHollow', 'hollowFront'], ['drawKerfStone', 'kerfFront']];
    for (const [, k] of set) mediaFetch(k, true);
    for (let i = 0; i < 400 && !set.every(([, k]) => MEDIA_IMG[k] && MEDIA_IMG[k].naturalWidth); i++) await new Promise(r => setTimeout(r, 50));
    const out = [];
    const ink = () => { const d = c.getImageData(0, 0, 960, 540).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++; return n; };
    const MF = mediaFetch;
    for (const [fn, k] of set) {
      const keep = MEDIA_RAW[k];
      // A: the plate taken away
      delete MEDIA_RAW[k]; if (typeof ART_BM !== 'undefined' && ART_BM.bm) delete ART_BM.bm[k];
      const asked = [];
      window.mediaFetch = function (key, urgent) { asked.push([key, !!urgent]); };
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 960, 540);
      window[fn](480, 400, null, 0.5);
      const without = ink();
      window.mediaFetch = MF;
      MEDIA_RAW[k] = keep;
      // B: the plate back
      c.clearRect(0, 0, 960, 540);
      window[fn](480, 400, null, 0.5);
      const withArt = ink();
      out.push({ fn, k, have: !!(MEDIA_IMG[k] && MEDIA_IMG[k].naturalWidth), without, urgent: asked.some(a => a[0] === k && a[1]), withArt });
    }
    return out;
  });
  for (const x of r) {
    check('A. ' + x.fn + ': nothing drawn while its plate is missing, the plate asked for urgently', x.without === 0 && x.urgent, x.without + ' px, urgent ' + x.urgent);
    check('B. ' + x.fn + ': its plate drawn once here', x.have && x.withArt > 2000, x.withArt + ' px');
  }
  check('no page errors', errs.length === 0, errs.slice(0, 2).join(' | '));
  await b.close();
  console.log(fails.length ? '\nFAILED: ' + fails.join(', ') : '\nall passed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
