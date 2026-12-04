// THE VFX RULE, HELD (owner, 2026-12-04, via GPT's review of the Forge Hymn's orange circle): "No bare arc()/stroke()
// circles, smooth expanding ovals, outline glows, or scaled single stills as final combat effects. A circle in
// collision math is fine. A debug guide is fine behind a debug flag. Neither is player-facing art. Use approved
// authored frames for the warning, active effect, and decay. Code can place and light artwork; it can't quietly
// substitute a primitive when art is missing. If the asset is missing or unreadable, mark that move blocked."
//
// The game has many such primitives already; each is a BLOCKED effect waiting on its art (docs/VFX_BLOCKED.md). This
// harness is a ratchet: it counts every drawing primitive of that kind in js/ (arc, ellipse, radial gradient, a
// shadow blur) per file, and fails if any count GROWS past docs/VFX_BLOCKED.json. As art replaces a primitive the
// count falls; refresh the baseline then with `node tests/vfx-primitives.cjs --write` (it may only go down).
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), BASE = path.join(ROOT, 'docs/VFX_BLOCKED.json');
// (landing.js is the owner's TEST-ONLY menu of landing points, removed whole with LP_ON — a UI button, not a combat effect)
const SKIP = /^(vendor-|editor|i18n|landing\.js$|.*-art\.js$)/;
// (shadowBlur set from a bare variable is a save/restore, not a glow)
const KINDS = { arc: /\.arc\(/g, ellipse: /\.ellipse\(/g, radial: /createRadialGradient\(/g, blur: /shadowBlur\s*=(?!\s*0[\s;,)])(?!\s*[A-Za-z_$][\w$.]*\s*[;,)\n])[^;,)\n]+/g };
const now = {};
for (const f of fs.readdirSync(path.join(ROOT, 'js')).sort()) {
  if (!f.endsWith('.js') || SKIP.test(f)) continue;
  const s = fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'), row = {};
  for (const [k, re] of Object.entries(KINDS)) { const n = (s.match(re) || []).length; if (n) row[k] = n; }
  if (Object.keys(row).length) now[f] = row;
}
const total = o => Object.values(o).reduce((a, r) => a + Object.values(r).reduce((x, y) => x + y, 0), 0);
if (process.argv.includes('--write')) {
  if (fs.existsSync(BASE)) {
    const old = JSON.parse(fs.readFileSync(BASE, 'utf8'));
    for (const f in now) for (const k in now[f]) if (now[f][k] > ((old[f] || {})[k] || 0)) { console.log('REFUSED: ' + f + ' ' + k + ' grew'); process.exit(1); }
  }
  fs.writeFileSync(BASE, JSON.stringify(now, null, 1) + '\n'); console.log('baseline written: ' + total(now) + ' primitives'); process.exit(0);
}
const base = JSON.parse(fs.readFileSync(BASE, 'utf8'));
const grew = [];
for (const f in now) for (const k in now[f]) { const b = (base[f] || {})[k] || 0; if (now[f][k] > b) grew.push(f + ' ' + k + ' ' + b + ' -> ' + now[f][k]); }
console.log('  ' + total(now) + ' drawing primitives in js/ (baseline ' + total(base) + ') — each one a BLOCKED effect until its art lands (docs/VFX_BLOCKED.md)');
if (grew.length) { console.log('FAIL a new primitive was added as an effect (author the art, or mark the move blocked):\n  ' + grew.join('\n  ')); process.exit(1); }
console.log('OK — no new circle, oval or painted glow was added as a combat effect');
