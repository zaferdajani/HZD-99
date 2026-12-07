// TALONHOST IS A FALCON, AND A LATE FIGHT (owner, 2026-12-07: "it was super easy to kill for a boss that's late in
// the game. It should be harder than this and more challenging and more realistic"). Before: a walk-in masher killed
// it in 6.7 s. Its signature is now the peregrine's stoop (js/entities.js TALON_STOOP): she climbs over the cat, locks,
// and drops; a miss buries her talons (the opening), a hit binds and drops the cat. Blows outside her openings turn
// on her hide, and an opening has a price, not a bill (TALON_OPEN_CAP).
//   A  the masher and the back-bouncer never win; the heal-trader loses at least two in three (three seeds each)
//   B  a player who reads the stoop wins at least two in three, inside two minutes
//   C  the reader's wins are not the stoop's: she is never bound
//   D  no page errors, no bot errors
// Every fight starts as the story has her there (js/landing.js lpFightLoad: her loadout replayed from the road).
//   node tests/talonhost.cjs      (needs the repo served on TEST_PORT, default 8220)
const path = require('path');
const { chromium } = require('playwright');
const { fight } = require('./gauntlet/lib.cjs');
const BOT = n => require(path.join(__dirname, 'gauntlet', 'bots', n + '.cjs')).bot;
let bad = 0;
const check = (n, ok, d) => { console.log('  ' + (ok ? 'ok  ' : 'FAIL') + ' ' + n + (d != null ? '  ' + JSON.stringify(d) : '')); if (!ok) bad++; };
(async () => {
  console.log('── talonhost — the falcon\'s stoop: a masher dies, a reader wins');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const runs = {};
  for (const bot of ['brood_mash', 'any_pogo', 'any_healtrade', 'brood_skilled']) {
    runs[bot] = [];
    for (const seed of [1, 2, 3]) runs[bot].push(await fight({ boss: 'brood', seed, bot: BOT(bot), secs: 150, browser, landing: true }));
  }
  const sum = rs => rs.map(r => ({ won: r.won, secs: r.secs, cores: r.coresLost, bound: (r.hurtBy || {})['brood.bind'] || 0 }));
  for (const b of ['brood_mash', 'any_pogo']) check('A  ' + b + ' never wins', runs[b].every(r => !r.won), sum(runs[b]));
  // (the heal-trader is a masher that mends at three cores: with the eight the story gives her by now it can grind a
  // win out of the openings — at most one run in three, and never a quick one)
  const ht = runs.any_healtrade;
  check('A  any_healtrade loses at least two in three, and never wins inside 40 s', ht.filter(r => r.won).length <= 1 && ht.every(r => !r.won || r.secs >= 40), sum(ht));
  const rd = runs.brood_skilled, wins = rd.filter(r => r.won);
  check('B  the reader wins at least two in three, inside two minutes', wins.length >= 2 && wins.every(r => r.secs <= 120), sum(rd));
  check('C  ...and is never bound', rd.every(r => !((r.hurtBy || {})['brood.bind'])), sum(rd));
  const errs = Object.values(runs).flat().flatMap(r => r.pageErrors.concat(r.botError ? [r.botError] : []));
  check('D  no page errors, no bot errors', !errs.length, errs.slice(0, 3));
  await browser.close();
  console.log(bad ? '\n' + bad + ' failed' : '\nall good');
  process.exit(bad ? 1 : 0);
})();
