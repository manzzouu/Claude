/* Collect every Arabic phrase the app can speak, exactly as speak() sends it (after ttsText), for both ق settings.
   Usage: serve the app folder on http://localhost:8765 (python3 -m http.server 8765), then
          node tools/voicepack/collect.js > tools/voicepack/strings.json */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto(process.env.APP_URL || 'http://localhost:8765/index.html');
  await p.waitForTimeout(1500);
  const out = await p.evaluate(async () => {
    const raw = new Set();
    const add = (t) => { if (t && /[ء-ي]/.test(t) && t.length < 600) raw.add(String(t)); };
    /* 1. every quoted Arabic string in the scripts (vocab, phrases, lessons, stories, scenes, missions) */
    const srcs = [...document.querySelectorAll('script[src]')].map(s => s.getAttribute('src'));
    for (const s of srcs) {
      const txt = await (await fetch(s)).text();
      const re = /"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'/g; let m;
      while ((m = re.exec(txt))) { const v = m[1] || m[2]; if (/[ء-ي]/.test(v) && !/[<>{}]/.test(v)) add(v.replace(/\\(.)/g, '$1')); }
    }
    /* 2. what the pages actually put on speaker buttons */
    try { ITEMS.forEach(it => add(it.a)); } catch (e) { }
    const views = Object.keys(VIEWS).filter(k => typeof VIEWS[k] === 'function');
    const args = { c: CIDS, l: Object.keys(LESSONS), s: (window.STORIES || []).map(x => x.id), q: Object.keys(LESSONS), exam: [1, 2, 3, 4, 5] };
    const dp = new DOMParser();
    const grab = (html) => { if (typeof html !== 'string') return; const d = dp.parseFromString(html, 'text/html'); d.querySelectorAll('[data-say]').forEach(x => add(x.getAttribute('data-say'))); d.querySelectorAll('.say').forEach(x => add(x.getAttribute('data-say') || x.textContent)); d.querySelectorAll('[data-ar]').forEach(x => add(x.getAttribute('data-ar'))); };
    for (const k of views) {
      if (args[k]) { for (const a of args[k]) { try { grab(VIEWS[k](a)); } catch (e) { } } }
      else { try { grab(VIEWS[k]()); } catch (e) { } }
    }
    /* 3. the text the engine receives, for both qaf settings */
    const res = new Set(); const q0 = S.qaf;
    for (const q of ['g', 'a']) { S.qaf = q; raw.forEach(t => { const x = ttsText(t); if (x && !/[A-Za-z(){}\[\]\\\/=;$`|<>]/.test(x) && (x.match(/[\u0621-\u064A]/g) || []).length >= 2) res.add(x); }); }
    S.qaf = q0;
    return [...res];
  });
  process.stdout.write(JSON.stringify(out, null, 0));
  console.error(out.length + ' phrases, ' + out.reduce((a, t) => a + t.length, 0) + ' characters');
  await b.close();
})();
