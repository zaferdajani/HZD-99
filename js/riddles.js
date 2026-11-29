// CLAWBYTE — the Neural Tree (IQ → skills) and the relic table.
//
// The word riddles that used to live here are gone. They asked the player to
// solve a pun in English — a vocabulary test wearing a puzzle's clothes, which
// a young player or a player reading the Arabic could not attempt at all, and
// which could not be translated honestly because a pun does not survive the
// journey. Mind Nodes now hand out one interactive puzzle each (NODES in
// trials.js): remember the lights, read the cubes, weigh the objects.
// THE NEURAL TREE — what she can learn, as a TREE (owner, 2026-11-29, of the old screen: "this tree is
// unclear. The purpose is unclear. The skills are unclear ... it does not tell how to unlock it ... there are
// similar things in it. Also, you could have added the rider skill here. It would have fit while forking at
// the end instead of dedicating the whole rider section for the wolf.")
//
// It was a grid in list order with a line drawn from each cell to the one above it, and a node opened by HOW
// MANY she had learned — a tree in name only. Now it is one: SHARP MIND is the root; each branch hangs from
// it and each node opens when the node above it is hers; the pack's ladder (js/packtree.js — bought from
// Ratchet and the Tinker, never here) is the last branch, and it FORKS at its end: the Alpha's howl, or the
// ride. "Combat Calculus" (the finisher, harder) and "Long Rake" (the finisher, longer) were the same blow
// twice: they are one node, Long Rake, that does both (a save that held either keeps it: migrateSkills).
// Every node says how it is got, in its card: IQ (won from Mind Nodes) for her moves, Ratchet's shards or the
// Tinker's task for the pack's rungs.
const SKILLS = [
  { id: 'mind', cost: 10 },                       // THE ROOT: +1 crest socket
  { id: 'reach', cost: 40 },                      // the finisher opens into the full claw arc, and hits harder
  { id: 'wave', cost: 70 },                       // slashes fire an energy wave
  { id: 'reflex', cost: 30 },                     // longer invincibility after a hit
  { id: 'router', cost: 40 },                     // cheaper EMP
  { id: 'triple', cost: 60 },                     // a third jump
  // ---- THE PURIFIER BRANCH: it exists once she holds the crystal (a player without it never sees a tree for
  // a weapon she has not met); the returning blade only with the connector
  { id: 'purity', cost: 30, need: 'crystal' },
  { id: 'risecut', cost: 45, need: 'crystal' },
  { id: 'plunge', cost: 60, need: 'crystal' },
  { id: 'boomer', cost: 90, need: 'connector' },
];
const SKILL_ROOT = 'mind';
// the branches, left to right, each read top to bottom; an array in a branch is a FORK (two ends)
const SKILL_BRANCHES = [
  { id: 'claws', nodes: ['reach', 'wave'] },
  { id: 'body', nodes: ['reflex', 'router', 'triple'] },
  { id: 'crystal', need: 'crystal', nodes: ['purity', 'risecut', 'plunge', 'boomer'] },
  { id: 'pack', pack: 1, nodes: ['pack', 'packup', 'alcall', ['alhowl', 'alride']] },
];
function skillSk(id) { return SKILLS.find(s => s.id === id) || null; }
// The tree as SHE sees it: only nodes whose weapon she holds. Every reader of SKILLS — the screen, the HUD
// nudge, the affordable/next pair — goes through here, so they can never disagree about what exists.
function skillPool() {
  const f = (typeof G !== 'undefined' && G.save && G.save.flags) || {};
  return SKILLS.filter(sk => !sk.need || f[sk.need]);
}
function skillOwned(id) {
  if (skillSk(id)) return !!(G.save && G.save.skills && G.save.skills.indexOf(id) >= 0);
  return typeof ptHas === 'function' && ptHas(id);
}
// the node a node hangs from (the root's is none; a branch's first hangs from the root, the pack's from nothing:
// its first rung is the Wolf King's gift)
function skillParent(id) {
  if (id === SKILL_ROOT) return null;
  for (const B of SKILL_BRANCHES) {
    const flat = []; B.nodes.forEach((n, d) => (Array.isArray(n) ? n : [n]).forEach(q => flat.push([q, d])));
    const hit = flat.find(q => q[0] === id); if (!hit) continue;
    if (hit[1] === 0) return B.pack ? null : SKILL_ROOT;
    const up = B.nodes[hit[1] - 1]; return Array.isArray(up) ? up[0] : up;
  }
  return null;
}
// a node is OPEN when the one it hangs from is hers
function skillOpen(id) { const p = skillParent(id); return !p || skillOwned(p); }
// (kept for old readers: the tree no longer opens by count)
function tierOpen() { return true; }
// a save that bought Combat Calculus keeps the harder finisher, now Long Rake's: it gets Long Rake
// Combat Calculus (20 IQ, a harder finisher) and Long Rake (50 IQ, a longer one) were two nodes for one
// blow; Long Rake (40) carries both now. A save that held Calculus holds Long Rake; one that had bought
// both is given back the 20 it spent on the half that is gone. Once: 'calc' leaves the save.
function migrateSkills(save) {
  const s = save && save.skills, i = s ? s.indexOf('calc') : -1;
  if (i < 0) return;
  s.splice(i, 1);
  if (s.indexOf('reach') >= 0) save.iq = (save.iq | 0) + 20; else s.push('reach');
}
// THE TREE'S GEOMETRY, read by the drawing, the keys and the taps alike
function skillNodes() {
  const f = (typeof G !== 'undefined' && G.save && G.save.flags) || {};
  const packOn = typeof ptButtonShown === 'function' && ptButtonShown();
  const out = [{ id: SKILL_ROOT, kind: 'iq', branch: null, depth: -1, slot: 0 }];
  for (const B of SKILL_BRANCHES) {
    if (B.need && !f[B.need]) continue;
    if (B.pack && !packOn) continue;
    B.nodes.forEach((n, d) => {
      const ids = Array.isArray(n) ? n : [n];
      ids.forEach((id, k) => {
        if (!B.pack) { const sk = skillSk(id); if (sk && sk.need && !f[sk.need]) return; }
        out.push({ id, kind: B.pack ? 'pack' : 'iq', branch: B.id, depth: d, slot: ids.length > 1 ? (k ? 1 : -1) : 0 });
      });
    });
  }
  return out;
}

