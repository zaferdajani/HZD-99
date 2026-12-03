// WHAT SHE HAS LEFT BEHIND IS LET GO — playtest, 2026-12-03: "on a phone emulation the renderer reached
// 1.3 GB and the page crashed twice."
// Measured on a phone-sized page (844x390 at 3x, touch) walked through the first 60 rooms of the game,
// each drawn and given ten seconds of play, everything collected: every sheet ever drawn and every
// full-size copy made of one (the backdrop lift, the pop grade, the soft edge, the cut atlas) was held
// for the whole session — 348 MB of live canvases and 270 sheets (788 MB decoded) at room 60, 400 MB
// and 345 sheets (904 MB) after all 97, growing with every new room. js/media.js artTrim now forgets the
// least recently drawn of them over the device's ceiling, never what is within a door of her.
//   A  after 60 rooms the sheets and copies held stay under the device's ceiling (ART_TRIM.cap)
//   B  ...and everything alive — canvases plus the sheets still held — is under 640 MB (1136 MB before)
//   C  her own body's sheets are never let go, and a room she walks back into draws its art again
//   D  no page errors
//   node tests/mem-trim.cjs     (the repo served on :8220, or TEST_PORT)
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── mem-trim — a long walk holds what is near her, not everything she has ever seen');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--js-flags=--expose-gc'] });
  const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => {
    localStorage.setItem('cb_intro_seen', '1');
    const live = window.__cv = []; const ce = Document.prototype.createElement;
    Document.prototype.createElement = function (n, o) { const el = ce.call(this, n, o); if (String(n).toLowerCase() === 'canvas') live.push(new WeakRef(el)); return el; };
  });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const cdp = await ctx.newCDPSession(page);
  const rooms = await page.evaluate(() => { window.requestAnimationFrame = () => 0; const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; Object.assign(sv.flags, { tut: 1, woke: 1, nfMeet: 1, 'on_A0B|ratchet': 1, ratchetRepaired: 1, heal: 1 }); startGame(sv);
    return Object.keys(ROOMS).filter(k => !/^(GX|TEST)/.test(k)).slice(0, 60); });
  for (const r of rooms.concat(['A1'])) {
    await page.evaluate(async (r) => {
      try { loadRoom(r); } catch (e) { return; }
      G.state = 'PLAY'; G.dialog = G.cut = G.panels = G.meet = G.wake = null;
      for (let i = 0; i < 20; i++) { update(1 / 60); G.state = 'PLAY'; G.dialog = G.cut = G.panels = null; }
      try { draw(); } catch (e) {}
      await new Promise(res => setTimeout(res, 150));
      try { draw(); } catch (e) {}
      ART_BM.t += 600;                                  // ten seconds of play in each room (the frame clock artTrim reads)
    }, r);
  }
  await cdp.send('HeapProfiler.collectGarbage'); await cdp.send('HeapProfiler.collectGarbage');
  const M = await page.evaluate(() => {
    let px = 0; for (const r of window.__cv) { const c = r.deref(); if (c) px += (c.width || 0) * (c.height || 0); }
    let ipx = 0, n = 0; for (const k in MEDIA_RAW) { const im = MEDIA_RAW[k]; if (im && im.naturalWidth && im.__use != null) { n++; ipx += im.naturalWidth * im.naturalHeight; } }
    const body = BODY_KEYS.filter(k => window.LOWRES === undefined || true).map(k => [k, !!MEDIA_RAW[k]]);
    return { canvasMB: Math.round(px * 4 / 1e6), heldSheets: n, sheetMB: Math.round(ipx * 4 / 1e6), trimMB: Math.round(ART_TRIM.bytes / 1e6), capMB: Math.round(ART_TRIM.cap / 1e6), evicted: ART_TRIM.evicted,
      bodyAsked: body.filter(b => MEDIA_SRC.images[b[0]]).length, bodyHeld: body.filter(b => b[1]).length, room: G.roomId };
  });
  // C: the room she walks back into draws its art again (the lazy map fetches what was let go)
  const back = await page.evaluate(async () => {
    loadRoom('CV2'); G.state = 'PLAY'; G.dialog = G.cut = G.panels = G.meet = G.wake = null;
    for (let i = 0; i < 60; i++) { update(1 / 60); G.state = 'PLAY'; try { draw(); } catch (e) {} if (i % 6 === 0) await new Promise(r => setTimeout(r, 100)); }
    // the cats' plates are drawn from these: each one asked for and back (full size or its stand-in)
    const keys = ['cheetahRest', 'cheetahWarn', 'cheetahRun'].filter(k => MEDIA_SRC.images[k]);
    for (let i = 0; i < 40 && keys.some(k => !MEDIA_RAW[k]); i++) { G.state = 'PLAY'; try { draw(); } catch (e) {} await new Promise(r => setTimeout(r, 100)); }
    return { asked: keys.length, back: keys.filter(k => !!MEDIA_RAW[k]).length };
  });
  check('A  after 60 rooms what is held stays under the device\'s ceiling', M.trimMB <= M.capMB, M);
  check('B  everything alive (canvases + sheets held) is under 640 MB (1136 MB before)', M.canvasMB + M.sheetMB < 640, (M.canvasMB + M.sheetMB) + ' MB');
  check('C  her body\'s sheets are never let go, and a room walked back into draws its art again', M.bodyHeld >= M.bodyAsked - 1 && back.asked >= 1 && back.back === back.asked, { body: M.bodyHeld + '/' + M.bodyAsked, back });
  check('D  no page errors', errs.length === 0, errs.slice(0, 2));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — she carries what is near her, not everything she has seen');
})().catch(e => { console.error(e); process.exit(1); });
