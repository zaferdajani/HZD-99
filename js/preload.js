// ROOM-GRAPH PREFETCH — the art for where she can GO, fetched before she goes.
//
// THE PROBLEM. media.js is a lazy map: a sheet is fetched the first time
// something asks for it, and the asking happens inside draw(), on the frame the
// room appears. On a desk that is invisible — the file is local and the frame
// after it is fine. On a phone on mobile data it is the guardian arriving a
// second into its own fight, or the floor of a room painting in after she has
// already walked across it.
//
// THE SHAPE OF THE PACKAGE decides the whole strategy, so it is worth writing
// down (measured 2026-08-15, tools/roomassets.cjs):
//
//     total package        132 MB
//     music + video        100 MB   <- NEVER preloaded. See below.
//     images                32 MB   <- this is the entire problem space
//       boot set          11.6 MB   (22 sheets, shared by everything)
//       per-room art      18.9 MB   (spread over 43 rooms, 24 of which add none)
//       heaviest room      3.6 MB   (A10)
//
// SO: three quarters of the package is streamed. Music goes through <audio> and
// is never decoded (audio.js learned that the hard way — decodeAudioData turned
// 2 MB into 60 MB resident), and video is played straight off disk. Preloading
// either would spend a phone's data plan on bytes the streamer is about to
// fetch anyway. This prefetcher touches IMAGES ONLY, and the whole image set is
// 32 MB — small enough that on a good connection the correct end state is
// simply "all of it", which is what makes the full experience possible at all.
//
// THE ALGORITHM is breadth-first over the room graph, which the game already
// has: ROOMS[id].exits is an adjacency list. From the room she is standing in,
// rooms one door away are fetched first, then two, then three. Distance in
// doors is a far better predictor than distance in metres or order in the file,
// and it is exact — there is no heuristic to tune.
//
// Priority, in order:
//   0  the current room            — if it is somehow missing, it blocks nothing
//                                    else; it is already being fetched lazily
//   1  rooms 1 door away           — she can be there in seconds
//   2  rooms 2..depth doors away   — the near future
//   3  everything else             — only on a connection that can afford it
//
// WHAT STOPS IT. A prefetcher that runs while the game needs the network or the
// main thread is a downgrade, so it yields to:
//   - a live boss fight (bandwidth and CPU belong to the fight)
//   - room transitions (the one moment latency is visible)
//   - Save-Data, 2g and 3g (policy below)
// and it never runs more than a couple of requests at once, because a phone
// opening twelve sockets is slower than one opening two.
//
// WHAT IT DOES NOT DO: evict. The whole image set is 32 MB and the browser can
// drop decoded frames under pressure by itself; throwing sheets away to save
// memory would risk a pop-in exactly like the one this exists to remove, in
// exchange for a saving nobody measured. If that ever changes, measure first.

const PRE = {
  q: [],            // [key, priority, low?] — sorted, deduped
  seen: {},         // keys already queued or fetched at full size
  seenLow: {},      // ...and at quarter size, which is a separate race
  inflight: 0,
  max: 2,           // concurrent image requests
  depth: 3,         // how many doors ahead
  far: true,        // fetch the rest of the game once the near set is done
  lowAll: true,     // ...and the whole game at quarter size before any of it
  on: true,
  started: 0,
};