// Relics — bonus items: 'drop' from enemy wrecks, boss trophies, or hidden glimmers
const RELIC_DROPS = ['bell', 'lens', 'coolant', 'spring'];
const RELIC_TROPHY = { glitch: 'fang', brood: 'silk', atlas: 'ember', zero: 'shard', prism: 'whisker', mother: 'silent' };
const RELIC_ICONS = { bell: '🔔', lens: '◐', coolant: '🧪', spring: '〰', fang: '⟅', silk: '❋', ember: '🔥', shard: '❆', whisker: '⌇', silent: '●', collar: '◍', coin: '◎', star: '✦', sigil1: '⚿', sigil2: '⚿', sigil3: '⚿', aegis: '⛨' };

// ---------------------------------------------------------------------------
// THE MINI STAGE — what a skill LOOKS LIKE, before you spend on it.
//
// The owner: "when I choose the skill from the tree, it should open a window
// next to it showing me the character doing it in a mini screen showing the
// character doing it to describe what's gonna happen. And the same goes with
// the upgrades I would get when beating the bosses."
//
// He is right, and the reason he is right is that this tree sells VERBS. A node
// called "wave" with a line of description under it is a purchase made on
// faith; a small window with her in it, swinging, and a crescent leaving the
// blade, is a purchase made on sight. Every game that asks you to spend a
// currency on a move shows you the move.
//
// It is drawn from HER OWN SHEET — the same cells the game draws her with, in
// the same order the move plays them — so what the window promises is exactly
// what arrives. The effects beside her are the game's own vocabulary of light,
// which is the one part of the look that is ours to draw (ART_BIBLE §0.0).
//
// A script is a list of [pose, seconds, fx] and the stage loops it forever.
// `fx` gets (c, cx, base, h, k) where k is 0..1 through THAT beat, so an
// effect can travel, grow or fade across its own step rather than blinking.
// ---------------------------------------------------------------------------
const DEMO_LOOP_GAP = 0.55;          // a beat of stillness so the loop reads

