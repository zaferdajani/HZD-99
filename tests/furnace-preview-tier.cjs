const { chromium } = require('playwright');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const page = await browser.newPage({ viewport: { width: 960, height: 540 }, serviceWorkers: 'block' });
    await page.goto('http://127.0.0.1:' + (process.env.TEST_PORT || 8220) + '/index.html');
    await page.waitForFunction(() => typeof drawFurnaceBody === 'function' && typeof FC_ART !== 'undefined');
    const rec = await page.evaluate(async () => {
      const get = async src => { const image = new Image(); image.src = src; await image.decode(); return image; };
      const [low, full] = await Promise.all([
        get('assets/lowres/fcStrip_idle.webp'), get(MEDIA_SRC.images.fcStrip_idle),
      ]);
      const dims = [low.naturalWidth, low.naturalHeight, full.naturalWidth, full.naturalHeight];
      const c = document.createElement('canvas');
      c.width = 960; c.height = 540;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      const strip = fcStripImg, mark = infEyeMark, oldCur = INF_CUR;
      let rendered, found;
      fcStripImg = move => move === 'idle' ? rendered : null;
      INF_CUR = {};
      infEyeMark = (ct, x, y) => { const m = ct.getTransform(); found = [m.a * x + m.e, m.d * y + m.f]; };
      const r = [];
      try {
        for (const face of [-1,1]) for (let cell = 0; cell < FC_ART.moves.idle.cells.length; cell++) {
          const eyes = [];
          for (const im of [low, full]) {
            rendered = im; found = null;
            ctx.clearRect(0, 0, 960, 540);
            const b = { x: 420, y: 290, w: 124, h: 112, face, faceVis: face, _fcFace: face,
              st: 'idle', _fcSt: 'idle', anim: cell / 5 + .01, whiteHot: 1 };
            const selected = fcCellOf(b);
            const ok = drawFurnaceBody(ctx,b);
            let d = null;
            if (found) {
              const [x,y] = found;
              const samples = ctx.getImageData(Math.floor(x)-6, Math.floor(y)-6, 13, 13).data;
              for (let i=0; i<169; i++) if (samples[i*4+3] >= 128) {
                const v = Math.hypot(i%13-6, Math.floor(i/13)-6);
                d = d === null ? v : Math.min(d,v);
              }
            }
            eyes.push({ ok, selected, found, d });
          }
          r.push({ face, cell, eyes });
        }
        const view = document.createElement('canvas');
        view.width = 960; view.height = 540;
        const v = view.getContext('2d');
        v.fillStyle = '#26222a'; v.fillRect(0,0,960,540);
        v.fillStyle = '#fff'; v.font = '18px sans-serif';
        v.fillText('Quarter-size preview', 90, 58);
        v.fillText('Full-size strip', 560, 58);
        for (const [i, im] of [low, full].entries()) {
          rendered = im;
          drawFurnaceBody(v,{x:85+i*465,y:215,w:124,h:112,st:'idle',_fcSt:'idle',face:-1,faceVis:-1,_fcFace:-1,anim:1.41});
        }
        view.style.cssText = 'display:block;position:fixed;inset:0;width:960px;height:540px;';
        document.body.replaceChildren(view);
        document.body.style.cssText = 'margin:0; display:block; overflow:hidden;';
      } finally { fcStripImg = strip; infEyeMark = mark; INF_CUR = oldCur; }
      return { dims, r };
    });
    const fails = rec.r.filter(({cell,eyes:[a,b]}) => ![a,b].every(x => x.ok && x.selected.join(':') === 'idle:'+cell && x.d !== null && x.d <= 3) || !a.found || !b.found || Math.hypot(a.found[0]-b.found[0], a.found[1]-b.found[1]) > 0.01);
    console.log(JSON.stringify({ dimensions: rec.dims, cases: rec.r.length, fails }, null, 2));
    if (process.env.FURNACE_FRAME) await page.locator('canvas').screenshot({ path: process.env.FURNACE_FRAME, type: 'jpeg', quality: 86 });
    assert.deepEqual(rec.dims, [764,65,3056,260]);
    assert.equal(fails.length, 0, 'both tiers must draw under the same transformed optic at every idle cell');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
