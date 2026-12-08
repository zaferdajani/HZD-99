// ===========================================================================
// THE BUTTON, AS A PICTURE OF THE BUTTON (owner, 2026-12-03: "use actual graphics of keyboard key or
// controller button with the shape on it, such as the O or X or square or triangle. What you're using is
// code drawn shapes instead of actual ones that you can find easily in any open source libraries").
//
// ONE LOOKUP for every prompt in the game: promptGlyph(action) names the picture of the control that does
// `action` on the device in the player's hands — the key bound to it (KEYB, never a letter written here),
// the pad button it is mapped to (PAD.map) on a PlayStation pad (Xelu's PS5 glyphs) or any other pad
// (Kenney's Xbox Series glyphs), or the phone's gesture (Kenney's touch). drawPromptGlyph draws it. Both
// CC0 packs, the glyphs kept and nothing else: tools/prompt-glyphs.py, assets/CREDITS.md.
//
// EVERY PROMPT, NOT ONLY THE WAKE'S (owner, 2026-12-03, the same order). A prompt is a string, and the
// game draws its strings through one call: the canvas's fillText. So a control is carried IN the string as
// a token — glyphTok(id, label), two private-use marks round the glyph's id — and fillText, strokeText and
// measureText are taught to lay a token out as its picture, the words round it as words. A line can also
// name a control by its action, `{INT}`, `{OK}`, `{MAP}` — the way the dialogue always has (ctlFill) — and
// it is resolved where it is drawn, for the device in hand at that moment. Every caller that measured a
// line to fit a box measures the picture too, so a card sized to its words is sized to its key.
// The label inside a token is only what is drawn while the picture is still arriving (a frame or two on a
// slow line: each picture is fetched the first time a prompt asks for it).
// Names here start glyph / GLYPH_ (one shared scope).
// ===========================================================================
const GLYPH_DIR = 'assets/ui/prompts/';
const GLYPH_IDS = (() => {
  const ids = ['touch_tap', 'touch_hold', 'touch_close', 'touch_swipe_h', 'touch_swipe_up', 'touch_swipe_down', 'touch_swipe_left', 'touch_swipe_right', 'touch_swipe_move',
    'key_space', 'key_enter', 'key_tab', 'key_escape', 'key_shift', 'key_ctrl', 'key_up', 'key_down', 'key_left', 'key_right',
    'key_arrows_h', 'key_arrows_v', 'key_page_up', 'key_page_down', 'xb_stick_l', 'ps_stick_l'];
  for (const c of 'abcdefghijklmnopqrstuvwxyz0123456789') ids.push('key_' + c);
  for (let i = 0; i < 16; i++) ids.push('xb_' + i, 'ps_' + i);
  return ids;
})();
(function glyphInstall() {
  if (typeof MEDIA_SRC === 'undefined' || !MEDIA_SRC.images) return;
  for (const id of GLYPH_IDS) if (!MEDIA_SRC.images['glyph_' + id]) MEDIA_SRC.images['glyph_' + id] = GLYPH_DIR + id + '.png';
})();
const GLYPH_KEYCODE = { Space: 'key_space', Enter: 'key_enter', Tab: 'key_tab', Escape: 'key_escape', ShiftLeft: 'key_shift', ShiftRight: 'key_shift',
  ControlLeft: 'key_ctrl', ControlRight: 'key_ctrl', ArrowUp: 'key_up', ArrowDown: 'key_down', ArrowLeft: 'key_left', ArrowRight: 'key_right',
  PageUp: 'key_page_up', PageDown: 'key_page_down' };
