// ===========================================================================
// A FIGHT WAITS FOR ITS PICTURES (owner, 2026-12-07, landing on GRAVEHORN: "Why does the test mode show me this
// artwork? That is an old one that should not exist anymore"). Every boss streams its own art, and until it lands
// most of them drew something by code in its place — the rhino's old procedural body, a dark mass with two eyes,
// a robed stick for an agent, a code cat, a code wasp, a code wheel — and the room's own painting was not there
// either. A landing (and a slow line) put her straight into the arena before any of it arrived.
//
// So the room is shown only once what it asks for is here. On entering a room with a live boss or agent (and on
// every landing), the frame is still drawn — that is what asks for the art, through mediaFetch and every image a
// renderer makes — but behind an opaque dark with "Loading n / m", and the world does not step. Every key a draw
// asks mediaFetch for and every image element given a source while the veil is up is waited for; when all of it is
// in (a quarter-size copy is the real picture and counts) the dark lifts and the fight begins. If a file never
// comes, the veil fails closed with a reload instruction: the old stand-in must never be exposed by a timeout.
//
// It lives in the frame loop (game.js mainLoop), not in update(): the harnesses that drive update() themselves see
// the game exactly as before. tests/no-standin.cjs D
// ===========================================================================
// (a var: media.js asks artVeilWant from the first fetches at load, before this line has run)
var VEIL = { on: false, room: null, t: 0, frames: 0, quiet: 0, keys: new Set(), imgs: new Set(), rec: false, cap: 45, failed: false, have: 0, need: 0 };
function artVeilStart(room) {
  if (typeof isHero === 'function' && isHero()) return;
  VEIL.on = true; VEIL.room = room; VEIL.t = 0; VEIL.frames = 0; VEIL.quiet = 0; VEIL.failed = false;
  VEIL.keys = new Set(); VEIL.imgs = new Set();
  // ...and what the room is known to show later (tools/roomassets.cjs: an agent's walk, the insects, a bat),
  // asked for now, so the fight's first steps are its own pictures too
  const R = typeof window !== 'undefined' && window.ROOM_ASSETS && window.ROOM_ASSETS.rooms[room];
  if (R) for (const k of R.keys) if (MEDIA_SRC.images[k] && !MEDIA_RAW[k]) { VEIL.keys.add(k); mediaFetch(k, 1); }
}
// a room that holds a fight still to be had
function artVeilRoom(id) {
  const def = typeof ROOMS !== 'undefined' && ROOMS[id];
  if (!def || !(def.ents || []).some(e => e[0] === 'boss' || e[0] === 'sage')) return false;
  if (G.boss && !G.boss.dead && G.boss.hp > 0) return true;
  return (G.enemies || []).some(e => e && e.kind === 'sage' && !e.dead && !e.tame);
}
function artVeilOn() { return VEIL.on && G.roomId === VEIL.room; }
// what a draw asked for (media.js mediaFetch)
function artVeilWant(k) {
  if (VEIL && VEIL.rec && !MEDIA_RAW[k] && MEDIA_SRC.images[k]) VEIL.keys.add(k);
}
// any image given a source while the frame is drawn behind the veil (a renderer with its own loader)
(function artVeilImages() {
  if (typeof HTMLImageElement === 'undefined') return;
  const d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
  if (!d || !d.set) return;
  Object.defineProperty(HTMLImageElement.prototype, 'src', {
    configurable: true, enumerable: d.enumerable, get: d.get,
    set(v) { if (VEIL && VEIL.rec) VEIL.imgs.add(this); return d.set.call(this, v); },
  });
})();
// the frame loop, around draw(): record while drawing, then decide
function artVeilBegin() { VEIL.rec = artVeilOn(); }
function artVeilEnd(dt) {
  VEIL.rec = false;
  if (!artVeilOn()) { VEIL.on = VEIL.on && G.roomId === VEIL.room; return; }
  VEIL.t += dt; VEIL.frames++;
  let need = 0, have = 0;
  for (const k of VEIL.keys) { need++; if (MEDIA_RAW[k]) have++; }
  for (const im of VEIL.imgs) { need++; if (im.complete) have++; }
  VEIL.need = need; VEIL.have = have;
  // all of it in, and nothing new asked for over a few frames (a sheet that lands can ask for the next)
  if (have === need && VEIL.frames >= 3) VEIL.quiet += dt; else VEIL.quiet = 0;
  if (VEIL.quiet >= 0.25) VEIL.on = false;
  else if (VEIL.t >= VEIL.cap) VEIL.failed = true;
}
// the dark over the whole frame, its count in the middle
function artVeilDraw() {
  if (!artVeilOn()) return;
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = '#05070b'; c.fillRect(0, 0, c.canvas.width, c.canvas.height);
  c.restore();
  c.save();
  c.globalAlpha = VEIL.failed ? 0.9 : 0.55 + 0.25 * Math.sin(performance.now() / 300);
  c.font = '600 14px "Segoe UI", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#9fb9c4';
  const line = VEIL.failed
    ? (typeof t === 'function' ? t('wr_art_failed') : 'Art failed to load — reload')
    : (typeof t === 'function' ? t('wr_loading') : 'Loading') + '  ' + VEIL.have + ' / ' + Math.max(VEIL.need, 1);
  c.fillText(line, 480, 300);
  c.restore();
}
