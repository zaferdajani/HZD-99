// THE PROMPTS HE PASTES ARE EXACT — owner, 2026-12-02: "This is your failure because you are not giving me
// prompt. I'm just copying text that you give me, which is not very precise and accurate." The final boss's
// file sent references as words ("the FIRST picture of block X") and long dashes that pasting rewrote; one
// prompt ran cut to a third. A file of prompts handed over from now on (PASTE below) is held to:
//   A  every reference is a real link to a picture that is in the repo (nothing to look up or guess)
//   B  every prompt is plain ASCII, so what ran can be compared with what was written
//   C  every prompt is short enough to paste whole (at most 2600 characters)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), RAW = 'https://raw.githubusercontent.com/zaferdajani/HZD-99/main/';
const PASTE = ['docs/logbook/web/finalboss.md', 'docs/logbook/web/finalboss_redo.md', 'docs/logbook/web/terrain_redo.md', 'docs/logbook/web/terrain_kit.md', 'docs/logbook/web/wake_room.md', 'docs/logbook/web/gaps.md', 'docs/logbook/web/units.md'];
let bad = 0; const check = (n, ok, d) => { console.log((ok ? 'ok   ' : 'FAIL ') + n + (d != null ? '  ' + JSON.stringify(d) : '')); if (!ok) bad++; };
console.log('── prompt-paste — every prompt handed over is exact, whole and pasteable');
for (const f of PASTE) {
  const md = fs.readFileSync(path.join(ROOT, f), 'utf8');
  const blocks = md.split(/\n(?=## )/).filter(b => /```text\n/.test(b));
  const refBad = [], asciiBad = [], longBad = [];
  for (const b of blocks) {
    const id = b.match(/^## (.*)/)[1];
    const refs = (b.match(/References, in this order:\n((?:  \d+\. .*\n)+)/) || [, ''])[1].split('\n').filter(Boolean).map(l => l.replace(/^  \d+\. /, ''));
    for (const r of refs) if (!r.startsWith(RAW) || !fs.existsSync(path.join(ROOT, r.slice(RAW.length)))) refBad.push(id + ': ' + r.slice(0, 80));
    const p = b.match(/```text\n([\s\S]*?)\n```/)[1];
    if (/[^\x20-\x7e]/.test(p.replace(/<<<[0-9a-f-]+>>>/g, ''))) asciiBad.push(id);
    if (p.length > 2600) longBad.push(id + ' ' + p.length);
  }
  check(`A  ${path.basename(f)}: every reference is a link to a picture in the repo`, blocks.length > 0 && !refBad.length, refBad.length ? refBad : blocks.length + ' blocks');
  check(`B  ${path.basename(f)}: every prompt is plain ASCII`, !asciiBad.length, asciiBad.length ? asciiBad : undefined);
  check(`C  ${path.basename(f)}: every prompt pastes whole (at most 2600 characters)`, !longBad.length, longBad.length ? longBad : undefined);
}
console.log(bad ? `\nFAILED: ${bad}` : '\nOK — every prompt handed over is exact, whole and pasteable');
process.exit(bad ? 1 : 0);
