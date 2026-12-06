// CLAWBYTE — synthesized audio: SFX + original cinematic OST (no assets, all code)
let AC = null, MUTED = false, MUSIC_ON = true, AUD_UNLOCKED = false;
function audioOn() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
  if (!AC) return;
  if (AC.state === 'suspended') { try { AC.resume(); } catch (e) {} }
  if (!AUD_UNLOCKED) {
    // iOS/Safari unlock: play a 1-sample silent buffer inside the user gesture
    try {
      const b = AC.createBuffer(1, 1, 22050);
      const s = AC.createBufferSource();
      s.buffer = b; s.connect(AC.destination); s.start(0);
      AUD_UNLOCKED = true;
    } catch (e) {}
  }
  if (typeof loadMedia === 'function') loadMedia();
  // A track that was START-ED while the page was still silent is sitting there
  // paused, because no browser will play audio nobody asked for. This gesture
  // is the permission it was waiting on — take it now, not on the next 2.5s
  // watchdog tick, or the opening plays its first seconds mute.
  musKick();
}
// Is the score being held back by the autoplay policy? True when a recorded
// track has been asked for and the element is still paused — which is exactly
// the state that should be showing the player a way to turn the sound on.
function soundLocked() {
  if (MUTED || !MUSIC_ON) return false;
  const n = RECNODE;
  // A track the browser cannot decode at all is not "waiting for a tap" — no
  // tap will ever start it, so promising the player sound would be a lie.
  if (!n || !n.el || n.el.error) return false;
  return !!n.el.paused;
}
// ---------- recorded-sample playback (CC0 assets, synth fallback) ----------
// ---------------------------------------------------------------------------
// MUSIC STREAMS. It used to be pulled down whole, decoded with decodeAudioData
// and held as raw float PCM for the entire session — two tracks came to about
// SIXTY MEGABYTES resident, which on a phone is the most expensive thing the
// game did by a wide margin, and it happened whether or not you ever heard them.
//
// An <audio> element streams: the browser buffers a few seconds, plays, and
// throws the rest away. Memory goes from tens of megabytes to roughly nothing,
// playback starts sooner because it does not wait for the whole file, and it
// costs nothing anywhere else because music never needed sample-accurate
// scheduling — only the little SFX do, and those still decode.
// ---------------------------------------------------------------------------
let RECNODE = null;
// Where each track was when something took it off. Crossing a zone border used
// to restart the score from bar one, so walking back and forth across a border
// — which is most of how this game is played — meant hearing the same opening
// eight bars over and over and never the rest of the piece. A kingdom's theme
// now picks up where it left off. Fights and fanfares are excluded: those are
// meant to start at the top every time.
const MUS_POS = {};
const MUS_RESTART = /^(boss|mus_boss|mus_null|mus_talon|mus_furnace|mus_glaciere|mus_prism|mus_mother|mus_title|mus_ending|ambient$)/;
// EVERY MUSIC ELEMENT EVER MADE, so exactly one of them can be playing. A
// stream that was asked for while the page was still silent is not playing and
// not stopped — it is pending, and the tap that finally unlocks audio can wake
// several at once. That is how two scores end up over each other. One place
// now decides which single element is allowed to make sound.
const MUS_ALL = [];
// WHICH GUARDIANS HAVE A TELL OF THEIR OWN (owner, 2026-08-24, SOUND_BIBLE §10).
// The list is here, beside the cues it names, so adding a voice is adding its
// case and its key — and a kind that is not on it is not silent, it falls back
// to the weight its footprint earns (Boss.tellCue). Kept as data rather than a
// try/catch around sfx() because a missing cue must be a fallback, never a
// swallowed error.
const TELL_VOICE = { glitch: 1, brood: 1, atlas: 1, zero: 1, prism: 1, mother: 1, alpha: 1 };
function musSolo(keep) {
  for (const el of MUS_ALL) {
    // An element in a deliberate fade-out is the OTHER half of a cross-fade and
    // must be left alone — cutting it is the hard music change this game goes
    // out of its way not to make. Anything else playing is not meant to be.
    if (el === keep || el._fading) continue;
    try { if (!el.paused) el.pause(); el.volume = 0; } catch (e) {}
  }
}
function musKill(el) {
  try { el.pause(); el.volume = 0; el.src = ''; el.load(); } catch (e) {}
  const i = MUS_ALL.indexOf(el);
  if (i >= 0) MUS_ALL.splice(i, 1);
}
function stopRecorded() {
  const n = RECNODE;
  RECNODE = null;
  if (!n) return;
  try { if (!MUS_RESTART.test(n.key)) MUS_POS[n.key] = n.el.currentTime || 0; } catch (e) {}
  // A stream that never actually started has nothing to fade — and fading it
  // leaves it alive for another second, which is exactly long enough for a
  // gesture to arrive and start it underneath its replacement.
  try { if (n.el.paused) { musKill(n.el); return; } } catch (e) {}
  // fade the outgoing stream rather than cutting it dead mid-note
  n.el._fading = true;
  let v = 0;
  try { v = n.el.volume; } catch (e) {}
  // Long enough to hear as a CROSS-FADE. At a third of a second the old track
  // is simply gone before the new one arrives, which is a cut with extra steps
  // — and the moment this matters most is walking into a guardian's chamber.
  const iv = setInterval(() => {
    v -= 0.045;
    try {
      if (v <= 0.01) { musKill(n.el); clearInterval(iv); }
      else n.el.volume = Math.max(0, Math.min(1, v));
    } catch (e) { clearInterval(iv); }
  }, 40);
}
// A streamed track stops for reasons that have nothing to do with the game: the
// network stalls, the phone pauses audio when the app goes to the background or
// a call arrives, or the loop simply fails to come round. None of it raises an
// error anybody was listening for — the music just ends, mid-level, and stays
// ended. Anything that leaves the current track paused gets it started again.
// (owner, 2026-11-17: "why music stopped?" — it could not be reproduced in a
// clean run, so this closes the three ways a session can go quiet that nothing
// here was watching. One: the audio CONTEXT, which every synthesised sound
// goes through, is left 'suspended' — or on iOS 'interrupted' — by a call, a
// lock screen or a trip to another app, and the only resume was on the next
// key press and only from 'suspended'. Two: a stream that ERRORS mid-track
// (the network drops on a phone) cannot be restarted by play() at all; it has
// to be rebuilt, and after a few tries the next candidate or the synth score
// takes over. Three: a slot that ended up with nothing playing is asked again.)
const MUS_FAILS = {}, MUS_DEAD = {};
function musKick() {
  try {
    if (AC && AC.state !== 'running' && AUD_UNLOCKED && !(typeof document !== 'undefined' && document.hidden)) {
      const r = AC.resume(); if (r && r.catch) r.catch(() => {});
    }
  } catch (e) {}
  const n = RECNODE;
  if (MUTED || !MUSIC_ON) return;
  if (!n) {
    if (MUS.name && !MUS.cur) { const nm = MUS.name; MUS.name = null; try { setMusic(nm); } catch (e) {} }
    return;
  }
  try {
    const el = n.el, hidden = typeof document !== 'undefined' && document.hidden;
    // stalled: asked to play, not paused, starved of data, and the clock has
    // not moved for six seconds (by the wall clock: kicks can come in bursts)
    const t = el.currentTime || 0, now = Date.now();
    if (n.lastT !== t || el.paused || hidden || el.readyState >= 3 || !n.movedAt) n.movedAt = now;
    n.lastT = t;
    // A STREAM STILL ARRIVING IS NOT A DEAD ONE. On a first visit over a phone
    // line the opening's theme took longer than six seconds to buffer, and three
    // rebuilds later it was marked dead and the title track played instead
    // (owner, 2026-12-06: "It fell back to the old music instead of the regular
    // music"). A rebuild only starts the download again; while data came in
    // within the last six seconds, the clock standing still means wait.
    // ...and a track that has not played a note yet is WAITING, not stalled: no
    // fallback can sound sooner than the track already on the wire, so it gets
    // forty-five seconds before anything else is tried. Only a real error (or no
    // source at all) gives it up before that.
    const arriving = (n.progAt && now - n.progAt < 6000 && el.readyState < 3)
      || (!n.played && now - (n.bornAt || now) < 45000);
    if (el.error || el.networkState === 3 || (now - n.movedAt > 6000 && !arriving)) {
      const key = n.key, gain = n.target, nm = MUS.name;
      MUS_FAILS[key] = (MUS_FAILS[key] || 0) + 1;
      if (t > 0 && !MUS_RESTART.test(key)) MUS_POS[key] = t;
      RECNODE = null; musKill(el);
      if (MUS_FAILS[key] <= 3) playRecorded(key, gain);
      else { MUS_DEAD[key] = 1; MUS.name = null; setMusic(nm); }   // the next candidate, or the synth score
      return;
    }
    if (el.paused && el.src) {
      const pr = n.el.play();
      if (pr && pr.catch) pr.catch(() => {});
    }
    musSolo(n.el);
  } catch (e) {}
}
if (typeof addEventListener === 'function') {
  addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(musKick, 200); });
  setInterval(musKick, 2500);
}
// THE DUCK. While a trial is open the stream steps back to a third of its
// volume, because the trial's notes ARE the interface — the memory game is
// unreadable by ear with music over it. The game loop sets MUS_DUCK from
// G.state every frame (see updateMusic's caller); this interval eases the
// element toward target*duck from wherever the fade-in left it. It leaves a
// stream that is fading OUT alone — that fade owns the element until it dies.
let MUS_DUCK = 1;
if (typeof setInterval === 'function') {
  setInterval(() => {
    const n = RECNODE;
    if (!n || n.el._fading) return;
    try {
      const dip = typeof musDipK === 'function' ? musDipK() : 1;
      const want = Math.max(0, Math.min(1, n.target * MUS_DUCK * dip));
      const v = n.el.volume;
      // down under a roar in a quarter of a second, back up at the usual pace
      const stepV = want < v && dip < 1 ? 0.12 : 0.05;
      if (Math.abs(v - want) > stepV / 2) n.el.volume = Math.max(0, Math.min(1, v + Math.sign(want - v) * stepV));
      else if (v !== want) n.el.volume = want;
    } catch (e) {}
  }, 90);
}
function playRecorded(key, gain) {
  stopRecorded();
  const src = MEDIA_SRC.stream && MEDIA_SRC.stream[key];
  if (!src || MUS_DEAD[key]) return false;
  try {
    const el = new Audio();
    el.src = src; el.loop = true; el.preload = 'auto';
    const target = Math.max(0, Math.min(1, gain));
    const node = { el, key, target };
    el.volume = 0;                                   // faded in below
    const pos = MUS_POS[key] || 0;
    if (pos > 0) {
      const seek = () => { try { el.currentTime = pos; } catch (e) {} };
      seek();
      el.addEventListener('loadedmetadata', seek, { once: true });
    }
    // bytes arriving: the stream is LATE, not broken (musKick below)
    el.addEventListener('progress', () => { node.progAt = Date.now(); });
    el.addEventListener('playing', () => { node.played = true; });
    node.bornAt = Date.now();
    ['pause', 'stalled', 'suspend', 'waiting', 'ended'].forEach(ev =>
      el.addEventListener(ev, () => setTimeout(musKick, 150)));
    RECNODE = node;
    MUS_ALL.push(el);
    musSolo(el);
    let v = 0;
    const iv = setInterval(() => {
      if (RECNODE !== node) { clearInterval(iv); return; }
      v += 0.05;
      try { el.volume = Math.max(0, Math.min(1, Math.min(target * MUS_DUCK, v))); } catch (e) {}
      if (v >= target) clearInterval(iv);
    }, 40);
    const pr = el.play();
    if (pr && pr.then) pr.then(() => musSolo(el), () => {});
    return true;
  } catch (e) { return false; }
}
// THE MACHINE IN HER THROAT (owner: "a minimal echo for the character's voice
// to make it a little more mechanic"). Every recorded take of HER voice runs
// through one short metallic slapback on top of the dry signal: a single
// 55 ms feedback comb — the classic Schroeder comb stage, the same unit
// freeverb-family reverbs are built from — band-limited around 1.9 kHz so
// the repeats ring like a small steel chamber rather than a canyon. Wet sits
// at about a fifth of the dry level: the voice stays the recorded take, the
// room it speaks in becomes the machine. One shared chain, built lazily and
// rebuilt if the AudioContext is ever replaced; overlapping barks share it,
// which is both cheaper and how a real room behaves.
let VOXMECH = null;
function voxMech() {
  if (!AC) return null;
  if (VOXMECH && VOXMECH.ac === AC) return VOXMECH;
  const f = AC.createBiquadFilter();
  f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 1.1;
  const d = AC.createDelay(0.3); d.delayTime.value = 0.055;
  const fb = AC.createGain(); fb.gain.value = 0.30;
  const wet = AC.createGain(); wet.gain.value = 0.22;
  f.connect(d); d.connect(fb); fb.connect(d);
  d.connect(wet); wet.connect(AC.destination);
  VOXMECH = { ac: AC, in: f };
  return VOXMECH;
}
// Story scenes own the voice channel. Text without a matching recording is
// deliberately unvoiced; an unrelated bark is not a substitute for dialogue.
const HZDPLAY = new Set();
// Completion is a short phrase, not an interruptible combat grunt. Incidental
// jump/attack/readiness requests must not cut it halfway through a word.
function hzdCompletionPlaying() {
  return [...HZDPLAY].some(h => h.key === 'hzd_win');
}
let NARRATIVE_AUDIO_ACTIVE = false;
function narrativeAudioActive() {
  return typeof G !== 'undefined' && !!((G.wake && !G.wake.wr) || G.cut || ['DIALOG', 'INTRO', 'CUT', 'REPAIR'].includes(G.state));
}
function hzdQuiet() {
  hzdRelease(0.025);
  hzdBarksQuiet();
}
// The repeat gate limits requests, not duration: an 800 ms bark can still
// overlap several later actions. Hand off the foreground with a short fade.
function hzdBarksQuiet() {
  if (!AC) return;
  for (const h of HZDPLAY) {
    try {
      const now = AC.currentTime;
      h.gain.gain.cancelScheduledValues(now);
      h.gain.gain.setValueAtTime(h.gain.gain.value, now);
      h.gain.gain.linearRampToValueAtTime(0.0001, now + 0.025);
      h.src.stop(now + 0.035);
    } catch (e) {}
  }
  HZDPLAY.clear();
}
function narrativeAudioTick() {
  const active = narrativeAudioActive();
  if (active && !NARRATIVE_AUDIO_ACTIVE) { hzdQuiet(); npcVoxQuietAll(); }
  if (active && typeof G !== 'undefined' && G.state !== 'DIALOG' && NPCNODE) npcHush();
  NARRATIVE_AUDIO_ACTIVE = active;
}
// A HELD NOTE HAS TO BE ABLE TO STOP.
//
// The charge vocal is the one sound in the game that is a STATE rather than an
// event — its own comment says so: "she holds a note for as long as she holds
// the button". It did not. playBuf fires and forgets, and hzd_charge is 1.60
// SECONDS, the longest take she has and twice an ordinary attack bark. So a
// tap that grazed the charge threshold started a note that outlived the swing
// by more than a second and bled over the next two hits of the string. That is
// the owner's report (2026-08-24): "the long ya is appearing all the time even
// though without charging, which was created for the charged hit."
//
// hzdHold returns a handle. Releasing the button releases the note, with a
// short fade rather than a cut, because a voice stopped dead is a click.
let HZDHOLD = null;
function hzdHold(key) {
  if (hzdCompletionPlaying()) return false;
  hzdRelease(0.02);
  const set = HZDVOX[key];
  if (!set || !AC || MUTED || narrativeAudioActive()) return false;
  const pick = set[(Math.random() * set.length) | 0];
  if (!MBUF[pick[0]]) { if (typeof mediaAudio === 'function') mediaAudio(pick[0]); return false; }
  hzdBarksQuiet();
  const src = AC.createBufferSource(), g = AC.createGain();
  src.buffer = MBUF[pick[0]];
  src.playbackRate.value = 0.96 + Math.random() * 0.08;
  g.gain.value = pick[1];
  src.connect(g); g.connect(AC.destination);
  const m = voxMech(); if (m) g.connect(m.in);
  src.start();
  HZDHOLD = { src: src, gain: g };
  src.onended = () => { if (HZDHOLD && HZDHOLD.src === src) HZDHOLD = null; };
  HZDT = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  return true;
}
function hzdRelease(fade) {
  if (!HZDHOLD || !AC) return;
  const h = HZDHOLD; HZDHOLD = null;
  const t = AC.currentTime, f = fade == null ? 0.09 : fade;
  try {
    // .value as well as the ramp: a GainNode holds its default until its first
    // scheduled event, which is the lesson already written into this file.
    h.gain.gain.setValueAtTime(h.gain.gain.value, t);
    h.gain.gain.linearRampToValueAtTime(0.0001, t + f);
    h.src.stop(t + f + 0.01);
  } catch (e) { try { h.src.stop(); } catch (e2) {} }
}
// A TAKE IS NOT A GESTURE, AND THE GESTURE DECIDES THE LENGTH.
//
// The authored foley came back about a second long apiece, which is what the
// model returns and has nothing to do with what the move IS. Played whole:
//
//   - a claw swing rang for a full second, so the CLAW out-sang the crystal by
//     fifty times at 150-400 ms — the crystal's glass ring is the whole point
//     of the upgrade, and tests/slashsnd.cjs caught the inversion;
//   - a three-beat chain finishes in about half a second, so all three swings
//     were audible at once;
//   - she takes nine steps a second at a run, and a half-second footstep means
//     five of them overlapping continuously - a mush, on the sound the player
//     hears more than any other.
//
// So the take is the material and the game says how long the gesture lasts.
// The lengths below are the ones the synth cues have always had (SOUND_BIBLE
// §2), which is the right authority: the synth is the floor these takes stand
// on, and a take that outlasts its own fallback is a different sound.
//
// This is trimming at PLAY time on purpose. Trimming the files would throw the
// tails away for good, and some of them are the part a future slower move
// wants. Anything absent from this table plays whole - roars, tells and slams
// are as long as they are.
const TAKE_GATE = {
  hz_swing1: 0.17, hz_swing2: 0.17, hz_fin: 0.32,
  hz_jump: 0.22, hz_land: 0.24, hz_dash: 0.26, hz_burst: 0.44,
  hz_step1: 0.17, hz_step2: 0.17, hz_stepgrass1: 0.17, hz_stepgrass2: 0.17,
  hz_steprock1: 0.17, hz_steprock2: 0.17, hz_stepice1: 0.17, hz_stepice2: 0.17,
  hz_steporg1: 0.17, hz_steporg2: 0.17,
};
function playBuf(key, vol, rate) {
  if (!AC || MUTED) return false;
  if (key.indexOf('hzd_') === 0 && narrativeAudioActive()) return false;
  if (key.indexOf('hzd_') === 0 && hzdCompletionPlaying() &&
      !['hzd_hurt','hzd_hurtbad','hzd_die'].includes(key)) return false;
  // Readiness/jump chatter must not spend the held charge note. Damage and
  // the deliberate release can interrupt it; their event ends that gesture.
  if (key.indexOf('hzd_') === 0 && HZDHOLD &&
      !['hzd_hurt', 'hzd_hurtbad', 'hzd_die', 'hzd_release'].includes(key)) return false;
  // a sound in the second wave that is asked for early jumps the queue. This
  // call misses once — sfx() falls through to the synthesised version, which is
  // what it does for a sound that has not arrived for any other reason — and
  // every call after it is the real take.
  if (!MBUF[key]) { if (typeof mediaAudio === 'function') mediaAudio(key); return false; }
  if (key.indexOf('hzd_') === 0) hzdQuiet();
  const s = AC.createBufferSource(), g = AC.createGain();
  s.buffer = MBUF[key];
  if (rate) s.playbackRate.value = rate;
  g.gain.value = vol;
  s.connect(g); g.connect(AC.destination);
  if (key.indexOf('hzd_') === 0) {
    const m = voxMech();
    if (m) g.connect(m.in);
    const handle = { src: s, gain: g, key };
    HZDPLAY.add(handle);
    s.onended = () => HZDPLAY.delete(handle);
  }
  // A TAKE IS PLAYED FROM ITS TRANSIENT, NOT FROM ITS FIRST SAMPLE.
  //
  // The takes are generated at about a second and they do not all begin at the
  // top: several spend a long quiet lead-in before the thing actually happens.
  // Measured on the shipped files, the loudest moment of hz_swing1 is 393 ms
  // in, hz_dash's is 260 ms, hz_stepice1's is 301 ms. Two things went wrong
  // because of it, and they are the same thing.
  //
  // The sound arrived LATE — a swing whose crack lands four hundred
  // milliseconds after the button is a sound the hand does not connect to the
  // action; and the gate below, which exists to stop a one-second take
  // out-ringing the 0.17 s gesture, was then cutting the take before its own
  // peak. Measured through the exact envelope this function schedules,
  // hz_swing1 reached the player 9.5 dB under its real peak carrying 1% of its
  // energy, hz_dash 18.6 dB under carrying 8%, hz_steporg1 20.1 dB under
  // carrying 4%. Half her foley was a whisper of its own run-up.
  //
  // Starting at the onset fixes both at once and costs nothing: the gesture
  // lands on the frame it happens, and the gate's window now covers the body
  // of the sound instead of the silence in front of it.
  // ...and eased in over 5 ms, because starting mid-waveform is a step
  // discontinuity, which is a click — the one artefact a player hears every
  // single time (the same reason the gate below ramps instead of stopping)
  const onset = bufOnset(key);
  if (onset > 0 && vol > 0) {
    const t0 = AC.currentTime;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.005);
  }
  s.start(0, onset);
  playBuf.last = s;      // (fightVoice bends a take's pitch through its length: a warning that climbs)
  // the gesture's length, closed with a ramp rather than a stop: a buffer cut
  // dead mid-cycle is a click, and a click is the one artefact a player hears
  // every single time
  const gate = TAKE_GATE[key];
  if (gate && vol > 0) {
    const t = AC.currentTime;
    g.gain.setValueAtTime(vol, t + gate * 0.55);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, vol * 0.001), t + gate);
    s.stop(t + gate + 0.02);
  }
  return true;
}
// Where a take actually starts sounding: the first sample within 20 dB of its
// own peak, backed off 6 ms so the attack itself is never clipped. Measured
// once per buffer and remembered — the scan is over a one-second mono buffer,
// but doing it on every footstep would be a scan per step.
const ONSET = {};
function bufOnset(key) {
  if (ONSET[key] != null) return ONSET[key];
  const b = MBUF[key];
  if (!b) return 0;
  const d = b.getChannelData(0);
  let peak = 0;
  for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > peak) peak = a; }
  let at = 0, peakAt = 0;
  if (peak > 1e-6) {
    const fl = peak * 0.1;                       // -20 dB below the take's own peak
    let found = false;
    for (let i = 0; i < d.length; i++) {
      const a = Math.abs(d[i]);
      if (!found && a > fl) { at = i / b.sampleRate; found = true; }
      if (a === peak) { peakAt = i / b.sampleRate; break; }
    }
  }
  at = Math.max(0, at - 0.006);
  // ...and if the take BLOOMS rather than cracks, come in late enough that its
  // loudest moment still falls inside the gesture. Trimming silence is not
  // enough for these: hz_swing1 crosses -20 dB at 25 ms and does not peak until
  // 393 ms, so there is no lead-in to cut — the sound is simply slower than the
  // move it belongs to. A take like that cannot serve a 0.17 s gesture as
  // written and its replacement is briefed for the audio session; until then the
  // engine hands the player the part that carries the meaning. PRE keeps the
  // last of the run-up so a whoosh is still a whoosh and not just its crack.
  const gate = TAKE_GATE[key];
  const PRE = 0.045;
  if (gate && peakAt > at + PRE) at = Math.max(at, peakAt - PRE);
  if (gate) at = Math.min(at, Math.max(0, b.duration - gate * 0.9));
  return (ONSET[key] = at);
}
// unlock on ANY first interaction, not just canvas/keyboard
['pointerdown', 'touchstart', 'touchend', 'mousedown', 'keydown', 'click'].forEach(ev =>
  addEventListener(ev, audioOn, { passive: true }));
