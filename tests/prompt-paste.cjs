// THE PROMPTS HE PASTES ARE EXACT — owner, 2026-12-02: "This is your failure because you are not giving me
// prompt. I'm just copying text that you give me, which is not very precise and accurate." The final boss's
// file sent references as words ("the FIRST picture of block X") and long dashes that pasting rewrote; one
// prompt ran cut to a third. A file of prompts handed over from now on (PASTE below) is held to:
//   A  every reference is a real link to a picture that is in the repo (nothing to look up or guess)
//   B  every prompt is plain ASCII, so what ran can be compared with what was written
//   C  every prompt is short enough to paste whole (at most 2600 characters)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), RAW = 'https://raw.githubusercontent.com/zaferdajani/HZD-99/main/';
const PASTE = ['docs/logbook/web/finalboss.md', 'docs/logbook/web/finalboss_redo.md', 'docs/logbook/web/terrain_redo.md', 'docs/logbook/web/terrain_kit.md', 'docs/logbook/web/wake_room.md', 'docs/logbook/web/gaps.md', 'docs/logbook/web/units.md', 'docs/logbook/web/glaciere_ice.md', 'docs/logbook/web/griffin_more.md', 'docs/logbook/web/k1_lair.md'];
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
// The same blocks written for ChatGPT (owner, 2026-12-02: "use ChatGPT ... its image generator directly using your
// prompt"). There a reference may also be a picture he saved from an EARLIER block of the same file, by its exact
// name; nothing may name a saved element (ChatGPT has none); ChatGPT takes a longer message, so whole means 4000.
const GPT = path.join(ROOT, 'docs/logbook/chatgpt');
for (const f of fs.readdirSync(GPT).filter(x => /\.md$/.test(x)).sort()) {
  const blocks = fs.readFileSync(path.join(GPT, f), 'utf8').split(/\n(?=## )/).filter(b => /```text\n/.test(b));
  const refBad = [], textBad = [], nameBad = [], saved = new Set();
  for (const b of blocks) {
    const id = b.match(/^## \d+ - (\S+)/)[1], head = b.split('```text')[0], p = b.match(/```text\n([\s\S]*?)\n```/)[1];
    const refs = (head.match(/Attach, in this order:\n((?:  .*\n)+)/) || [, ''])[1].split('\n').filter(l => /^  \d+\. /.test(l)).map(l => l.replace(/^  \d+\. /, ''));
    for (const r of refs) {
      const own = r.match(/^the picture you saved as `(\S+)__A\.png`/);
      if (own ? !saved.has(own[1]) : !r.startsWith(RAW) || !fs.existsSync(path.join(ROOT, r.slice(RAW.length)))) refBad.push(id + ': ' + r.slice(0, 80));
    }
    const top = Math.max(0, ...[...p.matchAll(/IMAGE (\d)/g)].map(m => +m[1]));
    if (top > refs.length) refBad.push(id + ': the prompt speaks of IMAGE ' + top + ', ' + refs.length + ' attached');
    if (/[^\x20-\x7e]/.test(p) || /<<<|Higgsfield|FIRST picture of block/i.test(p) || p.length > 4000) textBad.push(id);
    // (__A, or the next letter for a picture drawn again: chatgpt-take skips a name it has already taken in)
    if (!new RegExp('Save as: `' + id.replace(/\./g, '\\.') + '__[A-H]\\.png`').test(head)) nameBad.push(id);
    saved.add(id);
  }
  check(`D  chatgpt/${f}: every attachment is a link to a picture in the repo, or a picture saved from an earlier block`, blocks.length > 0 && !refBad.length, refBad.length ? refBad : blocks.length + ' blocks');
  check(`E  chatgpt/${f}: every prompt is plain ASCII, whole, and names nothing ChatGPT does not have`, !textBad.length, textBad.length ? textBad : undefined);
  check(`F  chatgpt/${f}: every block names the file its picture is saved as`, !nameBad.length, nameBad.length ? nameBad : undefined);
}
console.log(bad ? `\nFAILED: ${bad}` : '\nOK — every prompt handed over is exact, whole and pasteable');
process.exit(bad ? 1 : 0);
