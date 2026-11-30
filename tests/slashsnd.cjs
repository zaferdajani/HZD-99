// Render the real sfx() through an OfflineAudioContext and measure it. A combat
// sound has to (a) start on the frame it is asked for, (b) read as three
// distinct claw passes rather than one wash, (c) sit at a sane level next to
// the sounds around it, and (d) get heavier on the third hit of the string.
//
// THE CRYSTAL IS A RECORDED SWORD (owner, 2026-11-27: "the old geeky useless sounds of hitting and
// jumping like Super Mario ... I asked for real sound effects", commit 626da731; ledger row
// `fight-foley`): the crystal's two slash synths — the sustained glass ring this harness used to
// look for, the double's lower ring — are gone. Her blade swings a CC0 recording of a sword cutting
// air (fl_swing1/2, tools/fight-audio.py), the third beat lower and heavier, the joined pair a hair
// BRIGHTER (js/audio.js sfxPlain 'atk'). So the weapons are measured with the recordings loaded, and
// what is checked is the new rule: every weapon's swing is heard, is a recording and not an
// oscillator, the blade is not the claw and rings on after the cut, and the joined pair sits ABOVE
// the single (it sat below while it was synthesised glass).
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/opt/pw-browsers/chromium', args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 960, height: 540 } });
  const errs = []; p.on('pageerror', e => errs.push(String(e)));
  await p.addInitScript(() => localStorage.setItem('cb_intro_seen', '1'));
  await p.goto('http://127.0.0.1:8220/index.html');
  await p.waitForTimeout(3500);
  await p.evaluate(() => { const sv = newSave(1); sv.time = 99; startGame(sv); });
  await p.waitForTimeout(700);
  console.log('player exists:', await p.evaluate(() => !!player));
  const r = await p.evaluate(async () => {
    const measure = async (fire) => {
      const off = new OfflineAudioContext(1, 44100, 44100);
      const save = AC; AC = off; MUTED = false;
      fire();
      const buf = await off.startRendering();
      AC = save;
      const d = buf.getChannelData(0);
      const bins = [];
      for (let i = 0; i < 500; i++) {
        let m = 0;
        for (let k = i * 44; k < (i + 1) * 44; k++) m = Math.max(m, Math.abs(d[k]));
        bins.push(m);
      }
      const peak = Math.max(...bins);
      let onset = -1, tail = 0;
      for (let i = 0; i < bins.length; i++) if (bins[i] > peak * 0.15) { onset = i; break; }
      for (let i = bins.length - 1; i >= 0; i--) if (bins[i] > peak * 0.02) { tail = i; break; }
      const hits = [];
      for (let i = 2; i < bins.length - 2; i++)
        if (bins[i] > peak * 0.3 && bins[i] >= bins[i - 1] && bins[i] > bins[i + 1])
          if (!hits.length || i - hits[hits.length - 1] > 5) hits.push(i);
      let zc = 0, n = Math.min(d.length, 6000);
      for (let i = 1; i < n; i++) if ((d[i] < 0) !== (d[i - 1] < 0)) zc++;
      return { peak: +peak.toFixed(3), onsetMs: onset, lenMs: tail, passes: hits.length,
               at: hits.slice(0, 6), edgeKHz: +(zc / 2 / (n / 44100) / 1000).toFixed(1) };
    };
    // spectral fingerprint over the whole render: centroid via zero-crossings
    // per window, and the RING — energy above ~1.8 kHz still present after the
    // cut (150-400 ms), which is the crystal's signature and the claw's absence
    const finger = async (fire) => {
      const off = new OfflineAudioContext(1, 44100, 44100);
      const save = AC; AC = off; MUTED = false;
      fire();
      const buf = await off.startRendering();
      AC = save;
      const d = buf.getChannelData(0);
      let zc = 0, n = 22050;
      for (let i = 1; i < n; i++) if ((d[i] < 0) !== (d[i - 1] < 0)) zc++;
      const centroid = zc / 2 / (n / 44100);
      // crude high-band ring: zero-cross rate AND amplitude inside 150-400ms
      let zr = 0, amp = 0;
      const a0 = Math.floor(0.15 * 44100), a1 = Math.floor(0.40 * 44100);
      for (let i = a0 + 1; i < a1; i++) {
        if ((d[i] < 0) !== (d[i - 1] < 0)) zr++;
        amp = Math.max(amp, Math.abs(d[i]));
      }
      const ringHz = zr / 2 / ((a1 - a0) / 44100);
      return { centroid: Math.round(centroid), ringHz: Math.round(ringHz), ringAmp: +amp.toFixed(3) };
    };
    const out = {};
    for (const beat of [0, 1, 2]) {
      player.combo = beat;
      out['slash beat ' + (beat + 1)] = await measure(() => sfx('atk'));
    }
    for (const k of ['hit', 'jump', 'dash']) out['(ref) ' + k] = await measure(() => sfx(k));
    // ---- THE THREE WEAPONS SOUND LIKE THREE WEAPONS -----------------------
    // wielded() reads the save flags, so the harness plays the player's whole
    // arsenal by setting them — the same route the real unlocks will take.
    //
    // HER VOICE IS SILENCED FOR THIS BLOCK, and that is the difference between
    // measuring a weapon and measuring a mix. sfx('atk') puts her bark on top
    // of whatever she is holding, the same bark for all three, and it is a
    // ~300 ms sample that lands squarely in the 150-400 ms window the ring is
    // read from. It swamped the crystal's actual signature — the claw scored a
    // 0.424 "ring" made entirely of her voice, against the crystal's real
    // 0.007 — and inverted the result while every number on screen looked
    // plausible. hzdSay() gates on HZDT, so parking that in the far future is
    // an off switch that needs no game-side flag. The voice itself is measured
    // in tests/hzdvox.cjs, which is where it belongs.
    //
    // It went unnoticed until the audio loader changed: nothing here ever
    // produced a user gesture, so her samples had simply never been decoded and
    // the harness had been measuring a voiceless claw by accident.
    HZDT = 1e18;
    // THE RECORDINGS, LOADED: a take not yet decoded is a swing the player does not hear once
    // (never an oscillator), so a harness that never decodes them measures silence
    audioOn(); MUTED = false;
    const takes = Object.keys(MEDIA_SRC.audio).filter(k => /^(fl_|hz_swing|hz_fin)/.test(k));
    for (const k of takes) mediaAudio(k);
    for (let n = 0; n < 150 && takes.some(k => !MBUF[k]); n++) await new Promise(r => setTimeout(r, 100));
    out.unloaded = takes.filter(k => !MBUF[k]);
    // what each swing is made of: recordings asked for, oscillators made
    const osc0 = BaseAudioContext.prototype.createOscillator, pb0 = window.playBuf;
    let used = null;
    BaseAudioContext.prototype.createOscillator = function () { if (used) used.osc++; return osc0.apply(this, arguments); };
    window.playBuf = function (k) { const ok = pb0.apply(this, arguments); if (used && ok && !/^hzd_/.test(k)) used.rec.push(k); return ok; };
    // one seed for the take's random rate, so single and joined are compared at the same draw
    const r0 = Math.random;
    const swing = async (key) => { used = { osc: 0, rec: [] }; Math.random = () => 0.5;
      try { out[key] = await finger(() => sfx('atk')); } finally { Math.random = r0; }
      out[key].osc = used.osc; out[key].rec = used.rec; used = null; };
    player.combo = 0;
    G.save.flags.crystal = 0; G.save.flags.crystal2 = 0; G.save.weaponMode = 'claws';
    await swing('wClaw');
    G.save.flags.crystal = 1; equipWeapon('single');
    await swing('wCrystal');
    G.save.flags.crystal2 = 1; G.save.flags.connector = 1; equipWeapon('joined');
    await swing('wDouble');
    BaseAudioContext.prototype.createOscillator = osc0; window.playBuf = pb0;
    G.save.flags.crystal = 0; G.save.flags.crystal2 = 0; G.save.weaponMode = 'claws';
    out.join = await finger(() => sfx('crystalJoin'));
    return out;
  });
  for (const k in r) console.log(k.padEnd(14), JSON.stringify(r[k]));
  let bad = 0;
  const chk = (name, ok, det) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (det ? '  ' + det : '')); if (!ok) bad++; };
  chk('every swing\'s recording is loaded', !r.unloaded.length, r.unloaded.join(', '));
  // every weapon is HEARD, and heard as a recording: no oscillator in any swing (owner, 2026-11-27)
  const W = [['claw', r.wClaw], ['crystal', r.wCrystal], ['double', r.wDouble]];
  chk('every weapon\'s swing is heard, and is a recording, never an oscillator',
    W.every(([, w]) => w.rec.length && !w.osc && w.centroid > 0 && w.ringAmp + w.centroid > 0),
    W.map(([n, w]) => n + ' ' + (w.rec.join('+') || 'nothing') + (w.osc ? ' +' + w.osc + ' osc' : '')).join(', '));
  // the crystal blade is a sword, not the claws: its own take, and a spectral centre >=12% away
  chk('the blade is not the claw: its own recording, >=12% apart in spectral centre',
    r.wCrystal.rec.join() !== r.wClaw.rec.join() && Math.min(r.wClaw.centroid, r.wCrystal.centroid) / Math.max(r.wClaw.centroid, r.wCrystal.centroid, 1) < 0.88,
    'claw ' + r.wClaw.rec.join('+') + ' ' + r.wClaw.centroid + 'Hz, crystal ' + r.wCrystal.rec.join('+') + ' ' + r.wCrystal.centroid + 'Hz');
  // the blade still RINGS after the cut and the claw does not (unchanged: the recorded sword
  // carries on through 150-400 ms where the claw's scratch is over)
  chk('the single blade sustains a ring the claw lacks',
    r.wCrystal.ringAmp > r.wClaw.ringAmp * 2 && r.wCrystal.ringHz > 1200,
    'claw ' + r.wClaw.ringAmp + ' vs crystal ' + r.wCrystal.ringAmp + ' @' + r.wCrystal.ringHz + 'Hz');
  // the joined pair is the same sword a hair BRIGHTER (js/audio.js: rate x1.06, at the same draw) —
  // it used to ring lower, as a bigger piece of synthesised glass; the recorded sword is pitched up
  chk('the joined pair\'s ring sits above the single\'s',
    r.wDouble.ringHz > r.wCrystal.ringHz * 1.03,
    r.wDouble.ringHz + ' vs ' + r.wCrystal.ringHz + ' Hz');
  chk('the join sting exists and rings', r.join.ringAmp > 0.01, 'ringAmp ' + r.join.ringAmp);
  console.log('pageerrors:', errs.length ? errs.slice(0, 2) : 'none');
  await b.close();
  if (bad || errs.length) { console.log('FAILED: ' + bad + ' check(s)'); process.exit(1); }
})();