// one cell of the state sheet, drawn on a stage floor rather than in a room
function demoCell(c, st, cx, base, h, flip) {
  const im = (typeof MEDIA_IMG !== 'undefined') && MEDIA_IMG.heroStates;
  if (!im || !im.width) return false;
  const cw = im.width / HERO_CELLS, ch = im.height;
  const col = HERO_CELL[st] != null ? HERO_CELL[st] : 0;
  const dh = h * ((typeof HERO_POSE_K !== 'undefined' && HERO_POSE_K[st]) || 1);
  const dw = dh * (cw / ch);
  // airborne cells are centred in their cell; grounded ones stand on its floor
  const air = (typeof HERO_AIR !== 'undefined') && HERO_AIR[st];
  const dy = air ? -dh * 0.5 - h * 0.28 : -dh;
  c.save();
  c.translate(cx, base);
  if (flip) c.scale(-1, 1);
  c.drawImage(im, col * cw, 0, cw, ch, -dw / 2, dy, dw, dh);
  c.restore();
  return true;
}

// --- the vocabulary of light the scripts draw with -------------------------
function demoGlow(c, x, y, r, col, a) {
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha *= a;
  const g = c.createRadialGradient(x, y, 1, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  c.restore();
}
function demoArc(c, x, y, r, a0, a1, col, w, a) {
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha *= a;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.arc(x, y, r, a0, a1); c.stroke();
  c.restore();
}
function demoRing(c, x, y, r, col, w, a) {
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha *= a;
  c.strokeStyle = col; c.lineWidth = w;
  c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  c.restore();
}

// --- one script per verb ---------------------------------------------------
// Each entry is the move, in the poses the game itself would play, with the
// thing the skill ADDS drawn beside her. Anything without a script falls back
// to her standing there, which is honest: a node with nothing to show is a
// node whose demo has not been written, not a lie about what it does.
const SKILL_DEMO = {
  // +1 crest socket — the sockets themselves are the subject
  mind: [['idle', 1.6, (c, cx, base, h, k) => {
    for (let i = 0; i < 3; i++) {
      const on = k > 0.35 + i * 0.16;
      const x = cx - 22 + i * 22, y = base - h - 12;
      c.save(); c.translate(x, y); c.rotate(Math.PI / 4);
      c.fillStyle = on ? '#37ffd0' : 'rgba(90,110,130,0.45)';
      if (on) { c.shadowColor = '#37ffd0'; c.shadowBlur = 8; }
      c.fillRect(-5, -5, 10, 10); c.restore(); c.shadowBlur = 0;
    }
  }]],
  // a stronger finisher: the three-hit chain, with the last one landing hard
  calc: [['claw_1', 0.24], ['claw_2', 0.24], ['finisher', 0.5, (c, cx, base, h, k) => {
    demoGlow(c, cx + h * 0.42, base - h * 0.45, h * (0.3 + k * 0.5), '#ffd76a', (1 - k) * 0.8);
  }]],
  // longer invincibility: she is hit, and the shield holds
  reflex: [['hurt', 0.35], ['idle', 1.3, (c, cx, base, h, k) => {
    demoRing(c, cx, base - h * 0.45, h * 0.46, '#8ff6ff', 2, (0.35 + Math.sin(k * 18) * 0.2) * (1 - k * 0.4));
  }]],
  // cheaper EMP: the pulse goes out and the cost bar barely moves
  router: [['idle', 1.5, (c, cx, base, h, k) => {
    const r = h * 0.2 + k * h * 0.7;
    demoRing(c, cx, base - h * 0.45, r, '#b48cff', 3 * (1 - k), 0.8 * (1 - k));
    c.save(); c.globalAlpha *= 0.9; c.fillStyle = 'rgba(60,72,90,0.9)';
    c.fillRect(cx - 26, base + 10, 52, 5);
    c.fillStyle = '#b48cff'; c.fillRect(cx - 26, base + 10, 52 * 0.82, 5);
    c.restore();
  }]],
  // the long rake: the finisher, reaching much further than the combo did
  reach: [['claw_2', 0.22], ['finisher', 0.9, (c, cx, base, h, k) => {
    const rr2 = h * (0.35 + k * 0.85);
    demoArc(c, cx, base - h * 0.45, rr2, -0.8, 0.8, '#ffffff', 3 * (1 - k * 0.6), (1 - k) * 0.9);
  }]],
  // the third jump: up, up, and up again
  triple: [['rise', 0.3, (c, cx, base, h) => demoGlow(c, cx, base - h * 0.05, h * 0.3, '#8ff6ff', 0.5)],
           ['apex', 0.16],
           ['rise', 0.3, (c, cx, base, h) => demoGlow(c, cx, base - h * 0.05, h * 0.3, '#8ff6ff', 0.6)],
           ['apex', 0.16],
           ['rise', 0.3, (c, cx, base, h) => demoGlow(c, cx, base - h * 0.05, h * 0.34, '#ffffff', 0.8)],
           ['apex', 0.3], ['fall', 0.3], ['land', 0.2]],
  // the wave: a slash that leaves the blade and travels
  wave: [['claw_1', 0.22], ['claw_2', 0.9, (c, cx, base, h, k) => {
    const x = cx + h * (0.3 + k * 1.1);
    demoArc(c, x, base - h * 0.45, h * 0.3, -1.1, 1.1, '#8ff6ff', 4, (1 - k) * 0.95);
  }]],
  // the purifier branch
  purity: [['claw_1', 0.9, (c, cx, base, h, k) => {
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * Math.PI * 2 + k * 3;
      const r = h * (0.25 + k * 0.5);
      demoGlow(c, cx + Math.cos(a) * r, base - h * 0.45 + Math.sin(a) * r * 0.7,
               5, '#dff7e6', (1 - k) * 0.9);
    }
  }]],
  risecut: [['claw_2', 0.2], ['rise', 0.9, (c, cx, base, h, k) => {
    demoArc(c, cx, base - h * (0.4 + k * 0.9), h * 0.34, -2.6, -0.5, '#eaf6ff', 4, (1 - k) * 0.95);
  }]],
  plunge: [['fall', 0.4], ['land', 1.0, (c, cx, base, h, k) => {
    demoRing(c, cx, base - 4, h * (0.15 + k * 1.0), '#ffd76a', 4 * (1 - k), (1 - k) * 0.9);
  }]],
  boomer: [['claw_2', 0.25], ['idle', 1.3, (c, cx, base, h, k) => {
    // out and back, which is the whole point of the move
    const s = Math.sin(k * Math.PI);
    const x = cx + h * 1.25 * s;
    c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha *= 0.95;
    c.translate(x, base - h * 0.45); c.rotate(k * 26);
    c.strokeStyle = '#eaf6ff'; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-h * 0.22, 0); c.lineTo(h * 0.22, 0); c.stroke();
    c.restore();
  }]],
};

