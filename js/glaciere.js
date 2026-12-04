let GLC_DRAW_TIME = 0;
// ===========================================================================
// GLACIERE, THE FROZEN PURIFIER — the corrupted unicorn of the void.
// Every pixel here is the owner's sheet: two full authored figures (the
// galloping hero pose for flight, the standing assembly for gathered
// moments), the parts row (which she SHATTERS INTO when she dies), and the
// authored effects — void lance, ice shards, nova crystals, void orbs.
// Nothing is guessed; the sheet is ground truth.
// ===========================================================================
const GLC_P = {
  hero: [6, 6, 610, 413],      // galloping flight pose (faces LEFT)
  head: [622, 6, 114, 129], neck: [742, 6, 63, 130], body: [811, 6, 192, 123],
  legF: [1009, 6, 68, 130], legH: [1083, 6, 71, 135], tail: [1160, 6, 136, 84],
  asm: [6, 425, 445, 294],     // standing assembly (faces LEFT)
  lance: [457, 425, 128, 43],
  shard1: [610, 427, 77, 36],  // one arrow from the authored fan
  novaCr: [693, 425, 85, 95],
  orb: [784, 425, 20, 25],
  // sub-rects of the HERO figure (sheet space) used for additive flow ghosts:
  // the void mane tendrils behind her head, and the crystal tail fan
  mane: [100, 10, 168, 162],
  tailW: [430, 230, 186, 155],
};
let GLC_PURE = false;             // drawGlaciere sets this from b.purified
let GLC_PURE_CV = undefined;
// purified sheet: the void purple leaves her — remapped to living ice
function glcPureAtlas(im) {
  if (GLC_PURE_CV !== undefined) return GLC_PURE_CV;
  // never cache before the sheet has decoded — a 0-size canvas is forever
  if (!im || !im.naturalWidth) return null;
  const cv = document.createElement('canvas');
  cv.width = im.naturalWidth; cv.height = im.naturalHeight;
  const x = cv.getContext('2d', { willReadFrequently: true });
  x.drawImage(im, 0, 0);
  let d;
  try { d = x.getImageData(0, 0, cv.width, cv.height); }
  catch (e) { return (GLC_PURE_CV = null); }
  const p = d.data;
  for (let i = 0; i < p.length; i += 4) {
    const r = p[i], g = p[i + 1], b2 = p[i + 2];
    if (p[i + 3] > 60 && b2 > 120 && b2 - g > 40 && r - g > 5) {
      p[i] = Math.round(r * 0.45);
      p[i + 1] = Math.min(255, Math.round(b2 * 0.92));
      p[i + 2] = b2;
    }
  }
  x.putImageData(d, 0, 0);
  return (GLC_PURE_CV = cv);
}
function glcImg() {
  const im = typeof MEDIA_IMG !== 'undefined' ? ((typeof softArt === 'function' && softArt('glaciereParts')) || MEDIA_IMG.glaciereParts) : null;
  if (im && GLC_PURE) { const pv = glcPureAtlas(im); if (pv) return pv; }
  return im;
}

// draw one authored figure bottom-anchored in local space (art faces LEFT)
function glcFig(c, key, rot, shake, alpha) {
  const im = glcImg(); if (!im || !im.naturalWidth) return false;
  const s = GLC_P[key];
  c.save();
  if (alpha != null) c.globalAlpha *= alpha;
  if (shake) c.translate((bossPoseNoise(GLC_DRAW_TIME,3)*2-1)*shake, (bossPoseNoise(GLC_DRAW_TIME,7)*2-1)*shake);
  if (rot) c.rotate(rot);
  c.drawImage(im, s[0], s[1], s[2], s[3], -s[2] / 2, -s[3], s[2], s[3]);
  if (alpha == null || alpha >= 0.5) infEyeArt(c, 'glaciereParts:' + key, 0, -s[2] / 2, -s[3], s[2], s[3]);
  c.restore();
  return true;
}

