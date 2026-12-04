// ===========================================================================
// THE BUTTON, AS A PICTURE OF THE BUTTON (owner, 2026-12-03: "use actual graphics of keyboard key or
// controller button with the shape on it, such as the O or X or square or triangle. What you're using is
// code drawn shapes instead of actual ones that you can find easily in any open source libraries").
//
// ONE LOOKUP for every prompt in the game: promptGlyph(action) names the picture of the control that does
// `action` on the device in the player's hands — the key bound to it (KEYB, never a letter written here),
// the pad button it is mapped to (PAD.map) on a PlayStation pad (Xelu's PS5 glyphs) or any other pad
// (Kenney's Xbox Series glyphs), or the phone's tap (Kenney's touch). drawPromptGlyph draws it. Both CC0
// packs, the glyphs kept and nothing else: tools/prompt-glyphs.py, assets/CREDITS.md.
// (The wake's prompts use it first: js/wakeroom.js. The rest of the game's prompts are to move onto it.)
// Names here start glyph / GLYPH_ (one shared scope).
// ===========================================================================
const GLYPH_DIR = 'assets/ui/prompts/';
const GLYPH_IDS = (() => {
  const ids = ['touch_tap', 'key_space', 'key_enter', 'key_tab', 'key_escape', 'key_shift', 'key_ctrl', 'key_up', 'key_down', 'key_left', 'key_right'];
  for (const c of 'abcdefghijklmnopqrstuvwxyz0123456789') ids.push('key_' + c);
  for (let i = 0; i < 12; i++) ids.push('xb_' + i, 'ps_' + i);
  return ids;
})();
(function glyphInstall() {
  if (typeof MEDIA_SRC === 'undefined' || !MEDIA_SRC.images) return;
  for (const id of GLYPH_IDS) if (!MEDIA_SRC.images['glyph_' + id]) MEDIA_SRC.images['glyph_' + id] = GLYPH_DIR + id + '.png';
})();
const GLYPH_KEYCODE = { Space: 'key_space', Enter: 'key_enter', Tab: 'key_tab', Escape: 'key_escape', ShiftLeft: 'key_shift', ShiftRight: 'key_shift',
  ControlLeft: 'key_ctrl', ControlRight: 'key_ctrl', ArrowUp: 'key_up', ArrowDown: 'key_down', ArrowLeft: 'key_left', ArrowRight: 'key_right' };
// which device is asking: 'touch' | 'pad' | 'keys'
function glyphDevice() {
  if (typeof TOUCH !== 'undefined' && TOUCH && TOUCH.enabled) return 'touch';
  if (typeof PAD !== 'undefined' && PAD && PAD.on) return 'pad';
  return 'keys';
}
// the glyph id for the control that does `action` here, or null when there is no picture of it
function promptGlyph(action) {
  const dev = glyphDevice();
  if (dev === 'touch') return 'touch_tap';
  if (dev === 'pad') {
    const b = PAD.map && PAD.map[action];
    if (b == null || b < 0 || b > 11) return null;
    return (PAD.kind === 'ps' ? 'ps_' : 'xb_') + b;
  }
  const codes = (typeof KEYB !== 'undefined' && KEYB[action]) || [];
  for (const code of codes) {
    let m = /^Key([A-Z])$/.exec(code); if (m) return 'key_' + m[1].toLowerCase();
    m = /^Digit([0-9])$/.exec(code); if (m) return 'key_' + m[1];
    if (GLYPH_KEYCODE[code]) return GLYPH_KEYCODE[code];
  }
  return null;
}
function glyphImg(id) {
  if (!id) return null;
  if (typeof mediaFetch === 'function') mediaFetch('glyph_' + id, 1);
  const im = typeof MEDIA_IMG !== 'undefined' && MEDIA_IMG['glyph_' + id];
  return im && im.naturalWidth ? im : null;
}
// the control's picture, `size` px tall, its middle on (x, y); true when it was drawn
function drawPromptGlyph(c2, action, x, y, size) {
  const im = glyphImg(promptGlyph(action));
  if (!im) return false;
  const w = size * im.naturalWidth / im.naturalHeight;
  c2.drawImage(im, x - w / 2, y - size / 2, w, size);
  return true;
}