// CONNECTION POLICY. Cellular data is somebody's money, so the depth shrinks
// with the connection and Save-Data turns the whole thing off but for the next
// door. A packaged app pays nothing — the files are already on the device — so
// it prefetches everything immediately and the only cost is decode time.
// THE LOW TIER IS ALMOST FREE AND IT IS THE WHOLE GAME. 0.55 MB buys every
// sheet in every room at quarter size — less than one of today's heavy rooms —
// so `lowAll` stays on even where `far` is switched off. A 2g connection is
// exactly the case where "all of it, roughly" beats "a third of it, sharply".
// Save-Data is the one exception, because there the player has asked, and 550
// unrequested kilobytes is still 550 unrequested kilobytes.
function preloadPolicy() {
  // Capacitor / desktop shell: assets are local, there is no data plan to spend
  const packaged = (typeof window !== 'undefined') &&
    (!!window.Capacitor || location.protocol === 'file:' || location.protocol === 'capacitor:' || location.protocol === 'app:');
  if (packaged) return { depth: 99, far: true, max: 4, lowAll: false };  // no race to win locally
  const c = (typeof navigator !== 'undefined') &&
    (navigator.connection || navigator.mozConnection || navigator.webkitConnection);
  // unknown: a desktop guesses desktop. A TOUCH device that will not say (every iPhone: Safari has no
  // navigator.connection) is a phone on whatever line it is on — it fetches what is near, not the whole game
  // (owner, 2026-12-04, on his phone: "most of the assets are not showing in the game")
  if (!c) return (navigator.maxTouchPoints || 0) > 0 ? { depth: 2, far: false, max: 2, lowAll: true } : { depth: 3, far: true, max: 2, lowAll: true };
  if (c.saveData) return { depth: 1, far: false, max: 1, lowAll: false };  // they asked. Respect it.
  const t = c.effectiveType || '4g';
  if (t === 'slow-2g' || t === '2g') return { depth: 1, far: false, max: 1, lowAll: true };
  if (t === '3g') return { depth: 2, far: false, max: 2, lowAll: true };
  return { depth: 3, far: true, max: 2, lowAll: true };
}

// Rooms within `depth` doors, breadth-first, returned with their distance.
function preloadNear(from, depth) {
  if (typeof ROOMS === 'undefined' || !ROOMS[from]) return [];
  const dist = { [from]: 0 }, out = [[from, 0]], q = [from];
  while (q.length) {
    const id = q.shift(), d = dist[id];
    if (d >= depth) continue;
    const ex = ROOMS[id] && ROOMS[id].exits;
    for (const k in ex) {
      const n = typeof ex[k] === 'object' ? ex[k].to : ex[k];   // a gated exit carries its room in .to
      if (!ROOMS[n] || dist[n] !== undefined) continue;
      dist[n] = d + 1; out.push([n, d + 1]); q.push(n);
    }
  }
  return out;
}

function preloadPush(key, pri) {
  if (!key || PRE.seen[key]) return;
  // a key standing in at quarter size still wants its full sheet, so mediaHas
  // alone is not the answer any more — MEDIA_LOW says which one is there
  const stand = (typeof MEDIA_LOW !== 'undefined') && MEDIA_LOW[key] === 2;
  if (!stand && typeof mediaHas === 'function' && mediaHas(key)) { PRE.seen[key] = 1; return; }
  PRE.seen[key] = 1;
  PRE.q.push([key, pri]);
}
// Priority -1: BEFORE the nearest full-size sheet, always. The entire low tier
// is smaller than one heavy room, so front-loading it costs a moment and buys
// a game in which nothing is ever drawn by the wrong renderer.
function preloadPushLow(key) {
  if (!key || PRE.seenLow[key]) return;
  const L = (typeof window !== 'undefined') && window.LOWRES;
  if (!L || !L[key]) return;                       // no small copy exists
  PRE.seenLow[key] = 1;
  if (typeof MEDIA_RAW !== 'undefined' && MEDIA_RAW[key]) return;
  PRE.q.push([key, -1, 1]);
}

