// Every power handed over must teach itself, wait for the player to use it,
// tick, and then never appear again (owner's ledger: "tell the player what they
// have" — and "do not waste the player's time": a lesson she has done is never
// taught twice).
//
// For each of the four powers a guardian hands over (dash, djump, wall, emp):
//   - grantMod opens the card and starts the lesson in the room she is in;
//   - nothing is learned before she does it (the flag waits for the deed);
//   - doing it, held across real frames, ticks the lesson and saves the flag;
//   - the lesson then goes, and granting the power again teaches nothing.
// And the case that dropped a done lesson unsaved (2026-12-06): she does the
// dash and is through the room's edge before the 1.1 s tick has run — the
// lesson goes with the room (k1-lair L), the deed stays learned, so the next
// grant does not teach it again. The same after a reload of the save.
//
// The save starts past NULLFANG's meeting in A2 (flags.nfMeet), so his scripted
// pages do not take the frame in the middle of a lesson; nothing here forces
// G.state over an open screen except the item card the grant itself opened.
const { chromium } = require('playwright');
const OUT = require('path').join(__dirname, 'out/');
const fails = [];
const check = (name, ok, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); if (!ok) fails.push(name); };
const URL = 'http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html';
const IDS = ['dash', 'djump', 'wall', 'emp'];

// a fresh run in a quiet room of the meadow, with the meeting already behind her
async function fresh(p) {
  await p.evaluate(() => {
    const sv = newSave(1); sv.time = 99; sv.flags.tut = 1; sv.flags.nfMeet = 1;
    startGame(sv); loadRoom('A2');
  });
  await p.waitForTimeout(600);
}
// what the frame is doing, read in one go
const state = (p, id) => p.evaluate((id) => ({
  st: G.state, lesson: G.lesson && G.lesson.id, hold: G.lesson ? +G.lesson.hold.toFixed(2) : null,
  flag: !!(G.save.flags && G.save.flags['les_' + id]), room: G.roomId,
  panels: G.panels && G.state === 'PANELS' ? G.panels.seq.id : null, meet: !!G.meet,
}), id);
// grant the power the way a guardian does; the card it opens is read, then put away
const grant = (p, id) => p.evaluate((id) => {
  G.state = 'PLAY'; G.dialog = null;
  grantMod(id);
  const card = G.dialog && G.dialog.item ? G.dialog.lines[0] : null;
  if (G.dialog && G.dialog.item) { G.dialog = null; G.state = 'PLAY'; }
  return { card, lesson: G.lesson && G.lesson.id, room: G.lesson && G.lesson.room, key: tutHand(MOD_LESSON[id]) };
}, id);
// do it: hold the condition true across REAL frames, the way doing it would, and
// report the first moment the lesson ticks (or what is there after `frames`)
const doIt = (p, id, frames) => p.evaluate(([id, frames]) => new Promise((res) => {
  let n = 0;
  const iv = setInterval(() => {
    const L = G.lesson;
    if ((L && L.id === id && L.hold > 0) || ++n > frames) {
      clearInterval(iv);
      res({ hold: L ? +L.hold.toFixed(2) : null, flag: !!G.save.flags['les_' + id], n });
      return;
    }
    player.volts = 99;
    if (id === 'dash') player.dashT = 0.2;
    if (id === 'djump') { player.on = false; player.airJumps = 0; }
    if (id === 'wall') player.wallSlide = 1;
    if (id === 'emp') player.castCD = 0.4;
  }, 16);
}), [id, frames]);

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => localStorage.setItem('cb_intro_seen', '1'));
  await p.goto(URL);
  await p.waitForTimeout(3500);
  await fresh(p);

  // ---- A. each power teaches itself once -----------------------------------
  for (const id of IDS) {
    const before = await state(p, id);
    const open = await grant(p, id);
    check(`A ${id}: the grant shows its card and starts its lesson in this room`,
      !!open.card && open.lesson === id && open.room === before.room, JSON.stringify(open));
    if (id === 'dash') { await p.waitForTimeout(300); await p.screenshot({ path: OUT + 'lesson.png' }); }
    const idle = await state(p, id);
    check(`A ${id}: not learned before she does it`, idle.lesson === id && !idle.flag, JSON.stringify(idle));
    const used = await doIt(p, id, 120);
    check(`A ${id}: doing it ticks the lesson and saves it at once`, used.hold > 0 && used.flag, JSON.stringify(used));
    await p.waitForTimeout(1600);
    const after = await state(p, id);
    check(`A ${id}: the lesson is done and gone, still learned, the frame its own`,
      !after.lesson && after.flag && after.st === 'PLAY' && !after.panels && !after.meet, JSON.stringify(after));
  }
  // ...and none of them comes back
  for (const id of IDS) {
    const again = await grant(p, id);
    check(`A ${id}: granted again, it is not taught twice`, !again.lesson, JSON.stringify(again));
  }

  // ---- B. done, then through the door before the tick ----------------------
  await fresh(p);
  const g = await grant(p, 'dash');
  check('B the dash lesson starts', g.lesson === 'dash', JSON.stringify(g));
  const u = await doIt(p, 'dash', 120);
  check('B she dashes: it ticks and is learned', u.hold > 0 && u.flag, JSON.stringify(u));
  // through the room's edge while the tick is still running
  const gone = await p.evaluate(() => { const was = G.roomId; loadRoom('A1'); return { was, now: G.roomId }; });
  await p.waitForTimeout(400);
  const s = await state(p, 'dash');
  check('B ...through the door before the tick ends: the chip went with the room, the deed stayed learned',
    gone.now !== gone.was && !s.lesson && s.flag, JSON.stringify({ gone, s }));
  const twice = await grant(p, 'dash');
  check('B ...and the next grant does not teach it again', !twice.lesson, JSON.stringify(twice));

  // ---- C. a reload keeps what she learned ----------------------------------
  // the save as the game wrote it to storage, read back after a real page reload
  const key = await p.evaluate(() => saveKeyFor(G.save.theme));
  await p.reload();
  await p.waitForTimeout(3500);
  const loaded = await p.evaluate((key) => {
    const raw = localStorage.getItem(key); if (!raw) return null;
    const sv = JSON.parse(raw); startGame(sv); loadRoom('A2');
    return { les_dash: !!(sv.flags && sv.flags.les_dash) };
  }, key);
  await p.waitForTimeout(600);
  const r = await grant(p, 'dash');
  check('C after a page reload the stored save has it learned, and the dash is not taught again',
    !!loaded && loaded.les_dash && !r.lesson, JSON.stringify({ loaded, r }));

  check('no page errors', !errs.length, errs.slice(0, 3).join(' | '));
  await b.close();
  if (fails.length) { console.log('\nFAILED: ' + fails.join(', ')); process.exit(1); }
  console.log('\nall lesson checks passed');
})().catch(e => { console.error(e); process.exit(1); });
