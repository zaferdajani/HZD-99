// Human story authority must describe the same route as the machine sheet.
const assert = require('node:assert/strict');
const fs = require('node:fs');

const script = fs.readFileSync('docs/STORY_SCRIPT.md', 'utf8');
const caves = fs.readFileSync('docs/CAVES_CH1.md', 'utf8');
const parity = fs.readFileSync('docs/COMIC_PARITY_AUDIT.md', 'utf8');
const panels = fs.readFileSync('js/panels.js', 'utf8');

const route = /GRAVEHORN → raw marble → forge(?: the Purifier)? → CHIME → TALLYMAN → NULLFANG → optional Alpha/;
assert.match(script, route, 'story script must state the current Chapter One route');
assert.match(parity, route, 'comic parity audit must state the current Chapter One route');
assert.match(caves, /defeat GRAVEHORN[\s\S]{0,240}raw marble[\s\S]{0,240}forge the Purifier[\s\S]{0,240}silence CHIME[\s\S]{0,240}TALLYMAN[\s\S]{0,240}NULLFANG/,
  'cave ledger must preserve the same route');

assert.match(script, /TALLYMAN is an \*\*Agent of the Eye\*\*, not the Meadow Sage/,
  'story script must identify TALLYMAN as an Agent');
assert.match(script, /The Chime[^\n]*played before §2\.12 TALLYMAN/,
  'story script must say CHIME plays before the legacy-numbered TALLYMAN subsection');
assert.match(script, /Alpha's den[^\n]*optional, post-NULLFANG/,
  'story script must put Alpha after NULLFANG');

const chime = panels.indexOf("{ id: 'chime'");
const tallyman = panels.indexOf("{ id: 'sage'");
assert(chime >= 0 && tallyman >= 0 && chime < tallyman,
  'replay panels must put CHIME before the legacy sage/TALLYMAN save ID');
assert.match(panels, /TALLYMAN purified \(sageTame_GA1D, legacy flag\)/,
  'replay panels must identify the legacy sage event as TALLYMAN');

for (const doc of ['docs/COMIC_PARITY_AUDIT.md', 'docs/MANHUA.md']) {
  assert.match(fs.readFileSync(doc, 'utf8'), /THE ROUTE RULING/,
    `${doc} must carry the route ruling the pages are drawn against`);
}

console.log('PASS script-route: GRAVEHORN < marble < forge < CHIME < TALLYMAN < NULLFANG < optional Alpha');
