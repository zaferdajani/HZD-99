// ONE SCOPE, ONE NAME. build.cjs concatenates js/*.js into one script, so every top-level name is
// shared by every file. Two files declaring one `const`/`let`/`class` is a black page (it has happened
// three times); two files declaring one `function` is WORSE — no error at all: the later one silently
// replaces the earlier everywhere, both files' callers get it, and the game plays wrong. That is how
// the Hum's bosses stood still on 2026-11-28: their humUpdate(b, dt) was replaced by the road's
// humUpdate(dt). This reads every file in build order and fails on any top-level name declared twice.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const d = JSON.parse(fs.readFileSync(path.join(root, 'source-files.json'), 'utf8'));
const files = Array.isArray(d) ? d : d.files;
const seen = new Map(), dup = [];
for (const f of files) {
  const p = path.join(root, 'js', f + '.js');
  if (!fs.existsSync(p)) continue;
  const src = fs.readFileSync(p, 'utf8');
  for (const m of src.matchAll(/^(?:async\s+)?(?:const|let|class|function\*?)\s+([A-Za-z_$][\w$]*)/gm)) {
    const name = m[1], line = src.slice(0, m.index).split('\n').length;
    if (seen.has(name)) dup.push(name + ': ' + seen.get(name) + ' and ' + f + '.js:' + line);
    else seen.set(name, f + '.js:' + line);
  }
}
console.log('── one-scope — every top-level name in the one concatenated script is declared once');
if (dup.length) { console.log('FAIL two declarations of one name (the later silently wins, or the page is black):\n  ' + dup.join('\n  ')); process.exit(1); }
console.log('ok   ' + seen.size + ' top-level names across ' + files.length + ' files, each declared once');
console.log('\nOK — one scope, one name');
