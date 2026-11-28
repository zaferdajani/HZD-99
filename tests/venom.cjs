// THE VENOM ON THE BLADE, and the Hum's road to it (owner, 2026-11-28: "Queen Hornet ... would give
// me Stinger or Venom to apply to my sword. That will cause Venom effect on enemies. Whenever I hit
// them, their life will be decreased by the venom. The venom will do effect for a certain period of
// time." — then: "instead of getting the poison from wasp, we can make it from a scorpion").
// js/venom.js, js/hum-road.js.
//   A  no venom before it is made; with it on, a sword blow poisons: the body keeps losing life after
//      the blow, for VENOM.dur seconds, then stops
//   B  blows stack it (more blows, more bite) up to VENOM.maxStack, and each blow refreshes the clock
//   C  claws carry none; the venom turned off in Gear lays none
//   D  a guardian takes less and is never taken below VENOM.bossFloor of its life by it; the Eye's
//      agents are never poisoned
//   E  an ordinary machine the venom finishes goes down
//   F  it is SEEN on the body (green drawn over it) and only while it bites
//   G  THE ROAD: Wick's wax cell opens to a blow; the three vats each give one nectar once; Wick will
//      not make it without the stinger and three nectars; with them he does, and the blade has it
//      (venomMade, venomOn, the card); the Gear row is there and turns it off and on
//   H  SMOKER's fragment charts the Hum's hidden rooms on the map
//   I  its words are there in all five languages
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── venom — the scorpion\'s sting in her blade, and Wick who puts it there');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' }); const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const R = await page.evaluate(() => {
    const out = {};
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
    Object.assign(sv.flags, { tut: 1, woke: 1, heal: 1, nfMeet: 1, crystal: 1 }); sv.weaponMode = 'single';
    startGame(sv); loadRoom('A2'); G.state = 'PLAY'; G.dialog = G.cut = G.meet = G.wake = G.tut = null; G.zoneToast = null;
    let T = performance.now();
    const tick = (n) => { for (let i = 0; i < (n || 1); i++) { T += 1000 / 60; mainLoop(T); } };
    const S = (sec) => tick(Math.round(sec * 60));
    G.enemies.length = 0; G.boss = null;
    player.x = 60; player.y = 13 * TILE - player.h; player.vx = player.vy = 0; player.iT = 99;
    const foe = (hp) => { const e = new Enemy('crawler', 600, 13 * TILE - 30); e.hp = e.hpMax = hp || 400; e.hypnoT = 1e9; e.vx = 0; G.enemies.push(e); return e; };
    const blow = (e, dm, move) => dealDmg(e, dm || 20, null, e.x + e.w / 2, e.y + e.h / 2, true, move || 'slash');
    // A
    { const e = foe(); blow(e); const h0 = e.hp; S(2); out.before = { laid: !!(e.venom && e.venom.t > 0), lost: h0 - e.hp }; e.dead = true; G.enemies.length = 0; }
    G.save.flags.venomMade = 1; G.save.flags.venomOn = 1;
    { const e = foe(); blow(e); const h0 = e.hp; S(1); const h1 = e.hp; S(VENOM.dur); const h2 = e.hp; S(2); const h3 = e.hp;
      out.one = { after1s: h0 - h1, during: h0 - h2, afterEnd: h2 - h3, laid: e.venom && e.venom.n }; G.enemies.length = 0; }
    // B
    { const e = foe(); blow(e); blow(e); blow(e); blow(e); const n = e.venom.n; const h0 = e.hp; S(1); out.three = { n, after1s: h0 - e.hp };
      S(2.5); const tLeft = e.venom.t; blow(e); out.refresh = { before: +tLeft.toFixed(2), after: +e.venom.t.toFixed(2) }; G.enemies.length = 0; }
    // C
    { equipWeapon('claws'); const e = foe(); blow(e); out.claws = !!(e.venom && e.venom.t > 0); equipWeapon('single'); G.enemies.length = 0; }
    { G.save.flags.venomOn = 0; const e = foe(); blow(e); out.off = !!(e.venom && e.venom.t > 0); G.save.flags.venomOn = 1; G.enemies.length = 0; }
    // D: a guardian
    { const b = new Boss('brood', 500, 200); b.hp = b.hpMax = 300; G.boss = b;
      const e2 = foe(); blow(e2); blow(e2); blow(e2); const hE0 = e2.hp; S(1); const enemyBite = hE0 - e2.hp; e2.dead = true; G.enemies.length = 0;
      b.venom = null; venomApply(b, 20); venomApply(b, 20); venomApply(b, 20); const hB0 = b.hp; S(1); const bossBite = hB0 - b.hp;
      b.hp = Math.ceil(b.hpMax * VENOM.bossFloor) + 2; venomApply(b, 400); S(VENOM.dur); out.boss = { enemyBite, bossBite, floorHp: b.hp, floor: Math.ceil(b.hpMax * VENOM.bossFloor), dead: !!b.dead };
      G.boss = null; }
    { const a = new Enemy('crawler', 600, 13 * TILE - 30); a.kind = 'sage'; out.agent = venomApply(a, 20); }
    // E
    { const e = foe(30); blow(e, 22); const alive = !e.dead; S(VENOM.dur); out.finish = { aliveAfterBlow: alive, downed: !!(e.dead || e.disabled || e.hp <= 0) }; G.enemies.length = 0; }
    // F: seen — the venom's own draw puts green on the body, and nothing once it is spent
    { const e = foe(); const cv = document.createElement('canvas'); cv.width = 960; cv.height = 540; const c2 = cv.getContext('2d');
      const green = () => { const d = c2.getImageData(0, 0, 960, 540).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 40 && d[i + 1] > d[i] + 30 && d[i + 1] > d[i + 2] + 30) n++; return n; };
      c2.save(); c2.translate(-e.x + 400, -e.y + 200); venomDrawOn(c2, e); c2.restore(); const none = green();
      blow(e); blow(e); c2.clearRect(0, 0, 960, 540); c2.save(); c2.translate(-e.x + 400, -e.y + 200); venomDrawOn(c2, e); c2.restore(); const some = green();
      S(VENOM.dur + 0.5); c2.clearRect(0, 0, 960, 540); c2.save(); c2.translate(-e.x + 400, -e.y + 200); venomDrawOn(c2, e); c2.restore(); const spent = green();
      out.seen = { none, some, spent }; G.enemies.length = 0; }
    // G: the road
    G.save.flags.venomMade = 0; G.save.flags.venomOn = 0;
    const wick = { type: 'wick', x: 300, y: 13 * TILE - 60, w: 44, h: 60 };
    const vats = ['v1', 'v2', 'v3'].map((v, i) => ({ type: 'nectar', extra: v, x: 400 + i * 60, y: 13 * TILE - 40, w: 34, h: 40 }));
    G.statics.push(wick, ...vats);
    const hb = { x: wick.x + 4, y: wick.y + 10, w: 30, h: 30 };
    out.label0 = humNearLabel(wick);
    humStrike(hb, { set: new Set() }); out.woke = !!G.save.flags.wickWoke; G.dialog = null;
    humInteract(wick); out.noStinger = !G.save.flags.venomMade; G.dialog = null;
    const closeCards = () => { G.dialog = null; G.state = 'PLAY'; if (typeof OVERLAY_Q !== 'undefined' && Array.isArray(OVERLAY_Q)) OVERLAY_Q.length = 0; };
    humInteract(vats[0]); closeCards(); humInteract(vats[0]); closeCards(); out.oneNectar = humNectarCount();
    G.save.flags.stinger = 1;
    humInteract(wick); const d1 = G.dialog; G.dialog = null; out.stingerOnly = !G.save.flags.venomMade && !!d1;
    humInteract(vats[1]); closeCards(); humInteract(vats[2]); closeCards(); out.nectars = humNectarCount();
    humInteract(wick); const d = G.dialog; out.forgeAsk = !!d;
    if (d && d.onEnd) { const f = d.onEnd; closeCards(); f(); }
    let card = null; const SI = window.showItem; window.showItem = function (n, ds) { card = n; return SI.apply(this, arguments); };
    S(1.5); window.showItem = SI;
    out.made = { venomMade: !!G.save.flags.venomMade, venomOn: !!G.save.flags.venomOn, stingerSpent: !G.save.flags.stinger, card };
    G.dialog = null; G.state = 'PLAY';
    const rows = gearRows(G.save), vr = rows.find(r => r.id === 'venom');
    out.gear = { row: !!vr, on: vr && vr.installed };
    G.crestIdx = rows.indexOf(vr); gearActivate(); out.gearOff = !G.save.flags.venomOn; gearActivate(); out.gearOn = !!G.save.flags.venomOn;
    // H
    ROOMS.F6 = ROOMS.F6 || { zone: 'F', w: 30, h: 17, exits: {}, ents: [], _testOnly: 1 };
    G.save.charted = {}; G.save.flags.carrierNote = 1; G.save.flags.carrierCharted = 0; S(0.1);
    out.charted = !!G.save.charted.F6;
    if (ROOMS.F6._testOnly) delete ROOMS.F6;
    // I
    out.words = {};
    for (const L of ['en', 'ar', 'tr', 'zh', 'ru']) { LANG = L; out.words[L] = ['n_wick', 'hum_venom', 'hum_venomd', 'hum_venom_card', 'hum_wick_wake1', 'hum_wick_scorpion', 'hum_wick_need', 'hum_nectar', 'hum_cut_wax'].filter(k => { const v = t(k); return !v || v === k || (L !== 'en' && L !== 'tr' && (() => { const e0 = LANG; LANG = 'en'; const e = t(k); LANG = e0; return v === e; })()); }); }
    LANG = 'en';
    return out;
  });
  check('A  no venom before it is made', !R.before.laid && R.before.lost === 0, R.before);
  check('   ...made and on, one sword blow poisons: life keeps falling after the blow, through its time, then stops', R.one.after1s > 0 && R.one.during > R.one.after1s && R.one.afterEnd === 0, R.one);
  check('B  blows stack it, up to three doses, and bite harder', R.three.n === 3 && R.three.after1s >= R.one.after1s * 2.5, { three: R.three, one: R.one.after1s });
  check('   ...and each blow refreshes its clock', R.refresh.after > R.refresh.before + 2, R.refresh);
  check('C  claws carry none', !R.claws);
  check('   ...turned off in Gear, it lays none', !R.off);
  check('D  a guardian takes less than an ordinary machine', R.boss.bossBite > 0 && R.boss.bossBite < R.boss.enemyBite, R.boss);
  check('   ...and the venom never takes a guardian below its floor, nor kills it', R.boss.floorHp >= R.boss.floor && !R.boss.dead, R.boss);
  check('   ...the Eye\'s agents are never poisoned', R.agent === false);
  check('E  an ordinary machine the venom finishes goes down', R.finish.aliveAfterBlow && R.finish.downed, R.finish);
  check('F  it is seen on the body while it bites, and gone when it is spent', R.seen.none === 0 && R.seen.some > 20 && R.seen.spent === 0, R.seen);
  check('G  Wick\'s wax cell is cut, and a blow opens it', R.label0 === 'Cut the wax' && R.woke, { label: R.label0, woke: R.woke });
  check('   ...no venom without the stinger; a vat gives its nectar once', R.noStinger && R.oneNectar === 1, { noStinger: R.noStinger, oneNectar: R.oneNectar });
  check('   ...the stinger alone is not enough: he asks for the three nectars', R.stingerOnly, R.stingerOnly);
  check('   ...with the stinger and three nectars he puts it in the blade, and says so', R.nectars === 3 && R.forgeAsk && R.made.venomMade && R.made.venomOn && R.made.stingerSpent && R.made.card === 'Venom', R.made);
  check('   ...its Gear row is there, on, and turns it off and on again', R.gear.row && R.gear.on && R.gearOff && R.gearOn, { gear: R.gear, off: R.gearOff, on: R.gearOn });
  check('H  SMOKER\'s fragment charts the Hum\'s hidden rooms', R.charted);
  check('I  its words are there in all five languages', Object.values(R.words).every(l => !l.length), R.words);
  check('   no page errors', errs.length === 0, errs.slice(0, 3));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — the scorpion\'s sting bites through her blade, and only her blade');
})().catch(e => { console.error(e); process.exit(1); });