// ---------------------------------------------------------------------------
// HER BODY IS ITS SHEETS (owner, 2026-12-03: "previously the art was so bad that it did not actually move.
// It floated without any motions"). The old figure here was ONE galloping plate hung in the air with its
// legs swung on pivots; it is gone. Every pose she shows now is a real frame of one of ChatGPT's sheets
// (tools/glaciere-cut.py -> assets/characters/glaciere/glc_<move>.webp, measured in GLC_ART), and which
// frame is read off her LIVE state each time she is drawn (glcCellOf): the ice she stands on, the step of
// the route she is on, how far into a tell she is, how long since the release, how fast she is falling.
// Nothing holds one picture through a wind-up, and nothing moves her that is not her own legs or a jump.
// The atlas above stays only for her projectiles and crystals (drawGlcProj, drawGlcOrb, drawGlcCrystal)
// and as the last stand-in while her strips are still on the wire.
// ---------------------------------------------------------------------------
function glcStripImg(mv) {
  if (typeof MEDIA_IMG === 'undefined') return null;
  const key = 'glcStrip_' + mv, im = MEDIA_IMG[key];
  if (im && (im.naturalWidth || im.width)) return im;
  if (typeof mediaFetch === 'function') mediaFetch(key);
  return null;
}
// a ping-pong over [a..b] at `fps`
function glcPing(a, b2, t, fps) {
  const n = b2 - a; if (n <= 0) return a;
  const k = Math.floor(t * fps) % (2 * n);
  return a + (k <= n ? k : 2 * n - k);
}
// THE TURN (ledger: "rotating as a simple paper leaf"): when she changes facing on planted hooves she turns through
// the front, the eight cells of her MOTION_B yaw sheet, never a mirror flip. Its art faces LEFT in cells 0-2 and
// RIGHT in 5-7, so a turn to the right plays 0->7 and a turn to the left 7->0, drawn unflipped (drawGlaciere).
const GLC_TURN_S = 0.42;
function glcTurnCell(b) {
  const T = b._glcTurn;
  if (!T) return null;
  const k = ((b.anim || 0) - T.t0) / GLC_TURN_S;
  if (k >= 1 || k < 0) { b._glcTurn = null; return null; }
  return ['turn', Math.round((T.to > 0 ? k : 1 - k) * 7)];
}
function glcTurnSeen(b) {
  const f = (b.face || 1) > 0 ? 1 : -1;
  if (b._glcFaceSeen == null) { b._glcFaceSeen = f; return; }
  if (f === b._glcFaceSeen) return;
  b._glcFaceSeen = f;
  const planted = !b.dead && (!b.loco || b.loco.ph === 'walk') && !(typeof GLC_TELL_ART !== 'undefined' && GLC_TELL_ART[b.st])
    && b.st !== 'dash' && b.st !== 'dorm' && b.st !== 'intro';
  b._glcTurn = planted ? { t0: b.anim || 0, to: f } : null;
}
// [move, cell] for the body as it is this frame
function glcCellOf(b) {
  const A = typeof GLC_ART !== 'undefined' ? GLC_ART : null;
  const age = b._gAge || 0, T0 = b._gT0 || 0.5;
  if (b.dead && !b.purified) return ['collapse', Math.min(7, Math.floor((b.glcDeathT || 0) / 0.2))];
  if (b.purified) {
    const pt = b.pureT || 0;
    if (pt < 1.7 && !b.glcPetHome) return ['purify', Math.min(7, Math.floor(pt / 0.21))];
    const tq = glcTurnCell(b); if (tq) return tq;
    if (b.petWalk) return [b.glcGaitKind === 'run' ? 'run' : 'walk', Math.floor((b.glcDist || 0) / ((b.glcGaitKind === 'run' ? 300 : 150) / 8)) % 8];
    return ['idle', Math.floor((b.anim || 0) * 4) % 8];
  }
  if (b.st === 'dorm') return ['awake', 0];
  if (b.st === 'intro') return ['awake', Math.min(7, Math.floor(clamp(1 - (b.t || 0) / 2, 0, 1) * 8))];
  if ((b.stagT || 0) > 0 && b.glcStag) {
    if (b.loco && b.loco.ph !== 'land') return ['stagger', (b.vy || 0) < 0 ? 0 : 1];
    return ['stagger', Math.min(7, 2 + Math.floor(b.glcStag.t / 0.2))];
  }
  if (b.st === 'daze') {
    const floorY = (G.roomDef.h - 2) * TILE - b.h;
    if (b.y < floorY - 3) return ['stagger', 1];
    const into = Math.max(0, (b.dazeDur || 1.8) - (b.t || 0));
    return ['hurt', Math.min(7, 4 + Math.floor(into / 0.22))];
  }
  const L = b.loco;
  if ((!L || L.ph === 'walk') && !(typeof GLC_TELL_ART !== 'undefined' && GLC_TELL_ART[b.st]) && b.st !== 'dash') {
    const tq = glcTurnCell(b); if (tq) return tq;
  } else b._glcTurn = null;
  if (L) {
    if (L.ph === 'walk') {
      const run = b.glcGaitKind === 'run', stride = run ? 300 : 150;
      return [run ? 'run' : 'walk', Math.floor((b.glcDist || 0) / (stride / 8)) % 8];
    }
    if (L.ph === 'crouch') return ['air', L.t < (L.dur || 0.3) * 0.55 ? 0 : 1];
    if (L.ph === 'land') return ['air', L.t < (L.dur || 0.3) * 0.45 ? 6 : 7];
    if (L.ph === 'air' || L.ph === 'fall') {
      if (b.st === 'dash') return ['atk3', 5];
      const vy = b.vy || 0, v0 = Math.abs(b.glcAirVy0 || 700);
      return ['air', vy < -0.45 * v0 ? 2 : vy < 60 ? 3 : vy < 0.55 * v0 ? 4 : 5];
    }
  }
  const TA = typeof GLC_TELL_ART !== 'undefined' ? GLC_TELL_ART[b.st] : null;
  if (TA) {
    // the tell runs through its cells over the tell's own length, so the wind-up GROWS to the release
    const k = clamp(age / T0, 0, 1);
    return [TA[0], Math.min(TA[2], TA[1] + Math.floor(k * (TA[2] - TA[1] + 1)))];
  }
  if (b.st === 'dash') return ['atk3', 4 + (Math.floor((b.glcDist || 0) / 46) % 2)];
  if (b.st === 'recover') {
    const R = b.glcCastArt ? GLC_TELL_ART[b.glcCastArt] : null;
    if (R && age < 0.2) return [R[0], age < 0.1 ? R[3] : R[4]];          // the release itself
    if (R && age < 0.34) return [R[0], age < 0.26 ? R[5] : R[6]];          // its recoil, on planted hooves
    if (b.recLow) {
      if ((b.hurtT || 0) > 0) return ['hurt', clamp(Math.floor((0.2 - b.hurtT) / 0.05), 0, 3)];
      return ['brace', glcPing(4, 6, age, 4)];                             // spent: low, open, breathing hard
    }
    return ['brace', 4];
  }
  if ((b.hurtT || 0) > 0 && (b.st === 'idle' || b.st === 'leap')) return ['hurt', clamp(Math.floor((0.2 - b.hurtT) / 0.05), 0, 3)];
  return ['idle', Math.floor((b.anim || 0) * 5) % 8];
}