function mf(m) { return 440 * Math.pow(2, (m - 69) / 12); }

// ---------- low-level voices ----------
// ---------------------------------------------------------------------------
// THE VOICE BUS — a guardian is HEARD (owner, 2026-11-16: "I should hear his
// howl. There is no sound for the howling"; 2026-11-17: "alfa still has no
// sound"). The first answer turned the howl's numbers up and stopped there.
// Measured (tests/voice-heard.cjs): the Alpha's claw, leap and step were a
// QUARTER of the level of her own hit, his wind-ups were almost entirely below
// 400 Hz — which a phone speaker does not reproduce at all — and all of it sat
// under a score streaming at 0.6. It was there; nobody could hear it.
//
// So a voice does not go straight to the output any more. Every synth helper
// connects to sfxDest(); for the sounds named in SFX_VOICE that is this bus:
// a gain, a soft saturator (which is what makes a low growl audible on a small
// speaker: it writes the harmonics the speaker CAN say), a presence shelf, and
// a limiter so a loud voice never clips. One bus per level, built once.
// The score steps back under a roar (musDip) and comes straight back.
// ---------------------------------------------------------------------------
let SFX_OUT = null;
const VOICE_BUS = {};
function sfxDest() { return SFX_OUT || AC.destination; }
function voiceBus(k) {
  const key = k.toFixed(2), have = VOICE_BUS[key];
  if (have && have.ctx === AC) return have.node;
  const inG = AC.createGain(); inG.gain.value = k;
  const sh = AC.createWaveShaper(), N = 1024, c = new Float32Array(N);
  for (let i = 0; i < N; i++) { const x = i / (N - 1) * 2 - 1; c[i] = Math.tanh(x * 2.2) / Math.tanh(2.2); }
  sh.curve = c; sh.oversample = '2x';
  const shelf = AC.createBiquadFilter(); shelf.type = 'highshelf'; shelf.frequency.value = 700; shelf.gain.value = 6;
  const lim = AC.createDynamicsCompressor();
  lim.threshold.value = -9; lim.knee.value = 6; lim.ratio.value = 12; lim.attack.value = 0.003; lim.release.value = 0.12;
  inG.connect(sh); sh.connect(shelf); shelf.connect(lim); lim.connect(AC.destination);
  VOICE_BUS[key] = { ctx: AC, node: inG };
  return inG;
}
// what goes through it, and how hard it is driven. A sound that is not named
// here is unchanged. The numbers are set against the measurement, not by ear:
// a move is at least as loud as her own hit, a roar is the loudest thing in the room.
const SFX_VOICE = {
  alpha_howl: 2.3, alpha_howl_far: 1.3, alpha_bark: 1.2, alpha_fury: 1.0, alpha_furywarn: 1.6, wolf_bark: 1.1,
  alpha_rendwarn: 2.0, alpha_rend: 1.6, alpha_claw: 5.8, alpha_snap: 3.4, alpha_leap: 8.5,
  alpha_step: 2.4, alpha_quake: 0.9, tell_alpha: 2.2,
  // the sweep: every guardian's wind-up cue and roar had the same fault
  tell_glitch: 2.2, tell_brood: 2.6, tell_atlas: 2.0, tell_zero: 2.4, tell_prism: 2.8, tell_mother: 2.0,
  roar: 1.6, roar_eagle: 1.5, roar_glc: 1.6, roar_drg: 1.1, roar_prism: 1.9,
};
// how long the score steps back under a call, and to what share of itself
const SFX_DIP = { alpha_howl: [1.9, 0.35], alpha_fury: [1.4, 0.45], roar: [1.2, 0.5], roar_beast: [1.2, 0.5],
  roar_eagle: [1.2, 0.5], roar_glc: [1.2, 0.5], roar_drg: [1.2, 0.5], roar_prism: [1.2, 0.5] };
