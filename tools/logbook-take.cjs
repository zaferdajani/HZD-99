// Bring a logbook picture home: download it, archive it, and make the copy the approval page shows.
//
//   node tools/logbook-take.cjs <jobId> <take#> <url> [<higgsfield job id>]
//   node tools/logbook-take.cjs --sheet <char>          contact sheet of everything one character has
//
// What it writes (assets/source/ is the archive rule: if it is not there, it did not happen):
//   assets/source/logbook/<char>/<stage>_<label>_<take>.webp  at most 2048 wide, q90, its TRANSPARENCY KEPT
//     (the website hands back cut-out PNGs: flattening them to jpg turned their backgrounds black)
//   <scratch>/lb/<jobId>_<take>.jpg                          1024 wide — uploaded to the logbook page
//   docs/logbook/takes.json                                  job → takes (file, higgsfield id, page asset)
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const SCRATCH = process.env.LB_SCRATCH || path.join(require('os').tmpdir(), 'logbook');
const TAKES = path.join(ROOT, 'docs/logbook/takes.json');
const load = () => fs.existsSync(TAKES) ? JSON.parse(fs.readFileSync(TAKES, 'utf8')) : {};
const save = (t) => fs.writeFileSync(TAKES, JSON.stringify(t, null, 1));
const a = process.argv.slice(2);

if (a[0] === '--asset') {             // record the page's asset url for a take: --asset <jobId> <take#> </_blob/..>
  const t = load(); const k = a[1]; const n = +a[2];
  ((t[k] = t[k] || [])[n] = Object.assign(t[k][n] || {}, { asset: a[3] })); save(t); process.exit(0);
}
if (a[0] === '--sheet') {
  const dir = path.join(ROOT, 'assets/source/logbook', a[1]);
  const out = path.join(ROOT, 'assets/source/_sheets', `logbook_${a[1]}.png`);
  execFileSync('node', [path.join(ROOT, 'tools/contact.cjs'), dir, out, a[1].toUpperCase() + ' — logbook', '4'], { stdio: 'inherit' });
  process.exit(0);
}
const [jobId, takeS, url, hfid] = a;
if (!jobId || !url) { console.error('usage: logbook-take.cjs <jobId> <take#> <url> [hfJobId]'); process.exit(2); }
const take = +takeS || 0;
const [char, stage, ...rest] = jobId.split('.'); const label = rest.join('.');
const dl = path.join(SCRATCH, 'dl', jobId + '_' + take); fs.mkdirSync(dl, { recursive: true });
const ext = (url.split('?')[0].match(/\.(png|jpe?g|webp)$/i) || [, 'png'])[1];
const raw = path.join(dl, 'raw.' + ext);
execFileSync('curl', ['-sSfL', '--retry', '3', '-o', raw, url]);
const arch = path.join(ROOT, 'assets/source/logbook', char); fs.mkdirSync(arch, { recursive: true });
const master = path.join(arch, `${stage}_${label}_${take}.webp`);
const page = path.join(SCRATCH, 'lb', `${jobId}_${take}.jpg`); fs.mkdirSync(path.dirname(page), { recursive: true });
execFileSync('python3', ['-I', '-c', 'import sys\nfrom PIL import Image\nim=Image.open(sys.argv[1]); im.load(); im=im.convert("RGBA")\nw,h=im.size\nif w>2048: im=im.resize((2048, round(h*2048/w)), Image.LANCZOS)\nim.save(sys.argv[2], "WEBP", quality=90, method=6)', raw, master]);
execFileSync('node', [path.join(ROOT, 'tools/img-crush.cjs'), raw, page, '1024', '0.86'], { stdio: 'inherit' });
const t = load(); (t[jobId] = t[jobId] || [])[take] = { file: path.relative(ROOT, master), hf: hfid || null, page };
save(t);
console.log(JSON.stringify({ jobId, take, master: path.relative(ROOT, master), page }));
