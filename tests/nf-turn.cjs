// NULLFANG TURNS AS A LION, NEVER AS PAPER (owner, 2026-12-05: "Nilfang turning around needs so much more frames to
// show it in realistic switching instead of looking 2D when it flips from left to right. We need to see its face, we
// need to see real live lion rotating"). js/beast.js beastTurnState.
//
// Played on the real build: the lair's fight, three minutes of it, the gauntlet's skilled bot reacting to him as he
// was 250 ms ago. Every frame he is drawn on the ground while his facing is between its two sides is counted:
//   A. he turns many times in a fight (the fight is not one-sided);
//   B. every frame he is drawn (read off the draw itself) is at his full width: the filmed take through a turn, the
//      whole side view off it — never the side view squeezed to a sliver and opened again mirrored (the paper flip: the
//      wind-ups used to do it — the cover, the swipe, the rear, the roar — and a stagger caught mid-turn hung there);
//   C. a turn plays the whole take, cell by cell (no turn skips more than two cells between frames);
//   D. it comes round through his FACE when he turns to face her and through his BACK when he turns away (the owner's
//      painted turns, tools/nf-turn-cut.py), both seen in a fight, never the wrong one.
const { chromium } = require('playwright');
const fails = [];
const check = (name, ok, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); if (!ok) fails.push(name); };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const p = await b.newPage({ viewport: { width: 844, height: 390 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await p.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
  await p.waitForFunction(() => typeof startGame === 'function' && typeof lairStep === 'function', { timeout: 30000 });
  const BOT = require('./gauntlet/bots/glitch_skilled.cjs').bot;
  const r = await p.evaluate(async (bot) => {
    let h = 7 * 2654435761 >>> 0; Math.random = () => ((h = Math.imul(h ^ (h >>> 15), 2246822519) + 0x9e3779b9 >>> 0) % 100000) / 100000;
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
    Object.assign(sv.flags, { woke: 1, tut: 1, gateOpened: 1, heal: 1, crystal: 1, opNote: 1, nfMeet: 1, sageTame_GA1D: 1, bossChime: 1, nfBreak: 1, mapSeen: 1 });
    startGame(sv); G.rescue = null;
    for (const k of LAIR_KEYS.concat(BEAST_STRIPS)) mediaFetch(k, true);
    for (let i = 0; i < 600 && !LAIR_KEYS.concat(BEAST_STRIPS).every(k => MEDIA_RAW[k] && MEDIA_RAW[k].naturalWidth); i++) await new Promise(r => setTimeout(r, 50));
    loadRoom('A4'); G.state = 'PLAY';
    const x0 = 4 * TILE, f = groundColumnAt(x0); player.x = x0; player.y = Math.min.apply(null, f) - player.h; player.on = true;
    const botFn = new Function('bo', 'P', 'ctx', 'return (' + bot + ')(bo, P, ctx);'), bctx = { dt: 1 / 60, frame: 0 }, hist = [];
    let T = performance.now(), turns = 0, inTurn = false, lastCell = -1, maxSkip = 0, front = 0, back = 0, filmed = 0, wrongWay = 0;
    const squeezed = {};
    for (let fr = 0; fr < 60 * 180; fr++) {
      for (const k in keys) keys[k] = 0; for (const k in keysP) keysP[k] = 0;
      if (G.dialog || G.state === 'DIALOG') { G.dialog = null; G.state = 'PLAY'; }
      if (player.cores <= 1) player.cores = 5;
      const bo = G.boss; if (!bo || bo.dead || G.state === 'PURIFY') break;
      if (!(bo.lair && bo.lair.on)) {
        hist.push({ st: bo.st, t: bo.t, x: bo.x, y: bo.y, w: bo.w, h: bo.h, cx: bo.cx(), vx: bo.vx || 0, vy: bo.vy || 0, face: bo.face || 0, on: bo.on });
        if (hist.length > 120) hist.shift();
        bctx.seen = hist[Math.max(0, hist.length - 16)]; bctx.frame = fr;
        try { botFn(bo, player, bctx); } catch (e) {}
      }
      T += 1000 / 60; mainLoop(T);
      const turn = beastTurnState(bo), fv = bo.faceVis == null ? -1 : bo.faceVis;
      // (how far round he is drawn: a turn to the left plays the cells mirrored, so its cell c stands where the
      // turn to the right's cell 23 - c does — a reversal mid-turn changes the cell index, not the picture)
      if (turn) {
        const v = (turn.mirror ? (turn.cells - 1 - turn.cell) : turn.cell) * 24 / turn.cells;   // (in the 24-cell take's steps)
        if (!inTurn) {
          inTurn = true; turns++; lastCell = v;
          // which way round, against where she is as he starts it
          const toward = (Math.sign(player.x + player.w / 2 - bo.cx()) || 1) === (bo.face || 1);
          const k = turn.S && turn.S.key;
          if (k === 'beastStudioTurnFront') { front++; if (!toward) wrongWay++; }
          else if (k === 'beastStudioTurnBack') { back++; if (toward) wrongWay++; }
          else filmed++;
        }
        else { maxSkip = Math.max(maxSkip, Math.abs(v - lastCell)); lastCell = v; }
      } else inTurn = false;
      // drawn on the ground, between its two sides, and not the filmed turn: the side view squeezed (the paper flip)
      G.toasts = []; draw(T);
      if (!/^(lurk|lurkwarn|lurkpounce)$/.test(bo.st) && !bo.dead && (bo._drawTa == null || bo._drawTa < 0.98)) squeezed[bo.st + (bo.stagT > 0 ? ' (staggered)' : '')] = (squeezed[bo.st + (bo.stagT > 0 ? ' (staggered)' : '')] || 0) + 1;
    }
    return { turns, squeezed, maxSkip, front, back, filmed, wrongWay };
  }, BOT);
  check('A he turns many times in three minutes of the fight', r.turns >= 10, 'turns ' + r.turns);
  check('B every frame between his two sides is a cell of the filmed turn: never the side view squeezed and mirrored (the paper flip)',
    Object.keys(r.squeezed).length === 0, JSON.stringify(r.squeezed));
  check('C a turn plays its take cell by cell (at most two cells between frames)', r.maxSkip <= 2, 'largest step ' + r.maxSkip);
  check('D he turns through his FACE when he comes round to face her and through his BACK when he turns away — the painted turns, both seen, never the wrong way round',
    r.front >= 3 && r.back >= 3 && r.wrongWay === 0 && r.filmed === 0, JSON.stringify({ front: r.front, back: r.back, wrongWay: r.wrongWay, filmedFallback: r.filmed }));
  check('no page errors', errs.length === 0, errs.slice(0, 3).join(' | '));
  await b.close();
  if (fails.length) { console.log('\nFAILED: ' + fails.join(', ')); process.exit(1); }
  console.log('\nOK — he turns as the lion turns, the whole way round');
})().catch(e => { console.error(e); process.exit(1); });