let MUS_DIP_UNTIL = 0, MUS_DIP_K = 1;
function musDip(sec, k) { MUS_DIP_UNTIL = Date.now() + sec * 1000; MUS_DIP_K = k; }
function musDipK() { return Date.now() < MUS_DIP_UNTIL ? MUS_DIP_K : 1; }
function tone(freq, dur, type, vol, slideTo, delay) {
  if (!AC || MUTED) return;
  const t0 = AC.currentTime + (delay || 0);
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type || 'square';
  o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(28, slideTo), t0 + dur);
  g.gain.value = vol || 0.07;
  g.gain.setValueAtTime(vol || 0.07, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(sfxDest());
  o.start(t0); o.stop(t0 + dur + 0.03);
}
function noiseBuf(dur) {
  const n = Math.floor(AC.sampleRate * dur);
  const buf = AC.createBuffer(1, n, AC.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  return buf;
}
function hiss(dur, vol, delay) {
  if (!AC || MUTED) return;
  const t0 = AC.currentTime + (delay || 0);
  const src = AC.createBufferSource(), g = AC.createGain();
  src.buffer = noiseBuf(dur);
  g.gain.value = vol || 0.1;                       // see note below on delays
  g.gain.setValueAtTime(vol || 0.1, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(g).connect(sfxDest());
  src.start(t0);
}
// A GROWL is not a tone: it is a low reed with a FLUTTER on it — the roughness
// is the animal. A sawtooth under a low-pass, its level beaten by a slow
// oscillator (`rate` Hz: ~30 reads as a snarl, ~18 as jaws being shaken), and
// the pitch sagging as the breath runs out. Used by the pack and its king.
function growl(freq, dur, vol, rate, slideTo, delay) {
  if (!AC || MUTED) return;
  const t0 = AC.currentTime + (delay || 0);
  const o = AC.createOscillator(), g = AC.createGain(), f = AC.createBiquadFilter();
  const l = AC.createOscillator(), lg = AC.createGain();
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(freq, t0);
  o.frequency.exponentialRampToValueAtTime(Math.max(28, slideTo || freq * 0.8), t0 + dur);
  f.type = 'lowpass'; f.frequency.value = Math.max(300, freq * 7); f.Q.value = 0.8;
  // a gain holds 1.0 until its first event: both the level and the flutter
  // depth are written as values as well as scheduled
  const v = vol || 0.05;
  g.gain.value = 0.0001;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(v, t0 + Math.min(0.05, dur * 0.25));
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  l.type = 'sine'; l.frequency.value = rate || 30;
  lg.gain.value = v * 0.55; lg.gain.setValueAtTime(v * 0.55, t0);
  lg.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  l.connect(lg).connect(g.gain);
  o.connect(f).connect(g).connect(sfxDest());
  o.start(t0); o.stop(t0 + dur + 0.03); l.start(t0); l.stop(t0 + dur + 0.03);
}
function whoosh(dur, f0, f1, vol, delay) {
  if (!AC || MUTED) return;
  const t0 = AC.currentTime + (delay || 0);
  const src = AC.createBufferSource(), g = AC.createGain(), f = AC.createBiquadFilter();
  src.buffer = noiseBuf(dur);
  f.type = 'bandpass'; f.Q.value = 1.2;
  f.frequency.setValueAtTime(f0, t0);
  f.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
  g.gain.value = vol;
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(f).connect(g).connect(sfxDest());
  src.start(t0);
}

// ---------------------------------------------------------------------------
// HER CLAWS, NOT A SWORDSMAN'S ARM. The attack used to fire a recorded battle
// shout — a person yelling as they swing — under a broad airy whoosh. That is
// the sound of a human fighting, and she is neither: she is a small machine
// with three steel claws on a servo arm, and what you should hear is the arm
// moving and the claws passing, not somebody's effort.
//
// So it is built from what is actually happening: the servo turns first, then
// three (four on the heavy third hit) narrow, bright shears sweep DOWNWARD a
// few milliseconds apart — a blade going past your ear, not a bat swinging
// through open air — and the metal rings for an instant after the pass. The
// third hit of the string adds the weight behind it and a small electrical
// crackle off the strike.
//
// Synthesized rather than sampled because this sound has to land on the frame
// the paw does: no file to fetch, no decode, no latency, and every swing can be
// a few percent different so a long fight never turns into one clip repeating.
// ---------------------------------------------------------------------------
function clawShear(f0, f1, dur, vol, delay, q) {
  if (!AC || MUTED) return;
  const t0 = AC.currentTime + (delay || 0);
  const src = AC.createBufferSource(), g = AC.createGain(), f = AC.createBiquadFilter();
  src.buffer = noiseBuf(dur);
  // narrow, so it reads as an EDGE going past rather than a gust of air
  f.type = 'bandpass'; f.Q.value = q || 7.5;
  f.frequency.setValueAtTime(f0, t0);
  f.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
  g.gain.value = 0.0001;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.004);   // instant, but not a click
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(f).connect(g).connect(sfxDest());
  src.start(t0);
}
// ===========================================================================
// THREE WEAPONS, THREE VOICES. The swing is the sound the player hears more
// than any other in the game, and one whoosh serving all three weapons would
// make the crystal an upgrade you cannot HEAR. The owner's spec, verbatim:
// the claw's whoosh, the single crystal's, and the reunited double's are three
// different sounds — and the claw itself needed body, not just claws.
//
//   CLAW      air first, then three shears. The old mix was shears-only —
//             precise but THIN, all click and no cut, which on a phone speaker
//             is why it read as "basic". A broad low air-cut now moves under
//             the passes, so the arm displaces air before the claws split it.
//   CRYSTAL   one clean pass. Less noise, more tone: a rising cut with a
//             GLASS RING that hangs after it — two detuned high partials, the
//             crystal still singing after the arm has stopped. Nothing else in
//             the vocabulary sustains above 1.8 kHz, which is what makes it
//             measurable (tests/slashsnd.cjs).
//   DOUBLE    both ends pass. TWO overlapping cuts ~55 ms apart, centred
//             lower, with the ring an octave down plus its fifth — a heavier,
//             turning sound, because the weapon is now rotating mass.
//
// Which one plays is read from the save, so the moment tasks #79/#80 set the
// flags the audio follows with no further wiring. Until then: claw.
function wielded() {
  // while the thrown blade is out she fights bare-clawed, and the sound
  // agrees with the hand: claw whoosh until the catch
  if (typeof G !== 'undefined' && G.boomer) return 'claw';
  const mode = typeof weaponMode === 'function' ? weaponMode(G.save) : 'claws';
  return mode === 'claws' ? 'claw' : mode === 'single' ? 'crystal1' : 'crystal2';
}
function crystalSlash(beat) {
  if (!AC || MUTED) return;
  const heavy = beat >= 2;
  const j = () => 0.97 + Math.random() * 0.06;
  // the cut: cleaner and more tonal than the claw — less Q on the noise,
  // rising, one single pass
  whoosh(heavy ? 0.20 : 0.14, 600 * j(), heavy ? 3600 : 3200, heavy ? 0.10 : 0.08);
  // the ring: the crystal keeps singing after the pass. Two detuned partials a
  // few cents apart beat gently against each other — glass, not steel.
  tone(1976 * j(), heavy ? 0.42 : 0.34, 'sine', 0.030, 1976 * j(), 0.03);
  tone(2093 * j(), heavy ? 0.38 : 0.30, 'sine', 0.024, 2093 * j(), 0.045);
  if (heavy) {                                  // the third hit lands with light
    tone(988, 0.30, 'triangle', 0.030, 988, 0.02);
    tone(74, 0.10, 'square', 0.07, 40, 0.015);
  }
}
function crystalSlash2(beat) {
  if (!AC || MUTED) return;
  const heavy = beat >= 2;
  const j = () => 0.97 + Math.random() * 0.06;
  // both ends pass: two cuts, offset, centred lower than the single's
  whoosh(0.16, 350 * j(), 1700, 0.09);
  whoosh(0.16, 480 * j(), 2200, 0.085, 0.055);
  if (heavy) whoosh(0.18, 420 * j(), 2600, 0.09, 0.11);   // the third end of a spin
  // the ring, an octave down plus its fifth — a bigger piece of crystal
  tone(988 * j(), 0.40, 'sine', 0.032, 988 * j(), 0.04);
  tone(1480 * j(), 0.34, 'sine', 0.024, 1480 * j(), 0.06);
  if (heavy) { tone(494, 0.34, 'triangle', 0.034, 494, 0.03); tone(66, 0.12, 'square', 0.08, 36, 0.02); }
}
// THE JOIN — the sound of the two halves locking, for the reunion moment
// (task #80): a glass glissando climbing into a settled two-note chord, over
// one deep confirmation. Not a fanfare; a mechanism completing.
function crystalJoin() {
  if (!AC || MUTED) return;
  for (let i = 0; i < 6; i++) tone(660 * Math.pow(1.335, i), 0.16, 'sine', 0.028, 660 * Math.pow(1.335, i), i * 0.055);
  tone(988, 0.9, 'sine', 0.034, 988, 0.36);
  tone(1480, 0.8, 'sine', 0.026, 1480, 0.40);
  tone(110, 0.30, 'triangle', 0.07, 74, 0.34);
}
// THE SWIRL — the two-hand dance. This deliberately does NOT reuse 'chargedHit',
// which is a shove: a low sawtooth thud under a hiss, all of it over in an
// instant. The swirl is 640 ms the player is meant to WATCH, and a move that
// looks like a dance and sounds like a punch reads as a reskin.
//
// So the cue is built on the move's own clock: four whooshes and four rising
// notes at SWIRL_STEP (160 ms), which is the same spacing as the damage passes.
// The ear therefore COUNTS the passes — you can hear that the fourth is still
// coming, which is exactly the information the greedy trade needs (stay for it,
// or leave). The figure is a rising pentatonic run, light and glassy rather than
// heavy, and it settles on the same 988/1480 pair the JOIN ends on, so the two
// halves being in her paws is audibly the same instrument as the two halves
// locking together.
function crystalSwirl() {
  if (!AC || MUTED) return;
  const j = () => 0.97 + Math.random() * 0.06;
  // the lift — she leaves the floor, and the low end goes UP with her rather
  // than down as it would on an impact
  tone(240, 0.45, 'triangle', 0.030, 620);
  hiss(0.12, 0.035);
  // four turns, four notes, on the pass clock
  const NOTE = [784, 988, 1175, 1568];                 // G5 B5 D6 G6
  for (let i = 0; i < 4; i++) {
    const t = i * 0.16;
    whoosh(0.15, 520 * j(), 2400 + i * 400, 0.055 - i * 0.004, t);
    tone(NOTE[i] * j(), 0.20, 'sine', 0.036, NOTE[i] * j(), t);
    // the sparkle is a FIFTH above, not an octave: 784 doubled is 1568, which is
    // the fourth note of the run, and a harmonic sitting exactly on a later note
    // makes the phrase unreadable — to a listener and to the harness alike
    tone(NOTE[i] * 1.5 * j(), 0.14, 'triangle', 0.018, null, t + 0.02);
    chink(0.016, t + 0.01);
  }
  // and it settles where the JOIN settles — AFTER the last pass (0.64), so the
  // held pair reads as her landing rather than as a fifth turn
  tone(988, 0.55, 'sine', 0.030, 988, 0.66);
  tone(1480, 0.48, 'sine', 0.022, 1480, 0.69);
}
function clawSlash(beat) {
  if (!AC || MUTED) return;
  const heavy = beat >= 2;
  const j = () => 0.96 + Math.random() * 0.08;            // never twice the same
  // 0. THE AIR — the whole arm displaces air before the claws split it. This
  // is the body the mix was missing: broad, low, under everything.
  whoosh(heavy ? 0.16 : 0.12, 260 * j(), heavy ? 1500 : 1300, heavy ? 0.085 : 0.07);
  // 1. THE SERVO — the arm moves before the claws do
  tone(heavy ? 150 : 190, 0.05, 'sawtooth', heavy ? 0.038 : 0.028, heavy ? 520 : 620);
  chink(0.012, 0.034);
  // 2. THE CLAWS — three passes, four when she puts both paws in
  const n = heavy ? 4 : 3;
  for (let i = 0; i < n; i++) {
    const f0 = (heavy ? 4300 : 5200) * j() + i * 780;
    clawShear(f0, f0 * 0.4, heavy ? 0.045 : 0.034, heavy ? 0.30 : 0.34, i * 0.017, heavy ? 6.5 : 8);
  }
  // 3. THE EDGE SINGS for an instant after the pass
  tone((heavy ? 2150 : 2700) * j(), heavy ? 0.13 : 0.09, 'triangle', 0.034, 1450, 0.028);
  // 4. THE HEAVY ONE lands with weight, and something shorts out on the strike
  if (heavy) {
    tone(96, 0.13, 'square', 0.095, 46, 0.02);
    hiss(0.05, 0.055, 0.05);
    tone(1180, 0.24, 'triangle', 0.038, 760, 0.055);
  }
}

// ---------------------------------------------------------------------------
// THE MOTOR. A chainsaw is a sound before it is a shape — you hear it in the
// next room and you know what is in this one. One node for the whole room, not
// one per saw, with its gain following the NEAREST blade and its pitch
// following how hard that blade is working. It exists only while a room has a
// saw in it, so nothing hums in a room that has none.
// ---------------------------------------------------------------------------
let SAWN = null;
function sawHum(dt) {
  const list = (typeof G !== 'undefined' && G.saws) || null;
  const on = list && list.length && AC && AC.state === 'running' && !MUTED;
  if (!on) {
    if (SAWN) { try { SAWN.g.gain.value = 0; SAWN.osc.stop(); SAWN.n.stop(); } catch (e) {} SAWN = null; }
    return;
  }
  if (!SAWN) {
    try {
      const g = AC.createGain(); g.gain.value = 0; g.connect(AC.destination);
      const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
      lp.connect(g);
      const osc = AC.createOscillator(); osc.type = 'sawtooth'; osc.frequency.value = 88;
      const og = AC.createGain(); og.gain.value = 0.5; osc.connect(og); og.connect(lp);
      // the ragged edge of the chain, not a clean tone
      const nb = AC.createBuffer(1, AC.sampleRate, AC.sampleRate);
      const d = nb.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.6;
      const n = AC.createBufferSource(); n.buffer = nb; n.loop = true;
      const bp = AC.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1500; bp.Q.value = 1.1;
      const ng = AC.createGain(); ng.gain.value = 0.5;
      n.connect(bp); bp.connect(ng); ng.connect(lp);
      osc.start(); n.start();
      SAWN = { g, osc, n, lp };
    } catch (e) { SAWN = null; return; }
  }
  let near = 1e9, work = 0;
  for (const sw of list) {
    const dx = sw.x - (player ? player.x : 0), dy = sw.y - (player ? player.y : 0);
    const d2 = Math.hypot(dx, dy);
    if (d2 < near) { near = d2; work = sw.sp; }
  }
  const k = clamp(1 - (near - 60) / 460, 0, 1);
  const want = k * k * 0.055;
  try {
    const g = SAWN.g.gain;
    g.value += (want - g.value) * Math.min(1, dt * 6);
    SAWN.osc.frequency.value = 84 + clamp(work / 300, 0, 1) * 34;
    SAWN.lp.frequency.value = 1500 + clamp(work / 300, 0, 1) * 2600;
  } catch (e) {}
}
// ---------- NPC proximity voices ------------------------------------------
// Every NPC sings its presence into the room: a looping voice whose volume
// swells as you draw near and blooms while it speaks with you. A recorded
// loop in MBUF ('hum_<id>') takes over automatically; otherwise each
// character gets a signature synth voice.
const NPCVOX = {};
function npcVoxBuild(id) {
  if (!AC) return null;
  const g = AC.createGain(); g.gain.value = 0; g.connect(AC.destination);
  const nodes = [];
  if (MBUF['hum_' + id]) {
    const s = AC.createBufferSource();
    s.buffer = MBUF['hum_' + id]; s.loop = true;
    s.connect(g); s.start(); nodes.push(s);
    return { g, nodes, synth: false };
  }
  const osc = (f, type, vol, wobF, wobA) => {
    const o = AC.createOscillator(), og = AC.createGain();
    o.type = type; o.frequency.value = f; og.gain.value = vol;
    if (wobF) {
      const l = AC.createOscillator(), lg = AC.createGain();
      l.frequency.value = wobF; lg.gain.value = wobA || 2;
      l.connect(lg).connect(o.frequency); l.start(); nodes.push(l);
    }
    o.connect(og).connect(g); o.start(); nodes.push(o);
  };
  const nz = (vol, f0, q) => {
    const s = AC.createBufferSource();
    const n = Math.floor(AC.sampleRate * 1.2);
    const buf = AC.createBuffer(1, n, AC.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    s.buffer = buf; s.loop = true;
    const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = f0; f.Q.value = q || 1;
    const ng = AC.createGain(); ng.gain.value = vol;
    s.connect(f).connect(ng).connect(g); s.start(); nodes.push(s);
  };
  switch (id) {
    case 'servo':   osc(84, 'sine', 0.5, 0.4, 3); osc(168, 'sine', 0.12); break;            // an old warm motor
    case 'ratchet': osc(62, 'sawtooth', 0.06); nz(0.1, 900, 2); osc(124, 'sine', 0.2, 5, 4); break; // shop generator + lamp fizz
    case 'mono':    osc(120, 'sine', 0.35, 0.25, 8); osc(2093, 'sine', 0.018); break;       // CRT hum + a thin whine
    case 'sage':    osc(440, 'sine', 0.12); osc(554.4, 'sine', 0.1); osc(659.3, 'sine', 0.08, 0.3, 2); break; // a held chord, almost song
    case 'patch':   nz(0.22, 2400, 0.8); osc(96, 'square', 0.05, 7, 5); break;              // tools and tiny arcs
    case 'lumen':   osc(880, 'sine', 0.1, 1.7, 12); osc(1318.5, 'sine', 0.05, 2.3, 9); break; // wandering shimmer
    // the Cutter: a lapidary wheel turning under a struck crystal that never
    // quite stops ringing. The one voice in the cast with no pitch movement
    // at all — she cannot hear her own machine, so nothing in it is tuned.
    case 'kerf':    nz(0.2, 520, 1.1); osc(58, 'triangle', 0.08); osc(1760, 'sine', 0.022, 0.4, 3); break;
    // THE LURE (owner, 2026-08-23: "it should emit a sound from within that
    // attracts me to go there"). Not a machine and not a person — a HOLE:
    // a sub-bass the room breathes through, a hollow throat resonance an
    // octave and a fifth above it, and a thin wandering shimmer that is the
    // only part with a melody. It is deliberately the lowest voice in the
    // game, because low is what carries through rock and what a player walks
    // toward without being told to. Upgrades itself the moment a fired
    // 'hum_cave' loop lands in MBUF (see the head of this block).
    case 'cave': {
      osc(38, 'sine', 0.62, 0.13, 2);
      osc(57, 'sine', 0.2, 0.09, 1.5);
      nz(0.09, 150, 6);
      nz(0.05, 620, 9);
      // THE THIN PART IS THE MESSAGE, and it changes once she has read it.
      // Before: a slow wandering shimmer — something searching, which is what
      // a beacon broadcasting into rock that nobody answers actually is.
      // After: a steady fifth, no wobble. Same voice, and it has stopped
      // looking. The gain is driven from the walk (CAVE_BEACON in game.js);
      // this is the only thing that says whether the walk finished.
      const found = !!(typeof G !== 'undefined' && G.save && G.save.flags && G.save.flags.beacon);
      if (found) { osc(494, 'sine', 0.034); osc(741, 'sine', 0.014); }
      else osc(494, 'sine', 0.028, 0.21, 7);
      break;
    }
    default:        osc(110, 'sine', 0.3);
  }
  return { g, nodes, synth: true };
}
function npcVoxTick(id, target) {
  if (!AC || MUTED || !AUD_UNLOCKED) return;
  if (narrativeAudioActive()) target = 0;
  if (target <= 0 && !NPCVOX[id]) return;
  // The recorded-loop upgrade was DEAD CODE until 2026-08-26: npcVoxBuild
  // checks MBUF for 'hum_<id>' but nothing ever FETCHED one, and a voice
  // built before its loop landed was cached with the synth forever. So the
  // fetch is kicked here, and a synth voice is torn down and rebuilt the
  // moment its authored loop arrives — mid-fade, which is the one time a
  // swap is inaudible. The cave keeps its synth on purpose: its thin
  // wandering line changes when the beacon is found, and a recorded loop
  // cannot change its mind.
  if (id !== 'cave' && typeof mediaAudio === 'function') mediaAudio('hum_' + id);
  let v = NPCVOX[id];
  if (v && v.synth && MBUF['hum_' + id]) {
    try { for (const n of v.nodes) n.stop(); } catch (e) {}
    try { v.g.disconnect(); } catch (e) {}
    delete NPCVOX[id]; v = null;
  }
  if (!v) { v = npcVoxBuild(id); if (!v) return; NPCVOX[id] = v; }
  v.g.gain.setTargetAtTime(target, AC.currentTime, 0.18);
}
function npcVoxQuietAll() {
  if (!AC) return;
  for (const id in NPCVOX) NPCVOX[id].g.gain.setTargetAtTime(0, AC.currentTime, 0.12);
}
function npcVoxStopAll() {
  for (const id in NPCVOX) {
    const v = NPCVOX[id];
    try { v.g.gain.setTargetAtTime(0, AC.currentTime, 0.08); } catch (e) {}
    setTimeout(() => { try { v.nodes.forEach(n => n.stop()); v.g.disconnect(); } catch (e) {} }, 400);
    delete NPCVOX[id];
  }
}
// ---------- ODYSSEY audio skin (per ODYSSEY_AUDIO_DESIGN) -----------------
// The hero theme trades the machine's ceramic/pneumatic/digital voice for
// steel, leather, chainmail, breath and bronze bells — and every big sound
// carries a stone-hall echo, because kingdoms reverberate and corridors don't.
function bellToll(f, vol, delay) {
  // a bronze bell is a fundamental plus stretched inharmonic partials
  tone(f, 1.3, 'sine', vol, null, delay);
  tone(f * 2.76, 0.7, 'sine', vol * 0.35, null, delay);
  tone(f * 5.4, 0.28, 'sine', vol * 0.14, null, delay);
  hiss(0.05, vol * 0.3, delay);
}
function chink(vol, delay) {
  // one chainmail link against another
  const f = 1200 + Math.random() * 600;
  tone(f, 0.035, 'square', vol || 0.028, f * 0.7, delay);
  hiss(0.025, (vol || 0.028) * 0.8, delay);
}
function heroEcho(fn) {
  // cathedral tail: the same gesture again, twice, quieter and farther away
  fn(1, 0);
  fn(0.38, 0.22);
  fn(0.16, 0.44);
}
function heroSfx(n) {
  switch (n) {
    case 'step': {
      // chainmail chink + leather creak, pitch wandering ±5%
      const p = 0.95 + Math.random() * 0.1;
      chink(0.022);
      tone(430 * p, 0.04, 'triangle', 0.02, 300 * p);
      return true;
    }
    case 'stepice':   // boots on ice: a glassy crunch under the chainmail
      hiss(0.05, 0.03); chink(0.018, 0.01);
      tone(2100 + Math.random() * 400, 0.05, 'triangle', 0.02, 1200);
      return true;
    case 'jump':      // leather creak + chainmail shift + "hup" of breath
      tone(180, 0.1, 'sawtooth', 0.04, 260); chink(0.03, 0.02);
      hiss(0.09, 0.035); tone(90, 0.08, 'sine', 0.04, 140);
      return true;
    case 'djump':     // the harder push-off
      tone(200, 0.12, 'sawtooth', 0.05, 320); chink(0.035, 0.02); hiss(0.11, 0.045);
      return true;
    case 'land':      // plate CLANK + dust
      heroEcho((k, d) => {
        tone(310, 0.12, 'square', 0.07 * k, 150, d);
        tone(920, 0.07, 'triangle', 0.03 * k, 460, d);
      });
      hiss(0.06, 0.04); chink(0.03, 0.03);
      return true;
    case 'dash':      // dodge roll: chainmail shhh-shhh
      whoosh(0.2, 500, 1500, 0.07); chink(0.03, 0.03); chink(0.026, 0.1);
      return true;
    case 'swing': case 'atk': // steel SHWING + air cut
      whoosh(0.12, 900, 2700, 0.09);
      tone(1750, 0.13, 'triangle', 0.035, 2600);
      return true;
    case 'hit':       // impact + steel ring
      hiss(0.06, 0.09); tone(1150, 0.18, 'triangle', 0.05, 850);
      tone(170, 0.07, 'square', 0.05, 90);
      return true;
    case 'bosshit':   // full CLANG off heavy plate
      heroEcho((k, d) => tone(680, 0.22, 'square', 0.08 * k, 300, d));
      tone(1360, 0.18, 'triangle', 0.04); hiss(0.08, 0.1);
      return true;
    case 'hurt':      // chainmail chink + plate dent + grunt
      tone(115, 0.22, 'sawtooth', 0.09, 55);
      tone(520, 0.11, 'square', 0.05, 240); chink(0.035, 0.03);
      return true;
    case 'block':     // a braced hit — bright metallic clang, no grunt
      tone(760, 0.09, 'triangle', 0.07, 520); chink(0.03, 0.04);
      return true;
    case 'ui':        // parchment rustle + quill scratch
      hiss(0.055, 0.03); tone(2300, 0.03, 'triangle', 0.014, 1600);
      return true;
    case 'ok':        // wax-seal stamp
      tone(175, 0.09, 'sine', 0.075, 85); hiss(0.04, 0.02);
      return true;
    case 'pick':      // item "shhhink" + chime
      tone(1150, 0.07, 'triangle', 0.045, 1900);
      tone(2300, 0.12, 'sine', 0.02, null, 0.04);
      return true;
    case 'chest':     // wood creak + hinge + treasure shimmer
      tone(150, 0.28, 'sawtooth', 0.03, 85);
      [1350, 1700, 2150].forEach((f, i) => tone(f, 0.14, 'sine', 0.035, null, 0.12 + i * 0.07));
      return true;
    case 'bench':     // the bonfire: crackle, settle, sheathed steel
      for (let i = 0; i < 6; i++) hiss(0.03, 0.025, Math.random() * 0.7);
      tone(140, 0.5, 'sine', 0.03, 110);
      tone(700, 0.1, 'triangle', 0.025, 350, 0.3); chink(0.024, 0.45);
      return true;
    case 'heal':      // potion: glass clink, gulp, magic fizz
      tone(1800, 0.05, 'triangle', 0.04);
      tone(300, 0.09, 'sine', 0.05, 170, 0.12);
      hiss(0.18, 0.02, 0.2);
      return true;
    case 'cast':      // ancient words + magic circle hum
      hiss(0.2, 0.03);
      tone(150, 0.45, 'sine', 0.05, 300);
      tone(452, 0.3, 'sine', 0.022, 604, 0.12);
      return true;
    case 'boss':      // the boss bar: bell tolls, echoing down the nave
      bellToll(98, 0.09, 0); bellToll(98, 0.06, 0.55); bellToll(98, 0.04, 1.1);
      return true;
    case 'dieSting':  // death: one great toll + wind + a whispering hall
      bellToll(73.4, 0.11, 0);
      whoosh(1.2, 300, 90, 0.05, 0.3);
      bellToll(73.4, 0.05, 0.9);
      return true;
    case 'win':       // solo trumpet, triumphant but sad
      [523, 659, 784, 659, 880].forEach((f, i) =>
        tone(f, i === 4 ? 0.6 : 0.22, 'sawtooth', 0.045, null, i * 0.18));
      hiss(0.04, 0.02);
      return true;
    case 'pogo':      // the downward strike rings like a struck shield
      tone(1500, 0.12, 'triangle', 0.05, 750); chink(0.02, 0.02);
      return true;
  }
  return false;   // everything else keeps the shared voice
}
// ---------------------------------------------------------------------------
// THE LITTLE MELODIES. Every small cue in her world — jumping, landing,
// dashing, picking something up, getting hurt — used to be a recorded voice
// noise or a single beep. Recorded breaths made her sound like a person, and
// single beeps sound like a prototype. What makes the sounds of a great
// platformer feel COMPOSED rather than assembled is that they are all played by
// the same instrument, in the same scale, so the whole game hums together.
//
// So there is one alphabet here and everything is spelled with it:
//
//   THE SCALE   C D E G A — a pentatonic, which has no wrong notes in it, and
//               which sits inside the D minor the score is written in, so a cue
//               never fights the music playing behind it.
//   THE SHAPES  good things rise, bad things fall. A rising fourth is "yes"
//               (jump), a rising fifth is "have it" (pick up), a falling minor
//               third is "ouch" (hurt).
//   THE VOICE   two slightly detuned square oscillators with a triangle an
//               octave above — chip-bright, but the detune gives it warmth and
//               keeps it from sounding like a 1980s test tone.
//
// Original melodies, not borrowed ones: the shapes are the common language of
// the genre, the phrases are this game's own.
// ---------------------------------------------------------------------------
function blip(midi, dur, vol, delay, kind) {
  if (!AC || MUTED) return;
  const t0 = AC.currentTime + (delay || 0);
  const f = mf(midi);
  const g = AC.createGain();
  // fast but not instant: 4 ms of attack is the difference between a note and
  // a click, and a click is what a cheap game sounds like
  g.gain.value = 0.0001;                           // a delayed note must not
  g.gain.setValueAtTime(0.0001, t0);               // open at full gain first
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  g.connect(AC.destination);
  const soft = kind === 'soft', bell = kind === 'bell';
  const mk = (type, mult, lvl, cents) => {
    const o = AC.createOscillator(), og = AC.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f * mult * Math.pow(2, (cents || 0) / 1200), t0);
    og.gain.value = lvl;
    o.connect(og).connect(g);
    o.start(t0); o.stop(t0 + dur + 0.02);
  };
  if (soft) { mk('sine', 1, 0.9); mk('triangle', 2, 0.22, 4); }
  else if (bell) { mk('triangle', 1, 0.8); mk('sine', 2, 0.45); mk('sine', 4, 0.12); }
  else { mk('square', 1, 0.55, -6); mk('square', 1, 0.4, 7); mk('triangle', 2, 0.3); }
}
// a phrase: [midi, startMs, lengthMs] ...
function motif(notes, vol, kind, spread) {
  const k = spread == null ? 1 : spread;
  for (const n of notes) blip(n[0], n[2] / 1000, vol * (n[3] || 1), n[1] * k / 1000, kind);
}
// THE PHRASES. Written on the scale above, two to five notes each, and short
// enough to fire again before the last one has finished — which is what
// actually happens when a player is jumping across a room.
//   C5 72  D5 74  E5 76  G5 79  A5 81  C6 84  D6 86  E6 88  G6 91  A6 93
const CUE = {
  // UP A FOURTH: the "yes" of the whole game, and the one she does most
  jump: () => {
    motif([[79, 0, 90], [84, 48, 130]], 0.075);
    whoosh(0.07, 320, 900, 0.022);
  },
  // the second jump is the spiral, so it is the same idea with a flourish on
  // top — three notes, higher, faster, and a servo tick under the turn
  djump: () => {
    motif([[84, 0, 80], [88, 42, 80], [91, 84, 150]], 0.062);
    chink(0.012, 0.02);
  },
  // coming down: the phrase inverts and settles, with the weight underneath
  land: () => {
    motif([[76, 0, 80], [72, 55, 150]], 0.05);
    tone(120, 0.09, 'square', 0.028, 74);
    hiss(0.05, 0.03);
  },
  // a run up the scale, as fast as her feet
  dash: () => {
    motif([[74, 0, 70], [76, 30, 70], [79, 60, 70], [81, 90, 130]], 0.058);
    whoosh(0.15, 1500, 3800, 0.03);
  },
  // UP A FIFTH, on a bell: bigger interval than the jump so it can never be
  // mistaken for one, and the brightest voice in the set so it cuts through a
  // fight — you always hear that you got the thing
  pick: () => motif([[81, 0, 90], [88, 55, 200]], 0.085, 'bell'),
  // a soft climb; healing should feel like being put back together
  heal: () => motif([[72, 0, 140], [76, 70, 140], [79, 140, 140], [84, 210, 320]], 0.065, 'soft'),
  // the reward fanfare: the same climb, but it does not stop where you expect,
  // and the last note is held and answered an octave up
  chest: () => {
    motif([[72, 0, 120], [76, 70, 120], [79, 140, 120], [81, 210, 120], [84, 280, 380]], 0.09);
    motif([[91, 320, 300, 0.5]], 0.09, 'bell');
  },
  // DOWN A MINOR THIRD and then away: comic rather than grim — she is a robot
  // cat taking a knock, not a soldier dying
  hurt: () => {
    motif([[76, 0, 90], [72, 60, 90], [69, 120, 200]], 0.07);
    tone(150, 0.2, 'sawtooth', 0.05, 62, 0.03);
  },
  // something small comes apart: the scale falls over and pops
  edie: () => {
    motif([[81, 0, 70], [79, 34, 70], [76, 68, 70], [72, 102, 170]], 0.058);
    hiss(0.14, 0.04, 0.07);
  },
};
// ---------- sound effects ----------
// ---------------------------------------------------------------------------
// THE VOICE LAYER. HZD-99 and the guardians now have recorded voices, and they
// take precedence over the synth for the events they cover. Everything not in
// this table still plays the synthesised cue, which is deliberate: several of
// her small chirps could not be generated convincingly and the synth versions
// are better than a bad sample. Nothing here is required — a missing file
// leaves playBuf falsy and the switch below answers instead.
//
// Hero-world sounds never reach this: heroSfx returns above.
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// HER VOICE, AND WHERE IT GOES.
//
// HZD-99 speaks in sounds, never in words: sharp exhales when she swings, a cry
// when she is hit, a sigh when she patches herself, a purr when she is safe.
// That is the Silksong register — a character you hear rather than one who
// talks — and it is also the only design that survives five languages.
//
// It rides ON TOP of the mechanical layer rather than replacing it. The claw
// still carries the combo escalation (that was moved out of the voice on
// purpose, and moving it back would flatten both); the voice is the animal
// inside the machine, mixed under the impact so it colours the hit rather than
// competing with it.
const HZDVOX = {
  // 0.30 was inaudible on a phone speaker under the synth impact — the barks
  // were reported as simply not playing. They ride clearly on top now.
  atk: [['hzd_atk1', 0.5], ['hzd_atk2', 0.52], ['hzd_atk3', 0.6]],
  jump: [['hzd_jump', 0.42]],
  hurt: [['hzd_hurt', 0.55]], hurtbad: [['hzd_hurtbad', 0.68]],
  die: [['hzd_die', 0.7]], dash: [['hzd_dash', 0.30]],
  djump: [['hzd_djump', 0.30]], land: [['hzd_land', 0.26]],
  heal: [['hzd_heal', 0.5]], evo: [['hzd_evo', 0.6]],
  win: [['hzd_win', 0.6]], purr: [['hzd_purr', 0.45]],
  // THE CHARGE, and it is a different KIND of vocal from everything above it.
  // Every other bark is an event — one syllable on one frame. This one is a
  // STATE: she holds a note for as long as she holds the button, and the note
  // is the thing that tells you the move is still building. `charge` is the
  // held vowel, `release` is what she spends it on.
  charge: [['hzd_charge', 0.42]],
  release: [['hzd_release', 0.55]],
  // HER FIRST WORD. The voice was built wordless on purpose — the Silksong
  // register, and five languages. "Yalla" is the owner's own word in his own
  // language, asked for by name (2026-08-27), and it needs no translating
  // anywhere on earth — the exception that proves the rule rather than
  // breaking it.
  yalla: [['hzd_yalla', 0.5]],
};
// One gate for the whole voice: two barks on the same frame is a stutter, and
// a bark every frame of a held dash is a nuisance. 90 ms is shorter than any
// take and longer than any single input.
let HZDT = 0;
function hzdSay(key, gapMs) {
  if (narrativeAudioActive()) return false;
  const set = HZDVOX[key];
  if (!set || !AC) return false;
  const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  const interruptsHold = HZDHOLD && ['hurt', 'hurtbad', 'die', 'release'].includes(key);
  if (interruptsHold) hzdRelease(0.025);
  if (!interruptsHold && now - HZDT < (gapMs == null ? 90 : gapMs)) return false;
  const pick = set[(Math.random() * set.length) | 0];
  // The regenerated NYA-9-1 take carries her own pitch and pronunciation.
  const rate = key === 'yalla' || key === 'win' ? 1 : 0.98 + Math.random() * 0.04;
  if (!playBuf(pick[0], pick[1], rate)) return false;
  HZDT = now;
  return true;
}
const VOX = {
  // her own takes first; the originals stay as the fallback
  purr: ['hzd_purr', 0.45], win: ['hzd_win', 0.6],
  roar_beast: ['vox_roar_beast', 0.75], roar_eagle: ['vox_roar_eagle', 0.75],
  roar_glc: ['vox_roar_glc', 0.75], roar_drg: ['vox_roar_drg', 0.8],
  roar_prism: ['vox_roar_prism', 0.75],
};
let HZSW = false, HZST = false;   // stride/swing alternation for her paired takes
function sfx(n) {
  if (!AC || MUTED || (typeof FOE_READ !== 'undefined' && FOE_READ.sil)) return;
  const dip = SFX_DIP[n]; if (dip) musDip(dip[0], dip[1]);
  const k = SFX_VOICE[n];
  if (!k) return sfxPlain(n);
  try { SFX_OUT = voiceBus(k); } catch (e) { SFX_OUT = null; }
  try { return sfxPlain(n); } finally { SFX_OUT = null; }
}
// A BLOW SOUNDS LIKE WHAT IT HIT, AND NEVER THE SAME TWICE RUNNING (owner,
// 2026-11-20: "multiple metallic hitting sounds for more diversities in sounds
// of attack hits for different enemies and bosses"). Each body's cue
// (foeHitSound) has a bank of recorded impacts, three takes each, one picked at
// random that is not the one just played, at a hair of pitch spread. Every
// guardian rings in its own metal: the lion's heavy steel, the rhino's and
// the Alpha's plate, the eagle's lighter steel, the ice and the prism glass,
// the bell and the mothers' bronze. An agent is a body under a robe: it takes
// a blow like one. [group, level]; the synthesised voice stays for animals
// (the yelp, the spit) and for a recording that has not arrived yet.
const HIT_BANK = {
  // RATCHET AT HIS JOBS (js/game.js TINKER_JOBS): a hammer on a boot sole or an axe head, a rivet set, a screw
  // biting, a blade on the wheel, a tap on a helmet — the recorded impacts, quiet, under the score
  tink_strike: ['metal_heavy', 0.32], tink_rivet: ['metal_medium', 0.28], tink_screw: ['tin_medium', 0.18],
  tink_grind: ['metal_light', 0.2], tink_tap: ['plate_light', 0.24],
  hit: ['metal_light', 0.62], hit_housing: ['plate_medium', 0.7], hit_robe: ['punch_medium', 0.75],
  hit_wolf: ['plate_light', 0.62, 1], hit_cat: ['tin_medium', 0.72, 1],   // (B[2]: its own voice rides over it — fightVoice; the levels measured over the score, tests/juice.cjs E) hit_ice: ['glass_light', 0.6],
  hit_soft: ['soft_medium', 0.55], hit_wing: ['generic_light', 0.6], hit_spark: ['metal_light', 0.55],
  bosshit: ['metal_heavy', 0.75], bosshit_glitch: ['metal_heavy', 0.8], bosshit_horn: ['plate_heavy', 0.8],
  bosshit_alpha: ['plate_heavy', 0.75], bosshit_brood: ['metal_medium', 0.75], bosshit_zero: ['glass_heavy', 0.7],
  bosshit_prism: ['glass_medium', 0.7], bosshit_atlas: ['bell_heavy', 0.5], bosshit_mother: ['bell_heavy', 0.55],
  bosshit_chime: ['bell_heavy', 0.55], bosshit_carrier: ['metal_medium', 0.7], bosshit_moth: ['plate_medium', 0.7],
  bosshit_lattice: ['glass_medium', 0.65], bosshit_lens: ['metal_medium', 0.7], bosshit_sage: ['punch_heavy', 0.8],
  // A MACHINE THAT HAS SEEN HER SAYS SO (js/sight.js), in what it is made of:
  // the armoured walker sets its plate down hard, the melt slaps, the small
  // fliers tick, the rest clank. The same recorded takes, never twice running.
  notice_guard: ['plate_heavy', 0.85], notice_blob: ['soft_medium', 0.6],
  notice_light: ['metal_light', 0.5], notice: ['metal_medium', 0.6],
};
const HIT_LAST = {};
function hitBankPlay(n) {
  const B = HIT_BANK[n]; if (!B) return false;
  let i = Math.floor(Math.random() * 3);
  if (i === HIT_LAST[B[0]]) i = (i + 1 + Math.floor(Math.random() * 2)) % 3;
  const ok = playBuf('hk_' + B[0] + '_' + i, B[1], 0.92 + Math.random() * 0.16);
  if (ok) HIT_LAST[B[0]] = i;
  // B[2]: the animal's own voice goes over it — a RECORDED yelp or hiss (FIGHT_VOICE), one blow
  // in two, never the oscillator yelp it used to be
  if (B[2]) { if (Math.random() < 0.5) fightVoice(n === 'hit_cat' ? 'cat_hurt' : 'wolf_hurt'); return true; }
  return ok;
}
// THE FIGHT IS HEARD AS REAL THINGS (owner, 2026-11-27: "alpha wolf is a mix of sounds between the
// actual howling and the old geeky useless sounds of hitting and jumping like Super Mario, which is
// not what I asked for. I asked for real sound effects for wolves and attacks and fights").
// Every cue here is a RECORDING (cut by tools/fight-audio.py from CC0 field and foley recordings,
// credited in assets/CREDITS.md; the impacts are Kenney's) and NOTHING ELSE: until its file has
// arrived the cue is silent once — playBuf asks for it — and it never falls through to the
// oscillators below. cue -> takes [recording, level, rate]; one is picked, never the same twice
// running, at a hair of pitch spread. tests/fight-foley.cjs plays the fights and listens for synth.
const FIGHT_VOICE = {
  // the Alpha's floor, feet and wind-up (the rest of its voice is ALPHA_VOICE)
  alpha_quake: [['al_quake', 0.95, 0.92]], alpha_land: [['al_quake', 0.62, 1.04]],
  alpha_step: [['al_step1', 0.2, 1], ['al_step2', 0.2, 1]],
  tell_alpha: [['al_growl', 0.8, 0.9, 1.6]],   // the growl tips up into a bark
  // the pack: the same wolf recordings, pitched up for animals half his size
  wolf_snarl: [['al_growl', 0.55, 1.22]], wolf_lunge: [['al_leap', 0.5, 1.2]],
  wolf_snap: [['al_snap', 0.6, 1.2]], wolf_yelp: [['al_yelp', 0.55, 1.12]],
  wolf_hurt: [['al_yelp', 0.34, 1.22]], wolf_die: [['al_yelp', 0.6, 0.94]],
  // the cats: a real hiss
  cat_leap: [['ct_hiss1', 0.42, 1.12], ['ct_hiss2', 0.42, 1.12]], cat_hurt: [['ct_hiss1', 0.3, 1.25]],
  cat_die: [['ct_hiss2', 0.5, 0.92]], cat_skid: [['al_claw', 0.4, 1.2]],
  // her: steel on steel, a blade through air, the plate she is made of taking a blow
  clash: [['fl_clash1', 0.6, 1], ['fl_clash2', 0.5, 1]],
  whiff: [['fl_swish', 0.3, 1]],
  hurt: [['hk_plate_medium_0', 0.62, 1], ['hk_plate_medium_1', 0.62, 1], ['hk_plate_medium_2', 0.62, 1]],
  // a machine coming apart, scrap bouncing and scrap picked up: struck metal, not a scale of beeps
  edie: [['hk_metal_heavy_0', 0.5, 1.1], ['hk_metal_heavy_1', 0.5, 1.1], ['hk_metal_heavy_2', 0.5, 1.1]],
  phit: [['hk_metal_light_0', 0.16, 1.5], ['hk_metal_light_1', 0.16, 1.5], ['hk_metal_light_2', 0.16, 1.5]],
  pick: [['hk_metal_light_0', 0.24, 1.9], ['hk_metal_light_1', 0.24, 1.9], ['hk_metal_light_2', 0.24, 1.9]],
  // a blow on a shell of rock with a void behind it: a dull knock, recorded, pitched down
  hollow: [['hk_punch_medium_0', 0.55, 0.72], ['hk_punch_medium_1', 0.55, 0.72], ['hk_punch_medium_2', 0.55, 0.72]],
  // the skybite asked for 'slash' and nothing answered (alphakit.js calls alpha_snap now)
  slash: [['al_claw', 0.7, 1]],
};
const FIGHT_LAST = {};
function fightVoice(n) {
  const T = FIGHT_VOICE[n]; if (!T) return false;
  let i = Math.floor(Math.random() * T.length);
  if (T.length > 1 && i === FIGHT_LAST[n]) i = (i + 1) % T.length;
  FIGHT_LAST[n] = i;
  const k = T[i];
  const r0 = k[2] * (0.96 + Math.random() * 0.08);
  playBuf.last = null;
  playBuf(k[0], k[1], r0);
  // a 4th entry is the rate the take ends on: a warning is a recording that CLIMBS, because the
  // climb is what tells her how long is left (tests/cuefamily.cjs, the rise law)
  const s = playBuf.last;
  if (k[3] && s && s.buffer && AC) {
    const t = AC.currentTime, d = s.buffer.duration / ((r0 + k[3]) / 2);
    s.playbackRate.setValueAtTime(r0, t); s.playbackRate.linearRampToValueAtTime(k[3], t + d * 0.85);
  }
  return true;
}
// cue -> [recording, level, rate (randomised a hair above it, so a bite
// heard twice in a row is not the same bite)]
const ALPHA_VOICE = {
  // (the recorded howl, at 0.95, measured under two thirds of the level the floor asks of it —
  // owner 2026-11-27, "it does not produce any sound": tests/howl-pace.cjs, tests/voice-heard.cjs)
  alpha_howl: ['al_howl', 1.7], alpha_howl_far: ['al_howl_far', 0.6], alpha_bark: ['al_bark', 0.8],
  alpha_snap: ['al_snap', 1.0, 0.96], wolf_bite: ['al_bite', 0.7, 0.96], alpha_claw: ['al_claw', 0.7, 0.96],
  alpha_leap: ['al_leap', 0.75, 0.96], alpha_rendwarn: ['al_growl', 0.8], alpha_furywarn: ['al_growl', 0.9, 0.9],
  alpha_fury: ['al_fury', 0.95], alpha_rend: ['al_rend', 0.75, 0.96],
  // THE PACK'S CALL (js/wolfmind.js): the first wolf to see her barks for the
  // others, and the last of a pack bays — the same recorded bark, pitched up
  // for an animal half his size, never an oscillator
  wolf_bark: ['al_bark', 0.62, 1.24],
};
function sfxPlain(n) {
  if (!AC || MUTED || (typeof FOE_READ !== 'undefined' && FOE_READ.sil)) return;   // a rim's stencil pass is silent (js/foeread.js)
  if (narrativeAudioActive() && ['ui', 'ok', 'no', 'purr'].includes(n)) return;
  if (typeof isHero === 'function' && isHero() && heroSfx(n)) return;
  // HER KIAI, ON THE RIGHT BEAT. The three-hit string escalates, so the shout
  // does too: the combo index the player is actually on picks the take, and the
  // heavy third one is the one with the metal in its tail.
  if (n === 'atk' || n === 'swing') {
    // the string still escalates — the third hit is the heavy one — but it
    // escalates in her CLAWS. Her voice goes on top of that, picked by the same
    // combo index so the shout and the steel escalate together, and mixed low
    // enough that it is the animal inside the swing rather than a second swing.
    const cb = (typeof player !== 'undefined' && player && player.combo) | 0;
    const w = wielded();
    // THE AUTHORED SWING lives INSIDE this branch — the first wiring put it
    // below and it was dead code, because this branch returns. Claw swings
    // take the fired pair and the fired finisher on the same combo index the
    // synth escalated on; the crystal blades keep their own slash synths,
    // which are a different weapon's voice, not a fallback.
    // THE CRYSTAL IS A BLADE, AND IT SOUNDS LIKE ONE (owner, 2026-11-27: "the old geeky useless
    // sounds of hitting and jumping like Super Mario ... I asked for real sound effects"): its two
    // slash synths are gone; a recorded sword cutting air (tools/fight-audio.py, CC0), the third
    // beat lower and heavier, the joined pair a hair brighter. A take not yet arrived is a swing
    // the player does not hear once, never an oscillator.
    if (w === 'crystal1' || w === 'crystal2')
      playBuf(cb >= 2 ? 'fl_swing2' : (cb === 1 ? 'fl_swing2' : 'fl_swing1'), cb >= 2 ? 0.62 : 0.5,
              (w === 'crystal2' ? 1.06 : 1) * (cb >= 2 ? 0.88 : 1) + Math.random() * 0.06);
    else if (!playBuf(cb >= 2 ? 'hz_fin' : (cb === 1 ? 'hz_swing2' : 'hz_swing1'),
                      cb >= 2 ? 0.55 : 0.5, 0.94 + Math.random() * 0.12)) playBuf('fl_swish', 0.4, 1.1);
    // the big open-throat take (hzd_atk3) is OUT of the normal rotation — the
    // owner: "it keeps saying the yaaa! voice with normal hit sequence when it
    // was supposed to be for the supercharged one." Normal hits rotate the two
    // short barks; the third hit repeats the first a shade louder, and the big
    // shout belongs to the charged burst alone (hzd_release).
    const seq = [0, 1, 0][Math.min(2, cb)];
    const take = HZDVOX.atk[seq] &&
      [HZDVOX.atk[seq][0], HZDVOX.atk[seq][1] + (cb >= 2 ? 0.06 : 0)];
    if (take && AC && !narrativeAudioActive()) {
      const now = (typeof performance !== 'undefined' ? performance.now() : Date.now());
      if (now - HZDT >= 90 && playBuf(take[0], take[1], 0.96 + Math.random() * 0.08)) HZDT = now;
    }
    return;
  }
  // ...and the rest of her, before any of the synth alphabet: these are the
  // moments the player is looking straight at her.
  // THE JUMP SPEAKS TOO — a little Hup that RIDES ON the synth jump rather
  // than replacing it (no return): the spring sound is the physics, the voice
  // is her. Reported missing because it genuinely did not exist.
  if (n === 'jump') hzdSay('jump', 200);
  // A BLOW ON HER IS METAL TAKING A BLOW (owner, 2026-11-27): the struck plate, recorded, with
  // her cry over it — the falling chip-tune third it used to be is gone
  if (n === 'hurt') { fightVoice('hurt'); hzdSay(player && player.cores <= 1 ? 'hurtbad' : 'hurt', 260); return; }
  if (n === 'die' && hzdSay('die', 0)) return;
  if (n === 'dash') { hzdSay('dash', 200); if (!playBuf('hz_dash', 0.42, 0.95 + Math.random() * 0.1)) playBuf('fl_swish', 0.32, 0.8); return; }
  if (n === 'djump') { hzdSay('djump', 160); playBuf('hz_jump', 0.3, 1.14 + Math.random() * 0.04); return; }
  if (n === 'heal' && hzdSay('heal', 0)) return;
  if (n === 'chargeReady') { const v = hzdSay('evo', 400);
    if (playBuf('hz_ready', 0.5) || v) return; }
  if (n === 'crystalJoin') { crystalJoin(); return; }
  if (n === 'crystalSwirl') { crystalSwirl(); return; }
  // HER LITTLE MELODIES — see the alphabet above. These come before any
  // sample, because the whole point is that they are all the same instrument.
  // (hz_jump and hz_land are recordings since 2026-11-27 — cloth and a push off rock, a boot
  // set down on it — and a jump never falls through to the melody below: recorded or silent)
  if (n === 'jump') { playBuf('hz_jump', 0.34, 0.98 + Math.random() * 0.04); return; }
  if (n === 'land') { playBuf('hz_land', 0.36, 0.97 + Math.random() * 0.06); return; }
  if (fightVoice(n)) return;
  if (CUE[n]) { CUE[n](); return; }
  const v = VOX[n];
  if (v && playBuf(v[0], v[1], n === 'win' ? 1 : 0.97 + Math.random() * 0.06)) return;
  if ((n === 'win' || n === 'purr') && v) return;   // (her recorded win and purr, or nothing — never the synth; tests/fight-foley.cjs)
  // HER OWN FOLEY (fired 2026-08-26, measured before keying — the near-silent
  // takes were refused and re-fired). Same contract as every sample here: the
  // authored take plays if it has decoded, her voice still rides where it used
  // to, and the synth below remains the floor a slow connection stands on.
  if (n === 'chargedHit' && playBuf('hz_burst', 0.6)) return;

  // HER MOTIF, QUOTED AT HER MOMENTS. Both stings are cut from mus_hero
  // itself, so they are the same five notes the title plays - a quote, not a
  // soundalike. They LAYER over the existing fanfares (the caller keeps its
  // sfx('win') / sfx('chargeReady')), so an undecoded sting costs nothing.
  if (n === 'evoSting') { stingPlay('hz_evosting', 0.55); return; }
  if (n === 'winSting') { stingPlay('hz_winsting', 0.5); return; }
  // FEET KNOW THE FLOOR. One authored pair per surface, chosen from the room
  // the way the renderer chooses its materials: ice by the room's own flag,
  // rock in the caves and the Deep, grass on the meadow's open ground, the
  // Nest's roots and husks in E, and metal everywhere built. The synth step
  // below stays the floor under all of them.
  if (n === 'step' || n === 'stepice') {
    const rd = (typeof G !== 'undefined' && G.roomDef) || {};
    // (the ground under her feet decides, js/juice.js juiceSurface: the deck, the silk, the sand, the
    // slag, the snow, the nest, the rock, the grass, the metal city — its own pair of recordings)
    const surf = n === 'stepice' ? 'ice' : typeof juiceSurface === 'function' ? juiceSurface()
      : rd.ice ? 'ice'
      : (rd.cave || rd.zone === 'X') ? 'rock'
      : (rd.zone === 'A' && !rd.indoor) ? 'grass'
      : rd.zone === 'E' ? 'org' : 'metal';
    HZST = !HZST;
    const pair = typeof juiceStepPair === 'function' ? juiceStepPair(surf) : { ice: ['hz_stepice1', 'hz_stepice2'], rock: ['hz_steprock1', 'hz_steprock2'],
                   grass: ['hz_stepgrass1', 'hz_stepgrass2'], org: ['hz_steporg1', 'hz_steporg2'],
                   metal: ['hz_step1', 'hz_step2'] }[surf];
    // (recorded or silent: a footstep never falls to the synth tick — 2026-11-27, tests/fight-foley.cjs)
    playBuf(pair[HZST ? 0 : 1], 0.3, 0.9 + Math.random() * 0.2); return;
  }
  // THE FOES' OWN FOLEY (fired 2026-08-26, measured like hers). Shared
  // vocabulary, because that is how the fights are built: every enemy speaks
  // tell/slam/phase/cast and the ROAR is the one word that is per-guardian —
  // picked by who is actually roaring, from the fight the player is in.
  // THE ALPHA AND ITS PACK ARE ANIMALS (media.js al_*): the recorded wolf
  // plays, and the oscillator line below is only what a phone hears in the
  // moment before the file has arrived
  // (recorded or silent: a wolf is never an oscillator, not even before its file has arrived —
  // playBuf asks for a missing take, and the next call is the real one)
  { const A = ALPHA_VOICE[n]; if (A) {
      playBuf(A[0], A[1], A[2] ? A[2] + Math.random() * 0.08 : 1); return; } }
  if (n.indexOf('hit') === 0 || n.indexOf('bosshit') === 0) {
    // (a blow with its own recorded bank is that recording or, before the file arrives, nothing —
    // owner, 2026-11-27: real sounds for the fights, never the synthesised clang)
    if (HIT_BANK[n]) { hitBankPlay(n); return; }
    if (n.indexOf('bosshit_') === 0) n = 'bosshit';      // a body with no bank of its own: the shared recorded clang
  }
  if (n === 'tell' && playBuf('fz_tell', 0.4, 0.94 + Math.random() * 0.12)) return;
  if (n === 'tellmid' && playBuf('fz_tellmid', 0.45)) return;
  if (n === 'tellbig' && playBuf('fz_tellbig', 0.5)) return;
  if (n === 'slam' && playBuf('fz_slam', 0.55, 0.95 + Math.random() * 0.1)) return;
  if (n === 'phase' && playBuf('fz_phase', 0.55)) return;
  if (n === 'wave' && playBuf('fz_wave', 0.42, 0.94 + Math.random() * 0.12)) return;
  if (n === 'spikeup' && playBuf('fz_spikeup', 0.5, 0.94 + Math.random() * 0.12)) return;
  if (n === 'summon' && playBuf('fz_summon', 0.45)) return;
  if (n === 'wreckbig' && playBuf('fz_wreck', 0.6)) return;
  if (n === 'break' && playBuf('fz_break', 0.5, 0.92 + Math.random() * 0.16)) return;
  if (n === 'castarc' && playBuf('fz_castarc', 0.42, 0.94 + Math.random() * 0.12)) return;
  if (n === 'castice' && playBuf('fz_castice', 0.42, 0.94 + Math.random() * 0.12)) return;
  if (n === 'castnull' && playBuf('fz_castnull', 0.42, 0.94 + Math.random() * 0.12)) return;
  if (n === 'roar' || n === 'boss') {
    const kind = (typeof G !== 'undefined' && G.boss && G.boss.kind) || '';
    if (playBuf('fz_roar_' + kind, 0.55) || playBuf('fz_roar', 0.5, 0.92 + Math.random() * 0.16)) return;
  }
  // recorded samples first (loaded from the CC0 library), synth fallback below
  if (n === 'hit' && playBuf(Math.random() < 0.5 ? 'hit1' : 'hit2', 0.45, 0.9 + Math.random() * 0.2)) return;
  if (n === 'bosshit' && playBuf('metal', 0.5, 0.85 + Math.random() * 0.15)) return;
  if (n === 'boom' && playBuf('explosion', 0.55)) return;
  if (n === 'shoot' && playBuf('laser', 0.28)) return;
  if (n === 'cast' && playBuf('zap', 0.4)) return;
  switch (n) {
    case 'jump': tone(230, 0.13, 'square', 0.065, 470); whoosh(0.08, 300, 900, 0.03); break;
    case 'djump': tone(340, 0.13, 'square', 0.05, 700); break;
    case 'dash': whoosh(0.16, 500, 2600, 0.09); tone(620, 0.13, 'sawtooth', 0.035, 190); break;
    case 'swing': case 'atk': whoosh(0.11, 800, 2600, 0.09); tone(520, 0.06, 'sawtooth', 0.03, 260); break;
    case 'chargeReady': tone(880, 0.14, 'sine', 0.07, 1760); tone(1320, 0.2, 'sine', 0.05, null, 0.06); break;
    case 'chargedHit':
      hiss(0.5, 0.18); tone(70, 0.45, 'sawtooth', 0.14, 30);
      whoosh(0.3, 400, 3600, 0.12);
      [880, 1175, 1760].forEach((f, i) => tone(f, 0.3, 'triangle', 0.06, null, i * 0.05));
      break;
    case 'wave': whoosh(0.16, 1200, 3400, 0.06); tone(900, 0.14, 'sine', 0.045, 1800); break;
    case 'hit': hiss(0.06, 0.09); tone(170, 0.08, 'square', 0.06, 90); break;
    // ---- a blow, by what it landed on (entities.js foeHitSound) ----
    case 'hit_wolf':  // plate over muscle: a low thud, the edge biting, a yelp bent downward
      tone(150, 0.1, 'square', 0.07, 70); hiss(0.05, 0.07);
      tone(620, 0.16, 'sawtooth', 0.035, 330, 0.02); growl(120, 0.16, 0.03, 34, 70, 0.02);
      break;
    case 'hit_cat':   // light frame: a quick dry crack and a spit
      tone(1900, 0.045, 'triangle', 0.05, 900); tone(260, 0.06, 'square', 0.045, 150);
      hiss(0.09, 0.075, 0.015); tone(980, 0.11, 'sawtooth', 0.022, 1500, 0.03);
      break;
    case 'hit_wing':  // membrane: a slap, almost no metal in it
      hiss(0.045, 0.1); tone(340, 0.07, 'sine', 0.06, 190); tone(2400, 0.05, 'sine', 0.02, 1700, 0.01);
      break;
    case 'hit_robe':  // cloth over a frame: the edge lands dull, then something hollow under it
      hiss(0.08, 0.06); tone(210, 0.12, 'triangle', 0.07, 120); tone(460, 0.2, 'sine', 0.035, 410, 0.03);
      break;
    case 'hit_housing': // a bolted box: it RINGS, long, like a struck tank
      tone(430, 0.34, 'square', 0.05, 400); tone(866, 0.28, 'triangle', 0.035, 840); tone(95, 0.09, 'square', 0.06, 60); hiss(0.04, 0.06);
      break;
    case 'hit_soft':  // gel: a wet thump that sags
      tone(180, 0.16, 'sine', 0.09, 60); tone(90, 0.2, 'triangle', 0.05, 45, 0.02); hiss(0.03, 0.03);
      break;
    case 'hit_ice':   // rime: a bright crack and a spill of chips
      tone(2600, 0.05, 'triangle', 0.05, 1500); tone(3400, 0.04, 'sine', 0.03, 2100, 0.03); tone(4100, 0.04, 'sine', 0.02, 2600, 0.06); tone(300, 0.06, 'square', 0.04, 170);
      break;
    case 'hit_spark': // a live body: the cut shorts it
      tone(120, 0.05, 'sawtooth', 0.06, 900); tone(1700, 0.09, 'square', 0.03, 240, 0.02); hiss(0.07, 0.06, 0.01);
      break;
    case 'bosshit': hiss(0.09, 0.11); tone(92, 0.13, 'square', 0.1, 44); break;
    // THE CLASH (owner, 2026-11-13): metal on metal, on every blow that lands
    // on a machine. A struck plate rings at pitches that are not multiples of
    // each other — that inharmonic stack is what the ear calls metal — over a
    // 30 ms crack of noise, and it is short: it sits ON the move's own thud
    // rather than after it. Each strike is detuned a little so a combo is
    // three blows and not one sample three times.
    case 'clash': {
      const d = 0.94 + Math.random() * 0.14;
      hiss(0.03, 0.12);
      tone(2140 * d, 0.16, 'triangle', 0.055, 1980 * d);
      tone(3370 * d, 0.11, 'square', 0.022, 3180 * d);
      tone(5120 * d, 0.07, 'triangle', 0.026, 4700 * d);
      tone(760 * d, 0.09, 'square', 0.04, 520 * d);
      break;
    }
    case 'hurt': tone(120, 0.28, 'sawtooth', 0.12, 50); hiss(0.2, 0.08); break;
    case 'block': tone(700, 0.09, 'square', 0.07, 1400); hiss(0.03, 0.05); break;
    case 'pick': tone(880, 0.07, 'sine', 0.05, 1370); break;
    case 'heal': tone(520, 0.3, 'sine', 0.05, 1040); break;
    // ===================================================================
    // THINGS THAT LAND, AND THEY ARE NOT ALL AN EXPLOSION.
    //
    // 'boom' was hiss + one falling sawtooth, and it played for seventeen
    // sites: her charged burst paying off, a machine dying, a mini-boss dying,
    // a volatile enemy popping, a shockwave going out, a guardian LANDING, a
    // pounce launching, the ceiling shedding debris across the whole room, a
    // core cracking, a body falling off a disc, and a beam arriving.
    //
    // Impacts are where a fight is legible or is not. The player needs to know
    // from the sound alone whether that was their hit landing, something dying,
    // or a ton of machine arriving next to them — and one falling sawtooth
    // answers none of those.
    // ===================================================================
    // HER BURST. The one impact in the game the PLAYER made on purpose, and it
    // is the payoff of a held note, so it opens bright and rings rather than
    // thudding. Hers should never be confusable with something happening to
    // her.
    case 'burstout':
      chink(0.055, 0);
      tone(1046.5, 0.30, 'triangle', 0.075, 1568);
      tone(1568.0, 0.24, 'sine', 0.045, 2093, 0.02);
      whoosh(0.34, 700, 3200, 0.070);
      tone(110, 0.34, 'sine', 0.080, 62, 0.01);
      bellToll(523.3, 0.070, 0.06);
      break;
    // A MACHINE COMING APART. Not an explosion — a failure. The casing goes,
    // then the parts hit the floor at uneven intervals, and something inside
    // spins down instead of stopping.
    case 'wreck':
      hiss(0.24, 0.090);
      tone(180, 0.20, 'sawtooth', 0.070, 60);
      for (let i = 0; i < 5; i++) chink(0.020, 0.06 + Math.random() * 0.26);
      tone(760, 0.42, 'sawtooth', 0.030, 120, 0.05);   // the spin-down
      break;
    // ...AND A BIG ONE. The same failure with more of it: lower, longer, and
    // the debris keeps arriving after you think it has finished.
    case 'wreckbig':
      hiss(0.45, 0.115);
      tone(104, 0.50, 'sawtooth', 0.100, 36);
      for (let i = 0; i < 9; i++) chink(0.026, 0.08 + Math.random() * 0.55);
      tone(430, 0.80, 'sawtooth', 0.038, 70, 0.06);
      tone(52, 0.60, 'sine', 0.075, 30, 0.03);
      break;
    // A VOLATILE THING POPPING. Sharp, wet, and it SPRAYS: the tail is the
    // stuff it left on the floor, which is the part that still matters.
    case 'blast':
      tone(420, 0.05, 'square', 0.090, 90);
      hiss(0.34, 0.085, 0.01);
      whoosh(0.30, 1800, 400, 0.060, 0.02);
      for (let i = 0; i < 7; i++)
        tone(240 + Math.random() * 300, 0.06, 'triangle', 0.014, 120, 0.08 + Math.random() * 0.22);
      break;
    // A RING GOING OUT. The sound has to LEAVE — a sweep that falls in pitch
    // as it widens, which is the only way a flat screen says "this is moving
    // away from its centre".
    case 'shockring':
      tone(150, 0.60, 'sine', 0.100, 42);
      whoosh(0.66, 2200, 260, 0.075, 0.01);
      tone(300, 0.44, 'triangle', 0.040, 96, 0.04);
      hiss(0.22, 0.045, 0.02);
      break;
    // A TON OF MACHINE ARRIVING. The floor takes it: sub first, then the
    // rattle of everything in the room that was not bolted down.
    case 'slam':
      tone(46, 0.44, 'sine', 0.145, 28);
      tone(92, 0.20, 'triangle', 0.080, 54, 0.005);
      hiss(0.16, 0.060, 0.01);
      for (let i = 0; i < 6; i++) chink(0.018, 0.05 + Math.random() * 0.20);
      break;
    // THE ROOM ITSELF. Longer than any impact and with no attack worth the
    // name — a quake is not an event you can point at, it is a condition.
    case 'quake':
      tone(31, 1.10, 'sine', 0.150, 22);
      tone(44, 0.90, 'sine', 0.090, 29, 0.06);
      hiss(0.85, 0.055, 0.05);
      for (let i = 0; i < 12; i++) chink(0.014, 0.10 + Math.random() * 0.80);
      break;
    // SOMETHING STRUCTURAL FAILING. One report, then the fracture running
    // through the material — the running is what makes it a crack and not a
    // hit.
    case 'crack':
      chink(0.075, 0);
      tone(280, 0.09, 'square', 0.075, 130);
      for (let i = 0; i < 7; i++)
        tone(1600 + Math.random() * 2200, 0.035, 'triangle', 0.020, 900, 0.03 + i * 0.035);
      tone(64, 0.40, 'sine', 0.070, 40, 0.01);
      break;
    // THE BEAM ARRIVES. It was already pointing at her (see beamwarn); this is
    // the moment it becomes real, so it is a hard onset into a HELD tone — the
    // holding is what says it is still there.
    case 'beamfire':
      // AND IT DOES NOT MOVE. The sweep in the first pass made it travel, which
      // is what a plume does; a beam is already everywhere along its line the
      // instant it exists. Hard onset, then tones that hold their pitch — the
      // holding is the whole threat, and it is what tells the player the line
      // is still live.
      chink(0.060, 0);
      tone(1760, 0.60, 'square', 0.055, 1760);
      tone(3520, 0.52, 'square', 0.030, 3520, 0.01);
      tone(880, 0.58, 'sawtooth', 0.070, 880, 0.005);
      hiss(0.50, 0.035, 0.03);
      break;
    // A POUNCE LEAVING THE FLOOR. Not an impact at all — it is a shove against
    // the ground, so the low end goes UP and the grit is thrown backwards.
    case 'launch':
      tone(70, 0.22, 'sine', 0.100, 190);
      whoosh(0.26, 260, 1500, 0.075);
      hiss(0.14, 0.050, 0.01);
      break;
    // ===================================================================
    // THINGS THAT ARE GATHERED, AND THE THINGS THAT WERE NEVER CASTS AT ALL.
    //
    // 'cast' carried twenty-six call sites: her claw arming, an EMP, a saw's
    // floor wave, a kiln's plume, a frost ring, a snare reeling in, ground
    // spikes rising, six different boss wind-ups, ice columns out of the
    // floor, a whip lash, a prison closing, Mother's Song, and a beam warning.
    //
    // A wind-up is the most information-dense sound in a fight — it is the one
    // cue that means "it is about to", and WHICH it is about to decides what
    // the player does about it. Playing one hum for all of them is the same as
    // playing none: it says a boss is doing something, which the boss is
    // always doing.
    //
    // So the gathers are split BY ELEMENT, because element is what the answer
    // depends on, and the six that were never gathers get to be what they are.
    // ===================================================================
    // FIRE GATHERING — it draws air IN before it lets go. Rising noise, a
    // crackle riding it, and no pitch at the top: heat has no note.
    case 'castfire':
      // FIRE IS A ROAR, NOT A HISS. The first pass swept up to 1500 with the
      // crackle sitting above a kilohertz and measured brighter than frost,
      // which is wrong about both elements. Weight it low: the roar is the
      // sound, and the crackle is detail inside it rather than on top of it.
      whoosh(0.62, 190, 700, 0.090);
      tone(58, 0.55, 'sine', 0.085, 96);
      tone(104, 0.46, 'sawtooth', 0.050, 168, 0.04);
      hiss(0.34, 0.030, 0.08);
      for (let i = 0; i < 5; i++)
        tone(320 + Math.random() * 380, 0.06, 'sawtooth', 0.016, 190, 0.12 + i * 0.09);
      break;
    // FROST GATHERING — the opposite motion. It goes UP and thins out, and it
    // is tuned, because ice grows in structures and structures ring.
    case 'castice':
      // AND FROST IS A BUILD. That is what separates it from the shard, which
      // is the same material arriving all at once: this one has to GROW, so
      // its loudest moment is late and the crystals keep accreting under it.
      // A gather and a strike can share a timbre; they cannot share a shape.
      tone(2100, 0.62, 'triangle', 0.026, 4200);
      tone(3150, 0.54, 'sine', 0.034, 5600, 0.16);
      tone(4700, 0.40, 'sine', 0.030, 6600, 0.30);
      for (let i = 0; i < 8; i++) chink(0.008 + i * 0.003, 0.06 + i * 0.055);
      break;
    // THE NULL GATHERING — it takes sound away. A detuned pair beating against
    // each other and sliding DOWN, which is the one gesture in the whole
    // vocabulary that reads as something being removed rather than added.
    case 'castnull':
      tone(196, 0.75, 'sine', 0.070, 96);
      tone(203, 0.75, 'sine', 0.055, 99);        // 7 Hz apart: it beats
      whoosh(0.70, 1400, 180, 0.045, 0.04);
      tone(49, 0.55, 'triangle', 0.060, 33, 0.12);
      break;
    // ARC GATHERING — electrical. A buzz that climbs and tightens, with the
    // ticks getting closer together, because that is what charging sounds like
    // on every machine anyone has ever stood next to.
    case 'castarc':
      // AND IT SITS LOW. A charging machine is a heavy buzz you feel before you
      // hear detail in it; the first pass put it brighter than frost, which is
      // backwards for every real object either word describes.
      tone(78, 0.50, 'sawtooth', 0.085, 190);
      tone(117, 0.44, 'sawtooth', 0.045, 280, 0.03);
      tone(59, 0.40, 'square', 0.035, 132, 0.06);
      for (let i = 0; i < 7; i++) chink(0.011, i * (0.075 - i * 0.006));
      break;
    // THE SNARE — a line going taut. The whole sound is TENSION: a scrape that
    // climbs as the slack comes out, and one hard stop when there is none left.
    case 'snarecast':
      whoosh(0.34, 320, 1250, 0.055);
      tone(240, 0.30, 'sawtooth', 0.045, 700);
      chink(0.030, 0.30);
      break;
    // THE PLUME — heat from BELOW. It arrives at the floor and travels up, so
    // the sweep rises and the body stays under it the whole way.
    case 'plume':
      // ...and it stays LOW while it does it. Heat rising off a floor is a
      // body of air moving, not a jet: the broadband hiss in the first pass
      // put it in the same place as a firing beam, which is the one sound in
      // the room it should never be mistaken for.
      tone(58, 0.62, 'sine', 0.095, 42);
      tone(87, 0.50, 'triangle', 0.055, 132, 0.04);
      whoosh(0.66, 130, 480, 0.070, 0.03);
      tone(174, 0.34, 'sine', 0.030, 240, 0.14);
      break;
    // SPIKES OUT OF THE GROUND — three of them, in a row, away from her. Stone
    // splitting and something hard arriving, three times, walking outward.
    case 'spikeup':
      for (let i = 0; i < 3; i++) {
        tone(140 - i * 14, 0.13, 'sawtooth', 0.055, 320 + i * 60, i * 0.075);
        chink(0.030, i * 0.075 + 0.02);
      }
      hiss(0.18, 0.045);
      tone(58, 0.26, 'sine', 0.065, 40);
      break;
    // ICE COLUMNS — the same event in the other element: brittle, tuned, and
    // it keeps ringing after it has stopped moving.
    case 'icecolumn':
      tone(70, 0.30, 'sine', 0.070, 48);
      for (let i = 0; i < 4; i++) {
        chink(0.034, i * 0.055);
        tone(2400 + i * 420, 0.16, 'triangle', 0.030, 1900, i * 0.055 + 0.01);
      }
      hiss(0.22, 0.035, 0.02);
      break;
    // THE LASH — a whip. All of it is the tip: a very fast sweep with a crack
    // at the far end of it, and nothing underneath.
    case 'lash':
      whoosh(0.10, 400, 4200, 0.085);
      chink(0.045, 0.085);
      tone(2600, 0.09, 'triangle', 0.030, 1200, 0.09);
      break;
    // THE PRISON — a cage closing around her. Four bars landing in sequence
    // and then a lid: the sequence is what makes it read as ENCLOSURE rather
    // than as an impact.
    case 'prison':
      for (let i = 0; i < 4; i++)
        tone(320 - i * 40, 0.10, 'square', 0.045, 180 - i * 20, i * 0.055);
      bellToll(110.0, 0.075, 0.24);
      hiss(0.20, 0.030, 0.24);
      break;
    // MOTHER'S SONG — the only cue in the game that is a CHORD. She is not
    // making an effect, she is singing, and a minor triad with a fifth over it
    // is the shortest way to say something is beautiful and wrong.
    case 'msong':
      tone(220.0, 1.10, 'sine', 0.055, 220.0);
      tone(261.6, 1.05, 'sine', 0.045, 261.6, 0.04);
      tone(329.6, 1.00, 'sine', 0.038, 329.6, 0.08);
      tone(659.3, 0.80, 'triangle', 0.022, 659.3, 0.20);
      whoosh(1.20, 900, 260, 0.030, 0.10);
      break;
    // A BEAM IS COMING, AND IT IS ALREADY POINTING AT YOU. A held tone that
    // does not move — the stillness is the threat — with the level creeping up
    // under it.
    case 'beamwarn':
      tone(880, 0.70, 'sine', 0.038, 880);
      tone(1320, 0.60, 'triangle', 0.022, 1320, 0.10);
      hiss(0.55, 0.030, 0.08);
      tone(110, 0.66, 'sawtooth', 0.040, 150, 0.04);
      break;
    // ===================================================================
    // THINGS THAT ARE FIRED, AND THEY ARE NOT ALL THE SAME THING.
    //
    // 'shoot' was one line — tone(980, 0.1, 'square') — and it played for
    // seventeen call sites: a turret's aimed bolt, a lobbed cinder falling
    // under gravity, a plucked note, a fan of quills, an ice shard, a violet
    // orb, a five-shot lance, and TWICE for spawning a flier, which is not a
    // shot at all. The owner (2026-08-24): "the audio effect is not connected
    // ideally with the moves it's doing. It needs better and more audios to
    // make more sense."
    //
    // A cue's job is to say what just happened. One blip for eight events says
    // only "something", which is the one thing the player already knew. Each of
    // these is built from what the projectile physically IS, so the ear can
    // tell a mortar from a rifle without looking.
    // ===================================================================
    // THE BOLT — aimed, flat, and gone. A crack has a transient before it has
    // a pitch, which is the whole difference between a shot and a beep.
    case 'shoot':
      chink(0.030, 0);
      tone(1180, 0.055, 'square', 0.045, 380);
      tone(310, 0.07, 'sawtooth', 0.030, 150, 0.01);
      hiss(0.05, 0.022, 0.005);
      break;
    // THE LOB — heaved, not fired. It leaves slowly and it is going UP, so the
    // sweep rises and there is no crack anywhere in it.
    // ...and it is DARK and SLOW where the lance is bright and fast. The first
    // pass had them at 0.21 s and 0.23 s with the same brightness, which
    // tests/cuefamily.cjs rejected as one sound wearing two names — correctly:
    // a thing heaved over your head and a thing driven through you are not
    // neighbours, and naming them apart is not the same as making them apart.
    case 'lob':
      whoosh(0.50, 120, 380, 0.080);
      tone(96, 0.42, 'sine', 0.070, 168, 0.02);
      tone(64, 0.34, 'triangle', 0.045, 110, 0.10);
      hiss(0.16, 0.024, 0.06);
      break;
    // THE CINDERS — seven of them, thrown up and falling back. Spit and
    // crackle at uneven offsets: a handful of fire, not one object.
    case 'cinder':
      hiss(0.22, 0.055);
      whoosh(0.26, 700, 240, 0.05);
      for (let i = 0; i < 6; i++)
        tone(1500 + Math.random() * 1800, 0.045, 'sawtooth', 0.020, 420,
             Math.random() * 0.20);
      tone(84, 0.20, 'sine', 0.045, 52);
      break;
    // THE QUILLS — a fan of blades leaving at once and fanning out in time.
    // clawShear is exactly this sound already; it is staggered so the volley
    // reads as several things rather than one wide thing.
    case 'quill': {
      const n = 5;
      for (let i = 0; i < n; i++)
        clawShear(3600 + i * 520, 1500, 0.055, 0.028, i * 0.022, 7);
      whoosh(0.20, 420, 1500, 0.055);
      tone(190, 0.09, 'square', 0.032, 96);
      break;
    }
    // THE SHARD — ice. Brittle, glassy, and it rings for an instant because a
    // crystal is a tuned object whether anyone meant it to be or not.
    case 'shard':
      chink(0.040, 0);
      tone(2950, 0.14, 'triangle', 0.040, 2100);
      tone(4400, 0.08, 'sine', 0.022, 3800, 0.012);
      hiss(0.07, 0.020, 0.01);
      // ...AND IT RINGS AFTERWARDS, which is the whole difference between it
      // and the lance. Both are bright and fast; only one of them is a tuned
      // object. tests/cuefamily.cjs called them the same sound until this line
      // existed, and it was right to.
      tone(3136, 0.52, 'sine', 0.020, 3136, 0.03);
      tone(4699, 0.34, 'sine', 0.011, 4699, 0.06);
      break;
    // THE ORB — no attack at all. It does not leave, it DEPARTS: a soft body
    // that swells and drifts, which is why it reads as something alive.
    case 'orbshot':
      tone(240, 0.34, 'sine', 0.055, 330);
      tone(361, 0.30, 'sine', 0.026, 480, 0.04);
      whoosh(0.34, 900, 300, 0.028, 0.02);
      break;
    // THE RING — one source, going out in every direction. Three partials
    // struck together and spreading, so the ear hears a circle.
    case 'ringshot':
      // A STRIKE THAT SPREADS, not a chord that is held. It measured 1.28 s at
      // brightness 789 — the same shape as Mother's Song, which is a thing
      // being sung. This one is a thing being struck: the partials are bright
      // and they get out of the way.
      chink(0.032, 0);
      tone(784.0, 0.30, 'triangle', 0.040, 700);
      tone(1174.7, 0.22, 'sine', 0.026, 1050, 0.015);
      tone(1568.0, 0.16, 'sine', 0.018, 1400, 0.03);
      whoosh(0.34, 500, 2600, 0.045, 0.01);
      break;
    // THE LANCE — five shots in a line, which is one long stab and not five
    // taps. The pitch climbs along the shaft as it extends.
    case 'lance':
      chink(0.042, 0);
      whoosh(0.13, 900, 5200, 0.080);
      tone(760, 0.11, 'sawtooth', 0.055, 3400);
      tone(4200, 0.075, 'triangle', 0.032, 3000, 0.03);
      break;
    // THE ERUPTION — it comes out of the FLOOR. Not fired by anything: the
    // ground opens and throws material up, so the order is rupture first, then
    // the debris, and the low end is the room rather than a muzzle.
    case 'erupt':
      tone(58, 0.36, 'sine', 0.115, 34);
      hiss(0.30, 0.075, 0.01);
      whoosh(0.34, 160, 780, 0.065, 0.02);
      for (let i = 0; i < 5; i++) chink(0.016, 0.05 + Math.random() * 0.22);
      tone(150, 0.18, 'sawtooth', 0.038, 78, 0.03);
      break;
    // SOMETHING ARRIVES. Not a shot — a body enters the room. Wingbeats over a
    // rising breath, and a short call on top so it is a CREATURE rather than a
    // spawn event. This is the one that was most wrong: summoning a flier
    // played the rifle.
    case 'summon': {
      whoosh(0.55, 140, 520, 0.070);
      for (let i = 0; i < 4; i++)
        whoosh(0.085, 900, 300, 0.036, 0.10 + i * 0.085);   // wingbeats
      tone(196, 0.18, 'sawtooth', 0.038, 300, 0.05);
      tone(740, 0.14, 'triangle', 0.030, 1050, 0.30);       // the call
      break;
    }
    case 'phit': tone(300, 0.08, 'square', 0.05, 120); break;
    case 'boom': hiss(0.45, 0.16); tone(90, 0.4, 'sawtooth', 0.12, 34); break;
    case 'edie': hiss(0.22, 0.11); tone(150, 0.2, 'sawtooth', 0.08, 42); tone(500, 0.12, 'square', 0.04, 120); break;
    case 'break': hiss(0.2, 0.12); tone(200, 0.15, 'square', 0.07, 70); break;
    // THE HOLLOW KNOCK — a blow that does not break the secret it landed on.
    // Solid rock answers with nothing; a shell over a void answers TWICE: the
    // knuckle on the stone, then the cavity behind it ringing back a beat
    // later and further away. That echo is the whole tell, so it is pitched
    // clear of the claw's own swing and kept short enough to sit under it.
    case 'hollow':
      tone(150, 0.16, 'sine', 0.13, 92);                  // the knuckle on stone
      tone(310, 0.22, 'triangle', 0.05, 280);              // the cavity rings
      tone(305, 0.2, 'triangle', 0.026, 270, 0.075);       // ...and again, from inside
      hiss(0.05, 0.045);                                   // grit off the seam
      break;
    // steel meeting steel and not liking it: a bright scrape that falls away,
    // a bite of low thud under it, and one ringing partial off the housing
    // THE WARNING. A short rising pair — rising, so it encodes time REMAINING
    // rather than merely "something is happening", and pitched above the music
    // bed so it survives a boss theme. Deliberately not a hit sound: this is
    // the only cue in the game that means "it is about to".
    // ===================================================================
    // THE WARNING, AT THREE SIZES — AND IT IS ONE SOUND, ON PURPOSE.
    //
    // The other three families were split apart because one cue for many
    // events told the player nothing. This one is the opposite case and it
    // would have been a mistake to treat it the same way. 'tell' is the only
    // cue in the game that means "it is about to", and its value is that it is
    // LEARNED: hear it once, understand it forever, act on it without looking.
    // Thirteen different tells would destroy exactly the thing that makes it
    // worth having.
    //
    // So it is scaled, not scattered. All three keep the identical gesture —
    // a short RISING pair, rising because that encodes time REMAINING rather
    // than merely "something is happening", pitched above the music bed so it
    // survives a boss theme. What changes with the size of the thing making it
    // is the WEIGHT underneath: a bat and a guardian are speaking the same
    // language, and only one of them is large.
    // ===================================================================
    case 'tell':
      tone(560, 0.09, 'triangle', 0.05, 900);
      tone(840, 0.12, 'triangle', 0.038, 1280, 0.07);
      chink(0.014, 0.03);
      break;
    // A HERO-SCALE DUELIST. The same rise, a little lower and a beat longer,
    // with a body under it — he is her size, so it is a person winding up and
    // not a machine twitching.
    case 'tellmid':
      tone(420, 0.13, 'triangle', 0.058, 680);
      tone(630, 0.17, 'triangle', 0.044, 960, 0.09);
      tone(150, 0.16, 'sawtooth', 0.038, 210, 0.01);
      chink(0.018, 0.04);
      break;
    // A GUARDIAN. The identical rise again, lower still, over a sub that
    // arrives BEFORE the pair — you feel a guardian decide before you hear it,
    // and that half-beat is the difference between the two fights.
    case 'tellbig':
      tone(46, 0.34, 'sine', 0.095, 33);
      tone(320, 0.16, 'triangle', 0.065, 520, 0.05);
      tone(480, 0.22, 'triangle', 0.050, 740, 0.15);
      tone(96, 0.26, 'sawtooth', 0.045, 140, 0.06);
      chink(0.022, 0.07);
      break;
    // ===================================================================
    // ...AND THEN THE OWNER RULED: EACH GUARDIAN GETS ITS OWN (2026-08-24).
    //
    // The argument above is still right about the part it was right about, and
    // nothing below throws it away. What made 'tell' worth having is the
    // GESTURE — a short rising pair, rising because a rise encodes time
    // REMAINING, pitched above the music bed. That is the grammar, it is
    // learned once, and every cue here keeps it exactly.
    //
    // What changes is the INSTRUMENT. Three weights told the player how big the
    // thing was; they could not tell him WHICH thing, and in a game where each
    // guardian is fought on its own terms that is the more useful fact. So the
    // rise stays and the material underneath it becomes the creature's own —
    // the same sentence spoken in seven voices. A player who has never heard
    // one before still knows what it means; a player who has heard it before
    // knows who is about to move, without looking away from his own body.
    //
    // Each falls back to its sized generic if a kind has no voice of its own
    // (Boss.tellCue), so a new guardian is never silent while it waits for one.
    // ===================================================================
    // NULLFANG — a virus wearing a lion. Detuned against itself so the rise
    // BEATS rather than sings: the sound of something running on corrupt code.
    case 'tell_glitch':
      tone(300, 0.15, 'square', 0.042, 470);
      tone(307, 0.15, 'square', 0.038, 481, 0.005);
      tone(452, 0.19, 'sawtooth', 0.030, 700, 0.06);
      tone(78, 0.20, 'square', 0.040, 116, 0.01);
      chink(0.016, 0.05);
      break;
    // TALONHOST — a brood carried on metal feathers. Thin, high and edged, with
    // the flutter of the swarm under it rather than a body.
    case 'tell_brood':
      hiss(0.13, 0.030);
      tone(760, 0.11, 'triangle', 0.040, 1180);
      tone(1140, 0.15, 'triangle', 0.030, 1760, 0.05);
      tone(196, 0.12, 'sawtooth', 0.022, 268, 0.01);
      chink(0.013, 0.02);
      break;
    // FURNACE CHOIR — it warns the way a foundry warns: a struck bell, and the
    // rise carried in the partial above it rather than in the strike.
    case 'tell_atlas':
      // The strike CLIMBS. A first draft held the fundamental at 233 and put
      // the rise only in the partial above it; the fundamental won, the cue
      // measured at rise x1.00, and a bell that rings without climbing is a
      // bell, not a warning. The foundry still speaks in struck metal — it is
      // the metal that is being bent upward under the heat.
      tone(233, 0.34, 'sine', 0.060, 340);
      tone(466, 0.30, 'sine', 0.040, 760, 0.02);
      tone(699, 0.22, 'triangle', 0.030, 1180, 0.10);
      tone(88, 0.24, 'sawtooth', 0.032, 128, 0.00);
      chink(0.020, 0.06);
      break;
    // GLACIERE — ice under load. A frost hiss first, then the rise arriving as
    // something crystalline growing rather than something struck.
    case 'tell_zero':
      hiss(0.20, 0.026);
      tone(392, 0.22, 'sine', 0.030, 620, 0.03);
      tone(1046, 0.24, 'sine', 0.028, 1580, 0.09);
      tone(1568, 0.16, 'triangle', 0.018, 2100, 0.15);
      tone(104, 0.20, 'sine', 0.034, 138, 0.01);
      break;
    // PRISM PROWLER — the nimble rival, so its tell is the FASTEST rise in the
    // set. Pure partials, no body: glass deciding, and very little time.
    case 'tell_prism':
      tone(880, 0.08, 'sine', 0.042, 1500);
      tone(1320, 0.10, 'sine', 0.032, 2240, 0.035);
      tone(1760, 0.09, 'triangle', 0.020, 2800, 0.07);
      chink(0.015, 0.02);
      break;
    // MOTHER-V — the heaviest thing in the game, and the only tell with VOICES
    // in it. The sub arrives before the rise: you feel her decide, then hear it.
    case 'tell_mother':
      tone(41, 0.42, 'sine', 0.098, 30);
      tone(174, 0.30, 'sine', 0.052, 262, 0.06);
      tone(261, 0.30, 'triangle', 0.040, 392, 0.09);
      tone(392, 0.26, 'sine', 0.030, 588, 0.13);
      tone(87, 0.30, 'sawtooth', 0.042, 118, 0.05);
      chink(0.022, 0.08);
      break;
    // THE ALPHA — the first thing in the run that hunts her. A growl that tips
    // into a bark: the rise is an animal's, not a machine's.
    case 'tell_alpha':
      tone(124, 0.20, 'sawtooth', 0.058, 190);
      tone(186, 0.18, 'sawtooth', 0.040, 300, 0.05);
      tone(560, 0.14, 'square', 0.07, 1040, 0.10);   // the climbing voice LEADS the second half (it was a quarter of the growl under it)
      // (the breath comes at the END now, under the climbing voice: through the voice bus a
      // hiss at the front was the brightest thing in the cue, and the warning read as FALLING)
      hiss(0.09, 0.028, 0.15);
      chink(0.016, 0.04);
      break;
    case 'grind':
      whoosh(0.16, 5200, 1400, 0.075);
      hiss(0.07, 0.06);
      tone(2050 * (0.94 + Math.random() * 0.12), 0.14, 'sawtooth', 0.035, 900);
      tone(150, 0.1, 'square', 0.05, 72);
      break;
    case 'vent':      // Ratchet blowing off heat: pressure out, then the rack ringing
      whoosh(0.5, 2200, 380, 0.055);
      hiss(0.34, 0.05);
      tone(74, 0.26, 'sine', 0.045, 38);
      tone(320, 0.2, 'triangle', 0.012, 140, 0.28);
      break;
    // THE BURIED MOUTH. Two halves of one event, and they are different
    // sounds on purpose: a blade into a rock pile is DRY and small — it tells
    // her the wall answers — and the pile giving way is the biggest low sound
    // in the room, with the tunnel's own held air let out behind it.
    case 'rock':
      chink(0.02, 0.05);
      tone(128 * (0.9 + Math.random() * 0.2), 0.16, 'square', 0.075, 58);
      hiss(0.26, 0.055);
      tone(2600 * (0.85 + Math.random() * 0.3), 0.07, 'triangle', 0.02, 1400, 0.02);
      break;
    case 'collapse':
      tone(52, 0.9, 'sawtooth', 0.15, 26);
      tone(104, 0.6, 'square', 0.07, 38);
      hiss(0.8, 0.09);
      chink(0.05, 0.16);
      whoosh(0.75, 900, 170, 0.05, 0.1);
      break;
    case 'bench': [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, 'sine', 0.05, null, i * 0.1)); break;
    case 'boss': case 'roar': tone(55, 0.9, 'sawtooth', 0.14, 30); tone(110, 0.7, 'square', 0.055, 45); hiss(0.6, 0.06); break;
    // each guardian wakes with its OWN voice — pitched to the machine it is
    case 'roar_beast':   // NULLFANG: a ripping sub-growl that ends in teeth
      tone(46, 1.2, 'sawtooth', 0.17, 26); tone(92, 0.9, 'square', 0.07, 38);
      tone(23, 1.2, 'sine', 0.1, 20); hiss(0.9, 0.09); break;
    case 'short': hiss(.12,.04); tone(82,.09,'sawtooth',.025,29); break;
    // THE PACK'S VOICE (js/wolfhunt.js). Four sounds, one per thing it does:
    // the snarl that opens a hunt, the bark on the lunge, jaws shut and shaken
    // when the bite lands, and the yelp of one thrown off its feet.
    // her claws in the floor (the down-strike's landing, plungeLand): a dull
    // body of a thud with a short crack of plating on top
    case 'plunge_land': tone(84, .18, 'sine', .13, 38); tone(150, .07, 'square', .04, 70); hiss(.09, .07); chink(.03, .01); tone(1250, .16, 'sine', .022, 520, .01); break;
    case 'wolf_snarl': growl(92, .46, .055, 31, 70); hiss(.3, .018, .04); break;
    case 'wolf_lunge': growl(150, .16, .05, 44, 84); whoosh(.14, 500, 1700, .035); break;
    // the cat leaving the ground: a short high spit over a cut-off growl —
    // higher and tighter than the wolf's, and nothing like her own jump
    case 'cat_leap': growl(230, .12, .045, 60, 120); hiss(.16, .026, .02); whoosh(.12, 900, 2600, .03); break;
    // a machine's legs kicking off: a servo thump, for hoppers that are not beasts
    case 'hop': whoosh(.1, 260, 720, .04); break;
    case 'wolf_bite': chink(.03); tone(230, .05, 'square', .05, 80); growl(104, .38, .05, 17, 76, .05); break;
    case 'wolf_snap': chink(.02); tone(260, .04, 'square', .03, 110); growl(120, .14, .026, 36, 96, .03); break;
    case 'wolf_yelp': tone(640, .13, 'triangle', .05, 300); tone(900, .09, 'sine', .028, 430, .02); break;
    // THE KING'S OWN MOVES (js/alphakit.js): what each one sounds like, and —
    // for the two wind-ups — a second voice under the shared tell blip, so the
    // rend and the fury are told apart from a claw or a roar by ear.
    case 'alpha_rendwarn': growl(70, .46, .06, 26, 96); chink(.02, .1); chink(.02, .24); break;
    case 'alpha_rend': whoosh(.3, 420, 2600, .09); tone(190, .22, 'sawtooth', .05, 60); [0, .05, .1].forEach((d, i) => { chink(.035, d); tone(900 + i * 240, .07, 'square', .022, 320, d); }); hiss(.2, .05, .04); break;
    case 'alpha_claw': whoosh(.16, 700, 3000, .06); chink(.03, .03); break;
    case 'alpha_snap': chink(.04); tone(250, .05, 'square', .05, 80); growl(110, .16, .04, 30, 84, .03); break;
    case 'alpha_furywarn': growl(52, .7, .08, 14, 92); tone(40, .7, 'sine', .07, 62); break;
    case 'alpha_fury': growl(120, 1.1, .1, 22, 60); tone(190, .9, 'sawtooth', .05, 420); tone(380, 1.0, 'sine', .06, 520, .1); tone(34, .9, 'sine', .12, 24); hiss(.8, .09); break;
    case 'alpha_quake': tone(60, .5, 'sine', .14, 26); hiss(.4, .12); tone(120, .3, 'sawtooth', .06, 40); break;
    case 'alpha_step': tone(72,.07,'sine',.025,38); chink(.012,.012); break;
    case 'alpha_leap': whoosh(.23,800,2600,.06); tone(110,.18,'sawtooth',.035,58); break;
    case 'alpha_bark': tone(170,.18,'sawtooth',.06,70); hiss(.12,.04); tone(260,.12,'triangle',.035,90,.12); growl(96,.42,.07,34,58); tone(46,.4,'sine',.09,30); break;
    // THE HOWL IS HEARD (owner, 2026-11-16: "I should hear his howl. There is no
    // sound for the howling"). It was there, at a third of the level of a
    // footstep. It is a voice now: the rise, the long held note with its fifth
    // over it, the fall — at the level of a guardian's clang.
    case 'alpha_howl': tone(185,.7,'sawtooth',.095,360); tone(370,1.25,'sine',.15,415,.16); tone(555,1.1,'triangle',.05,622,.2); tone(740,.9,'sine',.028,830,.3); tone(410,.7,'sine',.08,165,1.25); growl(88,.6,.07,20,120); break;
    // ...and the same call from the far side of rock: the held note and its
    // fall, no breath, no growl — what reaches her before she reaches him
    case 'alpha_howl_far': tone(370,1.4,'sine',.045,410,.05); tone(555,1.2,'sine',.016,615,.12); tone(400,.8,'sine',.03,170,1.35); break;
    case 'roar_eagle':   // TALONHOST: a metal screech climbing off the cable
      tone(950, 0.55, 'square', 0.07, 2300); tone(1900, 0.45, 'sawtooth', 0.05, 700, 0.1);
      tone(140, 0.5, 'square', 0.05, 90, 0.05); hiss(0.5, 0.07); break;
    case 'roar_glc':     // GLACIERE: a crystalline shriek over a cold sub
      tone(660, 0.8, 'triangle', 0.07, 1056); tone(990, 0.8, 'triangle', 0.05, 1584, 0.06);
      tone(1485, 0.7, 'triangle', 0.04, 2376, 0.12);
      whoosh(0.9, 2400, 700, 0.05); tone(84, 0.9, 'sine', 0.08, 60); break;
    case 'roar_drg':     // FURNACE CHOIR: a foundry horn, all mass
      tone(62, 1.4, 'square', 0.15, 56); tone(124, 1.1, 'sawtooth', 0.09, 100);
      tone(31, 1.4, 'sine', 0.1, 28); whoosh(0.8, 300, 900, 0.05); break;
    case 'roar_prism':   // PRISM PROWLER: an electric yowl, up then spat out
      tone(520, 0.75, 'sawtooth', 0.08, 1100); tone(780, 0.6, 'square', 0.045, 390, 0.12);
      hiss(0.3, 0.05); break;
    case 'phase': tone(82, 0.5, 'sawtooth', 0.12, 48); hiss(0.32, 0.08); break;
    case 'win': [523, 659, 784, 988, 1319].forEach((f, i) => tone(f, 0.4, 'triangle', 0.06, null, i * 0.16)); break;
    case 'ui': tone(540, 0.05, 'square', 0.035); break;
    // THE PURR. A low triangle wobbling under a soft warm third — the point is
    // that it is the only sound in the game with no attack transient at all.
    // Everything else in a factory this loud starts with a hit; affection does
    // not, and the ear notices that before the player does.
    case 'purr':
      tone(66, 0.5, 'triangle', 0.05, 58);
      tone(99, 0.42, 'triangle', 0.028, 88, 0.03);
      tone(330, 0.18, 'sine', 0.02, 396, 0.06);
      break;
    case 'whiff':     // the blade cutting air — breathy, no metal, no pitch centre
      hiss(0.075, 0.02);
      tone(300, 0.07, 'sine', 0.012, 120);
      break;
    case 'chirp':     // the eagle, pleased with itself
      tone(880, 0.07, 'sine', 0.035, 1320);
      tone(1320, 0.09, 'sine', 0.025, 1046, 0.07);
      break;
    case 'ok': tone(660, 0.09, 'square', 0.045, 990); break;
    case 'no': tone(130, 0.12, 'square', 0.06, 80); break;
    case 'pogo': tone(420, 0.09, 'square', 0.05, 840); break;
    case 'cast': tone(200, 0.2, 'sawtooth', 0.07, 900); hiss(0.1, 0.05); break;
    case 'step': hiss(0.025, 0.016); tone(170, 0.03, 'sine', 0.02, 120); break;
    case 'stepice': hiss(0.04, 0.02); tone(1900 + Math.random() * 400, 0.04, 'triangle', 0.018, 1100); break;
    case 'land': tone(130, 0.09, 'sine', 0.06, 62); hiss(0.05, 0.03); break;
    case 'chest': [660, 830, 1050, 1320].forEach((f, i) => tone(f, 0.14, 'sine', 0.05, null, i * 0.06)); break;
    case 'buy': tone(1180, 0.06, 'square', 0.045); tone(1570, 0.09, 'square', 0.045, null, 0.07); break;
    case 'dieSting':
      [57, 53, 50, 45].forEach((m, i) => tone(mf(m), 0.4, 'sawtooth', 0.08, null, i * 0.26));
      hiss(0.5, 0.05, 0.9);
      break;
  }
}
// rising charge whine while holding the attack button
// ===========================================================================
// THE GATE. The first built thing the player ever finds, and it played the UI
// blip — the same three-frame tick a menu row makes (owner, 2026-08-24: "gate
// needs an epic play at the beginning as its the first thing player will
// find"). A city wall three tiles thick, a monument the whole opening walks
// toward, announced by a click.
//
// It is a STRUCTURE, so it sounds like mass moving, and the layers are the
// thing itself rather than a sound effect laid over it:
//
//   THE SUB      what a thing that heavy does to the floor. It arrives first
//                and under everything, because weight is heard before it is
//                identified.
//   THE STONE    a low noise sweep opening upward: the seam parting, dust and
//                grit off the faces, the throat of the gap.
//   THE MECHANISM  the city is a machine. Two servo tones a beat apart, the
//                second higher — locks releasing in sequence, not together.
//   THE TOLL     one bell, struck once, tuned to the zone. This is the line
//                between "a door opened" and "you have arrived somewhere",
//                and it is the only part of the cue a player will hum back.
//   THE AIR      the room beyond breathes out past her — the long tail that
//                makes the space on the other side sound bigger than the one
//                she is standing in.
//
// `big` is the first time she ever opens it. Same cue, a fifth lower, longer
// tail, and the bell answered an octave up — arriving somewhere for the first
// time is a different event from going through a door you know.
// ===========================================================================
function sfxGate(big) {
  if (!AC || MUTED) return;
  const j = () => 0.98 + Math.random() * 0.04;
  const B = big ? 1 : 0;
  // 1. THE SUB — the floor answers before anything is identifiable
  tone(big ? 34 : 42, big ? 1.5 : 1.0, 'sine', big ? 0.30 : 0.20, big ? 24 : 30);
  tone(big ? 51 : 63, big ? 0.9 : 0.6, 'triangle', 0.10, big ? 38 : 46, 0.03);
  // 2. THE STONE — the seam parts, and it opens UPWARD as the gap widens
  whoosh(big ? 1.25 : 0.85, 90 * j(), big ? 1150 : 900, big ? 0.10 : 0.075, 0.05);
  hiss(big ? 0.55 : 0.36, big ? 0.055 : 0.04, 0.12);
  // grit off the faces — a handful of ticks, never evenly spaced
  for (let i = 0; i < (big ? 7 : 4); i++)
    chink(0.016 + Math.random() * 0.014, 0.10 + i * (0.055 + Math.random() * 0.05));
  // 3. THE MECHANISM — locks releasing in sequence, because a city is a machine
  tone(big ? 128 : 150, 0.14, 'sawtooth', 0.055, big ? 92 : 108, 0.16);
  tone(big ? 196 : 225, 0.12, 'sawtooth', 0.042, big ? 150 : 172, 0.34);
  // 4. THE TOLL — the line between a door opening and arriving somewhere
  bellToll(big ? 146.8 : 196.0, big ? 0.17 : 0.12, big ? 0.42 : 0.30);
  if (big) bellToll(293.7, 0.085, 0.86);        // answered an octave up, once
  // 5. THE AIR beyond — the tail that makes the far side sound bigger
  whoosh(big ? 1.8 : 1.1, big ? 620 : 520, 120, big ? 0.055 : 0.038, big ? 0.5 : 0.36);
}
function sfxChargeTick(k) {
  if (!AC || MUTED) return;
  // the authored swell underneath, started once at the bottom of the ramp;
  // the ticks stay on top because they are the part that TRACKS the charge
  if (k < 0.25 && !CHSW) { CHSW = true; playBuf('hz_charge', 0.4); }
  if (k >= 0.99) CHSW = false;
  tone(280 + k * 520, 0.09, 'sawtooth', 0.03 + k * 0.02);
}
let CHSW = false;
// ECHO GLYPHS: one note per node, so the sequence is a little tune.
//
// Every step used to make the same sound, which throws away the whole reason
// audio helps a memory game: a rising-falling four-note figure is far easier to
// hold in your head than four identical beeps, and it lets the player HEAR that
// their reply matches. The reply is played a fifth up and softer, so the two
// passes are obviously the same shape said by two different voices.
//
// The register is a PHONE decision, not a musical one: the first table sat on
// A3-A4 (220-440 Hz) and the owner heard nothing — a phone speaker rolls off
// hard below ~500 Hz, and the music stream was playing over the top at full
// volume besides (see MUS_DUCK). One octave up keeps the chord shape and puts
// every note where small speakers actually speak.
const MEM_NOTES = [69, 74, 78, 81];               // A4 D5 F#5 A5 — an open chord
function sfxMemNote(i, reply) {
  if (!AC || MUTED) return;
  blip(MEM_NOTES[i % 4] + (reply ? 7 : 0), reply ? 0.2 : 0.3, reply ? 0.08 : 0.115, 0, 'bell');
}
// wrong answer: the same note bent flat under itself
function sfxMemWrong() {
  if (!AC || MUTED) return;
  tone(300, 0.3, 'sawtooth', 0.05, 120);
}
// soft rising hum while repairing
function sfxHealTick(k) {
  if (!AC || MUTED) return;
  tone(360 + k * 430, 0.13, 'sine', 0.032);
}
// per-character voice chirps for dialogue
const NPC_VOICE = {
  servo: [170, 'sawtooth'], ratchet: [330, 'square'], mono: [240, 'sine'],
  sage: [140, 'sine'], patch: [430, 'square'], lumen: [540, 'sine'],
  // KERF SPEAKS TOO LOUD AND TOO LOW, which is what a machine that has never
  // heard its own voice sounds like: nothing has ever corrected it.
  kerf: [110, 'triangle'],
};
function sfxVoice(id) {
  if (!AC || MUTED) return;
  const v = NPC_VOICE[id] || [300, 'square'];
  for (let i = 0; i < 3; i++)
    tone(v[0] * (0.9 + Math.random() * 0.25), 0.07, v[1], 0.04, null, i * 0.07);
}
// ---------------------------------------------------------------------------
// HER MOTIF, QUOTED — STREAMED, NOT DECODED.
//
// The same ruling the machine folk's spoken lines got, for the same arithmetic:
// these two stings are ten seconds each, and ten seconds of decoded PCM costs
// more than a dozen of her foley takes for a quote that plays at a tier-up and
// at a guardian's death. So they go out through an <audio> element the way the
// music does, which also means they LAYER over whatever fanfare the caller
// already started rather than competing for the single music stream.
//
// Nothing here can make a moment quieter: the caller keeps its own sfx('win')
// or sfx('chargeReady'), so a sting that never loads costs the game nothing —
// which is exactly what the decoded version promised and this one still keeps.
// THE ROOM'S AIR (the swamp's frogs, the sewer's water): one looping stream at
// a time, started by the room and stopped when she leaves it. Streamed through
// <audio> for the same reason the stings are: a bed is long, and decoded it
// would sit in memory as raw PCM for the whole session (tests/herofoley.cjs).
let AMBNODE = null;
function ambPlay(key, vol) {
  if (AMBNODE && AMBNODE.key === key) { try { AMBNODE.el.volume = vol; } catch (e) {} return; }
  ambStop();
  if (MUTED) return;
  const src = (typeof MEDIA_SRC !== 'undefined' && MEDIA_SRC.amb && MEDIA_SRC.amb[key]);
  if (!src) return;
  try {
    const el = new Audio();
    el.src = typeof audioSrc === 'function' ? audioSrc(src) : src;
    el.loop = true; el.volume = vol; el.preload = 'auto';
    AMBNODE = { key, el };
    const pr = el.play();
    if (pr && pr.catch) pr.catch(() => {});
  } catch (e) {}
}
function ambStop() {
  if (!AMBNODE) return;
  try { AMBNODE.el.pause(); AMBNODE.el.src = ''; } catch (e) {}
  AMBNODE = null;
}
let STINGNODE = null;
function stingPlay(key, vol) {
  if (MUTED) return;
  const src = (typeof MEDIA_SRC !== 'undefined' && MEDIA_SRC.sting && MEDIA_SRC.sting[key]);
  if (!src) return;
  // one sting at a time: the evolution and a guardian's fall can land in the
  // same second, and two copies of the same five notes is a flam, not a chord
  try { if (STINGNODE) { STINGNODE.pause(); STINGNODE.src = ''; } } catch (e) {}
  try {
    const el = new Audio();
    el.src = typeof audioSrc === 'function' ? audioSrc(src) : src; el.volume = vol; el.preload = 'auto';
    STINGNODE = el;
    el.addEventListener('ended', () => { if (STINGNODE === el) STINGNODE = null; }, { once: true });
    const pr = el.play();
    if (pr && pr.catch) pr.catch(() => {});
  } catch (e) {}
}
// THE MACHINE FOLK, SPEAKING. Their lines are recorded per character and per
// line — servo0, sage2 — and STREAMED rather than decoded: eighteen lines of
// speech held as raw PCM would cost more memory than every sound effect in the
// game put together, for audio that plays once and is never heard again in that
// room. Only text matching an authored recording is voiced. Notes, new quest
// lines and unsupported languages remain readable without unrelated speech.
// ---------------------------------------------------------------------------
let NPCNODE = null;
function npcSay(id, idx) {
  // Page changes always stop the previous line, including pages with no take.
  npcHush(); hzdQuiet(); npcVoxQuietAll();
  if (MUTED) return false;
  const dialog = typeof G !== 'undefined' && G.dialog;
  const base = typeof I18N !== 'undefined' && I18N.en && I18N.en['d_' + id];
  const line = dialog && dialog.npc === id && dialog.lines && dialog.lines[idx];
  // id+index alone was wrong for sleeping-NPC notes, quests and tutorials:
  // all reused index zero, and consequently all played the same unrelated line.
  const match = Array.isArray(base) && typeof line === 'string' ? base.indexOf(line) : -1;
  const files = (typeof window !== 'undefined' && window.VOX_FILES) || null;
  const src = files && LANG === 'en' && match >= 0 && files[id + match];
  if (!src) return false;
  try {
    const el = new Audio();
    el.src = typeof audioSrc === 'function' ? audioSrc(src) : src; el.volume = 0.85; el.preload = 'auto';
    el.crossOrigin = 'anonymous';
    NPCNODE = el;
    npcVoiceChain(el, id);
    const finish = () => { if (NPCNODE === el) npcHush(); };
    el.addEventListener('ended', finish, { once: true });
    el.addEventListener('error', finish, { once: true });
    // The reading window bounds the take. A stale timer or rejected play
    // promise must never restart a voice after its page has been dismissed.
    const budget = Math.max(2.2, line.length / 13) + 1.2;
    npcSay._fade = setTimeout(() => {
      if (NPCNODE !== el) return;
      const t0 = performance.now(), v0 = el.volume;
      const ramp = setInterval(() => {
        if (NPCNODE !== el) { clearInterval(ramp); return; }
        const k = 1 - (performance.now() - t0) / 700;
        if (k <= 0) { finish(); return; }
        el.volume = v0 * k;
      }, 50);
      npcSay._ramp = ramp;
    }, budget * 1000);
    const pr = el.play();
    if (pr && pr.catch) pr.catch(finish);
    return true;
  } catch (e) { npcHush(); return false; }
}
// ---------------------------------------------------------------------------
// THE MACHINE IN THEIR VOICES. The lines were recorded straight and played
// straight, so the machine folk sounded like people in a booth — the one place
// in the game where the illusion admitted what it was made of. Each line now
// runs through a small chain that puts them back inside a chassis:
//
//   a RING MODULATOR at a few dozen hertz, which is what has made a voice
//     sound synthetic since the 1960s, mixed under the dry voice rather than
//     over it so the words stay easy to understand;
//   a COMB DELAY of a few milliseconds, the sound of a voice in a metal tube;
//   a BAND LIMIT at 210 Hz and 6.5 kHz, because it is coming out of a small
//     speaker in somebody's chest, not a studio monitor.
//
// Each character gets its own ring frequency and band, so a servo and a sage
// are still two different machines rather than one effect applied twice.
//
// If the audio engine is not running the line plays raw instead: routing it
// through a suspended graph would replace a slightly wrong voice with silence.
// ---------------------------------------------------------------------------
// Per character: how fast the chassis oscillator runs, how much of it to mix
// in, the band its little speaker can reproduce, the length of the tube the
// voice comes out of, and the size of the machine (rate shifts pitch, so a
// courier is small and bright and the sage is big and slow).
const NPC_CHASSIS = {
  servo:   { ring: 47, mix: 0.34, lo: 240, hi: 5200, comb: 0.0075, rate: 1.06 },
  ratchet: { ring: 31, mix: 0.38, lo: 190, hi: 4200, comb: 0.011,  rate: 0.93 },
  mono:    { ring: 62, mix: 0.30, lo: 300, hi: 6500, comb: 0.005,  rate: 1.11 },
  sage:    { ring: 23, mix: 0.26, lo: 170, hi: 5600, comb: 0.014,  rate: 0.88 },
  patch:   { ring: 88, mix: 0.36, lo: 260, hi: 6000, comb: 0.004,  rate: 1.04 },
  lumen:   { ring: 71, mix: 0.24, lo: 360, hi: 7000, comb: 0.0034, rate: 1.0 },
  // KERF IS NOT HERE YET, AND THAT IS THE POINT OF THIS TABLE.
  //
  // A chassis is the shape given to a RECORDED line — npcChainBuild only ever
  // runs over assets/vox/<id>N.ogg — so a row for a character with no takes
  // shapes nothing, and tests/voxmeas.cjs is right to fetch a take for every
  // row it finds and fall over when one is missing. Her profile is written
  // down in ART_QUEUE §2aq instead (big, slow, a narrow old speaker:
  // ring 17, mix 0.28, lo 130, hi 3600, comb 0.018, rate 0.82) and lands in
  // the same commit as her voice takes. Until then she speaks through the
  // synthesised loop above and the chirp below, neither of which needs a file.
};
// The chain itself, built from any source node in any context — which is what
// lets it be rendered offline and MEASURED rather than trusted. The first
// version of this was trusted, and it turned out to be doing almost nothing
// except pushing the sum to a peak of 1.28, which is distortion.
//
// Gain staging is the whole job here. Three parallel paths summed at full
// level are louder than the voice that fed them and clip the output; and the
// ring modulator RE-CREATES content outside the band the filters just cleared,
// because multiplying 240 Hz by 47 Hz puts energy at 193 Hz. So the band limit
// is applied again AFTER the effects, and the sum is trimmed back to where it
// started.
function npcChainBuild(ctx, src, id) {
  const V = NPC_CHASSIS[id] || NPC_CHASSIS.servo;
  const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = V.lo; hp.Q.value = 0.7;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = V.hi; lp.Q.value = 0.7;
  src.connect(hp); hp.connect(lp);
  const sum = ctx.createGain(); sum.gain.value = 1;
  // the voice itself, still the loudest thing in the mix so the words win
  const dry = ctx.createGain(); dry.gain.value = 1 - V.mix * 0.6;
  lp.connect(dry); dry.connect(sum);
  // the chassis oscillator, multiplied INTO the voice
  const ring = ctx.createGain(); ring.gain.value = 0;
  const osc = ctx.createOscillator(); osc.type = 'sine'; osc.frequency.value = V.ring;
  const depth = ctx.createGain(); depth.gain.value = V.mix;
  osc.connect(depth); depth.connect(ring.gain);
  lp.connect(ring); ring.connect(sum);
  // the tube it comes out of — quiet, or it smears the consonants
  const dl = ctx.createDelay(0.05); dl.delayTime.value = V.comb;
  const fb = ctx.createGain(); fb.gain.value = 0.25;
  const cw = ctx.createGain(); cw.gain.value = 0.22;
  lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(cw); cw.connect(sum);
  // Clear the band again, because the ring modulator puts energy back OUTSIDE
  // it: multiplying a 260 Hz vowel by an 88 Hz carrier lands a tone at 172 Hz,
  // under the speaker this voice is supposed to be coming out of. One filter
  // stage was not enough to catch it — a 12 dB/octave slope still passes most
  // of something half an octave down, which is why the brightest chassis was
  // measured GAINING low end. Two stages, and it goes.
  const hp2 = ctx.createBiquadFilter(); hp2.type = 'highpass'; hp2.frequency.value = V.lo * 0.9;
  const hp3 = ctx.createBiquadFilter(); hp3.type = 'highpass'; hp3.frequency.value = V.lo * 0.9;
  const lp2 = ctx.createBiquadFilter(); lp2.type = 'lowpass'; lp2.frequency.value = V.hi;
  const trim = ctx.createGain(); trim.gain.value = 0.7;
  sum.connect(hp2); hp2.connect(hp3); hp3.connect(lp2); lp2.connect(trim);
  try { osc.start(); } catch (e) {}
  return { out: trim, osc };
}
// ---------------------------------------------------------------------------
// THE MACHINE IN THEIR VOICES. The lines were recorded straight and played
// straight, so the machine folk sounded like people in a booth — the one place
// in the game where the illusion admitted what it was made of.
//
// If the audio engine is not running the line plays raw instead: routing it
// through a suspended graph would replace a slightly wrong voice with silence.
// ---------------------------------------------------------------------------
function npcVoiceChain(el, id) {
  const V = NPC_CHASSIS[id] || NPC_CHASSIS.servo;
  // size of the machine, which the browser will give us for free as long as it
  // is told not to "helpfully" correct the pitch back
  try { el.preservesPitch = false; el.mozPreservesPitch = false; el.webkitPreservesPitch = false; } catch (e) {}
  try { el.playbackRate = V.rate; } catch (e) {}
  if (!AC || AC.state !== 'running') return false;
  try {
    const src = AC.createMediaElementSource(el);
    const ch = npcChainBuild(AC, src, id);
    ch.out.connect(AC.destination);
    el._voiceStop = () => { try { ch.osc.stop(); src.disconnect(); ch.out.disconnect(); } catch (e) {} };
    el.addEventListener('ended', el._voiceStop, { once: true });
    return true;
  } catch (e) { return false; }   // already routed, or no graph: play it raw
}
function npcHush() {
  try { clearTimeout(npcSay._fade); clearInterval(npcSay._ramp); } catch (e) {}
  try { if (NPCNODE) { NPCNODE.pause(); if (NPCNODE._voiceStop) NPCNODE._voiceStop(); NPCNODE.src = ''; } } catch (e) {}
  NPCNODE = null;
}