// what a key's picture says, for the frame before it arrives
const GLYPH_KEYWORD = { Space: 'Space', Enter: 'Enter', Tab: 'Tab', Escape: 'Esc', ShiftLeft: 'Shift', ShiftRight: 'Shift', ControlLeft: 'Ctrl', ControlRight: 'Ctrl',
  ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', PageUp: 'PgUp', PageDown: 'PgDn' };
// the directions are not bindings on a pad (the stick and the d-pad, engine.js), and on a phone they are
// the finger on the stick: each has its own picture
// Keep the concrete shipped ids named here as well as the numeric gamepad mapping. Besides making the
// four directions reviewable at a glance, this lets the publisher's source-name audit prove that these
// dynamically selected files are intentional: xb_12, xb_13, xb_14, xb_15, ps_12, ps_13, ps_14, ps_15.
const GLYPH_DIR_PAD = { UP: 12, DOWN: 13, LEFT: 14, RIGHT: 15 };
const GLYPH_TOUCH = { MOVE: 'touch_swipe_h', UP: 'touch_swipe_up', DOWN: 'touch_swipe_down', LEFT: 'touch_swipe_left', RIGHT: 'touch_swipe_right',
  INT: 'touch_tap', OK: 'touch_tap', BACK: 'touch_close' };
// which device is asking: 'touch' | 'pad' | 'keys'
function glyphDevice() {
  if (typeof PAD !== 'undefined' && PAD && PAD.on) return 'pad';
  if (typeof TOUCH !== 'undefined' && TOUCH && TOUCH.enabled) return 'touch';
  return 'keys';
}
// the glyph id of one key code, or null
function glyphOfCode(code) {
  let m = /^Key([A-Z])$/.exec(code); if (m) return 'key_' + m[1].toLowerCase();
  m = /^Digit([0-9])$/.exec(code); if (m) return 'key_' + m[1];
  return GLYPH_KEYCODE[code] || null;
}
function glyphCodeWord(code) {
  const m = /^(?:Key|Digit)(.)$/.exec(code);
  return m ? m[1] : (GLYPH_KEYWORD[code] || code);
}
// the pad button an action is on: OK and BACK ride the jump and interact buttons (engine.js pollGamepad)
function glyphPadBtn(action) {
  if (GLYPH_DIR_PAD[action] != null) return GLYPH_DIR_PAD[action];
  const a = action === 'OK' ? 'JUMP' : action === 'BACK' ? 'INT' : action;
  const b = PAD.map && PAD.map[a];
  return b == null || b < 0 ? null : b;
}
function glyphPadId(b) {
  if (b == null || b < 0 || b > 15) return null;
  return (PAD.kind === 'ps' ? 'ps_' : 'xb_') + b;
}
// the glyph id for the control that does `action` here, or null when there is no picture of it
// (MOVE is the walk itself: the two arrow keys, the stick, the finger dragged sideways)
function promptGlyph(action) {
  const dev = glyphDevice();
  if (dev === 'touch') return GLYPH_TOUCH[action] || 'touch_tap';
  if (dev === 'pad') {
    if (action === 'MOVE') return PAD.kind === 'ps' ? 'ps_stick_l' : 'xb_stick_l';
    return glyphPadId(glyphPadBtn(action));
  }
  if (action === 'MOVE') return 'key_arrows_h';
  const codes = (typeof KEYB !== 'undefined' && KEYB[action]) || [];
  for (const code of codes) { const id = glyphOfCode(code); if (id) return id; }
  return null;
}
// the words for the same control, drawn only while its picture is on its way
function glyphWord(action) {
  const dev = glyphDevice();
  if (dev === 'pad') {
    if (action === 'MOVE') return '◀ ▶';
    const b = glyphPadBtn(action);
    return b == null ? '' : ((PAD.kind === 'xbox' ? PAD_BTN_XB[b] : PAD_BTN[b]) || ('B' + b));
  }
  if (dev === 'touch') return '';
  if (action === 'MOVE') return '← →';
  const codes = (typeof KEYB !== 'undefined' && KEYB[action]) || [];
  for (const code of codes) if (glyphOfCode(code)) return glyphCodeWord(code);
  return '';
}
function glyphImg(id) {
  if (!id) return null;
  if (typeof mediaFetch === 'function') mediaFetch('glyph_' + id, 1);
  const im = typeof MEDIA_IMG !== 'undefined' && MEDIA_IMG['glyph_' + id];
  return im && im.naturalWidth ? im : null;
}
// what was drawn, for the harnesses: id -> the frame it was last drawn on, and how many draws in all
const GLYPH_SEEN = { ids: {}, n: 0 };
function glyphMark(id) { GLYPH_SEEN.ids[id] = performance.now(); GLYPH_SEEN.n++; }
// the control's picture, `size` px tall, its middle on (x, y); true when it was drawn
function drawPromptGlyph(c2, action, x, y, size) {
  const id = promptGlyph(action), im = glyphImg(id);
  if (!im) return false;
  const w = size * im.naturalWidth / im.naturalHeight;
  c2.drawImage(im, x - w / 2, y - size / 2, w, size);
  glyphMark(id);
  return true;
}
// a picture by its own id (a raw key a screen reads itself: the map's zoom, the bumpers)
function drawGlyphId(c2, id, x, y, size) {
  const im = glyphImg(id);
  if (!im) return false;
  const w = size * im.naturalWidth / im.naturalHeight;
  c2.drawImage(im, x - w / 2, y - size / 2, w, size);
  glyphMark(id);
  return true;
}

// ---------------------------------------------------------------------------
// THE TOKEN. '' id '' label ''. Private-use marks never occur in the game's text, so a
// string carrying one can be passed, joined, translated round and stored like any other.
// ---------------------------------------------------------------------------
function glyphTok(id, label) { return id ? '' + id + '' + (label || '') + '' : (label || ''); }
// the token for the control that does `action` on the device in hand (null: no picture of it)
function glyphCtl(action) {
  const id = promptGlyph(action);
  return id ? glyphTok(id, glyphWord(action)) : null;
}
// the token for one key code (a screen that reads a raw key)
function glyphKey(code) {
  const id = glyphOfCode(code);
  return id ? glyphTok(id, glyphCodeWord(code)) : code;
}
// the controls a line may name as {ACTION}; {K:KeyQ} names one raw key
function glyphNamed(name) {
  if (name === 'MOVE') return true;
  return typeof KEYB !== 'undefined' && Object.prototype.hasOwnProperty.call(KEYB, name);
}
function glyphFill(s) {
  if (typeof s !== 'string') return s;
  // (a line revealed a letter at a time can be cut inside a token: the half-token is not drawn)
  if (s.indexOf('\uE000') >= 0) s = s.replace(/\uE000[^\uE001]*$/, '');
  if (s.indexOf('{') < 0) return s;
  return s.replace(/\{(K:)?([A-Za-z0-9]+)\}/g, (m, raw, n) => {
    if (raw) return glyphKey(n);
    if (!glyphNamed(n)) return m;
    if (typeof ctlName === 'function') return ctlName(n);
    return glyphCtl(n) || m;
  });
}
// a line with its tokens put back as plain words (a screen reader, a DOM label, a log)
function glyphPlain(s) {
  if (typeof s !== 'string') return s;
  return glyphFill(s).replace(/[^]*([^]*)/g, '$1');
}
// a line for the DOM (the repair bench, the purification button): each token an <img> of its picture
function glyphHTML(s) {
  const esc = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  return esc(glyphFill(String(s))).replace(/([^]*)([^]*)/g, (m, id, lab) => {
    glyphMark(id);
    return '<img class="glyph" src="' + GLYPH_DIR + id + '.png" alt="' + lab + '" style="height:1.5em;vertical-align:middle;margin:0 .12em">';
  });
}
function glyphHas(s) {
  return typeof s === 'string' && (s.indexOf('') >= 0 || (s.indexOf('{') >= 0 && /\{(K:[A-Za-z0-9]+|[A-Z]+)\}/.test(s)));
}
// the line cut into words and pictures
function glyphSegs(s) {
  const f = glyphFill(s);
  if (f.indexOf('') < 0) return null;
  const out = [], re = /([^]*)([^]*)/g;
  let at = 0, m;
  while ((m = re.exec(f))) {
    if (m.index > at) out.push({ t: f.slice(at, m.index) });
    out.push({ g: m[1], l: m[2] });
    at = re.lastIndex;
  }
  if (at < f.length) out.push({ t: f.slice(at) });
  return out;
}
const GLYPH_CTX = typeof CanvasRenderingContext2D !== 'undefined' ? CanvasRenderingContext2D.prototype : null;
const GLYPH_RAW = GLYPH_CTX ? { fill: GLYPH_CTX.fillText, stroke: GLYPH_CTX.strokeText, measure: GLYPH_CTX.measureText } : null;
// a key cap is drawn half again the height of the words it stands in
const GLYPH_K = 1.5;
function glyphFontPx(ctx) {
  const m = /(\d+(?:\.\d+)?)px/.exec(ctx.font || '');
  return m ? +m[1] : 10;
}
// lay the pieces out: each piece's width, and the whole
function glyphLayout(ctx, segs) {
  const px = glyphFontPx(ctx), gh = Math.round(px * GLYPH_K), pad = Math.max(1, px * 0.12);
  let total = 0;
  for (const s of segs) {
    if (s.t != null) s.w = GLYPH_RAW.measure.call(ctx, s.t).width;
    else {
      s.im = glyphImg(s.g);
      s.w = s.im ? gh * s.im.naturalWidth / s.im.naturalHeight + pad * 2 : GLYPH_RAW.measure.call(ctx, s.l).width;
    }
    total += s.w;
  }
  return { px, gh, pad, total };
}
function glyphRun(ctx, segs, x, y, maxW, stroke) {
  const L = glyphLayout(ctx, segs);
  const rtl = ctx.direction === 'rtl';
  const al = ctx.textAlign;
  const k = maxW != null && maxW > 0 && L.total > maxW ? maxW / L.total : 1;
  const W = L.total * k;
  let x0 = x;
  if (al === 'center') x0 = x - W / 2;
  else if (al === 'right' || (al === 'end' && !rtl) || (al === 'start' && rtl)) x0 = x - W;
  const bl = ctx.textBaseline;
  const cy = bl === 'middle' ? y : (bl === 'top' || bl === 'hanging') ? y + L.px * 0.5 : bl === 'bottom' ? y - L.px * 0.5 : y - L.px * 0.36;
  ctx.save();
  ctx.textAlign = 'left';
  if (k !== 1) { ctx.translate(x0, 0); ctx.scale(k, 1); ctx.translate(-x0, 0); }
  // right to left, the pieces stand in the reading order of the line
  const order = rtl ? segs.slice().reverse() : segs;
  let cx = x0;
  for (const s of order) {
    if (s.t != null) {
      if (rtl) { ctx.textAlign = 'right'; (stroke ? GLYPH_RAW.stroke : GLYPH_RAW.fill).call(ctx, s.t, cx + s.w, y); ctx.textAlign = 'left'; }
      else (stroke ? GLYPH_RAW.stroke : GLYPH_RAW.fill).call(ctx, s.t, cx, y);
    } else if (s.im) {
      if (!stroke) {
        const sb = ctx.shadowBlur; ctx.shadowBlur = 0;
        ctx.drawImage(s.im, cx + L.pad, cy - L.gh / 2, s.w - L.pad * 2, L.gh);
        ctx.shadowBlur = sb;
        glyphMark(s.g);
      }
    } else if (s.l) {
      (stroke ? GLYPH_RAW.stroke : GLYPH_RAW.fill).call(ctx, s.l, cx, y);
    }
    cx += s.w;
  }
  ctx.restore();
}
if (GLYPH_CTX && !GLYPH_CTX.__glyphs) {
  GLYPH_CTX.__glyphs = 1;
  GLYPH_CTX.fillText = function (s, x, y, maxW) {
    if (glyphHas(s)) { const segs = glyphSegs(s); if (segs) return glyphRun(this, segs, x, y, maxW, false); s = glyphFill(s); }
    return arguments.length > 3 ? GLYPH_RAW.fill.call(this, s, x, y, maxW) : GLYPH_RAW.fill.call(this, s, x, y);
  };
  GLYPH_CTX.strokeText = function (s, x, y, maxW) {
    if (glyphHas(s)) { const segs = glyphSegs(s); if (segs) return glyphRun(this, segs, x, y, maxW, true); s = glyphFill(s); }
    return arguments.length > 3 ? GLYPH_RAW.stroke.call(this, s, x, y, maxW) : GLYPH_RAW.stroke.call(this, s, x, y);
  };
  GLYPH_CTX.measureText = function (s) {
    if (!glyphHas(s)) return GLYPH_RAW.measure.call(this, s);
    const segs = glyphSegs(s);
    if (!segs) return GLYPH_RAW.measure.call(this, glyphFill(s));
    const L = glyphLayout(this, segs);
    const m = GLYPH_RAW.measure.call(this, segs.map(q => q.t || '').join(''));
    const half = L.gh / 2;
    return {
      width: L.total,
      actualBoundingBoxLeft: m.actualBoundingBoxLeft || 0, actualBoundingBoxRight: L.total,
      actualBoundingBoxAscent: Math.max(m.actualBoundingBoxAscent || 0, half + L.px * 0.36),
      actualBoundingBoxDescent: Math.max(m.actualBoundingBoxDescent || 0, half - L.px * 0.36),
      fontBoundingBoxAscent: m.fontBoundingBoxAscent, fontBoundingBoxDescent: m.fontBoundingBoxDescent,
    };
  };
}