// The same window, for the powers the BOSSES hand over — the owner asked for
// both in one breath, and they are the same question: what am I getting?
const ABILITY_DEMO = {
  dash: [['idle', 0.25], ['dash', 0.9, (c, cx, base, h, k) => {
    for (let i = 0; i < 4; i++)
      demoArc(c, cx - h * (0.2 + i * 0.22 + k * 0.5), base - h * (0.3 + i * 0.08),
              h * 0.1, -0.4, 0.4, '#ff9a4a', 3, (1 - k) * 0.6);
  }]],
  djump: [['rise', 0.28], ['apex', 0.18], ['djump_jet', 0.8, (c, cx, base, h, k) => {
    demoGlow(c, cx, base - h * 0.06, h * (0.2 + k * 0.34), '#8ff6ff', (1 - k * 0.5) * 0.85);
  }], ['fall', 0.3]],
  wall: [['wall_cling', 0.7], ['rise', 0.7, (c, cx, base, h, k) => {
    demoGlow(c, cx - h * 0.3, base - h * (0.3 + k * 0.4), h * 0.16, '#8ff6ff', (1 - k) * 0.7);
  }]],
  glide: [['fall', 0.3], ['apex', 1.1, (c, cx, base, h, k) => {
    demoArc(c, cx, base - h * 0.5, h * 0.5, 3.5 + k, 5.6 + k, '#dfefff', 2, 0.55);
  }]],
  pulse: [['charge', 0.7, (c, cx, base, h, k) => {
    demoRing(c, cx, base - h * 0.45, h * (0.7 - k * 0.45), '#b48cff', 2, 0.8);
  }], ['burst', 0.8, (c, cx, base, h, k) => {
    demoRing(c, cx, base - h * 0.45, h * (0.2 + k * 1.1), '#ffffff', 4 * (1 - k), (1 - k) * 0.95);
  }]],
  crystal: [['idle', 0.35], ['claw_1', 0.25], ['finisher', 0.9, (c, cx, base, h, k) => {
    demoArc(c, cx, base - h * 0.45, h * (0.4 + k * 0.7), -1.0, 1.0, '#eaf6ff', 4, (1 - k) * 0.95);
  }]],
};

