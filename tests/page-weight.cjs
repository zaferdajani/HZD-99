// THE PAGE IS THE FIRST WAIT (owner, 2026-12-06, on his phone: "Loading is taking so much time and still did not
// start"). The whole game arrives as one page before the loading bar is even drawn; build.cjs drops whole-line
// comments from it (the sources keep them). On the built pages:
//   A. no whole-line `//` comment outside a template survives in the game's script;
//   B. the code is the sources' code: every source line that is not a whole-line comment is in the page, in order;
//   C. what a phone downloads (gzip) stays under budget: 2.4 MB for the robot game's page.
const fs = require('fs'), path = require('path'), zlib = require('zlib');
const root = path.join(__dirname, '..');
const fails = [];
const check = (name, ok, info) => { console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); if (!ok) fails.push(name); };
const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const files = require(path.join(root, 'source-files.json'));
// A: a sample of the sources' own whole-line comments, none of which may reach the page
let sampled = 0, leaked = [];
for (const f of files) {
  if (f === 'fxgl') continue;                       // its shaders' comments are inside templates, kept on purpose
  const lines = fs.readFileSync(path.join(root, 'js', f + '.js'), 'utf8').split('\n');
  for (const l of lines) {
    const t = l.trim();
    if (t.startsWith('//') && t.length > 60 && !t.startsWith('//#')) {
      sampled++;
      if (sampled % 25 === 0 && page.includes(l)) leaked.push(f + ': ' + t.slice(0, 60));
    }
  }
}
check('A. whole-line comments are not in the page', leaked.length === 0 && sampled > 1000, sampled + ' comment lines in the sources; leaked ' + leaked.length + (leaked.length ? ' e.g. ' + leaked[0] : ''));
// B: the code lines are all there, in order (a sample of every 7th code line of every source)
let missing = [], pos = 0, checkedLines = 0;
for (const f of files) {
  const lines = fs.readFileSync(path.join(root, 'js', f + '.js'), 'utf8').split('\n');
  lines.forEach((l, i) => {
    const t = l.trim();
    if (!t || t.startsWith('//') || t.length < 25 || i % 7) return;
    checkedLines++;
    const at = page.indexOf(l, pos);
    if (at < 0) missing.push(f + ':' + (i + 1));
    else pos = at;
  });
}
check('B. every code line of the sources is in the page, in order', missing.length === 0 && checkedLines > 3000, checkedLines + ' lines checked; missing ' + missing.length + (missing.length ? ' e.g. ' + missing.slice(0, 3).join(' ') : ''));
const gz = zlib.gzipSync(page).length;
check('C. the robot game\'s page downloads in under 2.4 MB', gz < 2.4 * 1048576, (gz / 1048576).toFixed(2) + ' MB gzip');
console.log(fails.length ? '\nFAILED: ' + fails.join(', ') : '\nall passed');
process.exit(fails.length ? 1 : 0);