// Called when a room loads. Rebuilds the queue around where she is now.
function preloadRoom(roomId) {
  const M = (typeof window !== 'undefined') && window.ROOM_ASSETS;
  if (!M || !PRE.on) return;
  const P = preloadPolicy();
  PRE.depth = P.depth; PRE.far = P.far; PRE.max = P.max; PRE.lowAll = P.lowAll;
  // THE WHOLE GAME, ROUGHLY, FIRST. Not the neighbourhood — all of it, because
  // all of it is 0.55 MB and a room she reaches in a minute is worth the same
  // twelve kilobytes as the one next door.
  if (PRE.lowAll) for (const id in M.rooms) for (const k of M.rooms[id].keys) preloadPushLow(k);
  // a re-sort rather than a reset: anything already queued keeps its place in
  // `seen`, so walking back and forth between two rooms does not re-enqueue
  // ...and the art within a door of her is what gets its pixels decoded ahead
  // (media.js DECODED BEFORE IT IS DRAWN): this room's first, then each
  // neighbour's, and her own body's always
  const nearKeys = [], nearSeen = {};
  const nearAdd = (k) => { if (!nearSeen[k]) { nearSeen[k] = 1; nearKeys.push(k); } };
  for (const [id, d] of preloadNear(roomId, PRE.depth)) {
    const r = M.rooms[id];
    if (!r) continue;
    for (const k of r.keys) { preloadPushLow(k); preloadPush(k, d); if (d <= 1) nearAdd(k); }
  }
  for (const k of BODY_KEYS) nearAdd(k);
  if (typeof artBmNear === 'function') { try { artBmNear(nearKeys); } catch (e) {} }
  if (PRE.far) {
    for (const id in M.rooms) for (const k of M.rooms[id].keys) preloadPush(k, 9);
  }
  PRE.q.sort((a, b) => a[1] - b[1]);
}

// SEEDING, BEFORE ANYTHING IS PLAYING. preloadRoom() is called from loadRoom,
// which means the queue was empty for the whole time the title screen was up —
// the single longest guaranteed-idle window most sessions have. This is called
// at boot instead, and it knows where the player is about to be:
//
//   a save exists  -> the room its bench is in. Continue lands there.
//   no save        -> W1, the cradle room the opening film hands her to.
//
// Getting this wrong costs nothing (the wrong neighbourhood is still art the
// game will want eventually), which is why it can be a guess at all.
// WHAT SHE IS MADE OF, WHICH NO ROOM MEASUREMENT CAN SEE.
//
// tools/roomassets.cjs discovers a room's art by PLAYING that room, so it finds
// every backdrop, tile deck, NPC and enemy — and cannot find the sheets that
// only appear when the PLAYER does something. Her four swing strips are drawn
// the first time she attacks, which is usually within seconds of the first room
// and long before a room-graph walk would reach them.
//
// That gap is not cosmetic: measured in tests/frames.cjs, a strip that has not
// arrived falls back to its pose cell, which is exactly the held still the
// strips exist to replace. So the first blow of a session was the defect, every
// session. They are 0.27 MB together.
const BODY_KEYS = ['heroStates', 'gaitWalk', 'gaitRun', 'hzdIdle', 'transAir',
  'transLand', 'transSkid', 'transDash', 'hzdHurt', 'heroFidget', 'heroImpatient', 'transWall',
  'swingClawJab', 'swingClaw1', 'swingUppercut', 'swingClawCharge', 'swingSingleFx'];

function preloadBoot() {
  if (!PRE.on) return;
  for (const k of BODY_KEYS) { preloadPushLow(k); preloadPush(k, 0); }
  let start = 'W1';
  try {
    const s = (typeof loadStored === 'function') &&
      (loadStored(typeof gameLock === 'function' && gameLock() === 'hero' ? 'hero' : 'robo'));
    if (s && s.bench && s.bench.room) start = s.bench.room;
  } catch (e) {}
  try { preloadRoom(start); } catch (e) {}
}

