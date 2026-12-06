const { chromium, devices } = require('playwright');
const fs = require('fs');
const D = '/tmp/claude-0/s/581374039319/scratchpad/';
const OUT = '/home/user/Claude/jordanian-arabic/marketing/';
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 760, height: 1000 }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  await p.goto('http://localhost:8765/index.html'); await p.waitForTimeout(1200);
  await p.evaluate(() => { localStorage.clear(); });
  await p.reload(); await p.waitForTimeout(1000);
  await p.evaluate(() => { S.onb = 1; S.name = "Layla"; S.seen = S.seen || {}; S.seen.tour = 1; S.tourAsk = 1; S.tipsOff = 1; S.login = { day: 1, last: today(), claimed: today() }; S.atl = 3; S.reads = 1;
    S.stamps = { amman: '2026-11-02', irbid: '2026-11-09', jerash: '2026-11-20', deadsea: '2026-12-01' }; S.lmx = { umqais: '2026-11-05', ajloun: '2026-11-07', karak: '2026-12-03', nebo: '2026-12-04', dana: '2026-12-05', madaba: '2026-12-02' }; S.stampFx = { cumm: 1 }; save(); });
  await p.reload(); await p.waitForTimeout(1500);
  await p.evaluate(() => { window.chIdx = () => 3; setInterval(() => { const m = document.getElementById('modalRoot'); if (m && m.firstChild) { m.innerHTML = ''; document.body.classList.remove('modal-open'); } }, 50);
    const st = document.createElement('style'); st.textContent = '.stp.thunk .stpi,.stp.thunk::after{animation:none!important}.atl-hint{display:none!important}'; document.head.appendChild(st); location.hash = 'journey'; });
  await p.waitForTimeout(2500);
  await p.evaluate(() => { ATL.cam = { cx: ATL.PW * 0.46, cy: ATL.PH * 0.5, s: ATL.fitS * 0.92, t: 45 }; atApply(); document.querySelector('.atl-vp').scrollIntoView({ block: 'center' }); });
  await p.waitForTimeout(2200);
  await p.locator('.atl-vp').screenshot({ path: D + 'pp_map.png' });
  await p.evaluate(() => { atLook('amman', 2.4, 10); }); await p.waitForTimeout(1500);
  await p.locator('.atl-vp').screenshot({ path: D + 'pp_mapz.png' });
  await p.evaluate(() => { JP.tab = 'l'; jRefresh(); }); await p.waitForTimeout(800);
  await p.locator('.ppage').screenshot({ path: D + 'pp_stl.png' });
  await p.evaluate(() => { JP.tab = 'c'; jRefresh(); }); await p.waitForTimeout(800);
  await p.locator('.ppage').screenshot({ path: D + 'pp_stc.png' });
  await p.evaluate(() => { jArrive('lm:karak'); atSheet(null); }); await p.waitForTimeout(1200);
  await p.locator('.jlxart').screenshot({ path: D + 'pp_lm.png' });
  const data = await p.evaluate(() => ({
    ch: CHAPTERS.map((c, i) => ({ n: PL[c.p].n, ar: PL[c.p].ar, lv: c.lv, goal: c.goal, courses: c.c.map(k => COURSES[k].title) })),
    lm: LMX_ORDER.map(k => ({ n: LMX[k].n, ar: LMX[k].ar, v: LMX[k].v })),
    courses: Object.keys(COURSES).length, lessons: Object.values(COURSES).reduce((a, c) => a + c.lessons.length, 0), stories: STORIES.length,
    levels: LEVELS.map(l => ({ n: l.n, name: l.name, cefr: l.cefr, color: l.color }))
  }));
  const img = f => 'data:image/png;base64,' + fs.readFileSync(D + f).toString('base64');
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@600;800&family=Readex+Pro:wght@400;600;700&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:1600px;font-family:"Readex Pro",sans-serif;color:#1d1f3a;background:#fbf7ec;overflow:hidden;position:relative}
.top{position:absolute;inset:0 0 auto 0;height:300px;background:linear-gradient(160deg,#123a2a,#1f5a3e 60%,#2a6e4b);color:#f4e7c2;padding:40px 56px}
.top h1{font-family:Unbounded;font-size:62px;line-height:1;letter-spacing:-.01em}
.top .ar{font-size:40px;font-weight:700;margin-top:10px;direction:rtl;text-align:left;unicode-bidi:plaintext}
.top p{font-size:19px;margin-top:10px;max-width:760px;opacity:.92;line-height:1.35}
.flag{position:absolute;right:56px;top:44px;width:150px;height:76px;background:linear-gradient(#1d1d22 33%,#fff 33% 66%,#1f8a4a 66%);clip-path:none;border-radius:6px;box-shadow:0 6px 0 rgba(0,0,0,.25)}
.flag::before{content:"";position:absolute;left:0;top:0;width:0;height:0;border-top:38px solid transparent;border-bottom:38px solid transparent;border-left:62px solid #d8262c}
.stats{position:absolute;right:56px;top:150px;display:flex;gap:14px}
.stat{background:rgba(255,255,255,.1);border:2px solid rgba(244,231,194,.4);border-radius:16px;padding:10px 16px;text-align:center}
.stat b{display:block;font-family:Unbounded;font-size:30px;color:#ffd23f}.stat small{font-size:14px}
.mapwrap{position:absolute;left:330px;top:330px;width:540px;height:700px;border-radius:28px;overflow:hidden;border:5px solid #262844;box-shadow:0 12px 0 rgba(38,40,68,.25);background:#dff1fb}
.mapwrap img{width:100%;height:100%;object-fit:cover}
.mapcap{position:absolute;left:330px;top:1044px;width:540px;text-align:center;font-weight:700;font-size:17px;color:#4a4d6e}
.col{position:absolute;top:330px;width:290px}
.col h2{font-family:Unbounded;font-size:20px;margin-bottom:10px}
.left{left:28px}.right{right:28px}
.chap{display:flex;gap:10px;align-items:center;background:#fff;border:2.5px solid #262844;border-radius:14px;padding:7px 10px;margin-bottom:7px;box-shadow:0 3px 0 rgba(38,40,68,.2)}
.chap i{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;color:#fff;font-size:15px}
.chap b{font-size:15px;display:block;line-height:1.1}.chap .a{font-size:15px;font-weight:700;margin-left:4px}
.chap small{font-size:11.5px;color:#5b5e7e;line-height:1.2;display:block}
.lm{display:grid;grid-template-columns:1fr;gap:5px}
.lmi{display:flex;justify-content:space-between;align-items:center;background:#fff;border:2px solid #e3dcc5;border-radius:12px;padding:6px 10px;font-size:14px}
.lmi b{font-size:14px}.lmi span{font-weight:700;font-size:15px;direction:rtl}
.lmi em{font-style:normal;font-size:11px;color:#8a7d55;margin-left:6px;text-transform:uppercase;letter-spacing:.04em}
.bottom{position:absolute;left:28px;right:28px;top:1085px;display:grid;grid-template-columns:330px 1fr 330px;gap:18px}
.card{background:#fff;border:3px solid #262844;border-radius:20px;padding:12px;box-shadow:0 5px 0 rgba(38,40,68,.2)}
.card h3{font-family:Unbounded;font-size:16px;margin-bottom:8px}
.card img{width:100%;border-radius:12px;display:block}
.feat{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.f{background:#f6f3ff;border-radius:12px;padding:8px 10px;font-size:13.5px;line-height:1.3}
.f b{display:block;font-size:14.5px;color:#4b2fd1}
.levels{display:flex;gap:6px;margin-top:10px}
.lv{flex:1;border-radius:10px;padding:6px 4px;text-align:center;color:#fff;font-size:12px;font-weight:700;line-height:1.15}
.lv b{display:block;font-size:13px}
.foot{position:absolute;left:0;right:0;bottom:0;height:62px;background:#262844;color:#f4e7c2;display:flex;align-items:center;justify-content:space-between;padding:0 40px;font-size:17px}
.foot b{font-family:Unbounded;font-size:18px;color:#ffd23f}
</style></head><body>
<div class="top"><h1>Nashmi Ammiyah<br>Academy</h1><div class="ar">نَشْمي · تَعَلَّم العامِّيِّة الأُرْدُنِّيِّة</div>
<p>Learn to speak Jordanian Arabic the way Amman really talks, from your first letter to native-like fluency, on a journey across Jordan.</p>
<svg class="flag" viewBox="0 0 150 76" style="background:none;box-shadow:none"><rect width="150" height="25.3" fill="#1d1d22"/><rect y="25.3" width="150" height="25.4" fill="#fff"/><rect y="50.7" width="150" height="25.3" fill="#1f8a4a"/><path d="M0 0L66 38L0 76Z" fill="#d8262c"/><polygon fill="#fff" points="22,30.5 23.6,35 28.2,34.2 25.2,37.8 28.2,41.6 23.6,40.8 22,45.4 20.4,40.8 15.8,41.6 18.8,37.8 15.8,34.2 20.4,35"/></svg>
<div class="stats"><div class="stat"><b>${data.courses}</b><small>courses</small></div><div class="stat"><b>${data.lessons}</b><small>lessons</small></div><div class="stat"><b>${data.stories}</b><small>stories</small></div><div class="stat"><b>9+14</b><small>places</small></div></div></div>
<div class="col left"><h2>9 chapters, 9 places</h2>
${data.ch.map((c, i) => `<div class="chap"><i style="background:${data.levels[c.lv - 1].color}">${i + 1}</i><div><b>${c.n}<span class="a">${c.ar}</span></b><small>${c.goal.split('.')[0]}.</small></div></div>`).join('')}</div>
<div class="mapwrap"><img src="${img('pp_map.png')}"></div>
<div class="mapcap">A living 3D map of Jordan: travel by bus, taxi, jeep, camel, horse or plane</div>
<div class="col right"><h2>14 landmarks to explore</h2><div class="lm">
${data.lm.map(l => `<div class="lmi"><b>${l.n}<em>${l.v}</em></b><span>${l.ar}</span></div>`).join('')}</div></div>
<div class="bottom">
<div class="card"><h3>Explore each landmark</h3><img src="${img('pp_lm.png')}"><p style="font-size:13px;margin:8px 0 10px">History, local words and characters at every stop.</p><h3>Zoom into every city</h3><img src="${img('pp_mapz.png')}" style="height:250px;object-fit:cover"></div>
<div class="card"><h3>Collect passport stamps</h3><img src="${img('pp_stl.png')}" style="max-height:200px;object-fit:cover;object-position:top">
<div class="feat" style="margin-top:10px">
<div class="f"><b>Start from zero</b>Script, sounds and vowel marks first</div>
<div class="f"><b>Amman-accent audio</b>Steady learner pace, repeat and slow-down controls</div>
<div class="f"><b>Real grammar</b>b- present, past, future, verb forms, idioms</div>
<div class="f"><b>Games and practice</b>Word Run, street talk, quizzes, spaced review</div></div>
<div class="levels">${data.levels.map(l => `<div class="lv" style="background:${l.color}"><b>L${l.n}</b>${l.cefr}</div>`).join('')}</div></div>
<div class="card"><h3>Every city stamped</h3><img src="${img('pp_stc.png')}" style="max-height:330px;object-fit:cover;object-position:top"><h3 style="margin-top:12px">5 levels, A2 to C1</h3>${data.levels.map(l => `<div style="display:flex;gap:8px;align-items:center;margin:5px 0;font-size:14px"><i style="flex:none;width:12px;height:12px;border-radius:50%;background:${l.color}"></i><b>L${l.n} ${l.name}</b><span style="margin-left:auto;color:#5b5e7e">${l.cefr}</span></div>`).join('')}</div>
</div>
<div class="foot"><span><b>Nashmi</b> &nbsp;Jordanian Arabic, A1 to C1</span><span>Letters · Speaking · Culture · Travel</span></div>
</body></html>`;
  fs.writeFileSync(D + 'poster.html', html);
  const q = await (await b.newContext({ viewport: { width: 1200, height: 1600 }, deviceScaleFactor: 2 })).newPage();
  await q.goto('file://' + D + 'poster.html'); await q.waitForTimeout(2500);
  await q.screenshot({ path: OUT + 'nashmi-poster-3x4.png' });
  console.log(JSON.stringify(data.ch.map(c => c.n)), data.courses, data.lessons, data.stories);
  await b.close();
})();
