// THE NEURAL TREE SAYS WHAT IT IS FOR, AND SHOWS WHAT IT SELLS (owner, 2026-11-29, with a screenshot of
// it: "this tree is unclear. The purpose is unclear. The skills are unclear. The graphics does not show
// the actual special move ... still using the linear circles and linear attacks. It does not show any
// flashy effect that encourages the player to unlock it, does not tell how to unlock it ... And there
// are similar things in it. Also, you could have added the rider skill here ... forking at the end").
//
//   A  ONE PURPOSE LINE, AND THE BRANCHES NAMED: the page says what IQ buys and where it comes from,
//      and every branch carries its name, in all five languages
//   B  A TREE, DRAWN AS ONE: Sharp Mind is the root of what IQ buys and the pack's first rung (earned
//      by beating the Alpha, never bought) the root of its branch; every other node hangs from a parent
//      drawn above it (or, at a fork, beside it); the pack is the last branch and forks at its end
//   C  NO TWO NODES ARE THE SAME THING: Combat Calculus (a harder finisher) and Long Rake (a longer
//      finisher) are one node now; a save that held Calculus holds Long Rake, and one that bought both
//      is given back Calculus's 20 IQ
//   D  EVERY MOVE IS SHOWN AS IT PLAYS: every IQ node but the root has a reel filmed in the game
//      (tools/skillreel.cjs), the file is on disk in its 6x3 sheet, the node draws its peak frame and
//      the card plays it — never a still cell and a circle of code light; and the powers a guardian
//      hands over (the dash, the jets' second jump, the EMP) play their reels on their cards too
//   E  EVERY NODE SAYS HOW IT IS GOT: hers; ready (with its price); needs IQ (how much, how much she
//      has, where IQ comes from); or shut (which node first, and its price)
//   F  A TAP SELECTS, A SECOND TAP LEARNS — nothing is bought by surprise; a node she cannot afford
//      costs nothing however often it is tapped
//   G  NOTHING OVERLAPS — sockets, names, branch plates, header, card, hint — in every language, with
//      every branch shown
//   H  THE PAGE FADES AS ONE: while the page opens, no picture on it is drawn brighter than the page
//   I  QUANTUM CLAW'S WAVE WEARS HER CLAW-LIGHT (the fired slash sheet), and its hit is the drawn
//      crescent (what looks sharp cuts)
//   K  THE KEYS MOVE ONE CELL (owner, 2026-11-30: "going up and down takes me to the end of the table instead
//      of one cell down, one cell up"): down and up walk a column one rung; up from a column's top is the
//      root, and down from the root goes back into THAT column, never to the far end of the table
//   J  no page errors
//
//   node tests/neural-tree.cjs        (needs the repo served; TEST_PORT picks the port, 8220 by default)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
const LANGS = ['en', 'ar', 'tr', 'zh', 'ru'];
(async () => {
  console.log('── neural-tree — what it is for, what each move looks like, and how each is got');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const R = await page.evaluate(async (LANGS) => {
    const sv = newSave(1); sv.time = 99; sv.storyVersion = 2; sv.scrap = 900; sv.iq = 32;
    Object.assign(sv.flags, { tut: 1, woke: 1, heal: 1, crystal: 1, connector: 1, pack: 1 });
    sv.arms = ['pack']; sv.packLv = 2; sv.skills = ['mind', 'calc', 'reflex'];
    startGame(sv); G.dialog = null; G.state = 'PLAY';
    for (const k of ['heroStates', 'ptSocket', 'slashFx'].concat(Object.keys(SKILL_REEL).map(i => 'skReel_' + (SKILL_REEL[i].src || i)))) mediaFetch(k, 1);
    await new Promise(r => setTimeout(r, 3000));
    const out = {};
    // A
    const keep = LANG; out.A = {};
    for (const L of LANGS) { LANG = L; out.A[L] = { purpose: t('sk_purpose'), branches: ['claws', 'body', 'crystal', 'pack'].map(b => t('skb_' + b)), names: skillNodes().map(q => q.kind === 'pack' ? t('pk_n_' + q.id) : t('sk_' + q.id)) }; }
    LANG = keep;
    // B
    const P = skillLayout().pool;
    out.B = { roots: P.filter(q => !q.parent).map(q => q.id), orphans: [], above: [],
      lastBranch: skillLayout().branches.slice(-1)[0].id,
      fork: ['alhowl', 'alride'].map(id => { const q = P.find(r => r.id === id); return q && [q.parent, q.y]; }) };
    for (const q of P) {
      if (!q.parent) continue;
      const p = P.find(r => r.id === q.parent);
      if (!p) { out.B.orphans.push(q.id); continue; }
      if (!(p.y < q.y || (p.y === q.y - 72 || Math.abs(p.x - q.x) > 60))) out.B.above.push(q.id);
    }
    // C
    const both = { skills: ['mind', 'calc', 'reach'], iq: 7 }; migrateSkills(both); migrateSkills(both);
    out.C = { calcNode: P.some(q => q.id === 'calc'), migrated: G.save.skills.slice(), reach: hasSkill('reach'), both };
    // D: reels, and what draws them
    out.D = { reels: Object.keys(SKILL_REEL), iq: P.filter(q => q.kind === 'iq' && q.parent).map(q => q.id), sizes: {}, nodeDraws: {}, cardDraws: {} };
    const src = id => SKILL_REEL[id].src || id; out.D.src = {}; for (const id of out.D.reels) out.D.src[id] = src(id);
    for (const id of out.D.reels) { const im = MEDIA_IMG['skReel_' + src(id)]; out.D.sizes[id] = im ? [im.naturalWidth || im.width, im.naturalHeight || im.height] : null; }
    const spy = (fn) => { const seen = new Set(), keepDI = CanvasRenderingContext2D.prototype.drawImage;
      CanvasRenderingContext2D.prototype.drawImage = function (im) { for (const id in SKILL_REEL) { const k = 'skReel_' + src(id); if (im === MEDIA_IMG[k] || im === MEDIA_RAW[k] || (typeof MEDIA_BMP !== 'undefined' && MEDIA_BMP[k] === im)) seen.add(id); } return keepDI.apply(this, arguments); };
      try { fn(); } finally { CanvasRenderingContext2D.prototype.drawImage = keepDI; } return [...seen]; };
    cmEnter('SKILLS'); CM.openT = 1; CM.tabT = 1;
    out.D.nodeDraws = spy(() => cmDrawSkills(performance.now()));
    for (const id of out.D.reels) out.D.cardDraws[id] = spy(() => drawSkillDemo(c, 700, 140, 228, 176, id, 0.4)).includes(id);
    // E: the words for each state
    LANG = 'en'; out.E = {};
    for (const q of P.filter(r => r.kind === 'iq')) { const S = cmSkillState(q); out.E[q.id] = { own: S.own, ready: S.ready, open: S.open, lines: S.lines.map(l => l[0]) }; }
    // F: a tap selects, a second learns; an unaffordable node costs nothing
    const tapAt = (id) => { const q = skillLayout().pool.find(r => r.id === id); tapMenu(q.x, q.y); update(1 / 60); clearP(); };
    G.save.iq = 100; G.save.skills = ['mind', 'reach', 'reflex']; cmEnter('SKILLS');
    const iq0 = G.save.iq;
    tapAt('router'); const afterOne = { iq: G.save.iq, has: hasSkill('router'), sel: skillLayout().pool[G.skillIdx].id };
    tapAt('router'); const afterTwo = { iq: G.save.iq, has: hasSkill('router') };
    G.save.iq = 5; tapAt('wave'); tapAt('wave'); tapAt('wave');
    out.F = { iq0, afterOne, afterTwo, poor: { iq: G.save.iq, has: hasSkill('wave') } };
    G.save.iq = 32; G.save.skills = ['mind', 'reach', 'reflex'];
    // G: overlaps, every language, every branch shown
    const hit = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
    const inside = (b) => b.x >= 0 && b.y >= 0 && b.x + b.w <= 960 && b.y + b.h <= 540;
    out.G = [];
    for (const L of LANGS) {
      LANG = L; const B = cmSkillBoxes();
      for (const b of B) if (!inside(b)) out.G.push(L + ' out ' + b.id);
      for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
        if (B[i].id.split(':')[0] === B[j].id.split(':')[0]) continue;
        if (hit(B[i], B[j])) out.G.push(L + ' ' + B[i].id + ' x ' + B[j].id);
      }
    }
    LANG = keep;
    // H: while the page opens, nothing on it is brighter than the page
    cmEnter('SKILLS'); CM.openT = 0.05; CM.tabT = 1; CM.lastDraw = performance.now();
    let worst = 0; const keepDI = CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage = function () { if (this === c) worst = Math.max(worst, this.globalAlpha); return keepDI.apply(this, arguments); };
    const keepBar = cmDrawBar; cmDrawBar = () => {};
    const keepBack = cmBackdrop; cmBackdrop = () => {};
    try { cmDraw(); } finally { CanvasRenderingContext2D.prototype.drawImage = keepDI; cmDrawBar = keepBar; cmBackdrop = keepBack; }
    const e = 1 - Math.pow(1 - Math.min(CM.tabT, CM.openT < 1 ? CM.openT : 1), 3);
    out.H = { worst: +worst.toFixed(3), page: +Math.max(0.05, e).toFixed(3) };
    // I: the wave
    G.state = 'PLAY'; G.dialog = null; G.save.skills = ['mind', 'reach', 'wave']; G.projs = [];
    player.atkCD = 0; player.swing = null; keysP.KeyX = 1; keys.KeyX = 1; update(1 / 60); clearP(); keys.KeyX = 0;
    const w = G.projs.find(p => p.clawWave);
    let drewSlash = false; const keepDI2 = CanvasRenderingContext2D.prototype.drawImage;
    CanvasRenderingContext2D.prototype.drawImage = function (im) { if (im === MEDIA_IMG.slashFx) drewSlash = true; return keepDI2.apply(this, arguments); };
    try { if (w) w.draw(c); } finally { CanvasRenderingContext2D.prototype.drawImage = keepDI2; }
    out.I = { wave: !!w, r: w && w.r, wantR: CLAW_WAVE.r, drawn: drewSlash, drawnH: CLAW_WAVE.h };
    // K: walk the keys
    G.save.skills = ['mind']; cmEnter('SKILLS'); G.state = 'SKILLS';
    const Pk = skillLayout().pool, idOf = () => Pk[G.skillIdx | 0].id;
    const key = (a) => { keysP[KEYB[a][0]] = 1; updateSkills(); clearP(); return idOf(); };
    const go = (id) => { G.skillIdx = Pk.findIndex(q => q.id === id); };
    out.K = {};
    go('risecut'); out.K.upUpDown = [key('UP'), key('UP'), key('DOWN'), key('DOWN')];
    go('purity'); out.K.downs = [key('DOWN'), key('DOWN'), key('DOWN'), key('DOWN')];
    go('router'); out.K.ups = [key('UP'), key('UP'), key('DOWN')];
    G.skillCol = null; go('mind'); out.K.fresh = key('DOWN');
    out.K.colOf = Object.fromEntries(Pk.map(q => [q.id, q.branch]));
    return out;
  }, LANGS);
  // A
  const sameAsEn = (L) => LANGS.indexOf(L) > 0 && R.A[L].names.filter((n, i) => n === R.A.en.names[i]).length;
  check('A  one purpose line and every branch named, in all five languages (no skill name left in English)',
    LANGS.every(L => R.A[L].purpose && !/^sk_/.test(R.A[L].purpose) && R.A[L].branches.every(b => b && !/^skb_/.test(b))) && LANGS.slice(1).every(L => !sameAsEn(L)),
    LANGS.slice(1).map(L => L + ':' + sameAsEn(L)).join(' '));
  check('B  a tree drawn as one: Sharp Mind roots what IQ buys and the pack\'s first rung its branch; every node hangs from a parent above it or beside it at a fork; the pack is the last branch and forks at its end into the howl and the ride',
    R.B.roots.join() === 'mind,pack' && !R.B.orphans.length && !R.B.above.length && R.B.lastBranch === 'pack'
    && R.B.fork.every(f => f && f[0] === 'alcall') && R.B.fork[0][1] === R.B.fork[1][1], R.B);
  check('C  no two nodes are the same thing: Combat Calculus is folded into Long Rake, and a save that held it holds Long Rake, and one that bought both gets its 20 IQ back',
    !R.C.calcNode && R.C.reach && !R.C.migrated.includes('calc') && R.C.both.skills.join() === 'mind,reach' && R.C.both.iq === 27, R.C);
  const files = R.D.reels.filter(id => fs.existsSync(path.join(__dirname, '..', 'assets', 'ui', 'skills', R.D.src[id] + '.webp')));
  check('D  every IQ move is shown as it plays: a reel filmed in the game for every node but the root, on disk as a 6x3 sheet; the node draws its peak and the card plays it',
    R.D.iq.every(id => R.D.reels.includes(id)) && files.length === R.D.reels.length
    && R.D.reels.every(id => R.D.sizes[id] && Math.abs(R.D.sizes[id][0] / R.D.sizes[id][1] - (6 * 342) / (3 * 264)) < 0.01)
    && R.D.iq.every(id => R.D.nodeDraws.includes(id)) && R.D.reels.every(id => R.D.cardDraws[id]),
    { missing: R.D.iq.filter(id => !R.D.reels.includes(id)), files: files.length, sizes: R.D.sizes, nodeDraws: R.D.nodeDraws.length, card: R.D.cardDraws });
  const E = R.E;
  check('E  every node says how it is got: hers; ready with its price; needs IQ (how much, how much she has, where IQ comes from); or shut (which node first, and its price)',
    /Learned/.test(E.mind.lines[0]) && /Learned/.test(E.reach.lines[0])
    && /Needs 70 IQ — you have 32/.test(E.wave.lines[0]) && /Mind Nodes/.test(E.wave.lines[1])
    && /Learn Overvolt Router first/.test(E.triple.lines[0]) && /60 IQ/.test(E.triple.lines[1])
    && E.purity.ready && /30 IQ/.test(E.purity.lines[0]), E);
  check('F  a tap selects, a second tap learns (nothing bought by surprise); an unaffordable node costs nothing however often it is tapped',
    R.F.afterOne.iq === R.F.iq0 && !R.F.afterOne.has && R.F.afterOne.sel === 'router' && R.F.afterTwo.has && R.F.afterTwo.iq === R.F.iq0 - 40
    && R.F.poor.iq === 5 && !R.F.poor.has, R.F);
  check('G  nothing overlaps or leaves the frame — sockets, names, branch plates, header, card, hint — in every language with every branch shown', R.G.length === 0, R.G.slice(0, 6));
  check('H  the page fades as one: while it opens, no picture on it is brighter than the page', R.H.worst <= R.H.page + 0.001, R.H);
  check('I  Quantum Claw\'s wave wears her claw-light (the fired slash sheet), and its hit is the drawn crescent', R.I.wave && R.I.drawn && R.I.r === R.I.wantR && R.I.r * 2 >= R.I.drawnH * 0.6, R.I);
  { const K = R.K;
    check('K  from Rising Cut, up is Purity Edge, up again the root, down goes back to Purity Edge and then Rising Cut', JSON.stringify(K.upUpDown) === JSON.stringify(['purity', 'mind', 'purity', 'risecut']), K.upUpDown);
    check('K  down walks the crystal column one rung at a time and stops at its foot', JSON.stringify(K.downs) === JSON.stringify(['risecut', 'plunge', 'boomer', 'boomer']), K.downs);
    check('K  up from Overvolt Router is Predictive Reflex, then the root; down returns to the BODY column', JSON.stringify(K.ups) === JSON.stringify(['reflex', 'mind', 'reflex']), K.ups);
    check('K  down from the root the first time lands on a column under it, not the far end', K.fresh && K.colOf[K.fresh] !== 'claws' && K.colOf[K.fresh] !== 'pack', K.fresh);
  }
  check('J  no page errors', errs.length === 0, errs.slice(0, 3));
  await browser.close();
  if (bad) { console.log('\nFAILED: ' + bad); process.exit(1); }
  console.log('\nOK — the Neural Tree says what it is for and shows what it sells');
})().catch(e => { console.error(e); process.exit(1); });