function drawGlaciere(c, b) {
  GLC_DRAW_TIME = b.anim || 0;
  GLC_PURE = !!b.purified;
  if (typeof GLC_ART === 'undefined') return false;
  glcTurnSeen(b);
  let q = glcCellOf(b), im = glcStripImg(q[0]);
  if (!im) { const idle = glcStripImg('idle'); if (idle) { q = ['idle', Math.floor((b.anim || 0) * 5) % 8]; im = idle; } }
  const A = GLC_ART, k = GLC_WORLD_H / A.bodyPx;
  const fv = b.faceVis == null ? (b.face || 1) : b.faceVis;
  const sgn = fv < 0 ? 1 : -1, ta = Math.max(0.001, Math.abs(fv));
  const cx = b.x + b.w / 2, footY = b.y + b.h;
  c.save();
  try {
    let alpha = 1;
    if (b.dead && !b.purified) alpha = clamp(1 - ((b.glcDeathT || 0) - 2.6) / 1.1, 0, 1);
    // her shadow lies on the ice under her (the surface below while she is in the air, smaller the higher)
    if (!G.artProbe && typeof glcSurfUnder === 'function' && G.roomDef) {
      const s = glcSurfUnder(cx, footY - 2), sy = glcSurfY(s, cx), up = Math.max(0, sy - footY);
      const sk = clamp(1 - up / 320, 0.25, 1);
      c.save(); c.globalAlpha *= 0.28 * sk * alpha; c.fillStyle = '#04070b';
      c.beginPath(); c.ellipse(cx, sy - 1, 84 * sk, 9 * sk, 0, 0, 7); c.fill(); c.restore();
    }
    c.translate(cx, footY);
    c.globalAlpha *= alpha;
    if (!im) {
      // her strips are still on the wire: the plate's standing figure, on the ice, never in the air
      const s0 = GLC_WORLD_H / GLC_P.asm[3];
      c.scale(sgn * s0, s0);
      const ok = glcFig(c, 'asm', 0, 0);
      c.restore(); return ok;
    }
    // THE TURN LAW: a planted turn plays her yaw sheet (glcTurnCell); anything else narrows through the crossing, never below 0.85
    // (the turn's own cells already face where she is turning: drawn unflipped, at full width)
    if (q[0] === 'turn') c.scale(k, k);
    else c.scale(sgn * (0.85 + 0.15 * ta) * k, k);
    c.drawImage(im, q[1] * A.cw, 0, A.cw, A.ch, -A.ax, -A.ay, A.cw, A.ch);
    const cell = A.moves[q[0]] && A.moves[q[0]].cells[q[1]];
    // the infection's eye: the shown frame's own eye (GLC_ART, placed from the head), where her smoke leaves from
    if (cell && cell.eye && q[0] !== 'turn' && typeof infEyeMark === 'function' && typeof INF_CUR !== 'undefined' && INF_CUR
        && !((INF_CUR._blinkK || 0) > 0.5)) infEyeMark(c, cell.eye[0], cell.eye[1], null, null);
    // the thunderbolt's charge gathers at the horn tip of the frame being shown (per-frame anchor, both facings)
    if (b.st === 'thunderwarn' && cell && typeof GLC_THUNDER !== 'undefined') {
      const kk = clamp(1 - b.t / GLC_THUNDER.tell, 0, 1);
      drawBossVfxCell(c, 'glc_thunder_charge', Math.min(6, kk * 7), cell.horn[0], cell.horn[1],
        ((b.t < 0.19 ? 260 : 200) + kk * 95) * 0.44, false, 0, reduceMotion() ? 0.64 : 0.9);
    }
    // the lance's warning colour arrives AT THE HORN TIP as the shot nears (ART_BIBLE §3.5, on the weapon)
    if (b.st === 'lancewarn' && cell) {
      const kk = clamp(1 - (b.t || 0) / 0.7, 0, 1), hx = cell.horn[0], hy = cell.horn[1];
      c.save(); c.globalCompositeOperation = 'lighter';
      const R = 30 + kk * 60, m = Math.min(1, kk * 2.5), mix = (a, b2) => Math.round(a + (b2 - a) * m);
      const g = c.createRadialGradient(hx, hy, 2, hx, hy, R);
      g.addColorStop(0, 'rgba(255,' + mix(200, 236) + ',' + mix(255, 170) + ',' + (0.6 + kk * 0.4) + ')');
      g.addColorStop(0.45, 'rgba(' + mix(200, 255) + ',' + mix(90, 194) + ',' + mix(240, 74) + ',' + (0.4 + kk * 0.5) + ')');
      g.addColorStop(1, 'rgba(255,150,40,0)');
      c.fillStyle = g; c.beginPath(); c.arc(hx, hy, R, 0, 7); c.fill();
      c.restore();
    }
    c.restore();
    return true;
  } catch (e) { c.restore(); return false; }
}