// ==================================================================
// ORIGINAL CINEMATIC OST — 16th-note sequencer through a hall-reverb
// + compressor bus. Every piece composed for this game.
// ==================================================================
let MG = null, MCOMP = null, MVERB = null;
function musicGain() {
  if (!MG && AC) {
    MCOMP = AC.createDynamicsCompressor();
    MCOMP.threshold.value = -20; MCOMP.knee.value = 14; MCOMP.ratio.value = 7;
    MCOMP.attack.value = 0.004; MCOMP.release.value = 0.2;
    MCOMP.connect(AC.destination);
    MG = AC.createGain(); MG.gain.value = 0.55; MG.connect(MCOMP);
    // generated concert-hall impulse response
    MVERB = AC.createConvolver();
    // shorter IR on touch devices — 2.4s stereo convolution is a mobile CPU hog
    // and starves the audio thread (the "glitching"); 1.3s keeps the hall feel
    const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    const len = Math.floor(AC.sampleRate * (isTouch ? 1.3 : 2.4));
    const ir = AC.createBuffer(2, len, AC.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.7);
    }
    MVERB.buffer = ir;
    const vg = AC.createGain(); vg.gain.value = 0.7;
    MVERB.connect(vg); vg.connect(MCOMP);
  }
  return MG;
}
function vSend(node, amt) {
  const g = AC.createGain(); g.gain.value = amt;
  node.connect(g); g.connect(MVERB);
}
function vEnv(g, t, a, peak, dur) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(dur, a + 0.05));
}
// deep sub-bass: sine an octave down + soft saw body
function iSub(m, t, d) {
  const g = AC.createGain(), f = AC.createBiquadFilter();
  f.type = 'lowpass'; f.frequency.value = 240;
  g.connect(f); f.connect(musicGain());
  vEnv(g, t, 0.02, 0.2, d);
  const o1 = AC.createOscillator(); o1.type = 'sine'; o1.frequency.value = mf(m - 12);
  const o2 = AC.createOscillator(); o2.type = 'sawtooth'; o2.frequency.value = mf(m);
  o1.connect(g); o2.connect(g);
  o1.start(t); o1.stop(t + d + 0.1); o2.start(t); o2.stop(t + d + 0.1);
}
// heroic brass: detuned saw stack + octave-down body, filter blip
function iBrass(m, t, d) {
  const g = AC.createGain(), f = AC.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.setValueAtTime(500, t);
  f.frequency.linearRampToValueAtTime(2300, t + 0.07);
  f.frequency.linearRampToValueAtTime(950, t + Math.max(0.2, d));
  g.connect(f); f.connect(musicGain()); vSend(f, 0.35);
  vEnv(g, t, 0.03, 0.055, d);
  for (const det of [-12, 0, 11]) {
    const o = AC.createOscillator(); o.type = 'sawtooth';
    o.frequency.value = mf(m); o.detune.value = det;
    o.connect(g); o.start(t); o.stop(t + d + 0.1);
  }
  const ob = AC.createOscillator(); ob.type = 'sawtooth'; ob.frequency.value = mf(m - 12);
  const gb = AC.createGain(); vEnv(gb, t, 0.03, 0.03, d);
  ob.connect(gb); gb.connect(f); ob.start(t); ob.stop(t + d + 0.1);
}
// soaring super-saw lead with vibrato + echo
function iLeadX(m, t, d) {
  const mk = (tt, peak) => {
    const g = AC.createGain(), f = AC.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 2600;
    g.connect(f); f.connect(musicGain()); vSend(f, 0.4);
    vEnv(g, tt, 0.03, peak, d);
    const lfo = AC.createOscillator(), lg = AC.createGain();
    lfo.frequency.value = 5.2; lg.gain.value = 6;
    lfo.connect(lg);
    for (const det of [-14, 0, 14]) {
      const o = AC.createOscillator(); o.type = 'sawtooth';
      o.frequency.value = mf(m); o.detune.value = det;
      lg.connect(o.frequency);
      o.connect(g); o.start(tt); o.stop(tt + d + 0.1);
    }
    lfo.start(tt); lfo.stop(tt + d + 0.1);
  };
  mk(t, 0.036);
  mk(t + 0.21, 0.014);
}
// choir "ahh": soft sine/triangle stack, slow bloom, drowned in reverb
function iChoir(notes, t, d) {
  const f = AC.createBiquadFilter();
  f.type = 'bandpass'; f.frequency.value = 800; f.Q.value = 0.4;
  f.connect(musicGain()); vSend(f, 0.9);
  for (const m of notes) {
    const g = AC.createGain(); g.connect(f);
    vEnv(g, t, Math.min(0.7, d * 0.4), 0.05, d);
    const lfo = AC.createOscillator(), lg = AC.createGain();
    lfo.frequency.value = 4.6; lg.gain.value = 3.5; lfo.connect(lg);
    for (const spec of [['sine', m, 1], ['triangle', m, 0.5], ['sine', m + 12, 0.22]]) {
      const o = AC.createOscillator(); o.type = spec[0];
      o.frequency.value = mf(spec[1]); o.detune.value = rnd(-8, 8);
      lg.connect(o.frequency);
      const og = AC.createGain(); og.gain.value = spec[2];
      o.connect(og); og.connect(g);
      o.start(t); o.stop(t + d + 0.2);
    }
    lfo.start(t); lfo.stop(t + d + 0.2);
  }
}
// staccato string ostinato note
function iOst(m, t) {
  const g = AC.createGain(), f = AC.createBiquadFilter();
  f.type = 'lowpass'; f.frequency.value = 1700;
  g.connect(f); f.connect(musicGain()); vSend(f, 0.25);
  vEnv(g, t, 0.012, 0.045, 0.13);
  for (const det of [-8, 8]) {
    const o = AC.createOscillator(); o.type = 'sawtooth';
    o.frequency.value = mf(m); o.detune.value = det;
    o.connect(g); o.start(t); o.stop(t + 0.2);
  }
}
function iPluck(m, t, d) {
  const g = AC.createGain(); g.connect(musicGain()); vSend(g, 0.5);
  vEnv(g, t, 0.006, 0.055, Math.min(d, 0.45));
  const o = AC.createOscillator(); o.type = 'sine'; o.frequency.value = mf(m);
  o.connect(g); o.start(t); o.stop(t + d + 0.05);
}
function iBell(m, t) {
  const g = AC.createGain(); g.connect(musicGain()); vSend(g, 0.7);
  vEnv(g, t, 0.005, 0.045, 1.3);
  const o = AC.createOscillator(); o.type = 'sine'; o.frequency.value = mf(m);
  o.connect(g); o.start(t); o.stop(t + 1.4);
  const g2 = AC.createGain(); g2.connect(musicGain());
  vEnv(g2, t, 0.005, 0.014, 0.8);
  const o2 = AC.createOscillator(); o2.type = 'sine'; o2.frequency.value = mf(m) * 2.76;
  o2.connect(g2); o2.start(t); o2.stop(t + 0.9);
}
function iBass(m, t, d) { iSub(m + 12, t, d); }
// timpani hit
function dTimp(m, t) {
  const g = AC.createGain(); g.connect(musicGain()); vSend(g, 0.45);
  vEnv(g, t, 0.004, 0.34, 0.5);
  const o = AC.createOscillator(); o.type = 'sine';
  o.frequency.setValueAtTime(mf(m), t);
  o.frequency.exponentialRampToValueAtTime(mf(m) * 0.55, t + 0.3);
  o.connect(g); o.start(t); o.stop(t + 0.55);
  const src = AC.createBufferSource(), ng = AC.createGain(), nf = AC.createBiquadFilter();
  src.buffer = noiseBuf(0.1); nf.type = 'lowpass'; nf.frequency.value = 320;
  vEnv(ng, t, 0.002, 0.14, 0.09);
  src.connect(nf); nf.connect(ng); ng.connect(musicGain());
  src.start(t);
}
function dCrash(t) {
  const src = AC.createBufferSource(), g = AC.createGain(), f = AC.createBiquadFilter();
  src.buffer = noiseBuf(1.5);
  f.type = 'highpass'; f.frequency.value = 4200;
  g.gain.setValueAtTime(0.11, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 1.5);
  src.connect(f); f.connect(g); g.connect(musicGain()); vSend(g, 0.8);
  src.start(t);
}
function dKick(t) {
  const g = AC.createGain(); g.connect(musicGain());
  vEnv(g, t, 0.003, 0.42, 0.14);
  const o = AC.createOscillator(); o.type = 'sine';
  o.frequency.setValueAtTime(150, t);
  o.frequency.exponentialRampToValueAtTime(44, t + 0.12);
  o.connect(g); o.start(t); o.stop(t + 0.2);
}
function dHat(t) {
  const src = AC.createBufferSource(), g = AC.createGain(), f = AC.createBiquadFilter();
  src.buffer = noiseBuf(0.05);
  f.type = 'highpass'; f.frequency.value = 6500;
  vEnv(g, t, 0.002, 0.028, 0.05);
  src.connect(f); f.connect(g); g.connect(musicGain());
  src.start(t);
}
function dSnare(t) {
  const src = AC.createBufferSource(), g = AC.createGain(), f = AC.createBiquadFilter();
  src.buffer = noiseBuf(0.14);
  f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 0.8;
  vEnv(g, t, 0.002, 0.1, 0.13);
  src.connect(f); f.connect(g); g.connect(musicGain()); vSend(g, 0.3);
  src.start(t);
  const g2 = AC.createGain(); g2.connect(musicGain());
  vEnv(g2, t, 0.002, 0.05, 0.08);
  const o = AC.createOscillator(); o.type = 'triangle'; o.frequency.value = 190;
  o.connect(g2); o.start(t); o.stop(t + 0.1);
}