// Which script, and how long it runs for
function demoScript(id) { return SKILL_DEMO[id] || ABILITY_DEMO[id] || null; }
function demoDur(sc) {
  let d = DEMO_LOOP_GAP;
  for (const b of sc) d += b[1];
  return d;
}

// THE SKILL REELS (owner, 2026-11-29: "The graphics does not show the actual special move ... still
// using the linear circles and linear attacks"). The scripts above are a promise drawn by hand: one
// still cell and a circle of code light. A reel is the promise KEPT — the move filmed in the real game
// by tools/skillreel.cjs (her fired strips, the slash sheet, the foe it lands on), 18 frames at 12 a
// second in a 6-column sheet. Frames are addressed as fractions of the sheet, so the quarter-scale
// copy (tools/lowres.cjs) slices the same. `peak` is the frame a tree node shows; `f` is where, in that
// frame, the move happens (fractions), so a node's small window is cut round the action.
const SKILL_REEL = {
  reach:   { peak: 11, f: [0.42, 0.58] }, wave:   { peak: 3, f: [0.36, 0.62] },
  reflex:  { peak: 5,  f: [0.36, 0.58] }, router: { peak: 3, f: [0.32, 0.62] },
  triple:  { peak: 6,  f: [0.55, 0.42] }, purity: { peak: 6, f: [0.46, 0.6] },
  risecut: { peak: 3,  f: [0.5, 0.42] },  plunge: { peak: 3, f: [0.46, 0.45] },
  boomer:  { peak: 9,  f: [0.3, 0.62] },
  // the powers a guardian hands over (grantMod's card): the dash, the jets' second jump, and the EMP
  // bolt — the same shot Overvolt Router's reel already films
  dash:    { peak: 4,  f: [0.5, 0.62] },  djump:  { peak: 6, f: [0.5, 0.45] },
  emp:     { peak: 3,  f: [0.32, 0.62], src: 'router' },
};
const SKILL_REEL_N = 18, SKILL_REEL_COLS = 6, SKILL_REEL_FPS = 12;
function skillReelImg(id) {
  if (!SKILL_REEL[id] || typeof MEDIA_IMG === 'undefined') return null;
  const key = 'skReel_' + (SKILL_REEL[id].src || id);
  if (typeof mediaFetch === 'function') mediaFetch(key, 1);
  const im = MEDIA_IMG[key];
  return im && (im.naturalWidth || im.width) ? im : null;
}
// one frame of a reel into a box; `crop` (0..1) cuts a square of that fraction of the frame's height
// round the action point instead of the whole frame
function drawSkillReel(c2, id, frame, x, y, w, h, crop) {
  const im = skillReelImg(id); if (!im) return false;
  const R = SKILL_REEL[id], W = im.naturalWidth || im.width, H = im.naturalHeight || im.height;
  const rows = Math.ceil(SKILL_REEL_N / SKILL_REEL_COLS);
  const fw = W / SKILL_REEL_COLS, fh = H / rows, i = ((frame % SKILL_REEL_N) + SKILL_REEL_N) % SKILL_REEL_N;
  let sx = (i % SKILL_REEL_COLS) * fw, sy = Math.floor(i / SKILL_REEL_COLS) * fh, sw = fw, sh = fh;
  if (crop) {
    const side = fh * crop, ax = R.f[0] * fw, ay = R.f[1] * fh;
    const cx = Math.max(0, Math.min(fw - side, ax - side / 2)), cy = Math.max(0, Math.min(fh - side, ay - side / 2));
    sx += cx; sy += cy; sw = side; sh = side;
  }
  c2.drawImage(im, sx, sy, sw, sh, x, y, w, h);
  return true;
}

