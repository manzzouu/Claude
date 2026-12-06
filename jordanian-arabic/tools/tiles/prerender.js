const { chromium } = require('playwright'); const fs = require('fs');
/* Draws every street tile in a headless browser and saves it as PNG.
   Usage: node prerender.js <app url> <png dir> [place id]  (see build.sh) */
const URL_ = process.argv[2] || 'http://localhost:8765/index.html';
const OUT = (process.argv[3] || 'png') + '/';
const only = process.argv[4];
(async () => {
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 800, height: 600 } })).newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  fs.mkdirSync(OUT, { recursive: true });
  await p.goto(URL_ + '?nofiles'); await p.waitForTimeout(1500);
  const jobs = await p.evaluate(() => { const o = []; PL_ORDER.forEach(id => PL[id].tw.forEach((w, li) => ['spring', 'summer', 'autumn', 'winter'].forEach(sk => o.push([id, li, sk, w])))); return o; });
  console.log('jobs', jobs.length);
  let tot = 0;
  for (const [id, li, sk, w] of jobs) {
    if (only && id !== only) continue;
    const b64 = await p.evaluate(async ([id, li, sk]) => { const r = await pxrBuild(id, li, sk); const blob = typeof r === 'string' ? await (await fetch(r)).blob() : r; const buf = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000)); return btoa(s); }, [id, li, sk]);
    const buf = Buffer.from(b64, 'base64'); fs.writeFileSync(OUT + `${id}-${li}-${sk}.png`, buf); tot += buf.length;
    console.log(id, li, sk, w, (buf.length / 1024).toFixed(0) + 'KB');
  }
  console.log('total MB', (tot / 1048576).toFixed(1), errs.join('\n'));
  await b.close();
})();