// ---- composition helpers (build repeated figures) ----
function reps(bars, per, fn) { const a = []; for (let b = 0; b < bars; b++) fn(a, b * per, b); return a; }

// ---- the OST ----
// fields: bpm, steps, once, lead[[s,m,len]], brass[[s,m,len]], choir[[s,[m..],len]],
// sub[[s,m,len]], ost[[start,root,len,[offsets]]], bells[[s,m]], timp[[s,m]],
// crash[steps], bassPulse[[s,m,len]], arp[[s,[m..],len]]+arpRate, drums{k,h,s}
const TRACKS = {
  // "Whiskers in the Dark" — title: slow choir dirge that blooms into a theme
  title: {
    bpm: 76, steps: 128,
    choir: [[0, [57, 60, 64], 32], [32, [53, 57, 60], 32], [64, [48, 52, 55, 60], 32], [96, [55, 59, 62], 32]],
    sub: [[0, 33, 30], [32, 29, 30], [64, 36, 30], [96, 31, 30]],
    timp: reps(4, 32, (a, o) => { a.push([o, 45], [o + 6, 45], [o + 16, 45], [o + 22, 45]); }),
    lead: [[64, 69, 6], [72, 72, 6], [80, 76, 12], [92, 74, 4], [96, 77, 12], [110, 76, 6], [116, 71, 12]],
    bells: [[12, 81], [44, 84], [76, 88], [108, 83]],
    crash: [64],
  },
  // "Rust & Dandelions" — Scrap Meadows: heroic ostinato adventure
  A: {
    bpm: 100, steps: 128,
    ost: reps(8, 16, (a, o, b) => { a.push([o, [60, 58, 53, 60, 60, 58, 53, 55][b], 16, [0, 12, 7, 12, 4, 12, 7, 12]]); }),
    brass: [[0, 67, 8], [12, 64, 4], [16, 65, 6], [24, 62, 4], [32, 60, 12], [48, 67, 6], [56, 70, 6], [64, 72, 12], [80, 70, 4], [84, 67, 6], [96, 65, 8], [108, 62, 4], [112, 67, 14]],
    sub: reps(8, 16, (a, o, b) => { a.push([o, [36, 34, 29, 36, 36, 34, 29, 31][b], 14]); }),
    choir: [[64, [60, 64, 67], 32], [96, [58, 62, 65], 16], [112, [55, 59, 62, 67], 16]],
    timp: reps(8, 16, (a, o, b) => { if (b % 2 === 0) a.push([o, 36]); }),
    drums: { k: [0, 8], h: [0, 2, 4, 6, 8, 10, 12, 14], s: [4, 12] },
    crash: [0, 64],
  },
  // "Packet Storm" — Data Conduits: driving synthwave pulse
  B: {
    bpm: 112, steps: 64,
    ost: [[0, 64, 16, [0, 12, 7, 15]], [16, 60, 16, [0, 12, 7, 16]], [32, 67, 16, [0, 12, 7, 16]], [48, 62, 16, [0, 12, 7, 15]]],
    lead: [[0, 76, 4], [8, 79, 3], [16, 74, 6], [28, 71, 3], [32, 79, 6], [44, 83, 3], [48, 78, 4], [56, 74, 6]],
    choir: [[0, [52, 59, 64], 32], [32, [48, 55, 62], 32]],
    bassPulse: [[0, 40, 16], [16, 36, 16], [32, 43, 16], [48, 38, 16]],
    drums: { k: [0, 4, 8, 12], h: [0, 2, 4, 6, 8, 10, 12, 14], s: [4, 12] },
    crash: [0],
  },
  // "Hammerfall Protocol" — Foundry: war drums + low brass
  C: {
    bpm: 96, steps: 128,
    brass: [[0, 50, 3], [4, 50, 3], [8, 53, 3], [12, 49, 4], [32, 50, 3], [36, 50, 3], [40, 56, 3], [44, 55, 4], [64, 50, 3], [68, 50, 3], [72, 53, 3], [76, 57, 4], [96, 58, 6], [104, 56, 6], [112, 53, 8], [120, 49, 8]],
    sub: reps(8, 16, (a, o, b) => { a.push([o, [38, 38, 36, 38, 38, 38, 41, 37][b], 14]); }),
    choir: [[32, [50, 53, 56], 32], [96, [49, 53, 58], 32]],
    timp: reps(8, 16, (a, o) => { a.push([o, 38], [o + 3, 38], [o + 8, 38], [o + 11, 45], [o + 14, 44]); }),
    drums: { k: [0, 6, 8], h: [2, 10, 14], s: [4, 12] },
    crash: [0, 64],
  },
  // "Music Box for a Frozen Library" — Archives: choir + bells, vast and cold
  D: {
    bpm: 80, steps: 64,
    bells: [[0, 74], [4, 78], [8, 81], [12, 78], [16, 73], [20, 76], [24, 81], [28, 76], [32, 74], [36, 78], [40, 83], [44, 81], [48, 78], [56, 73]],
    choir: [[0, [59, 62, 66, 71], 32], [32, [55, 59, 62, 67], 32]],
    sub: [[0, 35, 30], [32, 31, 30]],
    timp: [[0, 35], [32, 31]],
  },
  // "Something Grows in the Wires" — Virus Nest: tritone dread
  E: {
    bpm: 100, steps: 64,
    ost: [[0, 65, 32, [0, 0, 6, 0, 0, 0, 6, 7]], [32, 68, 16, [0, 0, 6, 0, 0, 0, 6, 5]], [48, 70, 16, [0, 0, 5, 0, 0, 0, 6, 0]]],
    choir: [[0, [53, 59, 62], 32], [32, [56, 62, 65], 32]],
    lead: [[8, 72, 4], [24, 71, 6], [40, 74, 4], [52, 68, 8]],
    sub: [[0, 41, 30], [32, 44, 14], [48, 47, 8], [56, 46, 8]],
    timp: reps(4, 16, (a, o) => { a.push([o, 41], [o + 3, 41]); }),
    crash: [32],
  },
  // "Prism Waltz" — Crystal Cache: harp shimmer + lydian choir
  X: {
    bpm: 108, steps: 64,
    arp: [[0, [55, 62, 66, 73], 16], [16, [57, 64, 69, 76], 16], [32, [59, 66, 71, 78], 16], [48, [55, 64, 71, 74], 16]], arpRate: 1,
    choir: [[0, [55, 62, 66, 71], 32], [32, [57, 64, 69, 74], 32]],
    bells: [[0, 86], [16, 88], [32, 90], [48, 85]],
    sub: [[0, 31, 14], [16, 33, 14], [32, 35, 14], [48, 31, 14]],
  },
  // "Claws Out" — boss battle: racing strings, brass war-calls, B-section lift
  boss: {
    bpm: 150, steps: 128,
    ost: reps(8, 16, (a, o, b) => { a.push([o, [57, 57, 53, 55, 53, 55, 57, 57][b], 16, [0, 12, 0, 12, 7, 12, 0, 12]]); }),
    brass: [[0, 45, 3], [8, 45, 3], [16, 41, 4], [24, 43, 4], [32, 45, 3], [40, 47, 3], [48, 48, 6], [56, 50, 6], [64, 53, 8], [80, 55, 8], [96, 57, 12], [112, 55, 6], [120, 52, 6]],
    lead: [[64, 77, 6], [72, 76, 4], [80, 79, 8], [96, 81, 12], [112, 79, 6], [120, 74, 6]],
    sub: reps(8, 16, (a, o, b) => { a.push([o, [33, 33, 29, 31, 29, 31, 33, 33][b], 15]); }),
    timp: reps(8, 16, (a, o) => { a.push([o, 33], [o + 10, 33]); }),
    drums: { k: [0, 4, 8, 12], h: [0, 2, 4, 6, 8, 10, 12, 14], s: [4, 12] },
    crash: [0, 64],
  },
  // "NULL / VOID" — MOTHER-V: half-step menace, relentless war machine
  mother: {
    bpm: 156, steps: 128,
    ost: reps(8, 16, (a, o, b) => { a.push([o, [59, 59, 58, 59, 59, 60, 58, 56][b], 16, [0, 12, 1, 12, 0, 12, 1, 12]]); }),
    brass: [[0, 47, 6], [16, 46, 6], [32, 47, 6], [48, 52, 6], [64, 47, 8], [80, 53, 8], [96, 54, 10], [112, 50, 12]],
    choir: [[0, [59, 62, 65], 64], [64, [58, 61, 64, 67], 64]],
    sub: reps(8, 16, (a, o, b) => { a.push([o, [35, 34, 35, 40, 35, 41, 42, 38][b], 15]); }),
    timp: reps(8, 16, (a, o) => { a.push([o, 35], [o + 6, 35], [o + 12, 35]); }),
    drums: { k: [0, 4, 8, 10, 12], h: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], s: [4, 12] },
    crash: [0, 32, 64, 96],
  },
  // "Sunlight on Rusted Fur" — victory fanfare
  winTheme: {
    bpm: 110, steps: 64, once: true,
    brass: [[0, 60, 4], [6, 64, 4], [12, 67, 6], [20, 72, 12], [32, 71, 6], [40, 72, 20]],
    choir: [[0, [60, 64, 67], 32], [32, [60, 65, 69], 16], [48, [60, 64, 67, 72], 16]],
    bells: [[12, 88], [24, 91], [40, 96], [52, 84]],
    timp: [[0, 36], [32, 41], [48, 36]],
    crash: [0, 32],
  },
};

