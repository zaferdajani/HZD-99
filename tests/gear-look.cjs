// SHE WEARS WHAT SHE HAS ON (owner, 2026-11-29, on the Gear screen: "hero should change look according
// to gear"). Her portrait on the Gear page (js/charmenu.js cmHeroFigure / cmWearLayers) is her bare
// turnaround cell with each worn thing laid on it, so it must CHANGE with every row she installs or
// takes off, and show nothing she does not have on:
//   A  bare claws: nothing on her back, and never the old armed turnaround (its steel sword is not her
//      sword: ledger, "wrong versions of the sword")
//   B  each worn thing changes the portrait's pixels against the bare one — the crystal blade, two
//      crossed, the joined blade, the venom on a blade, the Dash Jets — and the Hide Shirt once its hide is painted
//   C  each weapon is drawn with its own crystal art (blade_single for one and two, blade_joined)
//   D  taking a thing off takes it off: the portrait goes back to the bare one exactly
//   E  no page error
const { chromium } = require('playwright');
const PORT = process.env.TEST_PORT || 8220;
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + (typeof d === 'string' ? d : JSON.stringify(d)) : '')); if (!ok) bad++; };
(async () => {
  console.log('── gear-look — her Gear portrait wears what she has on, and nothing else');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium' });
  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.addInitScript(() => { localStorage.setItem('cb_intro_seen', '1'); window.requestAnimationFrame = () => 0; });
  await page.goto('http://127.0.0.1:' + PORT + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof startGame === 'function', { timeout: 30000 });
  const R = await page.evaluate(async () => {
    const KEYS = ['heroYawBare', 'heroYaw', 'bladeSingle', 'bladeJoined', 'jetpack'];
    for (const k of KEYS) mediaFetch(k, 1);
    for (let i = 0; i < 100 && !KEYS.every(k => MEDIA_RAW[k] && MEDIA_RAW[k].naturalWidth); i++) await new Promise(r => setTimeout(r, 100));
    const out = { missing: KEYS.filter(k => !(MEDIA_RAW[k] && MEDIA_RAW[k].naturalWidth)), shots: {}, art: {} };
    const shot = (name, mode, o) => {
      const sv = newSave(1); sv.time = 99; sv.storyVersion = 2;
      Object.assign(sv.flags, { tut: 1, woke: 1, heal: 1, nfMeet: 1, crystal: 1, crystal2: 1, connector: 1 });
      if (o.venom) Object.assign(sv.flags, { venomMade: 1, venomOn: 1 });
      if (o.shell) Object.assign(sv.flags, { shellOwned: 1, shellOn: 1 });
      if (o.dash) sv.abil.dash = 1;
      sv.weaponMode = mode;
      startGame(sv); loadRoom('A2'); G.state = 'PLAY'; G.dialog = G.cut = G.meet = G.wake = G.tut = null;
      cmOpen(); cmEnter('CREST'); CM.tabT = 1; CM.openT = 1; CM.snap = null;
      // only what the PORTRAIT asks for (the Jets and Boots sockets draw their own icons round the crest),
      // and the figure ALONE on a clean canvas: the card behind it is see-through over the world
      const asked = []; const F0 = window.cmArt;
      window.cmArt = function (k) { asked.push(k); return F0.apply(this, arguments); };
      const off = document.createElement('canvas'); off.width = 300; off.height = 320;
      const c0 = c; c = off.getContext('2d');
      // the venom's beads move with the clock: the clock is held still
      const pn = performance.now; performance.now = () => 1000;
      try { cmHeroFigure(150, 160, 260); } finally { performance.now = pn; window.cmArt = F0; c = c0; }
      const d = off.getContext('2d').getImageData(0, 0, 300, 320).data;
      // ...and the figure as the page draws it: the page must not throw
      draw(1000);
      out.shots[name] = d; out.art[name] = Array.from(new Set(asked.filter(s => /^(hero|blade|jetpack|sewerShell)/.test(s))));
      out.weapon = out.weapon || {}; out.weapon[name] = weaponMode();
    };
    shot('bare', 'claws', {});
    shot('single', 'single', {});
    shot('dual', 'dual', {});
    shot('joined', 'joined', {});
    shot('venom', 'single', { venom: 1 });
    shot('shell', 'claws', { shell: 1 });
    shot('jets', 'claws', { dash: 1 });
    shot('bare2', 'claws', {});
    const diff = (a, b) => { let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 40) n++; return n; };
    out.diff = {};
    for (const n of ['single', 'dual', 'joined', 'shell', 'jets', 'bare2']) out.diff[n] = diff(out.shots[n], out.shots.bare);
    out.diff.venomVsSingle = diff(out.shots.venom, out.shots.single);
    out.shirtTex = !!(MEDIA_SRC.images && MEDIA_SRC.images.hideShirtTex);
    out.diff.dualVsSingle = diff(out.shots.dual, out.shots.single);
    delete out.shots;
    return out;
  });
  check('   (the art is there)', !R.missing.length, R.missing);
  check('A  bare claws: her bare turnaround, nothing on her back, never the steel-sword turnaround',
    R.art.bare.includes('heroYawBare') && !R.art.bare.some(k => /^blade|jetpack|sewerShell/.test(k)) && !Object.values(R.art).some(l => l.includes('heroYaw')), R.art.bare);
  const MIN = 150;
  check('B  the crystal blade on her back changes her', R.diff.single > MIN, R.diff.single);
  check('   ...two crossed blades change her again', R.diff.dual > MIN && R.diff.dualVsSingle > MIN, [R.diff.dual, R.diff.dualVsSingle]);
  check('   ...the joined blade changes her', R.diff.joined > MIN, R.diff.joined);
  check('   ...the venom shows on the blade', R.diff.venomVsSingle > 8, R.diff.venomVsSingle);
  // (the Hide Shirt: worn ON her from its painted hide texture alone — until that lands nothing is drawn,
  //  and the rejected dome never is: tests/sewer.cjs)
  check('   ...the Hide Shirt changes her once its hide is painted, and nothing stands in for it before', R.shirtTex ? R.diff.shell > MIN : R.diff.shell === 0, { tex: R.shirtTex, diff: R.diff.shell });
  check('   ...the Dash Jets on her back change her', R.diff.jets > MIN, R.diff.jets);
  check('C  each weapon is drawn with its own crystal art',
    R.art.single.includes('bladeSingle') && R.art.dual.includes('bladeSingle') && R.art.joined.includes('bladeJoined') && !R.art.joined.includes('bladeSingle'), { single: R.art.single, dual: R.art.dual, joined: R.art.joined });
  check('D  taking it all off brings back the bare portrait exactly', R.diff.bare2 === 0, R.diff.bare2);
  check('E  no page error', !errs.length, errs.slice(0, 3));
  await browser.close();
  console.log(bad ? '\nFAILED: ' + bad + ' check(s)' : '\nOK — she wears what she has on');
  process.exit(bad ? 1 : 0);
})();