// authored projectiles: the void lance and one shard from the sheet's fan
function drawGlcProj(c, pr) {
  const im = glcImg(); if (!im || !im.naturalWidth) return false;
  const s = pr.glcFx === 'lance' ? GLC_P.lance : GLC_P.shard1;
  const k = pr.glcFx === 'lance' ? 0.9 : 0.55;
  c.save();
  c.translate(pr.x, pr.y);
  c.rotate(Math.atan2(pr.vy, pr.vx));          // both sprites point RIGHT
  c.shadowColor = pr.glcFx === 'lance' ? '#d24bff' : '#a5d8ff'; c.shadowBlur = 12;
  c.drawImage(im, s[0], s[1], s[2], s[3], -s[2] * k * 0.5, -s[3] * k * 0.5, s[2] * k, s[3] * k);
  c.restore();
  return true;
}

// the authored void orb, pulsing — each one POPS in with a scale bounce
function drawGlcOrb(c, x, y, t, age) {
  const im = glcImg(); if (!im || !im.naturalWidth) return false;
  let pop = 1;
  if (age != null && age < 0.45) {
    // easeOutBack: swells past full size and snaps back — the pop
    const u = clamp(age / 0.45, 0, 1) - 1;
    pop = Math.max(0, 1 + 2.70158 * u * u * u + 1.70158 * u * u);
  }
  const s = GLC_P.orb, k = (1.5 + Math.sin(t * 6) * 0.18) * pop;
  c.save();
  if (age != null) c.globalAlpha *= clamp(age / 0.1, 0, 1);
  c.translate(x, y);
  c.save(); c.globalCompositeOperation = 'lighter';
  const g = c.createRadialGradient(0, 0, 1, 0, 0, 22);
  g.addColorStop(0, 'rgba(220,120,255,0.5)'); g.addColorStop(1, 'rgba(150,40,220,0)');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, 22, 0, 7); c.fill();
  c.restore();
  c.drawImage(im, s[0], s[1], s[2], s[3], -s[2] * k * 0.5, -s[3] * k * 0.5, s[2] * k, s[3] * k);
  c.restore();
  return true;
}