const MUS = { cur: null, name: null, step: 0, nextT: 0 };
// THE SCORE, SLOT BY SLOT. Each entry names a file in assets/music/ and the
// level to play it at. A slot whose file is not on disk simply loses, and the
// synth score for that slot plays instead — so the game is never silent while
// the album is being written, and every finished track turns itself on.
//
// Boss slots are per guardian and fall back to the shared 'boss' slot, which is
// why every fight already has music even though only one recording exists.
// Each slot lists its candidates best-first, so a new score displaces the
// placeholder it replaces and nothing loses the music it already had.
// THE WHOLE SCORE IS ONE SET NOW, mastered by role rather than balanced by
// guesswork here: the opening and the ending at -14 LUFS, fights at -15, the
// rooms you live in at -16.5, the safe room quietest of all. Because the files
// themselves carry that hierarchy, these numbers no longer need to differ much
// — a per-track gain that fights the master is how a library drifts out of
// balance every time one file is replaced.
const RECORDED_TRACKS = {
  // NOTHING IN HERE IS FROM THE OLD LIBRARY (owner, 2026-08-30: "audio and
  // music reverted to old library which should have been deleted!").
  //
  // He is right, and it was deliberate: `epic_combat` — a CC0 track the whole
  // authored score was written to replace — had been moved to the FRONT of
  // five of the six guardian slots, on the argument that one strong recording
  // beats six weaker ones. pickRecorded takes the first candidate that plays,
  // so mus_nullfang, mus_talonhost, mus_furnace, mus_glaciere and mus_prism
  // stopped being reachable at all: five commissioned themes on disk, in the
  // manifest, and never heard. That is the declared-and-never-played failure,
  // and it is not a judgement this session gets to make on his behalf.
  //
  // Every guardian leads with its own theme again, and the two CC0 tracks are
  // gone from the file as well as from this table, so the reach cannot come
  // back by reordering. mus_boss is the shared fallback behind all of them —
  // authored, so a fallback is still the score.
  title: [['mus_hero', 0.55], ['mus_title', 0.55]],
  // THE OPENING PLAYS UNDER HER THEME. Its own track (mus_intro, the history
  // prologue's) was retired: the owner heard it on a first visit and called it
  // "a redundant one that it was supposed to be deleted" (2026-12-06). The file
  // is gone; the opening keeps the title slot's music, which is still playing.
  A: [['mus_meadows', 0.55]], B: [['mus_conduits', 0.55]], C: [['mus_foundry', 0.55]],
  D: [['mus_archives', 0.55]], E: [['mus_nest', 0.55]], X: [['mus_cache', 0.55]],
  // THE SILT MIRE has its own air (owner, 2026-11-21: "background, music,
  // sound effects, creatures"): a room says `mus: 'swamp'` (js/world.js), and
  // the crocodile in its wallow fights under its own cue
  swamp: [['mus_swamp', 0.55], ['mus_conduits', 0.55]],
  // ...and the sewer under the Conduits its own (js/sewer.js)
  sewer: [['mus_sewer', 0.55], ['mus_conduits', 0.55]],
  boss_mirejaw: [['mus_mirejaw', 0.6], ['mus_eye', 0.6], ['mus_boss', 0.6]],
  // THE FIGHTS GET THEIR OWN NAMES BACK.
  boss_glitch: [['mus_nullfang', 0.6], ['mus_boss', 0.6]],
  boss_brood: [['mus_talonhost', 0.6], ['mus_boss', 0.6]],
  boss_atlas: [['mus_furnace', 0.6], ['mus_boss', 0.6]],
  boss_zero: [['mus_glaciere', 0.6], ['mus_boss', 0.6]],
  boss_prism: [['mus_prism', 0.6], ['mus_boss', 0.6]],
  // MOTHER-V keeps her own, as she always did: the last fight is the one place
  // a shared theme costs more than it gives.
  boss_mother: [['mus_mother', 0.64], ['mus_boss', 0.6]],
  // the Eye's constructs share the general boss score. They are not guardians
  // and do not get a name theme; five bespoke cues for five side fights is a
  // lot of music spent on the part of the game the player chose to go and find.
  boss_mini: [['mus_eye', 0.6], ['mus_boss', 0.6]],
  // THE PACK ALPHA gets its own theme, and it is the only mini-boss that does.
  // It is the first real boss the player meets and the only one in the game
  // that is TAMED rather than destroyed, so it earns a name cue the way a
  // guardian does — and it earns a second one for the moment it yields, which
  // is not a victory fanfare but a truce: the same hunting-horn call, broken
  // and alone, resolving from C minor into C major as the pack accepts her.
  boss_alpha: [['mus_alpha', 0.62], ['mus_boss', 0.6]],
  // GRAVEHORN is the Eye's own soldier: he fights under the Eye's score
  boss_horn: [['mus_eye', 0.62], ['mus_boss', 0.6]],
  alphaTame: [['mus_alphatame', 0.6]],
  boss: [['mus_boss', 0.6]], mother: [['mus_mother', 0.64], ['mus_boss', 0.6]],
  // the one that plays over the ending, after the last blow has been swung
  winTheme: [['mus_ending', 0.6]],
};
function pickRecorded(name) {
  const cand = RECORDED_TRACKS[name]; if (!cand) return false;
  for (const c of cand) if (playRecorded(c[0], c[1])) return true;
  return false;
}
// when a per-guardian slot has neither a recording nor a synth track of its own
const MUS_FALL = {
  boss_glitch: 'boss', boss_brood: 'boss', boss_atlas: 'boss',
  boss_zero: 'boss', boss_prism: 'boss', boss_mother: 'mother', boss_mini: 'boss', boss_alpha: 'boss', boss_horn: 'boss', boss_mirejaw: 'boss', swamp: 'B', sewer: 'B',
  // the sage duel has its OWN slot now: drop mus_sage.m4a into assets/music
  // (ART_QUEUE brief) and every chamber picks it up; until then the duels
  // borrow the guardian track through this fallback
  sage: 'boss',
  intro: 'title',
};
function setMusic(name) {
  if (MUS.name === name) return;
  stopRecorded();
  MUS.name = name;
  const back = MUS_FALL[name];
  if (MUSIC_ON && !MUTED && (pickRecorded(name) || (back && pickRecorded(back)))) {
    MUS.cur = null; return;
  }
  MUS.cur = TRACKS[name] || (back && TRACKS[back]) || null;
  MUS.step = 0; MUS.nextT = 0;
}
function stopMusic() { stopRecorded(); MUS.name = null; MUS.cur = null; }
function schedStep(tr, s, t, spb) {
  if (tr.lead) for (const ev of tr.lead) if (ev[0] === s) iLeadX(ev[1], t, ev[2] * spb);
  if (tr.brass) for (const ev of tr.brass) if (ev[0] === s) iBrass(ev[1], t, ev[2] * spb);
  if (tr.choir) for (const ev of tr.choir) if (ev[0] === s) iChoir(ev[1], t, ev[2] * spb);
  if (tr.sub) for (const ev of tr.sub) if (ev[0] === s) iSub(ev[1], t, ev[2] * spb);
  if (tr.bass) for (const ev of tr.bass) if (ev[0] === s) iBass(ev[1], t, ev[2] * spb);
  if (tr.bells) for (const ev of tr.bells) if (ev[0] === s) iBell(ev[1], t);
  if (tr.timp) for (const ev of tr.timp) if (ev[0] === s) dTimp(ev[1], t);
  if (tr.crash && tr.crash.indexOf(s) >= 0) dCrash(t);
  if (tr.ost) for (const seg of tr.ost) {
    if (s >= seg[0] && s < seg[0] + seg[2]) {
      const off = seg[3][(s - seg[0]) % seg[3].length];
      if (off != null) iOst(seg[1] + off, t);
    }
  }
  if (tr.arp) {
    const rate = tr.arpRate || 2;
    for (const seg of tr.arp) {
      if (s >= seg[0] && s < seg[0] + seg[2] && (s - seg[0]) % rate === 0)
        iPluck(seg[1][((s - seg[0]) / rate) % seg[1].length], t, spb * rate * 1.6);
    }
  }
  if (tr.bassPulse) {
    for (const seg of tr.bassPulse) {
      if (s >= seg[0] && s < seg[0] + seg[2] && (s - seg[0]) % 2 === 0)
        iSub(seg[1], t, spb * 1.7);
    }
  }
  if (tr.drums) {
    const b = s % 16;
    if (tr.drums.k && tr.drums.k.indexOf(b) >= 0) dKick(t);
    if (tr.drums.h && tr.drums.h.indexOf(b) >= 0) dHat(t);
    if (tr.drums.s && tr.drums.s.indexOf(b) >= 0) dSnare(t);
  }
}
setInterval(() => {
  if (AC && AC.state === 'suspended' && AUD_UNLOCKED) { try { AC.resume(); } catch (e) {} }
  if (!AC || AC.state !== 'running' || !MUS.cur || MUTED || !MUSIC_ON) return;
  musicGain();
  const tr = MUS.cur, spb = 60 / tr.bpm / 4;
  // if the main thread stalled (mobile), resync without scheduling a huge burst
  if (MUS.nextT < AC.currentTime) MUS.nextT = AC.currentTime + 0.08;
  // wider lookahead (0.35s) so audio survives render hitches without glitching
  let guard = 0;
  while (MUS.nextT < AC.currentTime + 0.35 && guard++ < 40) {
    schedStep(tr, MUS.step, MUS.nextT, spb);
    MUS.step++;
    if (MUS.step >= tr.steps) {
      if (tr.once) { stopMusic(); break; }
      MUS.step = 0;
    }
    MUS.nextT += spb;
  }
}, 40);
// legacy shims (old drone API)
function setDrone(z) { setMusic(z); }
function stopDrone() { stopMusic(); }