// THE WINDOW. Drawn wherever the caller wants it, at whatever size; everything
// inside is derived from the box so one component serves a tree node's popout
// and a boss reward card without either knowing about the other.
function drawSkillDemo(c2, x, y, w, h2, id, tSec) {
  const sc = demoScript(id);
  c2.save();
  // the stage: a panel with a floor, so she is standing somewhere
  c2.fillStyle = 'rgba(8,13,20,0.92)';
  rr(c2, x, y, w, h2, 10); c2.fill();
  c2.strokeStyle = 'rgba(180,140,255,0.45)'; c2.lineWidth = 1.5;
  rr(c2, x, y, w, h2, 10); c2.stroke();
  // clip, so an effect that travels cannot escape into the tree behind it
  c2.beginPath(); rr(c2, x + 1, y + 1, w - 2, h2 - 2, 9); c2.clip();
  // the move as it plays in the game, when it has been filmed
  if (drawSkillReel(c2, id, Math.floor(tSec * SKILL_REEL_FPS), x, y, w, h2, 0)) {
    c2.restore();
    c2.save(); c2.strokeStyle = 'rgba(180,140,255,0.45)'; c2.lineWidth = 1.5; rr(c2, x, y, w, h2, 10); c2.stroke(); c2.restore();
    return;
  }
  const base = y + h2 - Math.round(h2 * 0.18);
  const cx = x + w * 0.42;
  const bodyH = Math.round(h2 * 0.52);
  // the floor she stands on: a soft pool rather than a drawn line, because a
  // drawn line here is a 90-degree horizon in a game that does not have one
  demoGlow(c2, cx, base + 4, w * 0.42, 'rgba(120,150,190,0.5)', 0.5);
  if (!sc) {
    demoCell(c2, 'idle', cx, base, bodyH, false);
    c2.restore();
    return;
  }
  // where in the loop are we
  const dur = demoDur(sc);
  let t = ((tSec % dur) + dur) % dur;
  let pose = sc[sc.length - 1][0], fx = null, k = 1;
  for (const b of sc) {
    if (t < b[1]) { pose = b[0]; fx = b[2] || null; k = b[1] > 0 ? t / b[1] : 1; break; }
    t -= b[1];
  }
  demoCell(c2, pose, cx, base, bodyH, false);
  if (fx) { try { fx(c2, cx, base, bodyH, k); } catch (e) {} }
  c2.restore();
}