// Is now a good moment to spend a request and a decode?
//
// THIS USED TO BE `G.state === 'PLAY'` AND NOTHING ELSE, which had it exactly
// backwards. A menu, the map, a shop, a dialogue, the title screen — those are
// the moments when nothing is moving, nothing is being read at 60 fps and the
// network is doing nothing at all. Refusing to prefetch through them threw away
// most of the idle time in a session to protect a frame budget that was not
// under any pressure.
//
// So the rule is inverted: prefetch everywhere EXCEPT the places where the
// network or the main thread genuinely belongs to something else.
function preloadIdle() {
  if (typeof G === 'undefined') return false;
  // the waking room is waiting for its own pictures: nothing else is fetched until they are in
  if (G.wake && G.wake.wr && !G.wake.ready) return false;
  if (G.trans) return false;                     // mid-transition: the visible moment
  if (typeof bossActive === 'function' && bossActive()) return false;
  // A FILM IS THE OTHER CLAIM ON THE NETWORK. Two minutes of opening is the
  // biggest idle window in the game and it would be a waste to sit it out — but
  // a stalling film is the failure this codebase fought hardest, so the deal is
  // conditional: fetch only while the clip is genuinely playing, and get out
  // the instant its frame clock hesitates. `ran` means at least one frame has
  // been decoded; `stall` is the same counter updateCut uses to give up.
  if (G.state === 'CUT') {
    const ct = G.cut;
    return !!(ct && ct.ph === 'play' && ct.ran && !(ct.stall > 0));
  }
  return true;
}

function preloadTick() {
  if (typeof artBmTick === 'function') { try { artBmTick(); } catch (e) {} }
  if (!PRE.on || !PRE.q.length) return;
  if (!preloadIdle()) return;
  // half rate while a film is on screen: it is playing cleanly (preloadIdle
  // checked) but it is still the thing the bandwidth belongs to
  const max = (typeof G !== 'undefined' && G.state === 'CUT') ? 1 : PRE.max;
  if (PRE.inflight >= max) return;
  // ...AND ONLY AS MANY AS ARE REALLY ON THE WIRE. The slots below are freed on a timer, not when the sheet
  // lands, so on a slow line the timer let ~9 a second out and hundreds of sheets piled up on the wire,
  // sharing it with the room she was standing in (measured at 250 KB/s: 415 requests in flight after a
  // minute, the waking room's own pictures still not in). A full-size fetch waits while 3 are in flight.
  let onWire = 0; if (typeof MEDIA_PEND !== 'undefined') for (const k in MEDIA_PEND) { if (++onWire >= 3) break; }
  const M = (typeof window !== 'undefined') && window.ROOM_ASSETS;
  const src = (typeof MEDIA_SRC !== 'undefined') && MEDIA_SRC.images;
  if (!src) return;
  while (PRE.q.length && PRE.inflight < max) {
    const [key, pri, low] = PRE.q.shift();
    const url = src[key];
    if (!url) continue;
    if (low) {
      // quarter size: a dozen kilobytes, and the only thing standing between a
      // room and being drawn correctly rather than procedurally
      if (typeof MEDIA_RAW !== 'undefined' && MEDIA_RAW[key]) continue;
      PRE.inflight++;
      try { mediaLow(key); } catch (e) {}
      setTimeout(() => { PRE.inflight = Math.max(0, PRE.inflight - 1); }, 60);
      continue;
    }
    if (typeof mediaHas === 'function' && mediaHas(key)
        && !(typeof MEDIA_LOW !== 'undefined' && MEDIA_LOW[key] === 2)) continue;
    if (onWire >= 3) { PRE.q.unshift([key, pri, low]); break; }
    onWire++;
    PRE.inflight++;
    // Going through the lazy map rather than around it: mediaFetch() is what
    // owns the pending set, the onload bookkeeping and the tile-repaint hook,
    // and a second loader racing it would fetch some sheets twice.
    // (two doors away or more: fetched and published, decoded when she is near)
    try { mediaFetch(key, 0, 0, pri >= 2); } catch (e) {}
    // mediaFetch has no completion callback, so the slot is freed on a short
    // timer. This is a THROTTLE, not a tracker: its only job is to stop the
    // queue emptying itself into the network in one frame.
    setTimeout(() => { PRE.inflight = Math.max(0, PRE.inflight - 1); }, 220);
  }
}