// the authored nova crystals, planted as an ice trail / nova burst piece
function drawGlcCrystal(c, x, y, sc, alpha) {
  const im = glcImg(); if (!im || !im.naturalWidth) return false;
  const s = GLC_P.novaCr;
  c.save();
  c.globalAlpha *= alpha == null ? 1 : alpha;
  c.translate(x, y);
  c.drawImage(im, s[0], s[1], s[2], s[3], -s[2] * sc * 0.5, -s[3] * sc, s[2] * sc, s[3] * sc);
  c.restore();
  return true;
}

// THUNDERBOLT: a second-phase ground strike, not the travelling Void Lance.
// The target is committed from the first audible/visible tell. The dominant
// bolt and the amber footprint share the same column; the fading ice is light
// only. On a ledge the bolt stops at the ledge, never hits through its floor.
const GLC_THUNDER = { tell: 0.85, hold: 0.9, half: 38, top: 64, cooldown: 9 };
const GLC_THUNDER_FX = ['glc_thunder_charge', 'glc_thunder_bolt', 'glc_thunder_ice'];
function glcThunderWarm() {
  bossVfxPrefetch(GLC_THUNDER_FX);
  for (const key of ['glc_thunder_tell', 'glc_thunder_snap', 'glc_thunder_crack0', 'glc_thunder_crack1']) mediaAudio(key);
}
function glcThunderTarget(px) {
  const x = clamp(px, TILE * 2, (G.roomDef.w - 2) * TILE);
  const tx = Math.floor(x / TILE);
  for (let r = Math.ceil(GLC_THUNDER.top / TILE); r < G.roomDef.h; r++) {
    if (!['#', 'B', '='].includes(tileAt(tx, r))) continue;
    const y = fxSurfaceY(x, r * TILE, 26);
    return { x, y: Number.isFinite(y) ? y : r * TILE, snap: false };
  }
  return null;
}
function glcThunderCast(b, x, aim = glcThunderTarget(x)) {
  if (b.phase !== 2 || !aim) return false;
  b.st = 'thunderwarn'; b.t = GLC_THUNDER.tell; b.windT = b.t;
  b.glcThunderAim = aim; b.glcThunderCD = GLC_THUNDER.cooldown;
  b.glcThunderFace = b.face;
  // Dedicated recorded cues: no shared lance sound, oscillators or music dip.
  playBuf('glc_thunder_tell', 0.9);
  return true;
}
function glcThunderWarn(c, b) {
  const aim = b.glcThunderAim;
  if (b.st !== 'thunderwarn' || !aim || G.artProbe) return;
  c.save();
  const alpha = Math.pow(clamp(1 - b.t / GLC_THUNDER.tell, 0, 1), 0.62);
  tellFloorLight(c, aim.x, aim.y, GLC_THUNDER.half, alpha, [255, 194, 74]);
  // A low fixed precursor at the exact strike origin, not a body halo.
  drawBossVfxCell(c, 'glc_thunder_bolt', 0, aim.x, aim.y,
    Math.max(40, Math.min(155, (aim.y - GLC_THUNDER.top) * 0.4)), false, 0, 0.3 + alpha * 0.22, 0.55);
  c.restore();
}
function glcThunderStep(b, dt) {
  const aim = b.glcThunderAim;
  b.t -= dt;
  glcBrake(b, 8, dt);
  b.face = b.glcThunderFace;
  if (!aim) { glcRecover(b, GLC_THUNDER.hold); return; }
  if (b.t > 0 && b.t <= 0.19 && !aim.snap) {
    aim.snap = true;
    playBuf('glc_thunder_snap', 0.86);
  }
  if (b.t > 0) return;
  b.glcThunderAim = null;
  const quiet = reduceMotion();
  const strikeH = Math.max(72, (aim.y - GLC_THUNDER.top) / BOSS_VFX.glc_thunder_bolt.hot[1]);
  // Keep the width tied to the impact zone, not to the height of the bolt;
  // the attached body, terrain, and player are never full-screen flashed.
  const w = 140 * BOSS_VFX.glc_thunder_bolt.ch / (strikeH * BOSS_VFX.glc_thunder_bolt.cw);
  bossVfx('glc_thunder_bolt', aim.x, aim.y,
    { h: strikeH, wk: w, a: quiet ? 0.68 : 0.95, seg: [[1, 3, 0.11], [3, 7, 0.28]] });
  bossVfx('glc_thunder_ice', aim.x, aim.y, { h: 100, a: quiet ? 0.64 : 0.9 });
  if (!quiet) cam.shake = Math.max(cam.shake || 0, 4.3);
  if (typeof padRumble === 'function' && !quiet) padRumble(0.34, 0.52, 105);
  // Two original edits of licensed foley; never reuse the previous take.
  b.glcThunderTake = 1 - (b.glcThunderTake || 0);
  playBuf('glc_thunder_crack' + b.glcThunderTake, 0.86);
  const inColumn = player.x + player.w > aim.x - GLC_THUNDER.half &&
    player.x < aim.x + GLC_THUNDER.half && player.y < aim.y &&
    player.y + player.h > GLC_THUNDER.top;
  if (!player.dead && inColumn) player.hurt(1, aim.x, 'zero.thunderbolt', b);
  b.glcRecoil = 1;
  glcRecover(b, GLC_THUNDER.hold);
}