// THE TREE'S WORDS (owner, 2026-11-29: "The purpose is unclear ... it does not tell how to unlock it"): one line
// of purpose, the branches' names, and for every node how it is got. Long Rake now carries Combat Calculus.
if (typeof TEXT_LAYERS !== 'undefined') TEXT_LAYERS.push({
  en: { sk_purpose: 'IQ from Mind Nodes teaches her new moves. Each opens the one below it.',
        skb_claws: 'CLAWS', skb_body: 'BODY', skb_crystal: 'CRYSTAL', skb_pack: 'THE PACK',
        sk_first: 'Learn %s first.', sk_cost: 'Costs %s IQ', sk_ready: 'Ready — learn it for %s IQ',
        sk_need: 'Needs %s IQ — you have %h', sk_iqwhere: 'Solve Mind Nodes for IQ.', sk_have: 'Learned',
        sk_reach: 'Long Rake', sk_reachd: 'The finishing blow opens into a full-length claw arc, and hits harder.' },
  ar: { sk_purpose: 'الذكاء من عُقد العقل يعلّمها حركات جديدة. كلّ مهارة تفتح التي تحتها.',
        skb_claws: 'المخالب', skb_body: 'الجسد', skb_crystal: 'البلّورة', skb_pack: 'القطيع',
        sk_first: 'تعلّمي %s أولًا.', sk_cost: 'الكلفة %s ذكاء', sk_ready: 'جاهزة — تعلّميها بـ %s ذكاء',
        sk_need: 'تحتاج %s ذكاء — لديكِ %h', sk_iqwhere: 'حُلّي عُقد العقل لتكسبي الذكاء.', sk_have: 'تعلّمتِها',
        sk_reach: 'الخدش الطويل', sk_reachd: 'الضربة الختامية تنفتح قوسَ مخلب كاملًا، وتضرب أقوى.' },
  tr: { sk_purpose: 'Zihin Düğümlerinden gelen IQ ona yeni hareketler öğretir. Her biri altındakini açar.',
        skb_claws: 'PENÇELER', skb_body: 'BEDEN', skb_crystal: 'KRİSTAL', skb_pack: 'SÜRÜ',
        sk_first: 'Önce %s öğren.', sk_cost: 'Bedeli %s IQ', sk_ready: 'Hazır — %s IQ ile öğren',
        sk_need: '%s IQ gerekir — sende %h var', sk_iqwhere: 'IQ için Zihin Düğümlerini çöz.', sk_have: 'Öğrenildi',
        sk_reach: 'Uzun Tırmık', sk_reachd: 'Bitirici darbe tam boy bir pençe yayına açılır ve daha sert vurur.' },
  zh: { sk_purpose: '心智节点赢得的智商教她新招式。每一招都会开启它下面那一招。',
        skb_claws: '利爪', skb_body: '身体', skb_crystal: '水晶', skb_pack: '狼群',
        sk_first: '先学会%s。', sk_cost: '需要 %s 智商', sk_ready: '可以学习 —— 花 %s 智商',
        sk_need: '需要 %s 智商 —— 你有 %h', sk_iqwhere: '解开心智节点获得智商。', sk_have: '已学会',
        sk_reach: '长耙', sk_reachd: '终结一击化作完整的爪弧，而且更重。' },
  ru: { sk_purpose: 'IQ из Узлов Разума учит её новым приёмам. Каждый открывает тот, что под ним.',
        skb_claws: 'КОГТИ', skb_body: 'ТЕЛО', skb_crystal: 'КРИСТАЛЛ', skb_pack: 'СТАЯ',
        sk_first: 'Сначала изучи «%s».', sk_cost: 'Стоит %s IQ', sk_ready: 'Готово — изучить за %s IQ',
        sk_need: 'Нужно %s IQ — у тебя %h', sk_iqwhere: 'Решай Узлы Разума ради IQ.', sk_have: 'Изучено',
        sk_reach: 'Длинные грабли', sk_reachd: 'Добивающий удар раскрывается во всю длину когтя и бьёт сильнее.' },
});
// The skills' names and words in all five languages (Turkish, Chinese and Russian had fallen back to
// English). The robot world only: the hero world wears its own names (js/theme.js).
if (typeof TEXT_LAYERS !== 'undefined') TEXT_LAYERS.push({ robo: true,
  en: { sk_mind: 'Sharp Mind', sk_reflex: 'Predictive Reflex', sk_reflexd: 'Longer invincibility after taking a hit.', sk_router: 'Overvolt Router', sk_routerd: 'EMP pulse costs 18 volts instead of 26.', sk_triple: 'Triple Thruster', sk_tripled: 'A third jump in mid-air.', sk_wave: 'Quantum Claw', sk_waved: 'Every slash releases a short energy wave.', sk_purity: 'Purity Edge', sk_purityd: 'The crystal cleanses what it cuts — deeper wounds against the Eye\'s corrupted machines.', sk_risecut: 'Rising Cut', sk_risecutd: 'The up-slash becomes a launcher: enemies lift into the air, and a grounded cut carries you up after them.', sk_plunge: 'Purifier Plunge', sk_plunged: 'The down-slash slams a ring of light into the floor around where you land.', sk_boomer: 'The Returning Blade', sk_boomerd: 'Strengthens the joined blade’s returning throw. Hold ATTACK, then release; it cuts outward and on its return.' },
  ar: { sk_mind: 'عقل حاد', sk_reflex: 'رد فعل تنبّئي', sk_reflexd: 'مناعة أطول بعد تلقّي ضربة.', sk_router: 'موجّه الجهد الفائق', sk_routerd: 'النبضة الكهرومغناطيسية تكلف 18 فولتًا بدل 26.', sk_triple: 'الدافع الثلاثي', sk_tripled: 'قفزة ثالثة في الهواء.', sk_wave: 'المخلب الكمّي', sk_waved: 'كل ضربة تطلق موجة طاقة قصيرة.', sk_purity: 'حدّ الطهارة', sk_purityd: 'البلّورة تُطهّر ما تقطعه — جروح أعمق في آلات العين الفاسدة.', sk_risecut: 'الضربة الصاعدة', sk_risecutd: 'الضربة للأعلى تصبح قاذفة: يرتفع الأعداء في الهواء، والضربة الأرضية ترفعك خلفهم.', sk_plunge: 'غطسة المُطهّر', sk_plunged: 'الضربة للأسفل تصفع حلقة من الضوء في الأرض حول مكان هبوطك.', sk_boomer: 'النصل العائد', sk_boomerd: 'يقوّي رمية النصل الموصول العائدة. اضغط مطولاً للهجوم ثم أفلت؛ يضرب في الذهاب والعودة.' },
  tr: {
        sk_mind: 'Keskin Zihin', sk_reflex: 'Öngörülü Refleks', sk_reflexd: 'Darbe aldıktan sonra daha uzun dokunulmazlık.',
        sk_router: 'Aşırı Voltaj Yönlendirici', sk_routerd: 'EMP 26 yerine 18 volta mal olur.', sk_triple: 'Üçlü İtici', sk_tripled: 'Havada üçüncü bir zıplama.',
        sk_wave: 'Kuantum Pençe', sk_waved: 'Her pençe darbesi kısa bir enerji dalgası fırlatır.',
        sk_purity: 'Arınma Kenarı', sk_purityd: 'Kristal kestiğini arındırır — Göz’ün yaratıklarına daha derin yaralar.',
        sk_risecut: 'Yükselen Kesik', sk_risecutd: 'Yukarı kesik fırlatıcı olur: düşmanlar havaya kalkar, yerden bir kesik seni de peşlerinden taşır.',
        sk_plunge: 'Arındırıcı Dalış', sk_plunged: 'Aşağı kesik, indiğin yerde yere bir ışık halkası çarpar.',
        sk_boomer: 'Dönen Kılıç', sk_boomerd: 'Birleşik kılıcın geri dönen atışını güçlendirir. SALDIRI’yı tut, sonra bırak; gidişte ve dönüşte keser.',
  },
  zh: {
        sk_mind: '敏锐心智', sk_reflex: '预判反射', sk_reflexd: '受击后的无敌时间更长。',
        sk_router: '过载路由器', sk_routerd: 'EMP 只需 18 伏，而非 26 伏。', sk_triple: '三段推进', sk_tripled: '空中的第三次跳跃。',
        sk_wave: '量子爪', sk_waved: '每一次挥爪都会射出一道短促的能量波。',
        sk_purity: '净化之刃', sk_purityd: '水晶净化它所斩之物——对“眼”的造物伤害更深。',
        sk_risecut: '升龙斩', sk_risecutd: '上挑变成挑空：敌人被抛上空中，地面上的一击会带你一起追上去。',
        sk_plunge: '净化坠击', sk_plunged: '下劈落地时，在你着地处砸出一圈光环。',
        sk_boomer: '回旋之刃', sk_boomerd: '强化合体之刃的回旋投掷。按住攻击再松开；它去时斩，回时也斩。',
  },
  ru: {
        sk_mind: 'Острый ум', sk_reflex: 'Предвидящий рефлекс', sk_reflexd: 'Дольше неуязвима после удара.',
        sk_router: 'Сверхвольт-узел', sk_routerd: 'ЭМИ стоит 18 вольт вместо 26.', sk_triple: 'Тройной ускоритель', sk_tripled: 'Третий прыжок в воздухе.',
        sk_wave: 'Квантовый коготь', sk_waved: 'Каждый удар когтем выпускает короткую энергетическую волну.',
        sk_purity: 'Чистый клинок', sk_purityd: 'Кристалл очищает то, что рассекает, — глубже ранит созданий Ока.',
        sk_risecut: 'Восходящий удар', sk_risecutd: 'Удар вверх подбрасывает врагов в воздух, а удар с земли поднимает тебя следом.',
        sk_plunge: 'Очищающее пике', sk_plunged: 'Удар вниз бьёт в пол кольцом света там, где ты приземляешься.',
        sk_boomer: 'Возвращающийся клинок', sk_boomerd: 'Усиливает бросок соединённого клинка. Удерживай АТАКУ и отпусти: он режет и в полёте, и на возврате.',
  },
});
